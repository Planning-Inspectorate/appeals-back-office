import logger from '#lib/logger.js';
import { areIdParamsValid } from '#lib/validators/id-param.validator.js';
import { isGenericAppealType } from '@pins/appeals/utils/appeal-type-checks.js';
import {
	getInterestedPartyComment,
	getInterestedPartyComments
} from './interested-party-comments.service.js';

/**
 * @type {import('express').RequestHandler}
 * @returns {Promise<void>}
 * */
export const validateComment = async (req, res, next) => {
	const { appealId, commentId } = req.params;

	if (isGenericAppealType(req.currentAppeal.appealType)) {
		return res.status(404).render('app/404.njk');
	}
	if (!areIdParamsValid(appealId, commentId)) {
		return res.status(400).render('app/400.njk');
	}

	try {
		const representation = await getInterestedPartyComment(req.apiClient, appealId, commentId);
		if (!representation || representation.representationType !== 'comment') {
			return res.status(404).render('app/404.njk');
		}

		req.currentRepresentation = representation;

		next();
	} catch (/** @type {any} */ error) {
		switch (error?.response?.statusCode) {
			case 404:
				return res.status(404).render('app/404.njk');
			default:
				return res.status(500).render('app/500.njk');
		}
	}
};

/** @type {import('express').RequestHandler} */
export const loadGenericAppealComment = async (req, res, next) => {
	if (!isGenericAppealType(req.currentAppeal.appealType)) {
		return res.status(404).render('app/404.njk');
	}
	res.locals.isGenericIpCommentFolder = true;
	try {
		const { items, itemCount } = await getInterestedPartyComments(
			req.apiClient,
			req.params.appealId,
			'all',
			1,
			2
		);

		if (itemCount > 1) {
			throw new Error('Expected one shared comment representation');
		}

		req.currentRepresentation = items[0];
		return next();
	} catch (error) {
		logger.error(error, 'Failed to load generic appeal representation');
		return res.status(500).render('app/500.njk');
	}
};
