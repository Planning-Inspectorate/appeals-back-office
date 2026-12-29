import { buildSessionDate } from '#appeals/appeal-details/timetable/timetable.validators.js';
import { dateISOStringToDisplayDate } from '#lib/dates.js';
import logger from '#lib/logger.js';
import { renderCheckYourAnswersComponent } from '#lib/mappers/components/page-components/check-your-answers.js';
import { simpleHtmlComponent } from '#lib/mappers/index.js';
import { objectContainsAllKeys } from '#lib/object-utilities.js';
import { addNotificationBannerToSession } from '#lib/session-utilities.js';
import { padNumberWithZero } from '#lib/string-utilities.js';
import { DEFAULT_TIMEZONE } from '@pins/appeals/constants/dates.js';
import { APPEAL_CASE_PROCEDURE } from '@planning-inspectorate/data-model';
import { zonedTimeToUtc } from 'date-fns-tz';
import {
	getAppealTimetableTypes,
	getIdText,
	getTimetableTypeText,
	mapEditTimetablePage
} from './timetable.mapper.js';
import { setAppealTimetables } from './timetable.service.js';

/** @type {import('@pins/express').RequestHandler<Response>}  */
export const getEditTimetable = async (request, response) => {
	renderEditTimetable(request, response);
};

/**
 *
 * @param {import('@pins/express/types/express.js').Request} request
 * @param {import('@pins/express/types/express.js').RenderedResponse<any, any, Number>} response
 */
export const postEditTimetable = async (request, response) => {
	const { appealId } = request.params;
	const { appellantCase } = request.locals;
	const { errors, session, currentAppeal } = request;
	if (errors) {
		return renderEditTimetable(request, response);
	}
	let timetableTypes = getAppealTimetableTypes(currentAppeal, appellantCase);
	session.appealTimetable = session.appealTimetable || {};
	timetableTypes.forEach((timetableType) => {
		const idText = getIdText(timetableType);
		session.appealTimetable[timetableType] = buildSessionDate(request, idText);
	});

	return response.redirect(`/appeals-service/appeal-details/${appealId}/timetable/edit/check`);
};

/**
 *
 * @param {import('@pins/express/types/express.js').Request} request
 * @param {import('@pins/express/types/express.js').RenderedResponse<any, any, Number>} response
 */
const renderEditTimetable = async (request, response) => {
	const { currentAppeal } = request;

	if (!currentAppeal) {
		return response.status(404).render('app/404.njk');
	}

	/** @type {import("@pins/express").ValidationErrors | undefined}*/
	const errors = request.errors;

	const appealId = currentAppeal.appealId;
	const appealTimetable = request.session.appealTimetable ?? currentAppeal.appealTimetable;
	const { appellantCase } = request.locals;

	const mappedPageContent = mapEditTimetablePage(
		appealTimetable,
		currentAppeal,
		appellantCase,
		request.body,
		errors
	);

	if (!appealId || !mappedPageContent) {
		return response.status(500).render('app/500.njk');
	}

	return response.status(200).render('appeals/appeal/update-date.njk', {
		pageContent: mappedPageContent,
		errors
	});
};

/**
 * @param {import('@pins/express/types/express.js').Request} request
 * @param {import('@pins/express/types/express.js').RenderedResponse<any, any, Number>} response
 */
export const renderCheckYourAnswers = async (request, response) => {
	const { errors, currentAppeal, session } = request;
	const baseUrl = request.baseUrl;

	if (!objectContainsAllKeys(session, 'appealTimetable')) {
		return response.status(500).render('app/500.njk');
	}

	const appealTimetables = session.appealTimetable;

	const { appellantCase } = request.locals;

	const timeTableTypes = getAppealTimetableTypes(currentAppeal, appellantCase);

	/** @type {{ [key: string]: {value?: string, actions?: { [text: string]: { href: string, visuallyHiddenText: string } }} }} */
	let responses = {};

	timeTableTypes.map((timetableType) => {
		const currentDueDateIso = appealTimetables && appealTimetables[timetableType];
		const currentDueDate = currentDueDateIso && dateISOStringToDisplayDate(currentDueDateIso);
		const idText = getTimetableTypeText(timetableType) + ' due';
		responses[idText] = {
			value: currentDueDate,
			actions: {
				Change: {
					href: `${baseUrl}/edit`,
					visuallyHiddenText: idText + ' date'
				}
			}
		};
	});

	if (currentAppeal.procedureType?.toLowerCase() === APPEAL_CASE_PROCEDURE.INQUIRY) {
		if (responses['Case management conference due']) {
			responses['Case management conference due'].value ||= 'Not provided';
		}
		if (responses['Statement of common ground due']) {
			responses['Statement of common ground due'].value ||= 'Not provided';
		}
	}
	return renderCheckYourAnswersComponent(
		{
			title: 'Check details and update timetable due dates',
			heading: 'Check details and update timetable due dates',
			preHeading: `Appeal ${currentAppeal.appealReference}`,
			backLinkUrl: `${baseUrl}/edit`,
			submitButtonText: 'Update timetable due dates',
			responses,
			after: [
				simpleHtmlComponent(
					'p',
					{ class: 'govuk-body' },
					'We’ll send an email to the appellant and LPA to tell them about the new timetable'
				)
			]
		},
		response,
		errors
	);
};

/** @type {import('@pins/express').RequestHandler<Response>} */
export const postAppealTimetables = async (request, response) => {
	const { session } = request;
	const appealDetails = request.currentAppeal;
	const appealId = appealDetails.appealId;
	const { appealTimetableId } = appealDetails.appealTimetable;

	let sessionTimetable = session.appealTimetable || {};
	const originalTimetable = appealDetails.appealTimetable || {};
	for (const key of Object.keys(sessionTimetable)) {
		if (sessionTimetable[key] === (originalTimetable[key] || '').slice(0, 10)) {
			delete sessionTimetable[key];
		}
	}

	if (Object.keys(sessionTimetable).length === 0) {
		// no success banner since user made no changes
		delete session.appealTimetable;
		return response.redirect(`/appeals-service/appeal-details/${appealId}`);
	}

	try {
		const timeStr = `${padNumberWithZero(0)}:${padNumberWithZero(0)}`;

		// Transform each sessionTimetable value to UTC ISO string
		const transformedTimetable = Object.fromEntries(
			Object.entries(sessionTimetable).map(([key, value]) => [
				key,
				value ? zonedTimeToUtc(`${value} ${timeStr}`, DEFAULT_TIMEZONE).toISOString() : null
			])
		);
		const setAppealTimetableResponse = await setAppealTimetables(
			request.apiClient,
			appealId,
			appealTimetableId,
			{ ...transformedTimetable }
		);

		if (setAppealTimetableResponse.errors) {
			logger.error(
				`Timetable due dates error for Appeal ${appealId}: `,
				JSON.stringify(setAppealTimetableResponse.errors)
			);
			return response.status(500).render('app/500.njk');
		}

		addNotificationBannerToSession({
			session,
			bannerDefinitionKey: 'timetableDueDateUpdated',
			appealId
		});

		delete session.appealTimetable;
		return response.redirect(`/appeals-service/appeal-details/${appealId}`);
	} catch (error) {
		logger.error(
			error,
			error instanceof Error
				? error.message
				: 'Something went wrong when updating timetable due dates'
		);

		return response.status(500).render('app/500.njk');
	}
};
