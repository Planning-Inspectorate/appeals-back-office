import logger from '#lib/logger.js';
import { addNotificationBannerToSession } from '#lib/session-utilities.js';
import { isGenericAppealType } from '@pins/appeals/utils/appeal-type-checks.js';
import { changeStatusPage, checkChangeStatusPage } from './change-status.mapper.js';
import { updateAppealStatus } from './change-status.service.js';

/**
 * @param {import('#appeals/appeal-details/appeal-details.types.js').WebAppeal | undefined} currentAppeal
 * @returns {boolean}
 */
const canManuallyChangeStatus = (currentAppeal) =>
	Boolean(
		currentAppeal && isGenericAppealType(currentAppeal.appealType) && currentAppeal.startedAt
	);

/**
 * @param {any} session
 * @param {number} appealId
 * @returns {string | undefined}
 */
const getSessionSelectedStatus = (session, appealId) =>
	session?.changeCaseStatus?.appealId === appealId ? session.changeCaseStatus.status : undefined;

/** @type {import('@pins/express').RequestHandler<Response>} */
export const getChangeStatus = async (request, response) => {
	const { currentAppeal, session } = request;

	if (!canManuallyChangeStatus(currentAppeal)) {
		return response.status(404).render('app/404.njk');
	}

	const backLinkUrl = `/appeals-service/appeal-details/${currentAppeal.appealId}`;
	const selectedStatus = getSessionSelectedStatus(session, currentAppeal.appealId);
	const pageContent = changeStatusPage(currentAppeal, backLinkUrl, selectedStatus, undefined);

	return response.render('patterns/change-page.pattern.njk', {
		pageContent,
		errors: request.errors
	});
};

/** @type {import('@pins/express').RequestHandler<Response>} */
export const postChangeStatus = async (request, response) => {
	const {
		currentAppeal,
		body: { status },
		errors,
		session
	} = request;

	if (!canManuallyChangeStatus(currentAppeal)) {
		return response.status(404).render('app/404.njk');
	}

	const backLinkUrl = `/appeals-service/appeal-details/${currentAppeal.appealId}`;

	if (errors) {
		const pageContent = changeStatusPage(currentAppeal, backLinkUrl, status, errors['status']?.msg);
		return response.render('patterns/change-page.pattern.njk', {
			pageContent,
			errors
		});
	}

	session.changeCaseStatus = {
		appealId: currentAppeal.appealId,
		status
	};

	return response.redirect(
		`/appeals-service/appeal-details/${currentAppeal.appealId}/change-status/check`
	);
};

/** @type {import('@pins/express').RequestHandler<Response>} */
export const getCheckChangeStatus = async (request, response) => {
	const { currentAppeal, session } = request;

	if (!canManuallyChangeStatus(currentAppeal)) {
		return response.status(404).render('app/404.njk');
	}

	const selectedStatus = getSessionSelectedStatus(session, currentAppeal.appealId);
	const changeStatusUrl = `/appeals-service/appeal-details/${currentAppeal.appealId}/change-status`;

	if (!selectedStatus) {
		return response.redirect(changeStatusUrl);
	}

	const pageContent = checkChangeStatusPage(currentAppeal, selectedStatus, changeStatusUrl);

	return response.status(200).render('patterns/check-and-confirm-page.pattern.njk', {
		pageContent
	});
};

/** @type {import('@pins/express').RequestHandler<Response>} */
export const postCheckChangeStatus = async (request, response) => {
	const { currentAppeal, apiClient, session } = request;

	if (!canManuallyChangeStatus(currentAppeal)) {
		return response.status(404).render('app/404.njk');
	}

	const selectedStatus = getSessionSelectedStatus(session, currentAppeal.appealId);
	const changeStatusUrl = `/appeals-service/appeal-details/${currentAppeal.appealId}/change-status`;
	const appealDetailsUrl = `/appeals-service/appeal-details/${currentAppeal.appealId}`;

	if (!selectedStatus) {
		return response.redirect(changeStatusUrl);
	}

	try {
		await updateAppealStatus(apiClient, currentAppeal.appealId, selectedStatus);

		delete session.changeCaseStatus;

		addNotificationBannerToSession({
			session,
			bannerDefinitionKey: 'appealStatusUpdated',
			appealId: currentAppeal.appealId
		});

		return response.redirect(appealDetailsUrl);
	} catch (error) {
		logger.error(error);
		const pageContent = checkChangeStatusPage(currentAppeal, selectedStatus, changeStatusUrl);
		return response.status(500).render('patterns/check-and-confirm-page.pattern.njk', {
			pageContent,
			errors: { status: { msg: 'Failed to update case status' } }
		});
	}
};
