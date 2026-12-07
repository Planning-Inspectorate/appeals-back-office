import { assertValidNumericIds } from '#lib/validators/api-parameters.validator.js';

/**
 * @param {import('got').Got} apiClient
 * @param {string} appealId
 * @param {string} environmentalPermitSubtypes
 * @returns {Promise<{}>}
 */
export function changeEnvironmentalPermittingType(
	apiClient,
	appealId,
	environmentalPermitSubtypes
) {
	const ids = assertValidNumericIds({ appealId });
	return apiClient.patch(`appeals/${ids.appealId}`, {
		json: {
			environmentalPermitSubtypes
		}
	});
}
