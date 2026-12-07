import logger from '#lib/logger.js';
import { addNotificationBannerToSession } from '#lib/session-utilities.js';
import { getOriginPathname, isInternalUrl } from '#lib/url-utilities.js';
import { changeEnvironmentalPermittingTypePage } from './environmental-permitting-type.mapper.js';
import { changeEnvironmentalPermittingType } from './environmental-permitting-type.service.js';
import { fieldNameEnvironmentalPermittingType } from './environmental-permitting-type.validators.js';

/**
 * @param {import('@pins/express/types/express.js').Request} request
 * @param {import('@pins/express/types/express.js').RenderedResponse<any, any, Number>} response
 */
export const getChangeEnvironmentalPermittingType = async (request, response) => {
	return renderChangeEnvironmentalPermittingType(request, response);
};

/**
 * @param {import('@pins/express/types/express.js').Request} request
 * @param {import('@pins/express/types/express.js').RenderedResponse<any, any, Number>} response
 */
const renderChangeEnvironmentalPermittingType = async (request, response) => {
	try {
		const { errors } = request;
		const currentUrl = request.originalUrl;
		const origin = currentUrl.split('/').slice(0, -2).join('/');
		const appealDetails = request.currentAppeal;

		const selectedValue = errors
			? request.body?.[fieldNameEnvironmentalPermittingType]
			: (appealDetails.environmentalPermitSubtypes ?? undefined);

		const mappedPageContents = changeEnvironmentalPermittingTypePage(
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
export const postChangeEnvironmentalPermittingType = async (request, response) => {
	if (request.errors) {
		return renderChangeEnvironmentalPermittingType(request, response);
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
		const selectedEnvironmentalPermittingType = request.body[fieldNameEnvironmentalPermittingType];

		await changeEnvironmentalPermittingType(
			request.apiClient,
			appealId,
			selectedEnvironmentalPermittingType
		);

		addNotificationBannerToSession({
			session: request.session,
			bannerDefinitionKey: 'environmentalPermittingTypeUpdated',
			appealId
		});

		return response.redirect(origin);
	} catch (error) {
		logger.error(error);
	}

	return response.status(500).render('app/500.njk');
};
