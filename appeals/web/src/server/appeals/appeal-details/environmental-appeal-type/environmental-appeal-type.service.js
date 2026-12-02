import { assertValidNumericIds } from '#lib/validators/api-parameters.validator.js';

/**
 * @param {import('got').Got} apiClient
 * @param {string} appealId
 * @param {string} caseSubType
 * @returns {Promise<{}>}
 */
export function changeEnvironmentalAppealType(apiClient, appealId, caseSubType) {
	const ids = assertValidNumericIds({ appealId });
	return apiClient.patch(`appeals/${ids.appealId}`, {
		json: {
			caseSubType
		}
	});
}
