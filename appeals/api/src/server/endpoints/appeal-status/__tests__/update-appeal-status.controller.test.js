// @ts-nocheck
import { jest } from '@jest/globals';
import { APPEAL_CASE_STATUS, APPEAL_CASE_TYPE } from '@planning-inspectorate/data-model';

const mockTransitionState = jest.fn();
const mockBroadcastAppeal = jest.fn();

jest.unstable_mockModule('#state/transition-state.js', () => ({
	default: mockTransitionState
}));

jest.unstable_mockModule('#endpoints/integrations/integrations.broadcasters.js', () => ({
	broadcasters: {
		broadcastAppeal: mockBroadcastAppeal
	}
}));

const { updateAppealStatus } = await import('../appeal-status.controller.js');
const { validateManualStatusChangeAllowed } = await import('../appeal-status.validators.js');

describe('validateManualStatusChangeAllowed', () => {
	let req, res, next;

	beforeEach(() => {
		jest.clearAllMocks();

		req = {
			appeal: {
				id: 42,
				caseStartedDate: new Date('2026-10-01T00:00:00.000Z'),
				appealType: { key: APPEAL_CASE_TYPE.TPO, type: 'Tree preservation order' }
			}
		};

		res = {
			status: jest.fn().mockReturnThis(),
			json: jest.fn().mockReturnThis()
		};

		next = jest.fn();
	});

	test('returns 400 if appeal is not a generic appeal', () => {
		req.appeal = {
			id: 42,
			caseStartedDate: new Date('2026-10-01T00:00:00.000Z'),
			appealType: { key: 'HAS', type: 'Householder' }
		};

		validateManualStatusChangeAllowed(req, res, next);

		expect(res.status).toHaveBeenCalledWith(400);
		expect(res.json).toHaveBeenCalledWith({
			error: 'Manual status change only permitted for generic appeals'
		});
		expect(next).not.toHaveBeenCalled();
	});

	test('returns 400 if generic appeal has not been started', () => {
		req.appeal = {
			id: 42,
			caseStartedDate: null,
			appealType: { key: APPEAL_CASE_TYPE.TPO, type: 'Tree preservation order' }
		};

		validateManualStatusChangeAllowed(req, res, next);

		expect(res.status).toHaveBeenCalledWith(400);
		expect(res.json).toHaveBeenCalledWith({
			error: 'Manual status change only permitted after case has started'
		});
		expect(next).not.toHaveBeenCalled();
	});

	test('calls next() for started generic appeal', () => {
		validateManualStatusChangeAllowed(req, res, next);

		expect(next).toHaveBeenCalledTimes(1);
		expect(res.status).not.toHaveBeenCalled();
	});
});

describe('updateAppealStatus controller', () => {
	let req, res;

	beforeEach(() => {
		jest.clearAllMocks();

		req = {
			params: { appealId: '42' },
			body: { status: APPEAL_CASE_STATUS.STATEMENTS },
			get: jest.fn().mockReturnValue('user-azure-id-123')
		};

		res = {
			status: jest.fn().mockReturnThis(),
			json: jest.fn().mockReturnThis()
		};
	});

	test('calls transitionState, broadcasts appeal, and returns 200 on success', async () => {
		mockTransitionState.mockResolvedValue(true);

		await updateAppealStatus(req, res);

		expect(mockTransitionState).toHaveBeenCalledWith(
			42,
			'user-azure-id-123',
			APPEAL_CASE_STATUS.STATEMENTS
		);
		expect(mockBroadcastAppeal).toHaveBeenCalledWith(42);
		expect(res.status).toHaveBeenCalledWith(200);
		expect(res.json).toHaveBeenCalledWith({
			success: true,
			status: APPEAL_CASE_STATUS.STATEMENTS
		});
	});

	test('does not broadcast if status did not change', async () => {
		mockTransitionState.mockResolvedValue(false);

		await updateAppealStatus(req, res);

		expect(mockTransitionState).toHaveBeenCalledWith(
			42,
			'user-azure-id-123',
			APPEAL_CASE_STATUS.STATEMENTS
		);
		expect(mockBroadcastAppeal).not.toHaveBeenCalled();
		expect(res.status).toHaveBeenCalledWith(200);
		expect(res.json).toHaveBeenCalledWith({
			success: false,
			status: APPEAL_CASE_STATUS.STATEMENTS
		});
	});
});
