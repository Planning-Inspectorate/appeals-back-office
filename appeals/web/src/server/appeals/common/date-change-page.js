import { appealShortReference } from '#lib/appeals-formatter.js';
import {
	dateISOStringToDayMonthYearHourMinute,
	dayMonthYearHourMinuteToISOString,
	getExampleDateHint
} from '#lib/dates.js';
import logger from '#lib/logger.js';
import { dateInput } from '#lib/mappers/index.js';
import { addNotificationBannerToSession } from '#lib/session-utilities.js';
import { getOriginPathname, isInternalUrl } from '#lib/url-utilities.js';
import { createDateInputValidatorChain } from '#lib/validators/date-input.validator.js';
import { asyncHandler } from '@pins/express';
import { Router as createRouter } from 'express';

/**
 * @typedef {object} DateChangePageConfig
 * @property {string} fieldName
 * @property {string} messageFieldNamePrefix
 * @property {string} [constraintMessageFieldNamePrefix]
 * @property {'none' | 'past' | 'pastOrToday' | 'future'} [constraint='none']
 * @property {boolean} [mustBeBusinessDay=false]
 * @property {string} title
 * @property {string | (() => string)} [hint]
 * @property {(req: import('@pins/express/types/express.js').Request) => Promise<string | null | undefined> | string | null | undefined} getExistingDate
 * @property {(req: import('@pins/express/types/express.js').Request, isoDate: string) => Promise<unknown>} saveDate
 * @property {import('express').RequestHandler[]} [postValidationMiddleware]
 * @property {import('#lib/mappers/components/page-components/notification-banners.mapper.js').NotificationBannerDefinitionKey} bannerDefinitionKey
 * @property {string} [bannerText]
 * @property {(req: import('@pins/express/types/express.js').Request) => string} [getRedirectUrl]
 */

/**
 * Creates a standard GET/POST /change Express router for a single GOV.UK date input page.
 * @param {DateChangePageConfig} config
 * @returns {import('express').Router}
 */
export function createDateChangeRouter({
	fieldName,
	messageFieldNamePrefix,
	constraintMessageFieldNamePrefix,
	constraint = 'none',
	mustBeBusinessDay = false,
	title,
	hint = () => `For example, ${getExampleDateHint(3, false)}`,
	getExistingDate,
	saveDate,
	postValidationMiddleware = [],
	bannerDefinitionKey,
	bannerText,
	getRedirectUrl
}) {
	/**
	 * @param {import('@pins/express/types/express.js').Request} request
	 * @param {import('@pins/express/types/express.js').RenderedResponse<any, any, Number>} response
	 */
	const renderDateChangePage = async (request, response) => {
		try {
			const { errors, currentAppeal } = request;
			const origin = request.originalUrl.split('/').slice(0, -2).join('/');
			const backLinkUrl = getRedirectUrl ? getRedirectUrl(request) : origin;

			let day = '';
			let month = '';
			let year = '';

			if (errors) {
				day = request.body?.[`${fieldName}-day`] ?? '';
				month = request.body?.[`${fieldName}-month`] ?? '';
				year = request.body?.[`${fieldName}-year`] ?? '';
			} else {
				const existingISO = await getExistingDate(request);
				if (existingISO) {
					const existingDate = dateISOStringToDayMonthYearHourMinute(existingISO);
					day = String(existingDate.day);
					month = String(existingDate.month);
					year = String(existingDate.year);
				}
			}

			/** @type {PageContent} */
			const pageContent = {
				title,
				backLinkUrl,
				preHeading: `Appeal ${appealShortReference(currentAppeal.appealReference)}`,
				heading: title,
				pageComponents: [
					dateInput({
						name: fieldName,
						id: fieldName,
						namePrefix: fieldName,
						value: { day, month, year },
						hint: typeof hint === 'function' ? hint() : hint,
						errors
					})
				]
			};

			return response.status(errors ? 400 : 200).render('patterns/change-page.pattern.njk', {
				pageContent,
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
	const postDateChangePage = async (request, response) => {
		if (request.errors) {
			return renderDateChangePage(request, response);
		}

		const {
			params: { appealId }
		} = request;

		const currentUrl = getOriginPathname(request);
		const origin = currentUrl.split('/').slice(0, -2).join('/');
		const redirectUrl = getRedirectUrl ? getRedirectUrl(request) : origin;

		if (!isInternalUrl(redirectUrl, request)) {
			return response.status(400).render('errorPageTemplate', {
				message: 'Invalid redirection attempt detected.'
			});
		}

		try {
			const day = parseInt(request.body[`${fieldName}-day`], 10);
			const month = parseInt(request.body[`${fieldName}-month`], 10);
			const year = parseInt(request.body[`${fieldName}-year`], 10);

			if (Number.isNaN(day) || Number.isNaN(month) || Number.isNaN(year)) {
				return response.status(500).render('app/500.njk');
			}

			const isoDate = dayMonthYearHourMinuteToISOString({ day, month, year });

			await saveDate(request, isoDate);

			addNotificationBannerToSession({
				session: request.session,
				bannerDefinitionKey,
				appealId,
				...(bannerText && { text: bannerText })
			});

			return response.redirect(redirectUrl);
		} catch (error) {
			logger.error(error);
		}

		return response.status(500).render('app/500.njk');
	};

	const router = createRouter({ mergeParams: true });

	router
		.route('/change')
		.get(asyncHandler(renderDateChangePage))
		.post(
			...createDateInputValidatorChain({
				fieldNamePrefix: fieldName,
				messageFieldNamePrefix,
				constraintMessageFieldNamePrefix,
				constraint,
				mustBeBusinessDay
			}),
			...postValidationMiddleware,
			asyncHandler(postDateChangePage)
		);

	return router;
}
