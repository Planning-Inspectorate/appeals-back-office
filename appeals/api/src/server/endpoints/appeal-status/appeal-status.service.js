import appealStatusRepository from '#repositories/appeal-status.repository.js';
import appealRepository from '#repositories/appeal.repository.js';
import appellantCaseRepository from '#repositories/appellant-case.repository.js';
import enforcementNoticeAppealOutcomeRepository from '#repositories/enforcement-notice-appeal-outcome.repository.js';
import { databaseConnector } from '#utils/database-connector.js';
import { APPEAL_CASE_STATUS } from '@planning-inspectorate/data-model';

/**
 * @param {number} appealId
 * @param {{ valid: boolean, status: string }[]} appealStatuses
 * @param {boolean} isLinkedAppeal
 * @returns {Promise<object>}
 */
export const rollBackAppealStatusToValidation = async (
	appealId,
	appealStatuses,
	isLinkedAppeal
) => {
	if (isLinkedAppeal) {
		throw new Error(
			`The endpoint currently does not support rolling back to validation for linked appeals, ${appealId} is a linked appeal`
		);
	}

	const currentStatus = appealStatuses.find((appealStatus) => appealStatus.valid);
	const goneIntoStartCaseStatus = appealStatuses.find(
		(appealStatus) => appealStatus.status === APPEAL_CASE_STATUS.READY_TO_START
	);

	if (
		!currentStatus ||
		currentStatus.status !== APPEAL_CASE_STATUS.INVALID ||
		goneIntoStartCaseStatus
	) {
		throw new Error(
			`The endpoint currently only supports rolling back to validation from invalid when marked invalid at validation, ` +
				`${currentStatus?.status !== APPEAL_CASE_STATUS.INVALID ? `${appealId} is at ${currentStatus?.status}` : ''}` +
				`${goneIntoStartCaseStatus ? 'the appeal has gone beyond validation' : ''}`
		);
	}

	/** @type {Array<import('#db-client/client.ts').Prisma.PrismaPromise<any>>} */
	const rollbackOperations = [];

	// we need to remove the invalid reasons and text from the appellant case and then roll back the validation outcome to valid
	// where these reasons are stored in the database are different depending on whether the appeal is an enforcement appeal or not
	// as we do not expect this endpoint to get large amounts of useage we do not worry about the performance impact of
	// doing both operations for the appeal without checking the appeal type

	// we don't need to remove any incomplete reasons as they will be removed if the appeal is set to incomplete again
	// and will not show up on the appeal unless the appeal validation outcome is set to incomplete

	// get appellant case
	const appellantCaseId = await appellantCaseRepository.getAppellantCaseIdByAppealId(appealId);

	if (!appellantCaseId) {
		throw new Error(`No appellant case found for appeal ${appealId}`);
	}

	rollbackOperations.push(
		// Non-enforcement
		appellantCaseRepository.deleteInvalidReasonTextByAppellantCaseId(appellantCaseId),
		appellantCaseRepository.deleteInvalidReasonsSelectedByAppellantCaseId(appellantCaseId),
		// Enforcement
		appellantCaseRepository.deleteEnforcementInvalidReasonTextByAppellantCaseId(appellantCaseId),
		appellantCaseRepository.deleteEnforcementInvalidReasonsSelectedByAppellantCaseId(
			appellantCaseId
		),
		appellantCaseRepository.deleteEnforcementMissingDocumentTextByAppellantCaseId(appellantCaseId),
		appellantCaseRepository.deleteEnforcementMissingDocumentsSelectedByAppellantCaseId(
			appellantCaseId
		),
		appellantCaseRepository.deleteEnforcementGroundsMismatchFactsTextByAppellantCaseId(
			appellantCaseId
		),
		appellantCaseRepository.deleteEnforcementGroundsMismatchFactsSelectedByAppellantCaseId(
			appellantCaseId
		),
		enforcementNoticeAppealOutcomeRepository.deleteEnforcementNoticeAppealOutcomeByAppealId(
			appealId
		),
		// all appeal types
		appealRepository.updateAppealById(appealId, {
			caseValidDate: null,
			caseExtensionDate: null // may be needed if the case was marked as incomplete
		}),
		appealRepository.setAppealWithdrawal(appealId, null), // needed if the case was withdrawn
		appellantCaseRepository.updateAppellantCaseValidationOutcomeIdByAppealId(appealId, null)
	);

	await databaseConnector.$transaction(rollbackOperations);

	const appealStatusRollBack = await appealStatusRepository.rollBackAppealStatusTo(
		appealId,
		APPEAL_CASE_STATUS.VALIDATION
	);

	return appealStatusRollBack;
};
