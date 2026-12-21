import { databaseConnector } from '#utils/database-connector.js';
import logger from '#utils/logger.js';
import appealRepository from './appeal.repository.js';
import commonRepository from './common.repository.js';
import enforcementNoticeAppealOutcomeRepository from './enforcement-notice-appeal-outcome.repository.js';

/** @typedef {import('@pins/appeals.api').Schema.AppellantCase} AppellantCase */
/** @typedef {import('@pins/appeals.api').Appeals.UpdateAppellantCaseValidationOutcome} UpdateAppellantCaseValidationOutcome */
/** @typedef {import('#db-client/models.ts').AppellantCaseUpdateInput} AppellantCaseUpdateInput */
/** @typedef {import('@pins/appeals.api').Api.AppellantCaseUpdateRequest} AppellantCaseUpdateRequest */
/**
 * @typedef {import('#db-client/client.ts').Prisma.PrismaPromise<T>} PrismaPromise
 * @template T
 */

/**
 *
 * @param {number} appealId
 * @returns {Promise<AppellantCase|undefined|null>}
 */
const getAppellantCaseByAppealId = async (appealId) => {
	const appellantCase = await databaseConnector.appellantCase.findUnique({
		where: {
			appealId
		}
	});

	if (appellantCase) {
		// @ts-ignore
		return appellantCase;
	}
};

/**
 *
 * @param {number} appealId
 * @returns {Promise<number|undefined|null>}
 */
const getAppellantCaseIdByAppealId = async (appealId) => {
	const appellantCaseId = await databaseConnector.appellantCase.findUnique({
		where: {
			appealId
		},
		select: { id: true }
	});

	if (appellantCaseId) {
		// @ts-ignore
		return appellantCaseId.id;
	}
};

/**
 * @param {number} id
 * @param {AppellantCaseUpdateRequest} data
 * @returns {Promise<PrismaPromise<object>>}
 */
const updateAppellantCaseById = async (id, data) => {
	const { advertInPosition, highwayLand, ...mainUpdates } = data;

	const knowsOtherOwners =
		data.knowsOtherOwners !== undefined
			? data.knowsOtherOwners === null
				? null
				: {
						connect: {
							key: data.knowsOtherOwners.toLowerCase()
						}
					}
			: undefined;

	if (knowsOtherOwners === null) {
		logger.info({ id }, 'removing knowsOtherOwners from appellant case');
		return databaseConnector.appellantCase.update({
			where: { id },
			data: {
				knowsOtherOwnersId: null
			}
		});
	}

	const transaction = [];

	transaction.push(
		updateAppellantCaseTable(id, {
			...mainUpdates,
			// @ts-ignore
			knowsOtherOwners
		})
	);

	const hasAdvertDetails =
		(advertInPosition !== undefined && advertInPosition !== null) ||
		(highwayLand !== undefined && highwayLand !== null);

	if (hasAdvertDetails) {
		logger.info({ id }, 'hasAdvertDetails update');
		logger.debug({ id, hasAdvertDetails }, `hasAdvertDetails update details`);
		const existing = await databaseConnector.appellantCaseAdvertDetails.findFirst({
			where: { appellantCaseId: id }
		});

		if (existing) {
			transaction.push(
				databaseConnector.appellantCaseAdvertDetails.update({
					where: { id: existing.id },
					data: {
						advertInPosition: advertInPosition ?? undefined,
						highwayLand: highwayLand ?? undefined
					}
				})
			);
		} else {
			transaction.push(
				databaseConnector.appellantCaseAdvertDetails.create({
					data: {
						appellantCaseId: id,
						advertInPosition: advertInPosition ?? false,
						highwayLand: highwayLand ?? false
					}
				})
			);
		}
	}

	return databaseConnector.$transaction(transaction);
};

/**
 * @param {number} id
 * @param {AppellantCaseUpdateRequest} data
 * @returns {PrismaPromise<object>}
 */
const updateAppellantCaseTable = (id, data) => {
	logger.info({ id }, 'appellant case update');
	logger.debug({ id, data }, 'appellant case update details');

	return databaseConnector.appellantCase.update({
		where: { id },
		// @ts-ignore
		data: {
			...data
		}
	});
};

/**
 * @param {UpdateAppellantCaseValidationOutcome} param0
 * @returns {Promise<object[]>}
 */
const updateAppellantCaseValidationOutcome = ({
	appellantCaseId,
	validationOutcomeId,
	incompleteReasons,
	invalidReasons,
	appealId,
	validAt,
	appealDueDate,
	groundABarred,
	otherInformation,
	enforcementNoticeInvalid,
	otherLiveAppeals,
	enforcementInvalidReasons,
	enforcementMissingDocuments,
	enforcementGroundsMismatchFacts,
	groundAFeeReceiptDueDate
}) => {
	const transaction = [
		updateAppellantCaseTable(appellantCaseId, {
			appellantCaseValidationOutcomeId: validationOutcomeId
		})
	];

	if (incompleteReasons) {
		transaction.push(
			...commonRepository.createIncompleteInvalidReasons({
				id: appellantCaseId,
				relationOne: 'appellantCaseId',
				relationTwo: 'appellantCaseIncompleteReasonId',
				manyToManyRelationTable: 'appellantCaseIncompleteReasonsSelected',
				incompleteInvalidReasonTextTable: 'appellantCaseIncompleteReasonText',
				data: incompleteReasons
			})
		);
		if (appealId && appealDueDate) {
			transaction.push(
				// @ts-ignore
				appealRepository.updateAppealById(appealId, {
					caseExtensionDate: new Date(appealDueDate).toISOString()
				})
			);
		}
	}

	if (invalidReasons) {
		transaction.push(
			...commonRepository.createIncompleteInvalidReasons({
				id: appellantCaseId,
				relationOne: 'appellantCaseId',
				relationTwo: 'appellantCaseInvalidReasonId',
				manyToManyRelationTable: 'appellantCaseInvalidReasonsSelected',
				incompleteInvalidReasonTextTable: 'appellantCaseInvalidReasonText',
				data: invalidReasons
			})
		);
	}

	if (enforcementNoticeInvalid) {
		transaction.push(
			enforcementNoticeAppealOutcomeRepository.upsertEnforcementNoticeAppealOutcome(
				{ appealId: appealId },
				{
					appeal: {
						connect: { id: appealId }
					},
					otherInformation: otherInformation ?? null,
					enforcementNoticeInvalid: enforcementNoticeInvalid ?? null,
					otherLiveAppeals: otherLiveAppeals ?? null,
					groundAFeeReceiptDueDate: groundAFeeReceiptDueDate ?? null
				}
			)
		);

		if (appealId && appealDueDate) {
			transaction.push(
				// @ts-ignore
				appealRepository.updateAppealById(appealId, {
					caseExtensionDate: new Date(appealDueDate).toISOString()
				})
			);
		}
	}

	if (enforcementInvalidReasons) {
		transaction.push(
			...commonRepository.createIncompleteInvalidReasons({
				id: appellantCaseId,
				relationOne: 'appellantCaseId',
				relationTwo: 'appellantCaseEnforcementInvalidReasonId',
				manyToManyRelationTable: 'appellantCaseEnforcementInvalidReasonsSelected',
				incompleteInvalidReasonTextTable: 'appellantCaseEnforcementInvalidReasonText',
				data: enforcementInvalidReasons
			})
		);
	}

	if (appealId && validAt) {
		transaction.push(
			// @ts-ignore
			appealRepository.updateAppealById(appealId, {
				caseValidDate: new Date(validAt).toISOString()
			})
		);

		if (groundABarred) {
			transaction.push(
				enforcementNoticeAppealOutcomeRepository.upsertEnforcementNoticeAppealOutcome(
					{ appealId: appealId },
					{
						appeal: {
							connect: { id: appealId }
						},
						groundABarred,
						otherInformation
					}
				)
			);
		}
	}

	if (enforcementMissingDocuments) {
		transaction.push(
			...commonRepository.createIncompleteInvalidReasons({
				id: appellantCaseId,
				relationOne: 'appellantCaseId',
				relationTwo: 'appellantCaseEnforcementMissingDocumentId',
				manyToManyRelationTable: 'appellantCaseEnforcementMissingDocumentsSelected',
				incompleteInvalidReasonTextTable: 'appellantCaseEnforcementMissingDocumentText',
				data: enforcementMissingDocuments
			})
		);
	}

	if (enforcementGroundsMismatchFacts) {
		transaction.push(
			...commonRepository.createIncompleteInvalidReasons({
				id: appellantCaseId,
				relationOne: 'appellantCaseId',
				relationTwo: 'appellantCaseEnforcementGroundsMismatchFactsId',
				manyToManyRelationTable: 'appellantCaseEnforcementGroundsMismatchFactsSelected',
				incompleteInvalidReasonTextTable: 'appellantCaseEnforcementGroundsMismatchFactsText',
				data: enforcementGroundsMismatchFacts
			})
		);
	}

	// @ts-ignore
	const tx = databaseConnector.$transaction(transaction);
	return tx;
};

/**
 * @param {number} appealId
 * @param {number | null} appellantCaseValidationOutcomeId
 * @returns {PrismaPromise<*>}
 */
const updateAppellantCaseValidationOutcomeIdByAppealId = (
	appealId,
	appellantCaseValidationOutcomeId
) => {
	return databaseConnector.appellantCase.update({
		data: {
			appellantCaseValidationOutcomeId
		},
		where: {
			appealId
		}
	});
};

/**
 * @param {number} appellantCaseId
 */
const deleteInvalidReasonTextByAppellantCaseId = (appellantCaseId) => {
	return databaseConnector.appellantCaseInvalidReasonText.deleteMany({
		where: { appellantCaseId }
	});
};

/**
 * @param {number} appellantCaseId
 */
const deleteInvalidReasonsSelectedByAppellantCaseId = (appellantCaseId) => {
	return databaseConnector.appellantCaseInvalidReasonsSelected.deleteMany({
		where: { appellantCaseId }
	});
};

/**
 * @param {number} appellantCaseId
 */
const deleteEnforcementInvalidReasonsSelectedByAppellantCaseId = (appellantCaseId) => {
	return databaseConnector.appellantCaseEnforcementInvalidReasonsSelected.deleteMany({
		where: { appellantCaseId }
	});
};

/**
 * @param {number} appellantCaseId
 */
const deleteEnforcementInvalidReasonTextByAppellantCaseId = (appellantCaseId) => {
	return databaseConnector.appellantCaseEnforcementInvalidReasonText.deleteMany({
		where: { appellantCaseId }
	});
};

/**
 * @param {number} appellantCaseId
 */
const deleteEnforcementGroundsMismatchFactsSelectedByAppellantCaseId = (appellantCaseId) => {
	return databaseConnector.appellantCaseEnforcementGroundsMismatchFactsSelected.deleteMany({
		where: { appellantCaseId }
	});
};

/**
 * @param {number} appellantCaseId
 */
const deleteEnforcementGroundsMismatchFactsTextByAppellantCaseId = (appellantCaseId) => {
	return databaseConnector.appellantCaseEnforcementGroundsMismatchFactsText.deleteMany({
		where: { appellantCaseId }
	});
};

/**
 * @param {number} appellantCaseId
 */
const deleteEnforcementMissingDocumentsSelectedByAppellantCaseId = (appellantCaseId) => {
	return databaseConnector.appellantCaseEnforcementMissingDocumentsSelected.deleteMany({
		where: { appellantCaseId }
	});
};

/**
 * @param {number} appellantCaseId
 */
const deleteEnforcementMissingDocumentTextByAppellantCaseId = (appellantCaseId) => {
	return databaseConnector.appellantCaseEnforcementMissingDocumentText.deleteMany({
		where: { appellantCaseId }
	});
};

/**
 * @param {number} appellantCaseId
 */
const deleteIncompleteReasonsSelectedByAppellantCaseId = (appellantCaseId) => {
	return databaseConnector.appellantCaseIncompleteReasonsSelected.deleteMany({
		where: { appellantCaseId }
	});
};

/**
 * @param {number} appellantCaseId
 */
const deleteIncompleteReasonTextByAppellantCaseId = (appellantCaseId) => {
	return databaseConnector.appellantCaseIncompleteReasonText.deleteMany({
		where: { appellantCaseId }
	});
};

export default {
	getAppellantCaseByAppealId,
	getAppellantCaseIdByAppealId,
	updateAppellantCaseById,
	updateAppellantCaseValidationOutcome,
	updateAppellantCaseValidationOutcomeIdByAppealId,
	deleteInvalidReasonTextByAppellantCaseId,
	deleteInvalidReasonsSelectedByAppellantCaseId,
	deleteEnforcementInvalidReasonsSelectedByAppellantCaseId,
	deleteEnforcementInvalidReasonTextByAppellantCaseId,
	deleteEnforcementGroundsMismatchFactsSelectedByAppellantCaseId,
	deleteEnforcementGroundsMismatchFactsTextByAppellantCaseId,
	deleteEnforcementMissingDocumentsSelectedByAppellantCaseId,
	deleteEnforcementMissingDocumentTextByAppellantCaseId,
	deleteIncompleteReasonsSelectedByAppellantCaseId,
	deleteIncompleteReasonTextByAppellantCaseId
};
