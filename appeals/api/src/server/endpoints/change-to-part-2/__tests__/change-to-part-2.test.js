// @ts-nocheck
import { fullPlanningAppeal as fullPlanningAppealData } from '#tests/appeals/mocks.js';
import { azureAdUserId } from '#tests/shared/mocks.js';
import { jest } from '@jest/globals';
import {
	AUDIT_TRAIL_APPELLANT_CASE_UPDATED,
	ERROR_FAILED_TO_SAVE_DATA
} from '@pins/appeals/constants/support.js';
import { dateISOStringToDisplayDate } from '@pins/appeals/utils/date-formatter.js';
jest.unstable_mockModule('#notify/notify-send.js', () => ({
	notifySend: jest.fn(),
	renderTemplate: jest.fn()
}));

const { request } = await import('#server/app-test.js');
const { notifySend, renderTemplate } = await import('#notify/notify-send.js');
const { databaseConnector } = await import('#utils/database-connector.js');

describe('Change appeal procedure type route', () => {
	/** @type {typeof fullPlanningAppealData} */
	let fullPlanningAppeal;
	let mockTx;
	beforeEach(() => {
		fullPlanningAppeal = JSON.parse(JSON.stringify(fullPlanningAppealData));

		mockTx = {
			procedureType: { findFirst: jest.fn() },
			appeal: { update: jest.fn() },
			address: { update: jest.fn(), create: jest.fn() }
		};
		mockTx.procedureType.findFirst.mockResolvedValue({ id: 1 });
		mockTx.appeal.update.mockResolvedValue({});

		mockTx.address.create.mockResolvedValue({});
		mockTx.address.update.mockResolvedValue({ id: 1 });

		databaseConnector.$transaction = jest.fn().mockImplementation(async (fn) => {
			return fn(mockTx);
		});
	});
	afterEach(() => {
		jest.clearAllMocks();
	});

	describe('POST', () => {
		test('returns 400 and does not update the appeal for an unsupported procedure type', async () => {
			databaseConnector.appeal.findUnique.mockResolvedValue(fullPlanningAppeal);

			const response = await request
				.post(`/appeals/${fullPlanningAppeal.id}/change-to-part-2`)
				.send({
					appealProcedure: 'unsupported',
					appealDueDate: '2026-12-15T17:00:00.000Z'
				})
				.set('azureAdUserId', azureAdUserId);

			expect(response.status).toEqual(400);
			expect(databaseConnector.$transaction).not.toHaveBeenCalled();
			expect(notifySend).not.toHaveBeenCalled();
		});

		test('returns 500 if updating the appeal fails', async () => {
			databaseConnector.appeal.findUnique.mockResolvedValue(fullPlanningAppeal);
			mockTx.appeal.update.mockRejectedValue(new Error('Database update failed'));

			const response = await request
				.post(`/appeals/${fullPlanningAppeal.id}/change-to-part-2`)
				.send({
					appealProcedure: 'writtenPart2',
					appealDueDate: '2026-12-15T17:00:00.000Z'
				})
				.set('azureAdUserId', azureAdUserId);

			expect(response.status).toEqual(500);
			expect(response.body).toEqual({
				errors: { body: ERROR_FAILED_TO_SAVE_DATA }
			});
			expect(notifySend).not.toHaveBeenCalled();
		});

		test('returns 201 if changing to written part 2', async () => {
			databaseConnector.appeal.findUnique.mockResolvedValue(fullPlanningAppeal);
			databaseConnector.user.upsert.mockResolvedValue({ id: 100 });
			databaseConnector.auditTrail.findFirst.mockResolvedValue(null);
			const appealDueDate = '2026-12-15T17:00:00.000Z';
			const response = await request
				.post(`/appeals/${fullPlanningAppeal.id}/change-to-part-2`)
				.send({
					appealProcedure: 'writtenPart2',
					appealDueDate: '2026-12-15T17:00:00.000Z'
				})
				.set('azureAdUserId', azureAdUserId);

			expect(response.status).toEqual(201);
			expect(mockTx.appeal.update).toHaveBeenCalledTimes(1);
			expect(mockTx.appeal.update).toHaveBeenCalledWith({
				where: { id: fullPlanningAppeal.id },
				data: { procedureTypeId: 1, caseExtensionDate: new Date(appealDueDate) }
			});
			expect(notifySend).toHaveBeenCalledTimes(2);
			expect(notifySend).toHaveBeenNthCalledWith(
				1,
				expect.objectContaining({
					templateName: 'expedited-validation-change-procedure-to-type-2-appellant',
					recipientEmail: fullPlanningAppeal.agent.email,
					personalisation: expect.objectContaining({
						appeal_reference_number: fullPlanningAppeal.reference,
						appeal_procedure: 'written representations (part 2)',
						due_date: dateISOStringToDisplayDate(appealDueDate)
					})
				})
			);
			expect(notifySend).toHaveBeenNthCalledWith(
				2,
				expect.objectContaining({
					templateName: 'expedited-validation-change-procedure-to-type-2-lpa',
					recipientEmail: fullPlanningAppeal.lpa.email,
					personalisation: expect.objectContaining({
						appeal_reference_number: fullPlanningAppeal.reference,
						appeal_procedure: 'written representations (part 2)',
						due_date: dateISOStringToDisplayDate(appealDueDate)
					})
				})
			);

			expect(databaseConnector.$transaction).toHaveBeenCalled();
			expect(mockBroadcasters.broadcastAppeal).toHaveBeenCalledWith(fullPlanningAppeal.id);
			expect(databaseConnector.auditTrail.create).toHaveBeenCalledWith({
				data: expect.objectContaining({
					appealId: fullPlanningAppeal.id,
					details: AUDIT_TRAIL_APPELLANT_CASE_UPDATED,
					loggedAt: expect.any(Date),
					userId: 100
				})
			});
		});

		test('returns 201 if changing to inquiry', async () => {
			const appealDueDate = '2026-12-15T17:00:00.000Z';

			databaseConnector.appeal.findUnique.mockResolvedValue(fullPlanningAppeal);
			const response = await request
				.post(`/appeals/${fullPlanningAppeal.id}/change-to-part-2`)
				.send({
					appealProcedure: 'inquiry',
					appealDueDate: appealDueDate
				})
				.set('azureAdUserId', azureAdUserId);
			expect(mockTx.appeal.update).toHaveBeenCalledTimes(1);
			expect(mockTx.appeal.update).toHaveBeenCalledWith({
				where: { id: fullPlanningAppeal.id },
				data: { procedureTypeId: 1, caseExtensionDate: new Date(appealDueDate) }
			});

			expect(notifySend).toHaveBeenCalledTimes(2);
			expect(notifySend).toHaveBeenNthCalledWith(
				1,
				expect.objectContaining({
					templateName: 'expedited-validation-change-procedure-to-type-2-appellant',
					recipientEmail: fullPlanningAppeal.agent.email,
					personalisation: expect.objectContaining({
						appeal_reference_number: fullPlanningAppeal.reference,
						appeal_procedure: 'inquiry',
						due_date: dateISOStringToDisplayDate(appealDueDate)
					})
				})
			);
			expect(notifySend).toHaveBeenNthCalledWith(
				2,
				expect.objectContaining({
					templateName: 'expedited-validation-change-procedure-to-type-2-lpa',
					recipientEmail: fullPlanningAppeal.lpa.email,
					personalisation: expect.objectContaining({
						appeal_reference_number: fullPlanningAppeal.reference,
						appeal_procedure: 'inquiry',
						due_date: dateISOStringToDisplayDate(appealDueDate)
					})
				})
			);
			expect(mockBroadcasters.broadcastAppeal).toHaveBeenCalledWith(fullPlanningAppeal.id);
			expect(databaseConnector.auditTrail.create).toHaveBeenCalledWith({
				data: expect.objectContaining({
					appealId: fullPlanningAppeal.id,
					details: AUDIT_TRAIL_APPELLANT_CASE_UPDATED,
					loggedAt: expect.any(Date),
					userId: 100
				})
			});
			expect(response.status).toEqual(201);
		});

		test('returns 201 if changing to hearing', async () => {
			const appealDueDate = '2026-12-15T17:00:00.000Z';

			databaseConnector.appeal.findUnique.mockResolvedValue(fullPlanningAppeal);
			const response = await request
				.post(`/appeals/${fullPlanningAppeal.id}/change-to-part-2`)
				.send({
					appealProcedure: 'hearing',
					appealDueDate: appealDueDate
				})
				.set('azureAdUserId', azureAdUserId);
			expect(mockTx.appeal.update).toHaveBeenCalledTimes(1);
			expect(mockTx.appeal.update).toHaveBeenCalledWith({
				where: { id: fullPlanningAppeal.id },
				data: { procedureTypeId: 1, caseExtensionDate: new Date(appealDueDate) }
			});

			expect(notifySend).toHaveBeenCalledTimes(2);
			expect(notifySend).toHaveBeenNthCalledWith(
				1,
				expect.objectContaining({
					templateName: 'expedited-validation-change-procedure-to-type-2-appellant',
					recipientEmail: fullPlanningAppeal.agent.email,
					personalisation: expect.objectContaining({
						appeal_reference_number: fullPlanningAppeal.reference,
						appeal_procedure: 'hearing',
						due_date: dateISOStringToDisplayDate(appealDueDate)
					})
				})
			);
			expect(notifySend).toHaveBeenNthCalledWith(
				2,
				expect.objectContaining({
					templateName: 'expedited-validation-change-procedure-to-type-2-lpa',
					recipientEmail: fullPlanningAppeal.lpa.email,
					personalisation: expect.objectContaining({
						appeal_reference_number: fullPlanningAppeal.reference,
						appeal_procedure: 'hearing',
						due_date: dateISOStringToDisplayDate(appealDueDate)
					})
				})
			);
			expect(mockBroadcasters.broadcastAppeal).toHaveBeenCalledWith(fullPlanningAppeal.id);
			expect(databaseConnector.auditTrail.create).toHaveBeenCalledWith({
				data: expect.objectContaining({
					appealId: fullPlanningAppeal.id,
					details: AUDIT_TRAIL_APPELLANT_CASE_UPDATED,
					loggedAt: expect.any(Date),
					userId: 100
				})
			});
			expect(response.status).toEqual(201);
		});

		test('returns 500 if procedure type is not found', async () => {
			databaseConnector.appeal.findUnique.mockResolvedValue(fullPlanningAppeal);
			mockTx.procedureType.findFirst.mockResolvedValue(null);

			const response = await request
				.post(`/appeals/${fullPlanningAppeal.id}/change-to-part-2`)
				.send({
					appealProcedure: 'writtenPart2',
					appealDueDate: '2026-12-15T17:00:00.000Z'
				})
				.set('azureAdUserId', azureAdUserId);

			expect(response.status).toEqual(500);
			expect(response.body).toEqual({
				errors: { body: ERROR_FAILED_TO_SAVE_DATA }
			});
			expect(notifySend).not.toHaveBeenCalled();
		});

		test('returns 500 if updating the appeal fails', async () => {
			databaseConnector.appeal.findUnique.mockResolvedValue(fullPlanningAppeal);
			mockTx.appeal.update.mockRejectedValue(new Error('Database update failed'));

			const response = await request
				.post(`/appeals/${fullPlanningAppeal.id}/change-to-part-2`)
				.send({
					appealProcedure: 'writtenPart2',
					appealDueDate: '2026-12-15T17:00:00.000Z'
				})
				.set('azureAdUserId', azureAdUserId);

			expect(response.status).toEqual(500);
			expect(response.body).toEqual({
				errors: { body: ERROR_FAILED_TO_SAVE_DATA }
			});
			expect(notifySend).not.toHaveBeenCalled();
		});
	});
});

describe('Preview notify for change to part 2', () => {
	/** @type {typeof fullPlanningAppealData} */
	let fullPlanningAppeal;
	beforeEach(() => {
		fullPlanningAppeal = JSON.parse(JSON.stringify(fullPlanningAppealData));
	});
	afterEach(() => {
		jest.clearAllMocks();
	});

	describe('POST', () => {
		test('returns 200 and preview notify for change to part 2', async () => {
			databaseConnector.appeal.findUnique.mockResolvedValue(fullPlanningAppeal);
			const appealDueDate = '2026-12-15T17:00:00.000Z';
			renderTemplate.mockImplementation(
				(_templateName, personalisation) =>
					`${personalisation.appeal_reference_number}\n${personalisation.appeal_procedure}\n${personalisation.due_date}`
			);
			const response = await request
				.post(`/appeals/${fullPlanningAppeal.id}/change-to-part-2/notify-preview`)
				.send({
					appealProcedure: 'writtenPart2',
					appealDueDate: appealDueDate
				})
				.set('azureAdUserId', azureAdUserId);

			expect(response.status).toEqual(200);
			expect(response.body.appellant).toContain(fullPlanningAppeal.reference);
			expect(response.body.appellant).toContain('written representations (part 2)');
			expect(response.body.appellant).toContain(dateISOStringToDisplayDate(appealDueDate));
			expect(response.body.lpa).toContain(fullPlanningAppeal.reference);
			expect(response.body.lpa).toContain('written representations (part 2)');
			expect(response.body.lpa).toContain(dateISOStringToDisplayDate(appealDueDate));
			expect(notifySend).not.toHaveBeenCalled();
		});
	});
});
