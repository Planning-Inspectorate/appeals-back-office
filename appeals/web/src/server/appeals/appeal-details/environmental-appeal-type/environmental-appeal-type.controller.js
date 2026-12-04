import logger from '#lib/logger.js';
import { addNotificationBannerToSession } from '#lib/session-utilities.js';
import { getOriginPathname, isInternalUrl } from '#lib/url-utilities.js';
import { changeEnvironmentalAppealTypePage } from './environmental-appeal-type.mapper.js';
import { changeEnvironmentalAppealType } from './environmental-appeal-type.service.js';
import { fieldNameEnvironmentalAppealType } from './environmental-appeal-type.validators.js';

/**
 * @param {import('@pins/express/types/express.js').Request} request
 * @param {import('@pins/express/types/express.js').RenderedResponse<any, any, Number>} response
 */
export const getChangeEnvironmentalAppealType = async (request, response) => {
	return renderChangeEnvironmentalAppealType(request, response);
};

/**
 * @param {import('@pins/express/types/express.js').Request} request
 * @param {import('@pins/express/types/express.js').RenderedResponse<any, any, Number>} response
 */
const renderChangeEnvironmentalAppealType = async (request, response) => {
	try {
		const { errors } = request;
		const currentUrl = request.originalUrl;
		const origin = currentUrl.split('/').slice(0, -2).join('/');
		const appealDetails = request.currentAppeal;

		const selectedValue = errors
			? request.body?.[fieldNameEnvironmentalAppealType]
			: (appealDetails.caseSubType ?? undefined);

		const mappedPageContents = changeEnvironmentalAppealTypePage(
			appealDetails,
			selectedValue,
			origin,
			errors
		);

		return response.status(errors ? 400 : 200).render('patterns/change-page.pattern.njk', {
			pageContent: mappedPageContents,
			errors
		});
	} catch (error) {
		logger.error(error);
		return response.status(500).render('app/500.njk');
	}
};

/**
 * @param {import('@pins/express/types/express.js').Request} request
 * @param {import('@pins/express/types/express.js').RenderedResponse<any, any, Number>} response
 */
export const postChangeEnvironmentalAppealType = async (request, response) => {
	if (request.errors) {
		return renderChangeEnvironmentalAppealType(request, response);
	}

	const {
		params: { appealId }
	} = request;

	const currentUrl = getOriginPathname(request);
	const origin = currentUrl.split('/').slice(0, -2).join('/');

	if (!isInternalUrl(origin, request)) {
		return response.status(400).render('errorPageTemplate', {
			message: 'Invalid redirection attempt detected.'
		});
	}

	try {
		const selectedEnvironmentalAppealType = request.body[fieldNameEnvironmentalAppealType];

		await changeEnvironmentalAppealType(
			request.apiClient,
			appealId,
			selectedEnvironmentalAppealType
		);

		addNotificationBannerToSession({
			session: request.session,
			bannerDefinitionKey: 'environmentalAppealTypeUpdated',
			appealId
		});

		return response.redirect(origin);
	} catch (error) {
		logger.error(error);
	}

	return response.status(500).render('app/500.njk');
};
