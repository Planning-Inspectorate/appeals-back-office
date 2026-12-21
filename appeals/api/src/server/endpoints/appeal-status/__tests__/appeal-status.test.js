// @ts-nocheck
import { appealStatus, householdAppeal } from '#tests/appeals/mocks.js';
import { azureAdUserId } from '#tests/shared/mocks.js';
import { jest } from '@jest/globals';
import { CASE_RELATIONSHIP_LINKED } from '@pins/appeals/constants/support.js';
import { APPEAL_CASE_STATUS } from '@planning-inspectorate/data-model';
import supertest from 'supertest';
import { app } from '../../../app-test.js';

const { databaseConnector } = await import('#utils/database-connector.js');
const request = supertest(app);

describe('appeal status routes', () => {
	beforeEach(() => {
		jest.clearAllMocks();
	});

	afterEach(() => {
		jest.restoreAllMocks();
	});

	describe('/appeals/:appealId/appeal-status/roll-back', () => {
		describe('POST', () => {
			const appealId = 1;
			const status = APPEAL_CASE_STATUS.VALIDATION;

			test('successfully rolls back appeal status', async () => {
				const mockAppealStatus = {
					id: 1,
					appealId: 1,
					status: APPEAL_CASE_STATUS.VALIDATION,
					createdAt: new Date('2024-01-01T00:00:00.000Z'),
					valid: true
				};

				// Mock the appeal exists check
				databaseConnector.appeal.findUnique.mockResolvedValue({
					...householdAppeal,
					currentStatus: status
				});

				// Mock the repository method
				jest.spyOn(databaseConnector, '$transaction').mockImplementation(async (callback) => {
					// Mock the transaction callback execution
					const mockTx = {
						appealStatus: {
							findFirst: jest.fn().mockResolvedValue(mockAppealStatus),
							deleteMany: jest.fn().mockResolvedValue({ count: 1 }),
							update: jest.fn().mockResolvedValue(mockAppealStatus)
						},
						appeal: {
							update: jest.fn().mockResolvedValue({})
						}
					};
					return await callback(mockTx);
				});

				const response = await request
					.post(`/appeals/${appealId}/appeal-status/roll-back`)
					.send({ status })
					.set('azureAdUserId', azureAdUserId);

				expect(response.status).toEqual(200);
				expect(response.body).toEqual({
					...mockAppealStatus,
					createdAt: '2024-01-01T00:00:00.000Z'
				});
			});

			test('returns 400 when appeal status not found for rollback', async () => {
				// Mock the appeal exists check
				databaseConnector.appeal.findUnique.mockResolvedValue(householdAppeal);

				// Mock the repository method to throw error
				jest.spyOn(databaseConnector, '$transaction').mockImplementation(async (callback) => {
					const mockTx = {
						appealStatus: {
							findFirst: jest.fn().mockResolvedValue(null)
						}
					};
					return await callback(mockTx);
				});

				const response = await request
					.post(`/appeals/${appealId}/appeal-status/roll-back`)
					.send({ status })
					.set('azureAdUserId', azureAdUserId);

				expect(response.status).toEqual(400);
				expect(response.body).toEqual({
					error: `Appeal status ${status} not found for appeal ${appealId}`
				});
			});

			test('returns 500 when repository throws unknown exception', async () => {
				// Mock the appeal exists check
				databaseConnector.appeal.findUnique.mockResolvedValue(householdAppeal);

				// Mock the repository method to throw unknown exception
				jest.spyOn(databaseConnector, '$transaction').mockImplementation(() => {
					throw 'Unknown error';
				});

				const response = await request
					.post(`/appeals/${appealId}/appeal-status/roll-back`)
					.send({ status })
					.set('azureAdUserId', azureAdUserId);

				expect(response.status).toEqual(500);
				expect(response.body).toEqual({
					error: 'Failed to roll back appeal status'
				});
			});

			test('returns 400 when appealId is not numeric', async () => {
				const response = await request
					.post('/appeals/abc/appeal-status/roll-back')
					.send({ status })
					.set('azureAdUserId', azureAdUserId);

				expect(response.status).toEqual(400);
			});

			test('returns 400 when status is missing from request body', async () => {
				const response = await request
					.post(`/appeals/${appealId}/appeal-status/roll-back`)
					.send({})
					.set('azureAdUserId', azureAdUserId);

				expect(response.status).toEqual(400);
			});

			test('returns 400 when status is empty string', async () => {
				const response = await request
					.post(`/appeals/${appealId}/appeal-status/roll-back`)
					.send({ status: '' })
					.set('azureAdUserId', azureAdUserId);

				expect(response.status).toEqual(400);
			});

			test('returns 404 when appeal does not exist', async () => {
				databaseConnector.appeal.findUnique.mockResolvedValue(null);

				const response = await request
					.post(`/appeals/${appealId}/appeal-status/roll-back`)
					.send({ status })
					.set('azureAdUserId', azureAdUserId);

				expect(response.status).toEqual(404);
			});

			test('returns 400 when azureAdUserId header is missing', async () => {
				const response = await request
					.post(`/appeals/${appealId}/appeal-status/roll-back`)
					.send({ status });

				expect(response.status).toEqual(400);
			});
		});
	});

	describe('/appeals/:appealId/appeal-status/roll-back-to-validation', () => {
		describe('POST', () => {
			const appealId = 1;

			test.each([
				['parent', { childAppeals: [{ type: CASE_RELATIONSHIP_LINKED }] }],
				['child', { parentAppeals: [{ type: CASE_RELATIONSHIP_LINKED }] }]
			])('returns 400 when the appeal is a linked %s', async (_, linkedAppeal) => {
				databaseConnector.appeal.findUnique.mockResolvedValue({
					...householdAppeal,
					...linkedAppeal,
					appealStatus: [{ status: APPEAL_CASE_STATUS.INVALID, valid: true }]
				});

				const response = await request
					.post(`/appeals/${appealId}/appeal-status/roll-back-to-validation`)
					.set('azureAdUserId', azureAdUserId);

				expect(response.status).toEqual(400);
				expect(response.body).toEqual({
					error: `The endpoint currently does not support rolling back to validation for linked appeals, ${appealId} is a linked appeal`
				});
			});

			test('returns 400 when the current status is not invalid', async () => {
				databaseConnector.appeal.findUnique.mockResolvedValue({
					...householdAppeal,
					appealStatus: [{ status: APPEAL_CASE_STATUS.VALIDATION, valid: true }]
				});

				const response = await request
					.post(`/appeals/${appealId}/appeal-status/roll-back-to-validation`)
					.set('azureAdUserId', azureAdUserId);

				expect(response.status).toEqual(400);
				expect(response.body).toEqual({
					error: `The endpoint currently only supports rolling back to validation from invalid when marked invalid at validation, ${appealId} is at ${APPEAL_CASE_STATUS.VALIDATION}`
				});
			});

			test('returns 400 when the current status is invalid but the appeal was not marked as invalid at validation', async () => {
				databaseConnector.appeal.findUnique.mockResolvedValue({
					...householdAppeal,
					appealStatus: [
						{ status: APPEAL_CASE_STATUS.READY_TO_START, valid: false },
						{ status: APPEAL_CASE_STATUS.INVALID, valid: true }
					]
				});

				const response = await request
					.post(`/appeals/${appealId}/appeal-status/roll-back-to-validation`)
					.set('azureAdUserId', azureAdUserId);

				expect(response.status).toEqual(400);
				expect(response.body).toEqual({
					error: `The endpoint currently only supports rolling back to validation from invalid when marked invalid at validation, the appeal has gone beyond validation`
				});
			});

			test('successfully rolls back invalid appeals to validation and clears invalid data', async () => {
				const appellantCaseId = 42;
				const prevValidationStatus = {
					id: 2,
					appealId,
					status: APPEAL_CASE_STATUS.VALIDATION,
					createdAt: new Date('2026-07-31T13:22:50.655Z')
				};
				const invalidAppeal = {
					...householdAppeal,
					appealStatus: [
						{
							id: 1,
							status: 'assign_case_officer',
							createdAt: '2026-07-29T09:10:15.331Z',
							valid: false,
							appealId: appealId,
							subStateMachineName: null,
							compoundStateName: null
						},
						{
							id: 2,
							status: 'validation',
							createdAt: '2026-07-31T13:22:50.655Z',
							valid: false,
							appealId: appealId,
							subStateMachineName: null,
							compoundStateName: null
						},
						{
							id: 3,
							status: 'invalid',
							createdAt: '2026-07-31T13:23:23.404Z',
							valid: true,
							appealId: appealId,
							subStateMachineName: null,
							compoundStateName: null
						}
					]
				};

				databaseConnector.appeal.findUnique.mockResolvedValue(invalidAppeal);
				databaseConnector.appellantCase.findUnique.mockResolvedValue({ id: appellantCaseId });
				databaseConnector.appealStatus.findFirst.mockResolvedValue(prevValidationStatus);
				databaseConnector.appealStatus.update.mockResolvedValue({
					...prevValidationStatus,
					valid: true
				});

				databaseConnector.appellantCaseInvalidReasonText.deleteMany.mockResolvedValue({});
				databaseConnector.appellantCaseInvalidReasonsSelected.deleteMany.mockResolvedValue({});
				databaseConnector.appellantCaseEnforcementInvalidReasonText.deleteMany.mockResolvedValue(
					{}
				);
				databaseConnector.appellantCaseEnforcementInvalidReasonsSelected.deleteMany.mockResolvedValue(
					{}
				);
				databaseConnector.appellantCaseEnforcementMissingDocumentText.deleteMany.mockResolvedValue(
					{}
				);
				databaseConnector.appellantCaseEnforcementMissingDocumentsSelected.deleteMany.mockResolvedValue(
					{}
				);
				databaseConnector.appellantCaseEnforcementGroundsMismatchFactsText.deleteMany.mockResolvedValue(
					{}
				);
				databaseConnector.appellantCaseEnforcementGroundsMismatchFactsSelected.deleteMany.mockResolvedValue(
					{}
				);
				databaseConnector.appeal.update.mockResolvedValue({});
				databaseConnector.appellantCase.update.mockResolvedValue({});
				databaseConnector.enforcementNoticeAppealOutcome.deleteMany.mockResolvedValue({});

				const response = await request
					.post(`/appeals/${appealId}/appeal-status/roll-back-to-validation`)
					.set('azureAdUserId', azureAdUserId);

				expect(response.status).toEqual(200);
				expect(response.body).toEqual({
					...prevValidationStatus,
					valid: true,
					createdAt: prevValidationStatus.createdAt.toISOString()
				});

				expect(databaseConnector.appellantCase.findUnique).toHaveBeenCalledWith({
					where: { appealId },
					select: { id: true }
				});
				expect(databaseConnector.appellantCaseInvalidReasonText.deleteMany).toHaveBeenCalledWith({
					where: { appellantCaseId }
				});
				expect(
					databaseConnector.appellantCaseInvalidReasonsSelected.deleteMany
				).toHaveBeenCalledWith({
					where: { appellantCaseId }
				});
				expect(
					databaseConnector.appellantCaseEnforcementInvalidReasonText.deleteMany
				).toHaveBeenCalledWith({
					where: { appellantCaseId }
				});
				expect(
					databaseConnector.appellantCaseEnforcementInvalidReasonsSelected.deleteMany
				).toHaveBeenCalledWith({
					where: { appellantCaseId }
				});
				expect(
					databaseConnector.appellantCaseEnforcementMissingDocumentText.deleteMany
				).toHaveBeenCalledWith({
					where: { appellantCaseId }
				});
				expect(
					databaseConnector.appellantCaseEnforcementMissingDocumentsSelected.deleteMany
				).toHaveBeenCalledWith({
					where: { appellantCaseId }
				});
				expect(
					databaseConnector.appellantCaseEnforcementGroundsMismatchFactsText.deleteMany
				).toHaveBeenCalledWith({
					where: { appellantCaseId }
				});
				expect(
					databaseConnector.appellantCaseEnforcementGroundsMismatchFactsSelected.deleteMany
				).toHaveBeenCalledWith({
					where: { appellantCaseId }
				});
				expect(databaseConnector.enforcementNoticeAppealOutcome.deleteMany).toHaveBeenCalledWith({
					where: { appealId }
				});
				expect(databaseConnector.appeal.update).toHaveBeenCalledWith(
					expect.objectContaining({
						where: { id: appealId },
						data: expect.objectContaining({ caseValidDate: null })
					})
				);
				expect(databaseConnector.appellantCase.update).toHaveBeenCalledWith({
					where: { appealId },
					data: { appellantCaseValidationOutcomeId: null }
				});
			});
		});
	});

	describe('/appeals/:appealId/appeal-status/:status/created-date', () => {
		describe('GET', () => {
			const appealId = 1;
			const status = APPEAL_CASE_STATUS.VALIDATION;

			test('returns 200 with created date for status and appeal', async () => {
				databaseConnector.appeal.findUnique.mockResolvedValue(householdAppeal);
				databaseConnector.appealStatus.findFirst.mockResolvedValue(appealStatus);
				const expectedDate = { createdDate: '2050-01-01T00:00:00.000Z' };
				const response = await request
					.get(`/appeals/${appealId}/appeal-status/${status}/created-date`)
					.set('azureAdUserId', azureAdUserId);

				expect(response.status).toEqual(200);
				expect(response.body).toEqual(expectedDate);
			});

			test('returns 404 when the appeal is not found for that appealId', async () => {
				databaseConnector.appeal.findUnique.mockResolvedValue({});

				const response = await request
					.get(`/appeals/${appealId}/appeal-status/${status}/created-date`)
					.set('azureAdUserId', azureAdUserId);

				expect(response.status).toEqual(404);
			});

			test('returns 400 when the status is not part of accepted list', async () => {
				const invalidAppealStatus = 'STATUS_DOES_NOT_EXIST';
				databaseConnector.appeal.findUnique.mockResolvedValue(householdAppeal);

				const response = await request
					.get(`/appeals/${appealId}/appeal-status/${invalidAppealStatus}/created-date`)
					.set('azureAdUserId', azureAdUserId);

				expect(response.status).toEqual(400);
				expect(response.body).toEqual({
					errors: {
						status: `Must be one of the following values: ${Object.values(APPEAL_CASE_STATUS).join(', ')}`
					}
				});
			});

			test('should return an empty object if no status found for that appealId', async () => {
				databaseConnector.appeal.findUnique.mockResolvedValue(householdAppeal);
				databaseConnector.appealStatus.findFirst.mockResolvedValue();

				const response = await request
					.get(`/appeals/${appealId}/appeal-status/${status}/created-date`)
					.set('azureAdUserId', azureAdUserId);

				expect(response.status).toEqual(200);
				expect(response.body).toEqual({});
			});
		});
	});
});
