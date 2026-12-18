import { appealProcedureToLabelText } from '#appeals/appeal-details/change-procedure-type/change-procedure-check-and-confirm/change-procedure-check-and-confirm.mapper.js';
import { sessionValuesToDateTime } from '#appeals/appeal-details/inquiry/setup/set-up-inquiry.controller.js';
import { inquiryDatePage } from '#appeals/appeal-details/inquiry/setup/set-up-inquiry.mapper.js';
import { appealShortReference } from '#lib/appeals-formatter.js';
import {
	dateISOStringToDisplayDate,
	dateISOStringToDisplayTime12hr,
	dayMonthYearHourMinuteToISOString,
	getTodaysISOString
} from '#lib/dates.js';
import {
	applyEdits,
	editLink,
	getSessionValuesForAppeal,
	isAtEditEntrypoint
} from '#lib/edit-utilities.js';
import logger from '#lib/logger.js';
import { renderCheckYourAnswersComponent } from '#lib/mappers/components/page-components/check-your-answers.js';
import { detailsComponent } from '#lib/mappers/components/page-components/details.js';
import { simpleHtmlComponent } from '#lib/mappers/index.js';
import { getInspectorFormattedEmailName } from '#lib/service-user-formatter.js';
import { addNotificationBannerToSession } from '#lib/session-utilities.js';
import { preserveQueryString } from '#lib/url-utilities.js';
import { isGenericAppealType } from '@pins/appeals/utils/appeal-type-checks.js';
import { capitalize } from 'lodash-es';
import * as startCaseService from '../start-case.service.js';
import { getStartCaseNotifyPreviews } from '../start-case.service.js';
import {
	// dateKnownPage,
	estimationPage
} from './inquiry.mapper.js';

/** @typedef {import('@pins/express').ValidationErrors} ValidationErrors */

/**
 * @param {import('@pins/express/types/express.js').Request} request
 * @param {string} prevPagePath
 * @returns {string}
 */
const getBackLinkUrl = (request, prevPagePath) => {
	const baseUrl = `/appeals-service/appeal-details/${request.currentAppeal.appealId}/start-case`;
	const confirmPath = isGenericAppealType(request.currentAppeal.appealType)
		? `${baseUrl}/select-procedure/check-and-confirm`
		: `${baseUrl}/inquiry/confirm`;
	return isAtEditEntrypoint(request) ? confirmPath : `${baseUrl}/${prevPagePath}`;
};

// /**
//  * @param {import('@pins/express/types/express.js').Request} request
//  * @param {import('@pins/express/types/express.js').RenderedResponse<any, any, Number>} response
//  */
// export const getInquiryDateKnown = async (request, response) => {
// 	return renderInquiryDateKnown(request, response);
// };

// /**
//  * @param {import('@pins/express/types/express.js').Request} request
//  * @param {import('@pins/express/types/express.js').RenderedResponse<any, any, Number>} response
//  */
// export const renderInquiryDateKnown = async (request, response) => {
// 	const { errors } = request;

// 	const appealDetails = request.currentAppeal;
// 	const backLinkUrl = getBackLinkUrl(request, 'select-procedure');
// 	const sessionValues = getSessionValuesForAppeal(
// 		request,
// 		'startCaseAppealProcedure',
// 		appealDetails.appealId
// 	);

// 	const mappedPageContent = dateKnownPage(appealDetails, backLinkUrl, sessionValues);

// 	return response.status(errors ? 400 : 200).render('patterns/change-page.pattern.njk', {
// 		pageContent: mappedPageContent,
// 		errors
// 	});
// };

// /**
//  * @param {import('@pins/express/types/express.js').Request} request
//  * @param {import('@pins/express/types/express.js').RenderedResponse<any, any, Number>} response
//  */
// export const postInquiryDateKnown = async (request, response) => {
// 	if (request.errors) {
// 		return renderInquiryDateKnown(request, response);
// 	}

// 	const { appealId } = request.currentAppeal;

// 	const baseUrl = `/appeals-service/appeal-details/${appealId}/start-case/inquiry`;

// 	if (request.body.dateKnown === 'yes') {
// 		// Answer was yes so we progress to the next page
// 		return response.redirect(preserveQueryString(request, `${baseUrl}/date`));
// 	}

// 	// Answer was no so we skip date and proceed to estimation
// 	return response.redirect(preserveQueryString(request, `${baseUrl}/estimation`));
// };

/**
 * @param {import('@pins/express/types/express.js').Request} request
 * @param {import('@pins/express/types/express.js').RenderedResponse<any, any, Number>} response
 */
export const getInquiryDate = async (request, response) => {
	return renderInquiryDate(request, response);
};

/**
 * @param {import('@pins/express/types/express.js').Request} request
 * @param {import('@pins/express/types/express.js').RenderedResponse<any, any, Number>} response
 */
export const renderInquiryDate = async (request, response) => {
	const { errors } = request;

	const appealDetails = request.currentAppeal;
	const backLinkUrl = getBackLinkUrl(request, '');
	const sessionValues = getSessionValuesForAppeal(
		request,
		'startCaseAppealProcedure',
		appealDetails.appealId
	);
	const values = sessionValues
		? sessionValuesToDateTime(sessionValues)
		: request.currentAppeal.inquiry;

	const mappedPageContent = inquiryDatePage(appealDetails, values, backLinkUrl);

	return response.status(errors ? 400 : 200).render('patterns/change-page.pattern.njk', {
		pageContent: mappedPageContent,
		errors
	});
};

/**
 * @param {import('@pins/express/types/express.js').Request} request
 * @param {import('@pins/express/types/express.js').RenderedResponse<any, any, Number>} response
 */
export const postInquiryDate = async (request, response) => {
	if (request.errors) {
		return renderInquiryDate(request, response);
	}

	const { appealId } = request.currentAppeal;

	return response.redirect(
		preserveQueryString(
			request,
			`/appeals-service/appeal-details/${appealId}/start-case/inquiry/estimation`
		)
	);
};

/**
 * @param {import('@pins/express/types/express.js').Request} request
 * @param {import('@pins/express/types/express.js').RenderedResponse<any, any, Number>} response
 */
export const getInquiryEstimation = async (request, response) => {
	return renderInquiryEstimation(request, response);
};

/**
 * @param {import('@pins/express/types/express.js').Request} request
 * @param {import('@pins/express/types/express.js').RenderedResponse<any, any, Number>} response
 */
export const renderInquiryEstimation = async (request, response) => {
	const { errors } = request;
	const appealDetails = request.currentAppeal;
	const sessionValues = getSessionValuesForAppeal(
		request,
		'startCaseAppealProcedure',
		appealDetails.appealId
	);
	const backLinkUrl = getBackLinkUrl(request, 'inquiry/date');

	const mappedPageContent = estimationPage(appealDetails, backLinkUrl, errors, sessionValues || {});

	return response.status(errors ? 400 : 200).render('patterns/change-page.pattern.njk', {
		pageContent: mappedPageContent,
		errors
	});
};

/**
 * @param {import('@pins/express/types/express.js').Request} request
 * @param {import('@pins/express/types/express.js').RenderedResponse<any, any, Number>} response
 */
export const postInquiryEstimation = async (request, response) => {
	if (request.errors) {
		return renderInquiryEstimation(request, response);
	}

	const {
		appealId
		// appealType
	} = request.currentAppeal;

	applyEdits(request, 'startCaseAppealProcedure');

	// if (isGenericAppealType(appealType)) {
	// 	return response.redirect(
	// 		preserveQueryString(
	// 			request,
	// 			`/appeals-service/appeal-details/${appealId}/start-case/timetable`
	// 		)
	// 	);
	// }

	return response.redirect(
		`/appeals-service/appeal-details/${appealId}/start-case/inquiry/address`
	);
};

/**
 * @param {Record<string, string>} sessionValues
 * @returns {string}
 */
const inquiryStartTimeFromSession = (sessionValues) =>
	dayMonthYearHourMinuteToISOString({
		day: sessionValues['inquiry-date-day'],
		month: sessionValues['inquiry-date-month'],
		year: sessionValues['inquiry-date-year'],
		hour: sessionValues['inquiry-time-hour'],
		minute: sessionValues['inquiry-time-minute']
	});

/**
 * @param {import('@pins/express/types/express.js').Request} request
 * @param {import('@pins/express/types/express.js').RenderedResponse<any, any, Number>} response
 */
export const getInquiryConfirm = async (request, response) => {
	const { currentAppeal } = request;
	const sessionValues = getSessionValuesForAppeal(
		request,
		'startCaseAppealProcedure',
		currentAppeal.appealId
	);
	const dateKnown = sessionValues?.dateKnown === 'yes';
	const inquiryEstimationYesNo = sessionValues?.inquiryEstimationYesNo;
	const inquiryEstimationDays = sessionValues?.inquiryEstimationDays;
	const baseUrl = `/appeals-service/appeal-details/${currentAppeal.appealId}/start-case`;
	const backLinkUrl = `${baseUrl}/inquiry/estimation`;
	const inquiryStartTime = inquiryStartTimeFromSession(sessionValues);
	const inquiryEstimatedDays = inquiryEstimationYesNo === 'yes' ? inquiryEstimationDays : undefined;

	const errorMessage = 'Failed to generate email preview';

	/** @type {string} */
	let appellantPreview = errorMessage;
	/** @type {string} */
	let lpaPreview = errorMessage;

	const inspectorName = await getInspectorFormattedEmailName(currentAppeal.inspector, request);

	try {
		const result = await getStartCaseNotifyPreviews(
			request.apiClient,
			currentAppeal.appealId,
			undefined,
			sessionValues?.appealProcedure,
			dateKnown ? inquiryStartTime : undefined,
			inquiryEstimatedDays,
			null,
			inspectorName
		);
		appellantPreview = result.appellant || '';
		lpaPreview = result.lpa || '';
	} catch (error) {
		logger.error(error);
	}

	return renderCheckYourAnswersComponent(
		{
			title: 'Check details and start case',
			heading: 'Check details and start case',
			preHeading: `Appeal ${appealShortReference(currentAppeal.appealReference)}`,
			backLinkUrl,
			submitButtonText: 'Start case',
			responses: {
				'Appeal procedure': {
					value: appealProcedureToLabelText(sessionValues.appealProcedure),
					actions: {
						Change: {
							href: editLink(baseUrl, 'select-procedure'),
							visuallyHiddenText: 'Appeal procedure',
							attributes: {
								'data-cy': 'change-appeal-procedure'
							}
						}
					}
				},
				// 'Do you know the date and time of the inquiry?': {
				// 	value: dateKnown ? 'Yes' : 'No',
				// 	actions: {
				// 		Change: {
				// 			href: editLink(baseUrl, 'inquiry'),
				// 			visuallyHiddenText: 'Do you know the date and time of the inquiry?',
				// 			attributes: {
				// 				'data-cy': 'change-date-known'
				// 			}
				// 		}
				// 	}
				// },
				...(dateKnown
					? {
							'Inquiry date': {
								value: dateISOStringToDisplayDate(inquiryStartTime),
								actions: {
									Change: {
										href: editLink(baseUrl, 'inquiry/date'),
										visuallyHiddenText: 'Inquiry date',
										attributes: {
											'data-cy': 'change-inquiry-date'
										}
									}
								}
							},
							'Inquiry time': {
								value: dateISOStringToDisplayTime12hr(inquiryStartTime),
								actions: {
									Change: {
										href: editLink(baseUrl, 'inquiry/date'),
										visuallyHiddenText: 'Inquiry time',
										attributes: {
											'data-cy': 'change-inquiry-time'
										}
									}
								}
							}
						}
					: {}),
				'Do you know the expected number of days to carry out the inquiry?': {
					value: capitalize(inquiryEstimationYesNo || ''),
					actions: {
						Change: {
							href: editLink(baseUrl, 'inquiry/estimation'),
							visuallyHiddenText:
								'Do you know the expected number of days to carry out the inquiry?',
							attributes: {
								'data-cy': 'change-inquiry-estimation-known'
							}
						}
					}
				},
				...(inquiryEstimationYesNo === 'yes'
					? {
							'Expected number of days to carry out the inquiry': {
								value: inquiryEstimationDays || '',
								actions: {
									Change: {
										href: editLink(baseUrl, 'inquiry/estimation'),
										visuallyHiddenText: 'Expected number of days to carry out the inquiry',
										attributes: {
											'data-cy': 'change-inquiry-estimation-days'
										}
									}
								}
							}
						}
					: {})
			},
			after: [
				simpleHtmlComponent(
					'p',
					{
						class: 'govuk-body',
						'data-cy': 'start-timetable-info'
					},
					'We’ll start the timetable now and send emails to the relevant parties.'
				),
				detailsComponent({
					summaryText: `Preview email to appellant`,
					html: appellantPreview
				}),
				detailsComponent({
					summaryText: `Preview email to LPA`,
					html: lpaPreview
				})
			]
		},
		response
	);
};

/**
 * @param {import('@pins/express/types/express.js').Request} request
 * @param {import('@pins/express/types/express.js').RenderedResponse<any, any, Number>} response
 */
export const postInquiryConfirm = async (request, response) => {
	try {
		const {
			currentAppeal: { appealId, inspector }
		} = request;

		const sessionValues = getSessionValuesForAppeal(request, 'startCaseAppealProcedure', appealId);

		if (!sessionValues?.appealProcedure) {
			return response.status(500).render('app/500.njk');
		}

		const inquiryEstimatedDays =
			sessionValues?.inquiryEstimationYesNo === 'yes'
				? sessionValues?.inquiryEstimationDays
				: undefined;

		const inquiryStartTime =
			sessionValues?.dateKnown === 'yes' ? inquiryStartTimeFromSession(sessionValues) : undefined;

		const inspectorName = await getInspectorFormattedEmailName(inspector, request);

		await startCaseService.setStartDate(
			request.apiClient,
			appealId,
			getTodaysISOString(),
			sessionValues?.appealProcedure,
			inquiryStartTime,
			inquiryEstimatedDays,
			inspectorName
		);

		addNotificationBannerToSession({
			session: request.session,
			bannerDefinitionKey: 'caseStarted',
			appealId
		});
		addNotificationBannerToSession({
			session: request.session,
			bannerDefinitionKey: 'timetableStarted',
			appealId
		});
		if (inquiryStartTime) {
			addNotificationBannerToSession({
				session: request.session,
				bannerDefinitionKey: 'inquirySetUp',
				appealId
			});
		}

		return response.redirect(`/appeals-service/appeal-details/${appealId}`);
	} catch (error) {
		logger.error(
			error,
			error instanceof Error
				? error.message
				: 'Something went wrong when posting the check details and start case page'
		);

		return response.status(500).render('app/500.njk');
	}
};
