/** @typedef {import('express').Request} Request */
/** @typedef {import('express').Response} Response */

import { formatAddressSingleLine } from '#endpoints/addresses/addresses.formatter.js';
import { createAuditTrail } from '#endpoints/audit-trails/audit-trails.service.js';
import { broadcasters } from '#endpoints/integrations/integrations.broadcasters.js';
import { databaseConnector } from '#utils/database-connector.js';
import logger from '#utils/logger.js';
import stringTokenReplacement from '#utils/string-token-replacement.js';
import {
	AUDIT_TRAIL_APPELLANT_CASE_UPDATED,
	ERROR_FAILED_TO_POPULATE_NOTIFICATION_EMAIL,
	ERROR_FAILED_TO_SAVE_DATA,
	ERROR_NOT_FOUND
} from '@pins/appeals/constants/support.js';
import { dateISOStringToDisplayDate } from '@pins/appeals/utils/date-formatter.js';
import {
	getChangeToPart2NotifyPreviews,
	sendChangeToPart2Notifies
} from './change-to-part-2.service.js';

/**
 * @param {Request} req
 * @param {Response} res
 * @returns {Promise<Response>}
 */
export const requestChangeOfProcedureTypeAndUpdateDueDate = async (req, res) => {
	const { body, params, appeal } = req;
	const { appealDueDate, appealProcedure } = body;
	const appealId = Number(params.appealId);
	const azureAdUserId = String(req.get('azureAdUserId'));
	const notifyClient = req.notifyClient;
	const siteAddress = appeal.address
		? formatAddressSingleLine(appeal.address)
		: 'Address not available';
	try {
		await databaseConnector.$transaction(async (tx) => {
			const procedureType = await tx.procedureType.findFirst({
				where: { key: appealProcedure }
			});

			if (!procedureType) {
				logger.error(`Procedure type ${appealProcedure} not found`);
				throw new Error(`Procedure type ${appealProcedure} not found`);
			}
			await tx.appeal.update({
				where: { id: appealId },
				data: {
					procedureTypeId: procedureType.id,
					caseExtensionDate: new Date(appealDueDate)
				}
			});
		});

		await sendChangeToPart2Notifies(
			appeal,
			notifyClient,
			siteAddress,
			azureAdUserId,
			appealProcedure,
			dateISOStringToDisplayDate(appealDueDate)
		);
		await broadcasters.broadcastAppeal(appeal.id);
		await createAuditTrail({
			appealId: appeal.id,
			azureAdUserId,
			details: stringTokenReplacement(AUDIT_TRAIL_APPELLANT_CASE_UPDATED, [appealProcedure])
		});
	} catch (error) {
		logger.error(error);
		return res.status(500).send({ errors: { body: ERROR_FAILED_TO_SAVE_DATA } });
	}

	return res.status(201).send({ appealId });
};

/**
 * @param {Request} req
 * @param {Response} res
 * @returns {Promise<Response|undefined>}
 */
export const changeOfProcedureTypeAndUpdateDueDateNotifyPreview = async (req, res) => {
	const { body, appeal } = req;
	if (!appeal?.appealType) {
		return res.status(400).send({ errors: { appealId: ERROR_NOT_FOUND } });
	}
	let appealDueDate = body.appealDueDate;
	let appealProcedure = body.appealProcedure;
	if (!appealDueDate) {
		appealDueDate = new Date().toISOString();
	}

	const siteAddress = appeal.address
		? formatAddressSingleLine(appeal.address)
		: 'Address not available';

	try {
		const result = await getChangeToPart2NotifyPreviews(
			appeal,
			siteAddress,
			appealProcedure,
			dateISOStringToDisplayDate(appealDueDate)
		);
		return res.status(200).send(result);
	} catch (/** @type {any} */ error) {
		logger.error(`Could not generate notify previews for case ${appeal.reference}: ${error}`);
		return res.status(500).send({
			errors: {
				body: stringTokenReplacement(ERROR_FAILED_TO_POPULATE_NOTIFICATION_EMAIL, [
					error?.message || 'Unknown error'
				])
			}
		});
	}
};
