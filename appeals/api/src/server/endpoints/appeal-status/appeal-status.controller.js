import appealStatusRepository from '#repositories/appeal-status.repository.js';
import { isLinkedAppeal } from '#utils/is-linked-appeal.js';
import { rollBackAppealStatusToValidation as rollBackToValidation } from './appeal-status.service.js';

/** @typedef {import('express').Request} Request */
/** @typedef {import('express').Response} Response */

/**
 * @param {Request} req
 * @param {Response} res
 * @returns {Promise<Response|undefined>}
 */
export const rollBackAppealStatus = async (req, res) => {
	const { appealId } = req.params;
	const { status } = req.body;

	try {
		const appealStatus = await appealStatusRepository.rollBackAppealStatusTo(
			Number(appealId),
			status
		);
		return res.status(200).json(appealStatus);
	} catch (error) {
		if (error instanceof Error) {
			return res.status(400).json({ error: error.message });
		}
		return res.status(500).json({ error: 'Failed to roll back appeal status' });
	}
};

/**
 * @param {Request} req
 * @param {Response} res
 * @returns {Promise<Response|undefined>}
 */
export const rollBackAppealStatusToValidation = async (req, res) => {
	const { appealId } = req.params;
	const parsedAppealId = Number(appealId);
	const isLinked = isLinkedAppeal(req.appeal);
	try {
		const appealStatusRollBack = await rollBackToValidation(
			parsedAppealId,
			req.appeal.appealStatus,
			isLinked
		);
		return res.status(200).json(appealStatusRollBack);
	} catch (error) {
		if (error instanceof Error) {
			return res.status(400).json({ error: error.message });
		}
		return res.status(500).json({ error: 'Failed to roll back appeal to validation' });
	}
};

/**
 * @param {Request} req
 * @param {Response} res
 * @returns {Promise<Response>}
 */
export const getAppealStatusCreatedDate = async (req, res) => {
	const { appealId, status } = req.params;
	const statusCreatedDate = await appealStatusRepository.getAppealStatusCreatedDate(
		Number(appealId),
		status
	);
	return res.send(statusCreatedDate);
};
