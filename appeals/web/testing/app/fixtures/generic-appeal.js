import { APPEAL_TYPE } from '@pins/appeals/constants/common.js';
import { APPEAL_CASE_STATUS } from '@planning-inspectorate/data-model';
import nock from 'nock';

/**
 * Creates a fresh generic appeal fixture with optional field overrides.
 * @param {Record<string, any>} [overrides]
 */
export const createGenericAppealData = (overrides = {}) => ({
	appealId: 999,
	appealReference: 'APP/Q9999/W/generic/0000001',
	appealStatus: APPEAL_CASE_STATUS.READY_TO_START,
	appealType: APPEAL_TYPE.TREE_PRESERVATION_ORDER,
	createdAt: '2026-09-19T00:00:00.000Z',
	localPlanningDepartment: '',
	planningApplicationReference: null,
	appealSite: {
		addressId: 1,
		addressLine1: '',
		postCode: ''
	},
	appellant: null,
	agent: null,
	caseOfficer: null,
	inspector: null,
	assignedTeam: null,
	documentationSummary: {
		appellantCase: {
			status: 'received',
			receivedAt: '2026-09-19T00:00:00.000Z'
		}
	},
	appellantCaseFolder: {
		folderId: 101,
		path: 'appellant-case/appellantCase',
		documentCount: 0
	},
	lpaQuestionnaireFolder: {
		folderId: 102,
		path: 'lpa-questionnaire/lpaQuestionnaire',
		documentCount: 0
	},
	decision: {
		folderId: 1,
		path: 'appeal-decision/case-decision-letter'
	},
	...overrides
});

export const genericAppealData = createGenericAppealData();

/**
 * Installs standard persistent nock mocks for a generic appeal's GET endpoints.
 * @param {Record<string, any>} [appealData]
 * @param {Record<string, any>} [pageDetailsData]
 */
export const mockGenericAppealEndpoints = (
	appealData = genericAppealData,
	pageDetailsData = appealData
) => {
	const { appealId, appealReference } = appealData;

	nock('http://test/').get(`/appeals/${appealId}`).query(true).reply(200, appealData).persist();
	nock('http://test/')
		.get(`/appeals/${appealId}/page-details`)
		.reply(200, pageDetailsData)
		.persist();
	nock('http://test/')
		.get(`/appeals/${appealId}/exists`)
		.reply(200, {
			id: appealId,
			appealId,
			appealReference
		})
		.persist();
	nock('http://test/').get(`/appeals/${appealId}/case-notes`).reply(200, []).persist();
};
