import { assertValidNumericIds } from '#lib/validators/api-parameters.validator.js';
/**
 * @typedef {import('@pins/appeals.api').Appeals.ReasonOption} ReasonOption
 * @typedef {import('@pins/appeals.api').Appeals.SingleAppellantCaseResponse} SingleAppellantCaseResponse
 * @typedef {import('./appellant-case.types.js').AppellantCaseValidationOutcome} AppellantCaseValidationOutcome
 */

/**
 * @param {import('got').Got} apiClient
 * @param {number|string} appealId
 * @param {number|string} [appellantCaseId]
 */
export function getAppellantCaseFromAppealId(apiClient, appealId, appellantCaseId) {
	const ids = assertValidNumericIds({ appealId, appellantCaseId: appellantCaseId ?? 0 });

	if (appellantCaseId !== undefined) {
		return apiClient.get(`appeals/${ids.appealId}/appellant-cases/${ids.appellantCaseId}`).json();
	}

	return apiClient.get(`appeals/${ids.appealId}/appellant-case`).json();
}

/**
 * @param {import('got').Got} apiClient
 * @param {number|string} appealId
 * @param {number} appellantCaseId
 * @param {import('./appellant-case.types.js').AppellantCaseValidationOutcomeRequest} reviewOutcome
 * @returns {Promise<SingleAppellantCaseResponse>}
 */
export async function setReviewOutcomeForAppellantCase(
	apiClient,
	appealId,
	appellantCaseId,
	reviewOutcome
) {
	const ids = assertValidNumericIds({ appealId, appellantCaseId });
	return apiClient
		.patch(`appeals/${ids.appealId}/appellant-cases/${ids.appellantCaseId}`, {
			json: reviewOutcome
		})
		.json();
}

/**
 * @param {import('got').Got} apiClient
 * @returns {Promise<ReasonOption[]>}
 */
async function getAppellantCaseInvalidReasonOptions(apiClient) {
	return apiClient.get(`appeals/appellant-case-invalid-reasons`).json();
}

/**
 * @param {import('got').Got} apiClient
 * @returns {Promise<ReasonOption[]>}
 */
async function getAppellantCaseIncompleteReasonOptions(apiClient) {
	return apiClient.get(`appeals/appellant-case-incomplete-reasons`).json();
}

/**
 * @param {import('got').Got} apiClient
 * @param {AppellantCaseValidationOutcome} validationOutcome
 * @returns {Promise<ReasonOption[]>}
 */
export async function getAppellantCaseNotValidReasonOptionsForOutcome(
	apiClient,
	validationOutcome
) {
	switch (validationOutcome) {
		case 'invalid':
			return getAppellantCaseInvalidReasonOptions(apiClient);
		case 'incomplete':
			return getAppellantCaseIncompleteReasonOptions(apiClient);
		default:
			return [];
	}
}

/**e
 * @param {import('got').Got} apiClient
 * @returns {Promise<ReasonOption[]>}
 */
export async function getAppellantCaseEnforcementInvalidReasonOptions(apiClient) {
	return apiClient.get(`appeals/appellant-case-enforcement-invalid-reasons`).json();
}

/**
 * @param {any} apiClient
 * @param {string} appealId
 * @param {import('../change-procedure-type/change-procedure-type.controller.js').ChangeProcedureTypeRequest} data
 * @returns {Promise<*>}
 */
export const setAppealProcedureWithDueDate = async (apiClient, appealId, data) => {
	const ids = assertValidNumericIds({ appealId });
	return await apiClient.post(`appeals/${ids.appealId}/change-to-part-2`, {
		json: data
	});
};

/**
 *
 * @param {import('got').Got} apiClient
 * @param {string} appealId
 * @param {string} [updatedDueDate]
 * @param {string | null} [procedureType]
 * @returns {Promise<{appellant?: string, lpa?: string}>}
 */
export async function getChangeToPart2NotifyPreviews(
	apiClient,
	appealId,
	updatedDueDate,
	procedureType
) {
	const result = await apiClient
		.post(`appeals/${appealId}/change-to-part-2/notify-preview`, {
			json: {
				...(updatedDueDate && { appealDueDate: updatedDueDate }),
				...(procedureType && { appealProcedure: procedureType })
			}
		})
		.json();

	if (result.error) {
		throw new Error(result.error);
	}

	return result;
}
