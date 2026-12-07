/**
 * @param {import('got').Got} apiClient
 * @param {{ caseType: string, submissionDate: string, caseSubType?: string, environmentalPermitSubtypes?: string }} data
 * @returns {Promise<{ appealId: number, reference: string }>}
 */
export function createCase(apiClient, data) {
	return apiClient.post('appeals', { json: data }).json();
}
