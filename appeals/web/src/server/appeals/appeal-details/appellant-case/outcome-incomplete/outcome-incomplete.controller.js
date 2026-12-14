import { isChangeToPart2Flow } from '#appeals/appeal-details/change-procedure-type/change-procedure-type.utils.js';
import { getTeamFromAppealId } from '#appeals/appeal-details/update-case-team/update-case-team.service.js';
import { addressToString } from '#lib/address-formatter.js';
import { generateNotifyPreview } from '#lib/api/notify-preview.api.js';
import { ensureArray } from '#lib/array-utilities.js';
import {
	calculateIncompleteDueDate,
	dateISOStringToDayMonthYearHourMinute,
	dayMonthYearHourMinuteToDisplayDate,
	getTodaysISOString
} from '#lib/dates.js';
import logger from '#lib/logger.js';
import { objectContainsAllKeys } from '#lib/object-utilities.js';
import { addNotificationBannerToSession } from '#lib/session-utilities.js';
import { getBackLinkUrlFromQuery } from '#lib/url-utilities.js';
import { getNotValidReasonsTextFromRequestBody } from '#lib/validation-outcome-reasons-formatter.js';
import { APPEAL_TYPE } from '@pins/appeals/constants/common.js';
import { isAnyEnforcementAppealType } from '@pins/appeals/utils/appeal-type-checks.js';
import formatDate from '@pins/appeals/utils/date-formatter.js';
import { add, isAfter, parseISO } from 'date-fns';
import * as appellantCaseService from '../../appellant-case/appellant-case.service.js';
import {
	mapInvalidOrIncompleteReasonOptionsToCheckboxItemParameters,
	updateDueDatePage
} from '../appellant-case.mapper.js';
import {
	checkDetailsAndMarkEnforcementAsIncomplete,
	enforcementMissingDocumentsPage,
	groundsFactsCheckPage,
	mapIncompleteReasonPage,
	updateFeeReceiptDueDatePage
} from './outcome-incomplete.mapper.js';
import * as outcomeIncompleteService from './outcome-incomplete.service.js';
import {
	getAppellantCaseEnforcementGroundsMismatch,
	getAppellantCaseEnforcementMissingDocuments,
	getFilteredReasons,
	setReviewOutcomeForEnforcementNoticeAppellantCase
} from './outcome-incomplete.service.js';

/**
 *
 * @param {import('@pins/express/types/express.js').Request} request
 * @param {import('@pins/express/types/express.js').RenderedResponse<any, any, Number>} response
 */
const renderIncompleteReason = async (request, response) => {
	const {
		errors,
		body,
		currentAppeal: { appealId, appealReference, appellantCaseId, appealType }
	} = request;

	if (appellantCaseId === null || appellantCaseId === undefined) {
		return response.status(404).render('app/404.njk');
	}

	if (
		request.session.webAppellantCaseReviewOutcome &&
		request.session.webAppellantCaseReviewOutcome.appealId !== appealId
	) {
		delete request.session.webAppellantCaseReviewOutcome;
	}

	const [appellantCaseResponse, incompleteReasonOptions] = await Promise.all([
		appellantCaseService
			.getAppellantCaseFromAppealId(request.apiClient, appealId, appellantCaseId)
			.catch((/** @type {any} */ error) => logger.error(error)),
		appellantCaseService.getAppellantCaseNotValidReasonOptionsForOutcome(
			request.apiClient,
			'incomplete'
		)
	]);

	if (!appellantCaseResponse) {
		return response.status(404).render('app/404.njk');
	}

	const { webAppellantCaseReviewOutcome } = request.session;

	if (incompleteReasonOptions) {
		const filteredReasons = getFilteredReasons(
			incompleteReasonOptions,
			appealType,
			appellantCaseResponse
		);
		const mappedIncompleteReasonOptions =
			mapInvalidOrIncompleteReasonOptionsToCheckboxItemParameters(
				'incomplete',
				filteredReasons,
				body,
				webAppellantCaseReviewOutcome,
				appellantCaseResponse.validation,
				errors
			);

		const pageContent = mapIncompleteReasonPage(
			appealId,
			appealReference,
			appealType,
			mappedIncompleteReasonOptions,
			errors ? errors['incompleteReason']?.msg : undefined
		);

		return response.status(200).render('patterns/display-page.pattern.njk', {
			pageContent,
			errors
		});
	}

	return response.status(500).render('app/500.njk');
};

/**
 *
 * @param {import('@pins/express/types/express.js').Request} request
 * @param {import('@pins/express/types/express.js').RenderedResponse<any, any, Number>} response
 */
const renderUpdateDueDate = async (request, response) => {
	const { body, currentAppeal, errors } = request;
	let dueDateDay, dueDateMonth, dueDateYear;
	if (
		request.session?.webAppellantCaseReviewOutcome?.updatedDueDate ||
		request.session?.updatedDueDate
	) {
		dueDateDay =
			request.session?.webAppellantCaseReviewOutcome?.updatedDueDate.day ||
			request.session?.updatedDueDate.day;
		dueDateMonth =
			request.session?.webAppellantCaseReviewOutcome?.updatedDueDate.month ||
			request.session?.updatedDueDate.month;
		dueDateYear =
			request.session?.webAppellantCaseReviewOutcome?.updatedDueDate.year ||
			request.session?.updatedDueDate.year;
	} else {
		const appellantCase = await appellantCaseService
			.getAppellantCaseFromAppealId(
				request.apiClient,
				currentAppeal.appealId,
				currentAppeal.appellantCaseId
			)
			.catch((/** @type {any} */ error) => logger.error(error));

		if (appellantCase?.applicationDecisionDate) {
			const defaultDueDate = calculateIncompleteDueDate(
				appellantCase.applicationDecisionDate,
				currentAppeal.appealType
			);

			if (defaultDueDate && isAfter(defaultDueDate, parseISO(getTodaysISOString()))) {
				const processedDueDate = dateISOStringToDayMonthYearHourMinute(
					defaultDueDate.toISOString()
				);

				dueDateDay = processedDueDate.day;
				dueDateMonth = processedDueDate.month;
				dueDateYear = processedDueDate.year;
			}
		}

		if (
			currentAppeal.appealType === APPEAL_TYPE.ENFORCEMENT_NOTICE &&
			(!dueDateDay || !dueDateMonth || !dueDateYear)
		) {
			const dueDate = add(new Date(), { days: 7 });
			dueDateDay = dueDate.getDate();
			dueDateMonth = dueDate.getMonth() + 1;
			dueDateYear = dueDate.getFullYear();
		}
	}
	if (objectContainsAllKeys(body, ['due-date-day', 'due-date-month', 'due-date-year'])) {
		dueDateDay = request.body['due-date-day'];
		dueDateMonth = request.body['due-date-month'];
		dueDateYear = request.body['due-date-year'];
	}
	const queryBackLink = getBackLinkUrlFromQuery(request);
	let backLinkUrl =
		request.query.backToProcedureSelection === 'true' && isChangeToPart2Flow(request)
			? `/appeals-service/appeal-details/${currentAppeal.appealId}/appellant-case/change-to-part-2/change-selected-procedure-type`
			: (queryBackLink ??
				`/appeals-service/appeal-details/${currentAppeal.appealId}/appellant-case/incomplete/`);

	if (isAnyEnforcementAppealType(currentAppeal.appealType)) {
		if (
			request.session.webAppellantCaseReviewOutcome?.missingDocuments &&
			request.session.webAppellantCaseReviewOutcome?.feeReceiptDueDate
		) {
			backLinkUrl = `/appeals-service/appeal-details/${currentAppeal.appealId}/appellant-case/incomplete/receipt-due-date`;
		} else if (request.session.webAppellantCaseReviewOutcome?.groundsFacts) {
			backLinkUrl = `/appeals-service/appeal-details/${currentAppeal.appealId}/appellant-case/incomplete/grounds-facts-check`;
		} else if (request.session.webAppellantCaseReviewOutcome?.missingDocuments) {
			backLinkUrl = `/appeals-service/appeal-details/${currentAppeal.appealId}/appellant-case/incomplete/missing-documents`;
		}
	}
	const mappedPageContent = updateDueDatePage(
		currentAppeal,
		backLinkUrl,
		errors,
		dueDateDay,
		dueDateMonth,
		dueDateYear,
		!!errors,
		isChangeToPart2Flow(request)
	);

	return response.status(200).render('appeals/appeal/update-date.njk', {
		pageContent: mappedPageContent,
		errors
	});
};

/** @type {import('@pins/express').RequestHandler<Response>}  */
export const getIncompleteReason = async (request, response) => {
	renderIncompleteReason(request, response);
};

/** @type {import('@pins/express').RequestHandler<Response>} */
export const postIncompleteReason = async (request, response) => {
	const {
		errors,
		currentAppeal: { appealId, appealType }
	} = request;

	if (errors) {
		return renderIncompleteReason(request, response);
	}
	try {
		/** @type {import('../appellant-case.types.js').AppellantCaseSessionValidationOutcome} */
		request.session.webAppellantCaseReviewOutcome = {
			...request.session.webAppellantCaseReviewOutcome,
			appealId,
			validationOutcome: 'incomplete',
			reasons: request.body.incompleteReason,
			reasonsText: getNotValidReasonsTextFromRequestBody(request.body, 'incompleteReason')
		};

		if (isAnyEnforcementAppealType(appealType)) {
			const incompleteReasons =
				await appellantCaseService.getAppellantCaseNotValidReasonOptionsForOutcome(
					request.apiClient,
					'incomplete'
				);
			const getIncompleteReasonIdByName = (/** @type {string} */ name) =>
				incompleteReasons.find((item) => item.name === name)?.id?.toString();
			const ID_OTHER = getIncompleteReasonIdByName('Other');
			const ID_MISSING_DOCS = getIncompleteReasonIdByName('Missing documents');
			const ID_GROUNDS_MISMATCH = getIncompleteReasonIdByName('Grounds and facts do not match');
			const ID_WAITING_FOR_FEE = getIncompleteReasonIdByName(
				'Waiting for appellant to pay the fee'
			);

			if (!ID_OTHER || !ID_MISSING_DOCS || !ID_GROUNDS_MISMATCH || !ID_WAITING_FOR_FEE) {
				logger.error('Something went wrong when fetching incomplete reasons');
				return response.status(500).render('app/500.njk');
			}

			const selectedIds = Array.isArray(request.body.incompleteReason)
				? request.body.incompleteReason
				: [request.body.incompleteReason];
			const {
				enforcementGroundsMismatchText,
				enforcementNoticeInvalid,
				feeReceiptDueDate,
				missingDocuments,
				missingDocumentsText,
				updatedDueDate
			} = request.session.webAppellantCaseReviewOutcome || {};

			/** @type {import('../appellant-case.types.js').AppellantCaseSessionValidationOutcome} */
			request.session.webAppellantCaseReviewOutcome = {
				...request.session.webAppellantCaseReviewOutcome,
				// Manage session to only keep fields related to selected incomplete reasons
				enforcementNoticeInvalid,
				missingDocuments: selectedIds.includes(ID_MISSING_DOCS) ? missingDocuments : undefined,
				missingDocumentsText: selectedIds.includes(ID_MISSING_DOCS)
					? missingDocumentsText
					: undefined,
				enforcementGroundsMismatchText: selectedIds.includes(ID_GROUNDS_MISMATCH)
					? enforcementGroundsMismatchText
					: undefined,
				updatedDueDate: [ID_OTHER, ID_MISSING_DOCS, ID_GROUNDS_MISMATCH].some((id) =>
					selectedIds.includes(id)
				)
					? updatedDueDate
					: undefined,
				feeReceiptDueDate: selectedIds.includes(ID_WAITING_FOR_FEE) ? feeReceiptDueDate : undefined
			};

			const redirectMap = {
				[ID_OTHER]: 'date',
				[ID_MISSING_DOCS]: 'missing-documents',
				[ID_GROUNDS_MISMATCH]: 'grounds-facts-check',
				[ID_WAITING_FOR_FEE]: 'receipt-due-date'
			};
			const redirectPriority = [ID_MISSING_DOCS, ID_GROUNDS_MISMATCH, ID_WAITING_FOR_FEE, ID_OTHER];
			const redirectId = redirectPriority.find((id) => request.body.incompleteReason.includes(id));

			if (!redirectId) {
				logger.error('Something went wrong when completing appellant case review');
				return response.status(500).render('app/500.njk');
			}

			const redirectRoute = redirectMap[redirectId];
			return response.redirect(
				`/appeals-service/appeal-details/${appealId}/appellant-case/incomplete/${redirectRoute}`
			);
		}
		return response.redirect(
			`/appeals-service/appeal-details/${appealId}/appellant-case/incomplete/date`
		);
	} catch (error) {
		logger.error(
			error,
			error instanceof Error
				? error.message
				: 'Something went wrong when completing appellant case review'
		);

		return response.status(500).render('app/500.njk');
	}
};

/** @type {import('@pins/express').RequestHandler<Response>}  */
export const getUpdateDueDate = async (request, response) => {
	renderUpdateDueDate(request, response);
};

/** @type {import('@pins/express').RequestHandler<Response>} */
export const postUpdateDueDate = async (request, response) => {
	if (
		!objectContainsAllKeys(request.session, 'webAppellantCaseReviewOutcome') &&
		!isChangeToPart2Flow(request)
	) {
		return response.status(500).render('app/500.njk');
	}
	const {
		body,
		currentAppeal: { appealId, appealType }
	} = request;

	if (!objectContainsAllKeys(body, ['due-date-day', 'due-date-month', 'due-date-year'])) {
		return response.status(500).render('app/500.njk');
	}

	if (request.errors) {
		return renderUpdateDueDate(request, response);
	}

	try {
		const updatedDueDateDay = parseInt(body['due-date-day'], 10);
		const updatedDueDateMonth = parseInt(body['due-date-month'], 10);
		const updatedDueDateYear = parseInt(body['due-date-year'], 10);

		if (
			Number.isNaN(updatedDueDateDay) ||
			Number.isNaN(updatedDueDateMonth) ||
			Number.isNaN(updatedDueDateYear)
		) {
			return response.status(500).render('app/500.njk');
		}
		if (isChangeToPart2Flow(request)) {
			request.session.updatedDueDate = {
				day: updatedDueDateDay,
				month: updatedDueDateMonth,
				year: updatedDueDateYear
			};
		} else {
			request.session.webAppellantCaseReviewOutcome.updatedDueDate = {
				day: updatedDueDateDay,
				month: updatedDueDateMonth,
				year: updatedDueDateYear
			};
		}

		if (isAnyEnforcementAppealType(appealType)) {
			return response.redirect(
				`/appeals-service/appeal-details/${appealId}/appellant-case/incomplete/check-details-and-mark-enforcement-as-incomplete`
			);
		}

		if (isChangeToPart2Flow(request)) {
			addNotificationBannerToSession({
				session: request.session,
				html: `<h1 class="govuk-notification-banner__heading govuk-body-l govuk-!-font-weight-bold govuk-!-margin-bottom-0">Change procedure - awaiting documents</h1></br><a class="govuk-notification-banner__link" href="/appeals-service/appeal-details/${appealId}/appellant-case/" data-cy="refresh-page" >Documents received complete validation</a>`,
				bannerDefinitionKey: 'procedureTypeChangedAwaitingDocuments',
				appealId
			});
			return response.redirect(
				`/appeals-service/appeal-details/${appealId}/appellant-case/change-to-part-2/check-your-answers`
			);
		}
		return response.redirect(
			`/appeals-service/appeal-details/${appealId}/appellant-case/check-your-answers`
		);
	} catch (error) {
		logger.error(
			error,
			error instanceof Error
				? error.message
				: 'Something went wrong when completing appellant case review'
		);

		return response.status(500).render('app/500.njk');
	}
};

/**
 *
 * @param {import('@pins/express/types/express.js').Request} request
 * @param {import('@pins/express/types/express.js').RenderedResponse<any, any, Number>} response
 * @param {import('@pins/express').ValidationErrors} [apiErrors]
 */
export const renderMissingDocumentsPage = async (request, response, apiErrors) => {
	const { errors = apiErrors, body, currentAppeal, session } = request;

	if (typeof currentAppeal?.appellantCaseId !== 'number') {
		return response.status(404).render('app/404.njk');
	}

	const missingDocumentOptions = await getAppellantCaseEnforcementMissingDocuments(
		request.apiClient
	);
	if (missingDocumentOptions) {
		const pageContent = enforcementMissingDocumentsPage(
			currentAppeal.appealId,
			currentAppeal.appealReference,
			// @ts-ignore
			missingDocumentOptions.map((option) => {
				if (errors) {
					const selected = body.missingDocuments?.includes(option.id.toString()) ?? false;
					return {
						...option,
						selected,
						text: (selected && body[`missingDocuments-${option.id}`]) ?? ''
					};
				}
				const missingDocumentsSession = Array.isArray(
					session?.webAppellantCaseReviewOutcome?.missingDocuments
				)
					? session?.webAppellantCaseReviewOutcome?.missingDocuments
					: [session?.webAppellantCaseReviewOutcome?.missingDocuments];
				const missingDocument = missingDocumentsSession.find(
					(/** @type {{missingDocument:string}} */ missingDocument) => {
						const id = Number(missingDocument);
						const optionId = option.id;
						return id === optionId;
					}
				);
				const selected = missingDocument ?? false;
				return {
					...option,
					selected,
					text:
						(selected &&
							session?.webAppellantCaseReviewOutcome?.missingDocumentsText[missingDocument]) ??
						''
				};
			}),
			errors
		);

		return response.status(200).render('patterns/display-page.pattern.njk', {
			pageContent,
			errors
		});
	}

	return response.status(500).render('app/500.njk');
};

/** @type {import('@pins/express').RequestHandler<Response>}  */
export const getMissingDocuments = async (request, response) => {
	renderMissingDocumentsPage(request, response);
};

/** @type {import('@pins/express').RequestHandler<Response>}  */
export const postMissingDocuments = async (request, response) => {
	const {
		currentAppeal: { appealId },
		body,
		errors,
		session
	} = request;

	/** @type {import('../appellant-case.types.js').AppellantCaseSessionValidationOutcome} */
	session.webAppellantCaseReviewOutcome = {
		...session.webAppellantCaseReviewOutcome,
		missingDocuments: body.missingDocuments,
		missingDocumentsText: body.missingDocuments
			? getNotValidReasonsTextFromRequestBody(request.body, 'missingDocuments')
			: undefined
	};

	if (errors) {
		return renderMissingDocumentsPage(request, response);
	}

	const redirectMap = {
		13: 'grounds-facts-check',
		14: 'receipt-due-date'
	};
	const reasons = session.webAppellantCaseReviewOutcome.reasons;
	const reasonsArray = Array.isArray(reasons) ? reasons : [reasons];
	const redirectId = reasonsArray.find((/** @type { string } */ reason) => reason in redirectMap);
	if (redirectId) {
		return response.redirect(
			// @ts-ignore
			`/appeals-service/appeal-details/${appealId}/appellant-case/incomplete/${redirectMap[redirectId]}`
		);
	}

	return response.redirect(
		`/appeals-service/appeal-details/${appealId}/appellant-case/incomplete/date`
	);
};

/**
 *
 * @param {import('@pins/express/types/express.js').Request} request
 * @param {import('@pins/express/types/express.js').RenderedResponse<any, any, Number>} response
 */
const renderReceiptFeeDueDate = async (request, response) => {
	const { body, currentAppeal, errors } = request;
	let dueDateDay, dueDateMonth, dueDateYear;

	if (request.session.webAppellantCaseReviewOutcome?.feeReceiptDueDate) {
		dueDateDay = request.session.webAppellantCaseReviewOutcome.feeReceiptDueDate.day;
		dueDateMonth = request.session.webAppellantCaseReviewOutcome.feeReceiptDueDate.month;
		dueDateYear = request.session.webAppellantCaseReviewOutcome.feeReceiptDueDate.year;
	}

	if (objectContainsAllKeys(body, ['due-date-day', 'due-date-month', 'due-date-year'])) {
		dueDateDay = request.body['due-date-day'];
		dueDateMonth = request.body['due-date-month'];
		dueDateYear = request.body['due-date-year'];
	}

	if (!dueDateDay && !dueDateMonth && !dueDateYear) {
		const dueDate = currentAppeal.enforcementNotice?.appellantCase?.groundAFeeDueDate
			? new Date(currentAppeal.enforcementNotice.appellantCase.groundAFeeDueDate)
			: add(new Date(), { days: 14 });
		dueDateDay = dueDate.getDate();
		dueDateMonth = dueDate.getMonth() + 1;
		dueDateYear = dueDate.getFullYear();
	}

	const backLinkUrl = request.session.webAppellantCaseReviewOutcome?.groundsFacts
		? `/appeals-service/appeal-details/${currentAppeal.appealId}/appellant-case/incomplete/grounds-facts-check`
		: request.session.webAppellantCaseReviewOutcome?.missingDocuments?.length
			? `/appeals-service/appeal-details/${currentAppeal.appealId}/appellant-case/incomplete/missing-documents`
			: `/appeals-service/appeal-details/${currentAppeal.appealId}/appellant-case/incomplete/`;

	const mappedPageContent = updateFeeReceiptDueDatePage(
		currentAppeal,
		backLinkUrl,
		errors,
		dueDateDay,
		dueDateMonth,
		dueDateYear
	);

	return response.status(200).render('appeals/appeal/update-date.njk', {
		pageContent: mappedPageContent,
		errors
	});
};

/** @type {import('@pins/express').RequestHandler<Response>}  */
export const getRecieptDueDate = async (request, response) => {
	return renderReceiptFeeDueDate(request, response);
};

/** @type {import('@pins/express').RequestHandler<Response>} */
export const postReceiptDueDate = async (request, response) => {
	if (!objectContainsAllKeys(request.session, 'webAppellantCaseReviewOutcome')) {
		return response.status(500).render('app/500.njk');
	}

	const {
		body,
		currentAppeal: { appealId }
	} = request;

	if (
		!objectContainsAllKeys(body, [
			'fee-receipt-due-date-day',
			'fee-receipt-due-date-month',
			'fee-receipt-due-date-year'
		])
	) {
		return response.status(500).render('app/500.njk');
	}

	if (request.errors) {
		return renderReceiptFeeDueDate(request, response);
	}

	try {
		const feeReceiptDueDateDay = parseInt(body['fee-receipt-due-date-day'], 10);
		const feeReceiptDueDateMonth = parseInt(body['fee-receipt-due-date-month'], 10);
		const feeReceiptDueDateYear = parseInt(body['fee-receipt-due-date-year'], 10);

		if (
			Number.isNaN(feeReceiptDueDateDay) ||
			Number.isNaN(feeReceiptDueDateMonth) ||
			Number.isNaN(feeReceiptDueDateYear)
		) {
			return response.status(500).render('app/500.njk');
		}

		request.session.webAppellantCaseReviewOutcome.feeReceiptDueDate = {
			day: feeReceiptDueDateDay,
			month: feeReceiptDueDateMonth,
			year: feeReceiptDueDateYear
		};

		const reasons = request.session.webAppellantCaseReviewOutcome.reasons;
		const reasonsArray = Array.isArray(reasons) ? reasons : [reasons];
		if (reasonsArray.some((/** @type { string } */ reason) => ['12', '13'].includes(reason))) {
			return response.redirect(
				`/appeals-service/appeal-details/${appealId}/appellant-case/incomplete/date`
			);
		}
		return response.redirect(
			`/appeals-service/appeal-details/${appealId}/appellant-case/incomplete/check-details-and-mark-enforcement-as-incomplete`
		);
	} catch (error) {
		logger.error(
			error,
			error instanceof Error
				? error.message
				: 'Something went wrong when completing appellant case review'
		);

		return response.status(500).render('app/500.njk');
	}
};

/** @type {import('@pins/express').RequestHandler<Response>}  */
export const getCheckDetailsAndMarkEnforcementAsIncomplete = async (request, response) => {
	return renderCheckDetailsAndMarkEnforcementAsIncomplete(request, response);
};

/**
 * @param {{ reasonSelected: number, reasonText?: string[] | undefined }[] | undefined} invalidReasons
 * @returns {Record<string, string> | undefined}
 */
const mapEnforcementIncompleteInvalidReasonsForNotifyPreview = (invalidReasons) => {
	return invalidReasons?.reduce(
		(acc, reason) => ({
			...acc,
			[`reason_${reason.reasonSelected}`]: reason.reasonText || ''
		}),
		{}
	);
};

/**
 *
 * @param {import('@pins/express/types/express.js').Request} request
 * @param {import('@pins/express/types/express.js').RenderedResponse<any, any, Number>} response
 */
const renderCheckDetailsAndMarkEnforcementAsIncomplete = async (request, response) => {
	try {
		const { apiClient, currentAppeal, session } = request;

		if (!objectContainsAllKeys(session, 'webAppellantCaseReviewOutcome')) {
			return response.status(500).render('app/500.njk');
		}

		const outcome = session?.webAppellantCaseReviewOutcome;

		const isIncomplete = outcome?.validationOutcome === 'incomplete';

		const tasks = {
			enforcementOptions:
				appellantCaseService.getAppellantCaseEnforcementInvalidReasonOptions(apiClient),
			incompleteOptions: isIncomplete
				? appellantCaseService.getAppellantCaseNotValidReasonOptionsForOutcome(
						apiClient,
						'incomplete'
					)
				: Promise.resolve([]),
			missingDocs: isIncomplete
				? outcomeIncompleteService.getAppellantCaseEnforcementMissingDocuments(apiClient)
				: Promise.resolve([])
		};

		const results = await Promise.all(Object.values(tasks));
		const [enforcementInvalidReasonOptions, incompleteReasonOptions, missingDocuments] = results;

		if (!enforcementInvalidReasonOptions) {
			throw new Error('error retrieving invalid enforcement reason options');
		}

		if (currentAppeal.appealType === APPEAL_TYPE.ENFORCEMENT_NOTICE) {
			const isEnforcementInvalid = outcome.enforcementNoticeInvalid === 'yes';

			const { email: assignedTeamEmail } = await getTeamFromAppealId(
				apiClient,
				currentAppeal.appealId
			);

			const outcomeMissingDocuments = outcome?.missingDocuments?.length
				? ensureArray(outcome.missingDocuments).map((id) => {
						const documentId = Number(id);
						// @ts-ignore
						const missingDocument = missingDocuments.find((document) => document.id === documentId);
						const text = outcome.missingDocumentsText?.[documentId] || '';
						return text ? `${missingDocument?.name}: ${text}` : missingDocument?.name;
					})
				: [];

			const personalisationEnforcementValid = {
				missing_documents: outcomeMissingDocuments,
				fee_due_date: outcome?.feeReceiptDueDate
					? dayMonthYearHourMinuteToDisplayDate(outcome?.feeReceiptDueDate)
					: '',
				grounds_and_facts: outcome?.enforcementGroundsMismatchText?.length
					? // @ts-ignore
						outcome.enforcementGroundsMismatchText.map((ground) => {
							return `Ground (${ground.name}): ${ground.text?.[0] || ''}`;
						})
					: [],
				local_planning_authority: currentAppeal.localPlanningDepartment ?? '',
				other_info: outcome?.reasonsText ? Object.values(outcome?.reasonsText) : [],
				due_date: outcome?.updatedDueDate
					? dayMonthYearHourMinuteToDisplayDate(outcome?.updatedDueDate)
					: '',
				appeal_grounds: []
			};

			const personalisationEnforcementInvalid = {
				...mapEnforcementIncompleteInvalidReasonsForNotifyPreview(
					session.webAppellantCaseReviewOutcome?.enforcementNoticeReason
				),
				other_info: session.webAppellantCaseReviewOutcome?.otherInformationDetails || '',
				due_date: formatDate(new Date(add(new Date(), { days: 7 })), false)
			};

			const personalisation = {
				appeal_reference_number: currentAppeal.appealReference,
				lpa_reference: currentAppeal.planningApplicationReference,
				site_address: addressToString(currentAppeal.appealSite),
				team_email_address: assignedTeamEmail,
				enforcement_reference: currentAppeal.enforcementNotice?.appellantCase?.reference || '',
				...(isEnforcementInvalid
					? personalisationEnforcementInvalid
					: personalisationEnforcementValid)
			};

			const appellantTemplate = await generateNotifyPreview(
				apiClient,
				isEnforcementInvalid
					? 'enforcement-notice-incomplete-appellant.content.md'
					: 'enforcement-appeal-incomplete-appellant.content.md',
				personalisation
			);

			const lpaTemplate = await generateNotifyPreview(
				apiClient,
				isEnforcementInvalid
					? 'enforcement-notice-incomplete-lpa.content.md'
					: 'enforcement-appeal-incomplete-lpa.content.md',
				personalisation
			);

			const mappedPageContent = checkDetailsAndMarkEnforcementAsIncomplete(
				currentAppeal,
				enforcementInvalidReasonOptions,
				incompleteReasonOptions,
				missingDocuments,
				session,
				{ appellant: appellantTemplate.renderedHtml, lpa: lpaTemplate.renderedHtml }
			);

			return response.status(200).render('patterns/check-and-confirm-page.pattern.njk', {
				pageContent: mappedPageContent
			});
		}

		const mappedPageContent = checkDetailsAndMarkEnforcementAsIncomplete(
			currentAppeal,
			enforcementInvalidReasonOptions,
			incompleteReasonOptions,
			missingDocuments,
			session
		);

		return response.status(200).render('patterns/check-and-confirm-page.pattern.njk', {
			pageContent: mappedPageContent
		});
	} catch (error) {
		logger.error(
			error,
			error instanceof Error
				? error.message
				: 'Something went wrong when completing enforcement invalid review'
		);

		return response.status(500).render('app/500.njk');
	}
};

/** @type {import('@pins/express').RequestHandler<Response>}  */
export const postCheckDetailsAndMarkEnforcementAsIncomplete = async (request, response) => {
	const { currentAppeal } = request;
	if (!objectContainsAllKeys(request.session, 'webAppellantCaseReviewOutcome')) {
		return response.status(500).render('app/500.njk');
	}

	const { webAppellantCaseReviewOutcome } = request.session;

	try {
		await setReviewOutcomeForEnforcementNoticeAppellantCase(
			request.apiClient,
			currentAppeal.appealId,
			currentAppeal.appellantCaseId,
			{
				...webAppellantCaseReviewOutcome
			}
		);

		addNotificationBannerToSession({
			session: request.session,
			bannerDefinitionKey: 'appellantCaseInvalidOrIncomplete',
			appealId: currentAppeal.appealId,
			text: `Appeal marked as ${webAppellantCaseReviewOutcome.validationOutcome}`
		});

		delete request.session.webAppellantCaseReviewOutcome;

		return response.redirect(`/appeals-service/appeal-details/${currentAppeal.appealId}`);
	} catch (error) {
		logger.error(
			error,
			error instanceof Error
				? error.message
				: 'Something went wrong when completing enforcement invalid review'
		);

		return response.status(500).render('app/500.njk');
	}
};

/**
 * @typedef { import('@pins/appeals.api').Appeals.ReasonOption } ReasonOption
 * @param {import('@pins/express/types/express.js').Request} request
 * @param {import('@pins/express/types/express.js').RenderedResponse<any, any, Number>} response
 */
export const getGroundsFactsCheck = async (request, response) => {
	return renderGroundsFactsCheck(request, response);
};

/**
 * @param {import('@pins/express/types/express.js').Request} request
 * @param {import('@pins/express/types/express.js').RenderedResponse<any, any, Number>} response
 */
const renderGroundsFactsCheck = async (request, response) => {
	try {
		const { body, currentAppeal, errors, session } = request;

		const groundsMismatchFactsList = await getAppellantCaseEnforcementGroundsMismatch(
			request.apiClient
		);

		const filteredGroundsMismatchFactsList =
			currentAppeal.appealType === APPEAL_TYPE.ENFORCEMENT_NOTICE
				? groundsMismatchFactsList.filter((/** @type {{ id: number; }} */ ground) => ground.id <= 7)
				: groundsMismatchFactsList;

		const backLinkUrl = request.session.webAppellantCaseReviewOutcome?.missingDocuments
			? `/appeals-service/appeal-details/${currentAppeal.appealId}/appellant-case/incomplete/missing-documents`
			: `/appeals-service/appeal-details/${currentAppeal.appealId}/appellant-case/incomplete`;

		const mappedPageContents = groundsFactsCheckPage(
			currentAppeal.appealReference,
			// @ts-ignore
			filteredGroundsMismatchFactsList.map((option) => {
				if (errors) {
					const selected = body.groundsFacts?.includes(option.id.toString()) ?? false;
					return {
						...option,
						selected,
						text: (selected && body[`groundsFacts-${option.id}`]) ?? ''
					};
				}
				const groundsFactsSession = Array.isArray(
					session?.webAppellantCaseReviewOutcome?.groundsFacts
				)
					? session?.webAppellantCaseReviewOutcome?.groundsFacts
					: [session?.webAppellantCaseReviewOutcome?.groundsFacts];
				const groundsFacts = groundsFactsSession.find(
					(/** @type {{groundsFacts:string}} */ groundsFacts) => {
						const id = Number(groundsFacts);
						const optionId = option.id;
						return id === optionId;
					}
				);
				const selected = groundsFacts ?? false;
				return {
					...option,
					selected,
					text:
						(selected && session?.webAppellantCaseReviewOutcome?.groundsFactsText[groundsFacts]) ??
						''
				};
			}),
			backLinkUrl,
			errors
		);

		return response.status(200).render('patterns/change-page.pattern.njk', {
			pageContent: mappedPageContents,
			errors
		});
	} catch (error) {
		logger.error(
			error,
			error instanceof Error
				? error.message
				: 'Something went wrong when completing grounds and facts check'
		);

		return response.status(500).render('app/500.njk');
	}
};

/**
 * @param {import('@pins/express/types/express.js').Request} request
 * @param {import('@pins/express/types/express.js').RenderedResponse<any, any, Number>} response
 */
export const postGroundsFactsCheck = async (request, response) => {
	const {
		currentAppeal: { appealId },
		body,
		errors,
		session
	} = request;

	/** @type {import('../appellant-case.types.js').AppellantCaseSessionValidationOutcome} */
	session.webAppellantCaseReviewOutcome = {
		...session.webAppellantCaseReviewOutcome,
		groundsFacts: body.groundsFacts,
		groundsFactsText: body.groundsFacts
			? getNotValidReasonsTextFromRequestBody(request.body, 'groundsFacts')
			: undefined
	};

	if (errors) {
		return renderGroundsFactsCheck(request, response);
	}

	const redirectMap = {
		10: 'date',
		14: 'receipt-due-date'
	};
	const reasons = session.webAppellantCaseReviewOutcome.reasons;
	const reasonsArray = Array.isArray(reasons) ? reasons : [reasons];
	const redirectId = reasonsArray.find((/** @type { string } */ reason) => reason in redirectMap);
	if (redirectId) {
		return response.redirect(
			// @ts-ignore
			`/appeals-service/appeal-details/${appealId}/appellant-case/incomplete/${redirectMap[redirectId]}`
		);
	}

	return response.redirect(
		`/appeals-service/appeal-details/${appealId}/appellant-case/incomplete/date`
	);
};
