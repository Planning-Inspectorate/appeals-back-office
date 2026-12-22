// @ts-nocheck
import { formatCostsDecision } from '#utils/format-costs-decision.js';
import { APPEAL_CASE_STATUS, APPEAL_CASE_TYPE } from '@planning-inspectorate/data-model';

const { databaseConnector } = await import('#utils/database-connector.js');

describe('formatCostsDecision', () => {
	const awaitingBoth = [
		{ path: 'costs/appellantCostsApplication', _count: { documents: 1 } },
		{ path: 'costs/appellantCostsDecisionLetter', _count: { documents: 0 } },
		{ path: 'costs/appellantCostsWithdrawal', _count: { documents: 0 } },
		{ path: 'costs/lpaCostsApplication', _count: { documents: 1 } },
		{ path: 'costs/lpaCostsDecisionLetter', _count: { documents: 0 } },
		{ path: 'costs/lpaCostsWithdrawal', _count: { documents: 0 } }
	];

	const bothIssued = [
		{ path: 'costs/appellantCostsApplication', _count: { documents: 1 } },
		{ path: 'costs/appellantCostsDecisionLetter', _count: { documents: 1 } },
		{ path: 'costs/appellantCostsWithdrawal', _count: { documents: 0 } },
		{ path: 'costs/lpaCostsApplication', _count: { documents: 1 } },
		{ path: 'costs/lpaCostsDecisionLetter', _count: { documents: 1 } },
		{ path: 'costs/lpaCostsWithdrawal', _count: { documents: 0 } }
	];

	const bothWithdrawn = [
		{ path: 'costs/appellantCostsApplication', _count: { documents: 1 } },
		{ path: 'costs/appellantCostsDecisionLetter', _count: { documents: 0 } },
		{ path: 'costs/appellantCostsWithdrawal', _count: { documents: 1 } },
		{ path: 'costs/lpaCostsApplication', _count: { documents: 1 } },
		{ path: 'costs/lpaCostsDecisionLetter', _count: { documents: 0 } },
		{ path: 'costs/lpaCostsWithdrawal', _count: { documents: 1 } }
	];

	describe('standard appeals', () => {
		it.each([APPEAL_CASE_STATUS.COMPLETE, APPEAL_CASE_STATUS.WITHDRAWN])(
			'returns true for awaiting costs decisions when status is %s',
			async (status) => {
				databaseConnector.folder.findMany.mockResolvedValue(awaitingBoth);

				const result = await formatCostsDecision({
					id: 1,
					currentStatus: status,
					appealType: { key: APPEAL_CASE_TYPE.W, type: 'Planning appeal' }
				});

				expect(result).toEqual({
					awaitingAppellantCostsDecision: true,
					awaitingLpaCostsDecision: true
				});
			}
		);

		it.each([
			APPEAL_CASE_STATUS.READY_TO_START,
			APPEAL_CASE_STATUS.LPA_QUESTIONNAIRE,
			APPEAL_CASE_STATUS.ISSUE_DETERMINATION,
			APPEAL_CASE_STATUS.INVALID
		])('returns false when status is %s', async (status) => {
			databaseConnector.folder.findMany.mockResolvedValue(awaitingBoth);

			const result = await formatCostsDecision({
				id: 1,
				currentStatus: status,
				appealType: { key: APPEAL_CASE_TYPE.W, type: 'Planning appeal' }
			});

			expect(result).toEqual({
				awaitingAppellantCostsDecision: false,
				awaitingLpaCostsDecision: false
			});
		});
	});

	describe('generic appeals', () => {
		it.each([
			APPEAL_CASE_STATUS.READY_TO_START,
			APPEAL_CASE_STATUS.LPA_QUESTIONNAIRE,
			APPEAL_CASE_STATUS.ISSUE_DETERMINATION,
			APPEAL_CASE_STATUS.COMPLETE,
			APPEAL_CASE_STATUS.WITHDRAWN,
			APPEAL_CASE_STATUS.INVALID,
			APPEAL_CASE_STATUS.CLOSED
		])('returns true for awaiting costs decisions in any status (%s)', async (status) => {
			databaseConnector.folder.findMany.mockResolvedValue(awaitingBoth);

			const result = await formatCostsDecision({
				id: 1,
				currentStatus: status,
				appealType: { key: APPEAL_CASE_TYPE.TPO, type: 'Tree preservation order' }
			});

			expect(result).toEqual({
				awaitingAppellantCostsDecision: true,
				awaitingLpaCostsDecision: true
			});
		});

		it('returns false when costs decision letters have already been issued', async () => {
			databaseConnector.folder.findMany.mockResolvedValue(bothIssued);

			const result = await formatCostsDecision({
				id: 1,
				currentStatus: APPEAL_CASE_STATUS.READY_TO_START,
				appealType: { key: APPEAL_CASE_TYPE.TPO, type: 'Tree preservation order' }
			});

			expect(result).toEqual({
				awaitingAppellantCostsDecision: false,
				awaitingLpaCostsDecision: false
			});
		});

		it('returns false when costs applications have been withdrawn', async () => {
			databaseConnector.folder.findMany.mockResolvedValue(bothWithdrawn);

			const result = await formatCostsDecision({
				id: 1,
				currentStatus: APPEAL_CASE_STATUS.COMPLETE,
				appealType: { key: APPEAL_CASE_TYPE.TPO, type: 'Tree preservation order' }
			});

			expect(result).toEqual({
				awaitingAppellantCostsDecision: false,
				awaitingLpaCostsDecision: false
			});
		});
	});
});
