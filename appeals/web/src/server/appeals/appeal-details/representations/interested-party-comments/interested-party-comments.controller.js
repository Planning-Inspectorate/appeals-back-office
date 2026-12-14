import { APPEAL_CASE_PRE_STATEMENTS_STATUS } from '#appeals/appeal.constants.js';
import { isStatePassed } from '#lib/appeal-status.js';
import { getSavedBackUrl } from '#lib/middleware/save-back-url.js';
import { addBackLinkQueryToUrl } from '#lib/url-utilities.js';
import { isGenericAppealType } from '@pins/appeals/utils/appeal-type-checks.js';
import { APPEAL_CASE_STATUS } from '@planning-inspectorate/data-model';
import {
	interestedPartyCommentsPage,
	sharedIpCommentsPage
} from './interested-party-comments.mapper.js';
import * as interestedPartyCommentsService from './interested-party-comments.service.js';

/**
 * Pagination parameters for fetching interested party comments - note no pagination UI is implemented yet,
 * so we fetch a large number of comments to display all at once in 1 page
 * @type {{pageNumber: number, pageSize: number}}
 */
const paginationParameters = {
	pageNumber: 1,
	pageSize: 1000
};

/**
 *
 * @param {import('@pins/express/types/express.js').Request} request
 * @param {import('@pins/express/types/express.js').RenderedResponse<any, any, Number>} response
 */
export const handleInterestedPartyComments = (request, response) => {
	const statementsCompleted =
		!APPEAL_CASE_PRE_STATEMENTS_STATUS.includes(request.currentAppeal?.appealStatus) ||
		isStatePassed(request.currentAppeal, APPEAL_CASE_STATUS.STATEMENTS);

	if (isGenericAppealType(request.currentAppeal.appealType)) {
		return response.redirect(`${request.baseUrl}/manage-documents`);
	}
	return (
		statementsCompleted ||
			(request.currentAppeal?.documentationSummary?.ipComments?.counts?.published ?? 0) > 0
			? renderSharedInterestedPartyComments
			: renderInterestedPartyComments
	)(request, response);
};

/**
 *
 * @param {import('@pins/express/types/express.js').Request} request
 * @param {import('@pins/express/types/express.js').RenderedResponse<any, any, Number>} response
 */
export async function renderInterestedPartyComments(request, response) {
	const { errors, currentAppeal, session } = request;

	if (currentAppeal?.appellantCaseId == null) {
		return response.status(404).render('app/404.njk');
	}

	const [awaitingReviewComments, invalidComments, validComments] = await Promise.all([
		interestedPartyCommentsService.getInterestedPartyComments(
			request.apiClient,
			currentAppeal.appealId,
			'awaiting_review',
			paginationParameters.pageNumber,
			paginationParameters.pageSize
		),
		interestedPartyCommentsService.getInterestedPartyComments(
			request.apiClient,
			currentAppeal.appealId,
			'invalid',
			paginationParameters.pageNumber,
			paginationParameters.pageSize
		),
		interestedPartyCommentsService.getInterestedPartyComments(
			request.apiClient,
			currentAppeal.appealId,
			'valid',
			paginationParameters.pageNumber,
			paginationParameters.pageSize
		)
	]);

	const mappedPageContent = await interestedPartyCommentsPage(
		currentAppeal,
		awaitingReviewComments,
		validComments,
		invalidComments,
		session,
		getSavedBackUrl(request, 'manageIpComments'),
		request
	);

	return response.status(200).render('appeals/appeal/interested-party-comments.njk', {
		pageContent: mappedPageContent,
		errors
	});
}

/**
 *
 * @param {import('@pins/express/types/express.js').Request} request
 * @param {import('@pins/express/types/express.js').RenderedResponse<any, any, Number>} response
 */
export async function renderSharedInterestedPartyComments(request, response) {
	const { errors, currentAppeal } = request;

	const comments = await interestedPartyCommentsService.getInterestedPartyComments(
		request.apiClient,
		currentAppeal.appealId,
		'published',
		paginationParameters.pageNumber,
		paginationParameters.pageSize
	);

	const addInterestedPartCommentsLink = addBackLinkQueryToUrl(
		request,
		`/appeals-service/appeal-details/${currentAppeal.appealId}/interested-party-comments/add`
	);
	const pageContent = sharedIpCommentsPage(
		currentAppeal,
		comments.items,
		addInterestedPartCommentsLink,
		request.session,
		getSavedBackUrl(request, 'manageIpComments')
	);

	return response.status(200).render('patterns/display-page.pattern.njk', {
		errors,
		pageContent
	});
}
