// @ts-nocheck
import { formatPersonalListItem } from '#endpoints/appeals/appeals.formatter.js';
import { APPEAL_CASE_STATUS, APPEAL_CASE_TYPE } from '@planning-inspectorate/data-model';

const { databaseConnector } = await import('#utils/database-connector.js');

describe('formatPersonalListItem', () => {
	const awaitingAppellantCosts = [
		{ path: 'costs/appellantCostsApplication', _count: { documents: 1 } },
		{ path: 'costs/appellantCostsDecisionLetter', _count: { documents: 0 } },
		{ path: 'costs/appellantCostsWithdrawal', _count: { documents: 0 } },
		{ path: 'costs/lpaCostsApplication', _count: { documents: 0 } },
		{ path: 'costs/lpaCostsDecisionLetter', _count: { documents: 0 } },
		{ path: 'costs/lpaCostsWithdrawal', _count: { documents: 0 } }
	];

	const baseAppeal = {
		id: 1,
		reference: 'APP/Q9999/TPO/0000001',
		currentStatus: APPEAL_CASE_STATUS.READY_TO_START,
		appealStatus: [{ status: APPEAL_CASE_STATUS.READY_TO_START, valid: true }],
		appealType: { key: APPEAL_CASE_TYPE.TPO, type: 'Tree preservation order' },
		procedureType: null,
		procedureTypeId: null,
		lpaQuestionnaire: null,
		appellantCase: null,
		hearing: null,
		inquiry: null,
		representations: [],
		appealRule6Parties: [],
		appealTimetable: null
	};

	it('populates costsDecision for generic appeals in non-complete statuses', async () => {
		databaseConnector.folder.findMany.mockResolvedValue(awaitingAppellantCosts);

		const result = await formatPersonalListItem({
			appealId: 1,
			appeal: baseAppeal,
			dueDate: new Date('2026-12-30T00:00:00.000Z'),
			linkType: null
		});

		expect(result.costsDecision).toEqual({
			awaitingAppellantCostsDecision: true,
			awaitingLpaCostsDecision: false
		});
	});

	it('returns null costsDecision for standard appeals in non-complete statuses', async () => {
		databaseConnector.folder.findMany.mockResolvedValue(awaitingAppellantCosts);

		const result = await formatPersonalListItem({
			appealId: 1,
			appeal: {
				...baseAppeal,
				appealType: { key: APPEAL_CASE_TYPE.W, type: 'Planning appeal' }
			},
			dueDate: new Date('2026-12-30T00:00:00.000Z'),
			linkType: null
		});

		expect(result.costsDecision).toBeNull();
	});
});
