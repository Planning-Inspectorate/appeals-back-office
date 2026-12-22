// @ts-nocheck
import { jest } from '@jest/globals';
import { request } from '../../../app-test.js';

import {
	advertisementAppeal,
	enforcementNoticeAppeal,
	fullPlanningAppeal as fullPlanningAppealData
} from '#tests/appeals/mocks.js';
import { azureAdUserId } from '#tests/shared/mocks.js';
import { trimAppealType } from '#utils/string-utils.js';
import { APPEAL_TYPE } from '@pins/appeals/constants/common.js';
import { ERROR_FAILED_TO_SAVE_DATA } from '@pins/appeals/constants/support.js';
import { APPEAL_CASE_STATUS, APPEAL_CASE_TYPE } from '@planning-inspectorate/data-model';

const { databaseConnector } = await import('#utils/database-connector.js');

describe('inquiry routes', () => {
	/** @type {typeof fullPlanningAppealData} */
	let fullPlanningAppeal;
	const address = {
		addressLine1: fullPlanningAppealData.address.addressLine1,
		addressLine2: fullPlanningAppealData.address.addressLine2,
		town: fullPlanningAppealData.address.addressTown,
		county: fullPlanningAppealData.address.addressCounty,
		postcode: fullPlanningAppealData.address.postcode,
		country: fullPlanningAppealData.address.addressCountry
	};
	const inquiry = {
		...fullPlanningAppealData.inquiry,
		inquiryStartTime: new Date('2999-01-01T12:00:00.000Z'),
		inquiryEndTime: new Date('2999-01-01T13:00:00.000Z'),
		estimatedDays: 6
	};

	beforeEach(() => {
		fullPlanningAppeal = JSON.parse(JSON.stringify(fullPlanningAppealData));
		// @ts-ignore
		databaseConnector.appeal.findUnique.mockResolvedValue({
			inquiry,
			fullPlanningAppeal
		});
		// @ts-ignore
		databaseConnector.inquiry.findUnique.mockResolvedValue({ ...inquiry });
		// @ts-ignore
		databaseConnector.user.upsert.mockResolvedValue({ id: 1, azureAdUserId });

		const mockTx = {
			address: { create: jest.fn() },
			inquiry: { create: jest.fn() },
			inquiryEstimate: { create: jest.fn() },
			appealTimetable: { create: jest.fn() }
		};
		mockTx.address.create.mockResolvedValue({ id: 99, ...address });
		mockTx.inquiry.create.mockResolvedValue(inquiry);
		mockTx.inquiryEstimate.create.mockResolvedValue({ id: 1, estimatedTime: 9, appealId: 2 });
		mockTx.appealTimetable.create.mockResolvedValue({});
		databaseConnector.$transaction = jest.fn();
		databaseConnector.$transaction.mockResolvedValue({
			inquiry: {
				id: 2
			},
			timetableData: {
				lpaQuestionnaireDueDate: '2025-01-20',
				lpaStatementDueDate: '2025-01-21',
				planningObligationDueDate: '2025-01-23',
				finalCommentsDueDate: '2025-01-22',
				statementOfCommonGroundDueDate: '2025-01-24',
				ipCommentsDueDate: '2025-01-25',
				proofOfEvidenceAndWitnessesDueDate: '2025-01-26',
				caseManagementConferenceDueDate: '2025-01-27'
			}
		});
	});
	afterEach(() => {
		jest.clearAllMocks();
		jest.useRealTimers();
	});

	describe('/:appealId/inquiry on start case', () => {
		let requestData = null;
		const inquiryAddress = {
			addressLine1: 'Court 2',
			addressLine2: '24 Court Street',
			country: 'United Kingdom',
			county: 'Test County',
			postcode: 'AB12 3CD',
			town: 'Test Town'
		};
		beforeEach(() => {
			requestData = {
				inquiryStartTime: '2999-01-01T13:00:00.000Z',
				address: inquiryAddress,
				inspector_name: null,
				ipCommentsDueDate: new Date('2999-01-01T14:00:00.000Z'),
				lpaQuestionnaireDueDate: new Date('2999-01-01T15:00:00.000Z'),
				planningObligationDueDate: new Date('2999-01-01T16:00:00.000Z'),
				proofOfEvidenceAndWitnessesDueDate: new Date('2999-01-01T17:00:00.000Z'),
				caseManagementConferenceDueDate: new Date('2999-01-01T21:00:00.000Z'),
				startDate: new Date('2999-01-01T18:00:00.000Z'),
				statementDueDate: new Date('2999-01-01T19:00:00.000Z'),
				statementOfCommonGroundDueDate: new Date('2999-01-01T20:00:00.000Z'),
				isStartCase: true
			};
		});

		describe('POST', () => {
			test.each([
				['fullPlanningAppeal', fullPlanningAppealData, 'appeal-valid-start-case-s78-inquiry', true],
				[
					'advertisementAppeal',
					advertisementAppeal,
					'appeal-valid-start-case-advertisement-inquiry',
					false
				]
			])(
				'creates a %s single inquiry with address',
				async (_, appeal, expectedTemplateName, recipientAppendix) => {
					databaseConnector.appeal.findUnique.mockResolvedValue(appeal);

					// @ts-ignore
					const response = await request
						.post(`/appeals/${appeal.id}/inquiry`)
						.send(requestData)
						.set('azureAdUserId', azureAdUserId);

					['Inquiry set up on 1 January 2999', 'The inquiry address has been added'].forEach(
						(details) => {
							expect(databaseConnector.auditTrail.create).toHaveBeenCalledWith({
								data: {
									appealId: appeal.id,
									details,
									loggedAt: expect.any(Date),
									userId: 1
								}
							});
						}
					);
					const personalisation = {
						appeal_reference_number: '1345264',
						appeal_type: trimAppealType(appeal.appealType.type),
						site_address: '96 The Avenue, Leftfield, Maidstone, Kent, MD21 5XY, United Kingdom',
						lpa_reference: '48269/APP/2021/1482',
						inquiry_date: '1 January 2999',
						inquiry_time: '1:00pm',
						inspector_name: null,
						inquiry_address:
							'Court 2, 24 Court Street, Test Town, Test County, AB12 3CD, United Kingdom',
						team_email_address: 'caseofficers@planninginspectorate.gov.uk',
						statement_of_common_ground_deadline: '24 January 2025',
						lpa_statement_deadline: '21 January 2025',
						planning_obligation_deadline: '23 January 2025',
						final_comments_deadline: '22 January 2025',
						proof_of_evidence_and_witnesses_deadline: '26 January 2025',
						case_management_conference_deadline: '27 January 2025',
						questionnaire_due_date: '20 January 2025',
						ip_comments_deadline: '25 January 2025',
						is_lpa: false,
						inquiry_expected_days: '',
						start_date: '1 January 2999'
					};

					expect(mockNotifySend).toHaveBeenCalledTimes(2);

					expect(mockNotifySend).toHaveBeenNthCalledWith(1, {
						notifyClient: expect.anything(),
						personalisation,
						recipientEmail: appeal.agent.email,
						templateName: recipientAppendix
							? expectedTemplateName + '-appellant'
							: expectedTemplateName
					});

					expect(mockNotifySend).toHaveBeenNthCalledWith(2, {
						notifyClient: expect.anything(),
						personalisation: { ...personalisation, is_lpa: true },
						recipientEmail: appeal.lpa.email,
						templateName: recipientAppendix ? expectedTemplateName + '-lpa' : expectedTemplateName
					});

					expect(mockBroadcasters.broadcastAppeal).toHaveBeenCalledWith(appeal.id);
					expect(mockBroadcasters.broadcastEvent).toHaveBeenCalledWith(2, 'inquiry', 'Create');

					expect(response.status).toEqual(201);
				}
			);

			test('includes enforcement grounds in the start-case inquiry notification', async () => {
				const appeal = {
					...enforcementNoticeAppeal,
					appealGrounds: [{ ground: { groundRef: 'b' } }, { ground: { groundRef: 'a' } }]
				};
				databaseConnector.appeal.findUnique.mockResolvedValue(appeal);

				const response = await request
					.post(`/appeals/${appeal.id}/inquiry`)
					.send(requestData)
					.set('azureAdUserId', azureAdUserId);

				expect(response.status).toEqual(201);
				expect(mockNotifySend).toHaveBeenCalledWith(
					expect.objectContaining({
						templateName: 'appeal-valid-start-case-enforcement-inquiry-appellant',
						personalisation: expect.objectContaining({
							appeal_grounds: ['a', 'b']
						})
					})
				);
			});

			test.each(['statementOfCommonGroundDueDate', 'caseManagementConferenceDueDate'])(
				'allows an empty %s when starting a case',
				async (dateField) => {
					databaseConnector.appeal.findUnique.mockResolvedValue(fullPlanningAppealData);

					const response = await request
						.post(`/appeals/${fullPlanningAppealData.id}/inquiry`)
						.send({ ...requestData, [dateField]: '' })
						.set('azureAdUserId', azureAdUserId);

					expect(response.status).toEqual(201);
				}
			);

			test.each(['statementOfCommonGroundDueDate', 'caseManagementConferenceDueDate'])(
				'rejects an invalid %s when starting a case',
				async (dateField) => {
					databaseConnector.appeal.findUnique.mockResolvedValue(fullPlanningAppealData);

					const response = await request
						.post(`/appeals/${fullPlanningAppealData.id}/inquiry`)
						.send({ ...requestData, [dateField]: 'not-a-date' })
						.set('azureAdUserId', azureAdUserId);

					expect(response.status).toEqual(400);
				}
			);

			test.each([
				['a string', '2025-01-22', '22 January 2025'],
				['a Date', new Date('2025-01-22T00:00:00.000Z'), '22 January 2025'],
				['missing', undefined, '']
			])('formats the final comments deadline when %s', async (_, deadline, expected) => {
				databaseConnector.appeal.findUnique.mockResolvedValue(fullPlanningAppeal);
				databaseConnector.$transaction.mockResolvedValue({
					inquiry: { id: 2 },
					timetableData: { finalCommentsDueDate: deadline }
				});

				const response = await request
					.post(`/appeals/${fullPlanningAppeal.id}/inquiry`)
					.send(requestData)
					.set('azureAdUserId', azureAdUserId);

				expect(response.status).toEqual(201);
				expect(mockNotifySend).toHaveBeenCalledWith(
					expect.objectContaining({
						personalisation: expect.objectContaining({
							final_comments_deadline: expected
						})
					})
				);
			});

			test('creates a single inquiry and notifies Rule 6 party', async () => {
				const rule6Party = {
					id: 1,
					serviceUser: {
						email: 'rule6@example.com'
					}
				};
				const appealWithRule6 = {
					...fullPlanningAppeal,
					appealRule6Parties: [rule6Party]
				};

				databaseConnector.appeal.findUnique.mockResolvedValue(appealWithRule6);

				const response = await request
					.post(`/appeals/${fullPlanningAppeal.id}/inquiry`)
					.send(requestData)
					.set('azureAdUserId', azureAdUserId);

				expect(response.status).toEqual(201);

				expect(mockNotifySend).toHaveBeenCalledTimes(3);
				expect(mockNotifySend).toHaveBeenCalledWith(
					expect.objectContaining({
						recipientEmail: 'rule6@example.com',
						personalisation: expect.objectContaining({
							is_lpa: false
						})
					})
				);
			});

			test('creates a single inquiry with no address or inquiryEndTime', async () => {
				// @ts-ignore
				databaseConnector.appeal.findUnique.mockResolvedValue(fullPlanningAppeal);

				const response = await request
					.post(`/appeals/${fullPlanningAppeal.id}/inquiry`)
					.send({ ...requestData, inquiryStartTime: inquiry.inquiryStartTime, address: undefined })
					.set('azureAdUserId', azureAdUserId);

				expect(databaseConnector.auditTrail.create).toHaveBeenCalledWith({
					data: {
						appealId: fullPlanningAppeal.id,
						details: 'Inquiry set up on 1 January 2999',
						loggedAt: expect.any(Date),
						userId: 1
					}
				});

				expect(mockBroadcasters.broadcastAppeal).toHaveBeenCalledWith(fullPlanningAppeal.id);
				expect(mockBroadcasters.broadcastEvent).toHaveBeenCalledTimes(1);

				expect(response.status).toEqual(201);
			});

			test('returns an error if appealId is not provided', async () => {
				const { inquiry } = fullPlanningAppeal;

				// @ts-ignore
				databaseConnector.appeal.findUnique.mockResolvedValue(fullPlanningAppeal);

				const response = await request
					.post(`/appeals/inquiry`)
					.send({
						...requestData,
						inquiryStartTime: inquiry.inquiryStartTime,
						inquiryEndTime: inquiry.inquiryEndTime,
						address
					})
					.set('azureAdUserId', azureAdUserId);

				expect(response.status).toEqual(405);
				expect(response.body).toEqual({
					errors: 'Method is not allowed'
				});
			});
			test('returns an error if appealId is not a number', async () => {
				const { inquiry } = fullPlanningAppeal;

				// @ts-ignore
				databaseConnector.appeal.findUnique.mockResolvedValue(fullPlanningAppeal);

				const response = await request
					.post(`/appeals/appealId/inquiry`)
					.send({
						...requestData,
						inquiryStartTime: inquiry.inquiryStartTime,
						inquiryEndTime: inquiry.inquiryEndTime,
						address
					})
					.set('azureAdUserId', azureAdUserId);

				expect(response.status).toEqual(400);
				expect(response.body).toEqual({
					errors: { appealId: 'must be a number' }
				});
			});

			test('returns an error if inquiryStartTime is not provided', async () => {
				const { inquiry } = fullPlanningAppeal;

				// @ts-ignore
				databaseConnector.appeal.findUnique.mockResolvedValue(fullPlanningAppeal);

				const response = await request
					.post(`/appeals/${fullPlanningAppeal.id}/inquiry`)
					.send({
						...requestData,
						inquiryStartTime: undefined,
						inquiryEndTime: inquiry.inquiryEndTime,
						address
					})
					.set('azureAdUserId', azureAdUserId);

				expect(response.status).toEqual(400);
				expect(response.body).toEqual({
					errors: {
						inquiryStartTime: 'must be a valid utc date time format'
					}
				});
			});

			test('returns an error if inquiryStartTime is not a valid date', async () => {
				const { inquiry } = fullPlanningAppeal;

				// @ts-ignore
				databaseConnector.appeal.findUnique.mockResolvedValue(fullPlanningAppeal);

				const response = await request
					.post(`/appeals/${fullPlanningAppeal.id}/inquiry`)
					.send({
						...requestData,
						inquiryEndTime: inquiry.inquiryEndTime,
						address,
						inquiryStartTime: 'inquiryStartTime'
					})
					.set('azureAdUserId', azureAdUserId);

				expect(response.status).toEqual(400);
				expect(response.body).toEqual({
					errors: {
						inquiryStartTime: 'must be a valid utc date time format'
					}
				});
			});

			test('does not return an error if inquiryEndTime is not provided', async () => {
				const { inquiry } = fullPlanningAppeal;

				// @ts-ignore
				databaseConnector.appeal.findUnique.mockResolvedValue(fullPlanningAppeal);

				const response = await request
					.post(`/appeals/${fullPlanningAppeal.id}/inquiry`)
					.send({ ...requestData, inquiryStartTime: inquiry.inquiryStartTime, address })
					.set('azureAdUserId', azureAdUserId);

				expect(response.status).toEqual(201);
			});

			test('returns an error if inquiryEndTime is not a valid date', async () => {
				const { inquiry } = fullPlanningAppeal;

				// @ts-ignore
				databaseConnector.appeal.findUnique.mockResolvedValue(fullPlanningAppeal);

				const response = await request
					.post(`/appeals/${fullPlanningAppeal.id}/inquiry`)
					.send({
						...requestData,
						inquiryStartTime: inquiry.inquiryStartTime,
						address,
						inquiryEndTime: 'inquiryEndTime'
					})
					.set('azureAdUserId', azureAdUserId);

				expect(response.status).toEqual(400);
				expect(response.body).toEqual({
					errors: {
						inquiryEndTime: 'must be a valid utc date time format'
					}
				});
			});

			test('returns an error if addressLine1 is not provided', async () => {
				const { inquiry } = fullPlanningAppeal;

				// @ts-ignore
				databaseConnector.appeal.findUnique.mockResolvedValue(fullPlanningAppeal);

				const response = await request
					.post(`/appeals/${fullPlanningAppeal.id}/inquiry`)
					.send({
						...requestData,
						inquiryStartTime: inquiry.inquiryStartTime,
						inquiryEndTime: inquiry.inquiryEndTime,
						address: {
							addressLine2: inquiry.address.addressLine2,
							country: inquiry.address.addressCountry,
							county: inquiry.address.addressCounty,
							postcode: inquiry.address.postcode,
							town: inquiry.address.addressTown
						}
					})
					.set('azureAdUserId', azureAdUserId);

				expect(response.status).toEqual(400);
				expect(response.body).toEqual({
					errors: {
						'address.addressLine1': 'must be a string'
					}
				});
			});
			test('returns an error if addressLine1 is not a string', async () => {
				const { inquiry } = fullPlanningAppeal;

				// @ts-ignore
				databaseConnector.appeal.findUnique.mockResolvedValue(fullPlanningAppeal);

				const response = await request
					.post(`/appeals/${fullPlanningAppeal.id}/inquiry`)
					.send({
						...requestData,
						inquiryStartTime: inquiry.inquiryStartTime,
						inquiryEndTime: inquiry.inquiryEndTime,
						address: {
							addressLine1: 123,
							addressLine2: inquiry.address.addressLine2,
							country: inquiry.address.addressCountry,
							county: inquiry.address.addressCounty,
							postcode: inquiry.address.postcode,
							town: inquiry.address.addressTown
						}
					})
					.set('azureAdUserId', azureAdUserId);

				expect(response.status).toEqual(400);
				expect(response.body).toEqual({
					errors: {
						'address.addressLine1': 'must be a string'
					}
				});
			});
			test('returns an error if addressLine1 is greater than 250 characters', async () => {
				const { inquiry } = fullPlanningAppeal;

				// @ts-ignore
				databaseConnector.appeal.findUnique.mockResolvedValue(fullPlanningAppeal);

				const response = await request
					.post(`/appeals/${fullPlanningAppeal.id}/inquiry`)
					.send({
						...requestData,
						inquiryStartTime: inquiry.inquiryStartTime,
						inquiryEndTime: inquiry.inquiryEndTime,
						address: {
							addressLine1: 'a'.repeat(251),
							addressLine2: inquiry.address.addressLine2,
							country: inquiry.address.addressCountry,
							county: inquiry.address.addressCounty,
							postcode: inquiry.address.postcode,
							town: inquiry.address.addressTown
						}
					})
					.set('azureAdUserId', azureAdUserId);

				expect(response.status).toEqual(400);
				expect(response.body).toEqual({
					errors: {
						'address.addressLine1': 'must be 250 characters or less'
					}
				});
			});

			test('returns an error if addressLine2 is not a string', async () => {
				const { inquiry } = fullPlanningAppeal;

				// @ts-ignore
				databaseConnector.appeal.findUnique.mockResolvedValue(fullPlanningAppeal);

				const response = await request
					.post(`/appeals/${fullPlanningAppeal.id}/inquiry`)
					.send({
						...requestData,
						inquiryStartTime: inquiry.inquiryStartTime,
						inquiryEndTime: inquiry.inquiryEndTime,
						address: {
							addressLine1: inquiry.address.addressLine1,
							addressLine2: 123,
							country: inquiry.address.addressCountry,
							county: inquiry.address.addressCounty,
							postcode: inquiry.address.postcode,
							town: inquiry.address.addressTown
						}
					})
					.set('azureAdUserId', azureAdUserId);

				expect(response.status).toEqual(400);
				expect(response.body).toEqual({
					errors: {
						'address.addressLine2': 'must be a string'
					}
				});
			});
			test('returns an error if addressLine2 is greater than 250 characters', async () => {
				const { inquiry } = fullPlanningAppeal;

				// @ts-ignore
				databaseConnector.appeal.findUnique.mockResolvedValue(fullPlanningAppeal);

				const response = await request
					.post(`/appeals/${fullPlanningAppeal.id}/inquiry`)
					.send({
						...requestData,
						inquiryStartTime: inquiry.inquiryStartTime,
						inquiryEndTime: inquiry.inquiryEndTime,
						address: {
							addressLine1: inquiry.address.addressLine1,
							addressLine2: 'a'.repeat(251),
							country: inquiry.address.addressCountry,
							county: inquiry.address.addressCounty,
							postcode: inquiry.address.postcode,
							town: inquiry.address.addressTown
						}
					})
					.set('azureAdUserId', azureAdUserId);

				expect(response.status).toEqual(400);
				expect(response.body).toEqual({
					errors: {
						'address.addressLine2': 'must be 250 characters or less'
					}
				});
			});

			test('returns an error if town is not provided', async () => {
				const { inquiry } = fullPlanningAppeal;

				// @ts-ignore
				databaseConnector.appeal.findUnique.mockResolvedValue(fullPlanningAppeal);

				const response = await request
					.post(`/appeals/${fullPlanningAppeal.id}/inquiry`)
					.send({
						...requestData,
						inquiryStartTime: inquiry.inquiryStartTime,
						inquiryEndTime: inquiry.inquiryEndTime,
						address: {
							addressLine1: inquiry.address.addressLine1,
							addressLine2: inquiry.address.addressLine2,
							country: inquiry.address.addressCountry,
							county: inquiry.address.addressCounty,
							postcode: inquiry.address.postcode
						}
					})
					.set('azureAdUserId', azureAdUserId);

				expect(response.status).toEqual(400);
				expect(response.body).toEqual({
					errors: {
						'address.town': 'must be a string'
					}
				});
			});
			test('returns an error if town is not a string', async () => {
				const { inquiry } = fullPlanningAppeal;

				// @ts-ignore
				databaseConnector.appeal.findUnique.mockResolvedValue(fullPlanningAppeal);

				const response = await request
					.post(`/appeals/${fullPlanningAppeal.id}/inquiry`)
					.send({
						...requestData,
						inquiryStartTime: inquiry.inquiryStartTime,
						inquiryEndTime: inquiry.inquiryEndTime,
						address: {
							addressLine1: inquiry.address.addressLine1,
							addressLine2: inquiry.address.addressLine2,
							country: inquiry.address.addressCountry,
							county: inquiry.address.addressCounty,
							postcode: inquiry.address.postcode,
							town: 123
						}
					})
					.set('azureAdUserId', azureAdUserId);

				expect(response.status).toEqual(400);
				expect(response.body).toEqual({
					errors: {
						'address.town': 'must be a string'
					}
				});
			});
			test('returns an error if town is greater than 250 characters', async () => {
				const { inquiry } = fullPlanningAppeal;

				// @ts-ignore
				databaseConnector.appeal.findUnique.mockResolvedValue(fullPlanningAppeal);

				const response = await request
					.post(`/appeals/${fullPlanningAppeal.id}/inquiry`)
					.send({
						...requestData,
						inquiryStartTime: inquiry.inquiryStartTime,
						inquiryEndTime: inquiry.inquiryEndTime,
						address: {
							addressLine1: inquiry.address.addressLine1,
							addressLine2: inquiry.address.addressLine2,
							country: inquiry.address.addressCountry,
							county: inquiry.address.addressCounty,
							postcode: inquiry.address.postcode,
							town: 'a'.repeat(251)
						}
					})
					.set('azureAdUserId', azureAdUserId);

				expect(response.status).toEqual(400);
				expect(response.body).toEqual({
					errors: {
						'address.town': 'must be 250 characters or less'
					}
				});
			});

			test('returns an error if country is not a string', async () => {
				const { inquiry } = fullPlanningAppeal;

				// @ts-ignore
				databaseConnector.appeal.findUnique.mockResolvedValue(fullPlanningAppeal);

				const response = await request
					.post(`/appeals/${fullPlanningAppeal.id}/inquiry`)
					.send({
						...requestData,
						inquiryStartTime: inquiry.inquiryStartTime,
						inquiryEndTime: inquiry.inquiryEndTime,
						address: {
							addressLine1: inquiry.address.addressLine1,
							addressLine2: inquiry.address.addressLine2,
							country: 123,
							county: inquiry.address.addressCounty,
							postcode: inquiry.address.postcode,
							town: inquiry.address.addressTown
						}
					})
					.set('azureAdUserId', azureAdUserId);

				expect(response.status).toEqual(400);
				expect(response.body).toEqual({
					errors: {
						'address.country': 'must be a string'
					}
				});
			});
			test('returns an error if country is greater than 250 characters', async () => {
				const { inquiry } = fullPlanningAppeal;

				// @ts-ignore
				databaseConnector.appeal.findUnique.mockResolvedValue(fullPlanningAppeal);

				const response = await request
					.post(`/appeals/${fullPlanningAppeal.id}/inquiry`)
					.send({
						...requestData,
						inquiryStartTime: inquiry.inquiryStartTime,
						inquiryEndTime: inquiry.inquiryEndTime,
						address: {
							addressLine1: inquiry.address.addressLine1,
							addressLine2: inquiry.address.addressLine2,
							country: 'a'.repeat(251),
							county: inquiry.address.addressCounty,
							postcode: inquiry.address.postcode,
							town: inquiry.address.addressTown
						}
					})
					.set('azureAdUserId', azureAdUserId);

				expect(response.status).toEqual(400);
				expect(response.body).toEqual({
					errors: {
						'address.country': 'must be 250 characters or less'
					}
				});
			});

			test('returns an error if county is not a string', async () => {
				const { inquiry } = fullPlanningAppeal;

				// @ts-ignore
				databaseConnector.appeal.findUnique.mockResolvedValue(fullPlanningAppeal);

				const response = await request
					.post(`/appeals/${fullPlanningAppeal.id}/inquiry`)
					.send({
						...requestData,
						inquiryStartTime: inquiry.inquiryStartTime,
						inquiryEndTime: inquiry.inquiryEndTime,
						address: {
							addressLine1: inquiry.address.addressLine1,
							addressLine2: inquiry.address.addressLine2,
							country: inquiry.address.addressCountry,
							county: 123,
							postcode: inquiry.address.postcode,
							town: inquiry.address.addressTown
						}
					})
					.set('azureAdUserId', azureAdUserId);

				expect(response.status).toEqual(400);
				expect(response.body).toEqual({
					errors: {
						'address.county': 'must be a string'
					}
				});
			});
			test('returns an error if county is greater than 250 characters', async () => {
				const { inquiry } = fullPlanningAppeal;

				// @ts-ignore
				databaseConnector.appeal.findUnique.mockResolvedValue(fullPlanningAppeal);

				const response = await request
					.post(`/appeals/${fullPlanningAppeal.id}/inquiry`)
					.send({
						...requestData,
						inquiryStartTime: inquiry.inquiryStartTime,
						inquiryEndTime: inquiry.inquiryEndTime,
						address: {
							addressLine1: inquiry.address.addressLine1,
							addressLine2: inquiry.address.addressLine2,
							country: inquiry.address.addressCountry,
							county: 'a'.repeat(251),
							postcode: inquiry.address.postcode,
							town: inquiry.address.addressTown
						}
					})
					.set('azureAdUserId', azureAdUserId);

				expect(response.status).toEqual(400);
				expect(response.body).toEqual({
					errors: {
						'address.county': 'must be 250 characters or less'
					}
				});
			});

			test('returns an error if postcode is not provided', async () => {
				const { inquiry } = fullPlanningAppeal;

				// @ts-ignore
				databaseConnector.appeal.findUnique.mockResolvedValue(fullPlanningAppeal);

				const response = await request
					.post(`/appeals/${fullPlanningAppeal.id}/inquiry`)
					.send({
						...requestData,
						inquiryStartTime: inquiry.inquiryStartTime,
						inquiryEndTime: inquiry.inquiryEndTime,
						address: {
							addressLine1: inquiry.address.addressLine1,
							addressLine2: inquiry.address.addressLine2,
							country: inquiry.address.addressCountry,
							county: inquiry.address.addressCounty,
							town: inquiry.address.addressTown
						}
					})
					.set('azureAdUserId', azureAdUserId);

				expect(response.status).toEqual(400);
				expect(response.body).toEqual({
					errors: {
						'address.postcode': 'must be a string'
					}
				});
			});
			test('returns an error if postcode is not a string', async () => {
				const { inquiry } = fullPlanningAppeal;

				// @ts-ignore
				databaseConnector.appeal.findUnique.mockResolvedValue(fullPlanningAppeal);

				const response = await request
					.post(`/appeals/${fullPlanningAppeal.id}/inquiry`)
					.send({
						...requestData,
						inquiryStartTime: inquiry.inquiryStartTime,
						inquiryEndTime: inquiry.inquiryEndTime,
						address: {
							addressLine1: inquiry.address.addressLine1,
							addressLine2: inquiry.address.addressLine2,
							country: inquiry.address.addressCountry,
							county: inquiry.address.addressCounty,
							postcode: 123,
							town: inquiry.address.addressTown
						}
					})
					.set('azureAdUserId', azureAdUserId);

				expect(response.status).toEqual(400);
				expect(response.body).toEqual({
					errors: {
						'address.postcode': 'must be a string'
					}
				});
			});
			test('returns an error if postcode is greater than 8 characters', async () => {
				const { inquiry } = fullPlanningAppeal;

				// @ts-ignore
				databaseConnector.appeal.findUnique.mockResolvedValue(fullPlanningAppeal);

				const response = await request
					.post(`/appeals/${fullPlanningAppeal.id}/inquiry`)
					.send({
						...requestData,
						inquiryStartTime: inquiry.inquiryStartTime,
						inquiryEndTime: inquiry.inquiryEndTime,
						address: {
							addressLine1: inquiry.address.addressLine1,
							addressLine2: inquiry.address.addressLine2,
							country: inquiry.address.addressCountry,
							county: inquiry.address.addressCounty,
							postcode: 'a'.repeat(9),
							town: inquiry.address.addressTown
						}
					})
					.set('azureAdUserId', azureAdUserId);

				expect(response.status).toEqual(400);
				expect(response.body).toEqual({
					errors: {
						'address.postcode': 'must be 8 characters or less'
					}
				});
			});
			test('returns an error if postcode is not a valid UK postcode', async () => {
				const { inquiry } = fullPlanningAppeal;

				// @ts-ignore
				databaseConnector.appeal.findUnique.mockResolvedValue(fullPlanningAppeal);

				const response = await request
					.post(`/appeals/${fullPlanningAppeal.id}/inquiry`)
					.send({
						...requestData,
						inquiryStartTime: inquiry.inquiryStartTime,
						inquiryEndTime: inquiry.inquiryEndTime,
						address: {
							addressLine1: inquiry.address.addressLine1,
							addressLine2: inquiry.address.addressLine2,
							country: inquiry.address.addressCountry,
							county: inquiry.address.addressCounty,
							postcode: 'ZZ999XZZ',
							town: inquiry.address.addressTown
						}
					})
					.set('azureAdUserId', azureAdUserId);

				expect(response.status).toEqual(400);
				expect(response.body).toEqual({
					errors: {
						'address.postcode': 'needs to be a valid and include spaces'
					}
				});
			});
		});
	});

	describe('/:appealId/inquiry on setup inquiry', () => {
		let requestData = null;
		const inquiryAddress = {
			addressLine1: 'Court 2',
			addressLine2: '24 Court Street',
			country: 'United Kingdom',
			county: 'Test County',
			postcode: 'AB12 3CD',
			town: 'Test Town'
		};
		beforeEach(() => {
			requestData = {
				inquiryStartTime: '2999-01-01T13:00:00.000Z',
				address: inquiryAddress,
				ipCommentsDueDate: new Date('2999-01-01T14:00:00.000Z'),
				lpaQuestionnaireDueDate: new Date('2999-01-01T15:00:00.000Z'),
				planningObligationDueDate: new Date('2999-01-01T16:00:00.000Z'),
				proofOfEvidenceAndWitnessesDueDate: new Date('2999-01-01T17:00:00.000Z'),
				caseManagementConferenceDueDate: new Date('2999-01-01T21:00:00.000Z'),
				startDate: new Date('2999-01-01T18:00:00.000Z'),
				statementDueDate: new Date('2999-01-01T19:00:00.000Z'),
				statementOfCommonGroundDueDate: new Date('2999-01-01T20:00:00.000Z'),
				isStartCase: false
			};
		});

		describe('POST', () => {
			test('creates a single inquiry with address', async () => {
				fullPlanningAppeal.appealType.type = 'Planning appeal';

				databaseConnector.appeal.findUnique.mockResolvedValue(fullPlanningAppeal);
				// @ts-ignore
				const response = await request
					.post(`/appeals/${fullPlanningAppeal.id}/inquiry`)
					.send(requestData)
					.set('azureAdUserId', azureAdUserId);

				['Inquiry set up on 1 January 2999', 'The inquiry address has been added'].forEach(
					(details) => {
						expect(databaseConnector.auditTrail.create).toHaveBeenCalledWith({
							data: {
								appealId: fullPlanningAppeal.id,
								details,
								loggedAt: expect.any(Date),
								userId: 1
							}
						});
					}
				);
				const personalisation = {
					appeal_reference_number: '1345264',
					inspector_name: null,
					appeal_type: 'Planning',
					site_address: '96 The Avenue, Leftfield, Maidstone, Kent, MD21 5XY, United Kingdom',
					lpa_reference: '48269/APP/2021/1482',
					inquiry_date: '1 January 2999',
					inquiry_time: '1:00pm',
					inquiry_address:
						'Court 2, 24 Court Street, Test Town, Test County, AB12 3CD, United Kingdom',
					team_email_address: 'caseofficers@planninginspectorate.gov.uk',
					statement_of_common_ground_deadline: '24 January 2025',
					lpa_statement_deadline: '21 January 2025',
					planning_obligation_deadline: '23 January 2025',
					final_comments_deadline: '22 January 2025',
					proof_of_evidence_and_witnesses_deadline: '26 January 2025',
					case_management_conference_deadline: '27 January 2025',
					questionnaire_due_date: '20 January 2025',
					ip_comments_deadline: '25 January 2025',
					is_lpa: false,
					inquiry_expected_days: '',
					start_date: '1 January 2999'
				};

				expect(mockNotifySend).toHaveBeenCalledTimes(2);

				expect(mockNotifySend).toHaveBeenNthCalledWith(1, {
					notifyClient: expect.anything(),
					personalisation,
					recipientEmail: fullPlanningAppeal.agent.email,
					templateName: 'inquiry-set-up'
				});

				expect(mockNotifySend).toHaveBeenNthCalledWith(2, {
					notifyClient: expect.anything(),
					personalisation: { ...personalisation, is_lpa: true },
					recipientEmail: fullPlanningAppeal.lpa.email,
					templateName: 'inquiry-set-up'
				});

				expect(mockBroadcasters.broadcastAppeal).toHaveBeenCalledWith(fullPlanningAppeal.id);
				expect(mockBroadcasters.broadcastEvent).toHaveBeenCalledWith(2, 'inquiry', 'Create');

				expect(response.status).toEqual(201);
			});

			test('dispatches notification requests to notifySend for generic appeal inquiry setup and suppresses email sending', async () => {
				mockNotifySend.useRealNotifySend = true;

				databaseConnector.appeal.findUnique.mockResolvedValue({
					...fullPlanningAppeal,
					suppressNotifications: null,
					appealType: {
						id: 99,
						shorthand: 'GEN',
						type: APPEAL_TYPE.TREE_PRESERVATION_ORDER,
						key: APPEAL_CASE_TYPE.TPO,
						suppressNotifications: true
					}
				});

				const response = await request
					.post(`/appeals/${fullPlanningAppeal.id}/inquiry`)
					.send(requestData)
					.set('azureAdUserId', azureAdUserId);

				expect(response.status).toEqual(201);
				// Service invokes notifySend for inquiry setup; notification suppression is evaluated centrally within notifySend
				expect(mockNotifySend).toHaveBeenCalledTimes(2);
				expect(mockNotifySend).toHaveBeenCalledWith(
					expect.objectContaining({
						personalisation: expect.objectContaining({
							appeal_reference_number: fullPlanningAppeal.reference
						})
					})
				);
				expect(global.mockSendEmail).not.toHaveBeenCalled();
				expect(databaseConnector.appealNotification.createMany).not.toHaveBeenCalled();
			});

			test('creates a generic appeal inquiry on start case with no timetable due dates', async () => {
				databaseConnector.appeal.findUnique.mockResolvedValue({
					...fullPlanningAppeal,
					appellant: { ...fullPlanningAppeal.appellant, email: null },
					agent: null,
					appealType: {
						id: 99,
						shorthand: 'GEN',
						type: APPEAL_TYPE.TREE_PRESERVATION_ORDER,
						key: APPEAL_CASE_TYPE.TPO,
						suppressNotifications: true
					}
				});

				const response = await request
					.post(`/appeals/${fullPlanningAppeal.id}/inquiry`)
					.send({
						inquiryStartTime: requestData.inquiryStartTime,
						startDate: requestData.startDate,
						estimatedDays: requestData.estimatedDays,
						isStartCase: true
					})
					.set('azureAdUserId', azureAdUserId);

				expect(response.status).toEqual(201);
			});

			test('creates a single inquiry with no address or inquiryEndTime', async () => {
				databaseConnector.appeal.findUnique.mockResolvedValue(fullPlanningAppeal);

				const response = await request
					.post(`/appeals/${fullPlanningAppeal.id}/inquiry`)
					.send({ ...requestData, inquiryStartTime: inquiry.inquiryStartTime, address: undefined })
					.set('azureAdUserId', azureAdUserId);

				expect(databaseConnector.auditTrail.create).toHaveBeenCalledWith({
					data: {
						appealId: fullPlanningAppeal.id,
						details: 'Inquiry set up on 1 January 2999',
						loggedAt: expect.any(Date),
						userId: 1
					}
				});

				expect(mockBroadcasters.broadcastAppeal).toHaveBeenCalledWith(fullPlanningAppeal.id);
				expect(mockBroadcasters.broadcastEvent).toHaveBeenCalledTimes(1);

				expect(response.status).toEqual(201);
			});

			test('returns an error if appealId is not provided', async () => {
				const { inquiry } = fullPlanningAppeal;

				// @ts-ignore
				databaseConnector.appeal.findUnique.mockResolvedValue(fullPlanningAppeal);

				const response = await request
					.post(`/appeals/inquiry`)
					.send({
						...requestData,
						inquiryStartTime: inquiry.inquiryStartTime,
						inquiryEndTime: inquiry.inquiryEndTime,
						address
					})
					.set('azureAdUserId', azureAdUserId);

				expect(response.status).toEqual(405);
				expect(response.body).toEqual({
					errors: 'Method is not allowed'
				});
			});
			test('returns an error if appealId is not a number', async () => {
				const { inquiry } = fullPlanningAppeal;

				// @ts-ignore
				databaseConnector.appeal.findUnique.mockResolvedValue(fullPlanningAppeal);

				const response = await request
					.post(`/appeals/appealId/inquiry`)
					.send({
						...requestData,
						inquiryStartTime: inquiry.inquiryStartTime,
						inquiryEndTime: inquiry.inquiryEndTime,
						address
					})
					.set('azureAdUserId', azureAdUserId);

				expect(response.status).toEqual(400);
				expect(response.body).toEqual({
					errors: { appealId: 'must be a number' }
				});
			});

			test('returns an error if inquiryStartTime is not provided', async () => {
				const { inquiry } = fullPlanningAppeal;

				// @ts-ignore
				databaseConnector.appeal.findUnique.mockResolvedValue(fullPlanningAppeal);

				const response = await request
					.post(`/appeals/${fullPlanningAppeal.id}/inquiry`)
					.send({
						...requestData,
						inquiryStartTime: undefined,
						inquiryEndTime: inquiry.inquiryEndTime,
						address
					})
					.set('azureAdUserId', azureAdUserId);

				expect(response.status).toEqual(400);
				expect(response.body).toEqual({
					errors: {
						inquiryStartTime: 'must be a valid utc date time format'
					}
				});
			});

			test('returns an error if inquiryStartTime is not a valid date', async () => {
				const { inquiry } = fullPlanningAppeal;

				// @ts-ignore
				databaseConnector.appeal.findUnique.mockResolvedValue(fullPlanningAppeal);

				const response = await request
					.post(`/appeals/${fullPlanningAppeal.id}/inquiry`)
					.send({
						...requestData,
						inquiryEndTime: inquiry.inquiryEndTime,
						address,
						inquiryStartTime: 'inquiryStartTime'
					})
					.set('azureAdUserId', azureAdUserId);

				expect(response.status).toEqual(400);
				expect(response.body).toEqual({
					errors: {
						inquiryStartTime: 'must be a valid utc date time format'
					}
				});
			});

			test('does not return an error if inquiryEndTime is not provided', async () => {
				const { inquiry } = fullPlanningAppeal;

				// @ts-ignore
				databaseConnector.appeal.findUnique.mockResolvedValue(fullPlanningAppeal);

				const response = await request
					.post(`/appeals/${fullPlanningAppeal.id}/inquiry`)
					.send({ ...requestData, inquiryStartTime: inquiry.inquiryStartTime, address })
					.set('azureAdUserId', azureAdUserId);

				expect(response.status).toEqual(201);
			});

			test('returns an error if inquiryEndTime is not a valid date', async () => {
				const { inquiry } = fullPlanningAppeal;

				// @ts-ignore
				databaseConnector.appeal.findUnique.mockResolvedValue(fullPlanningAppeal);

				const response = await request
					.post(`/appeals/${fullPlanningAppeal.id}/inquiry`)
					.send({
						...requestData,
						inquiryStartTime: inquiry.inquiryStartTime,
						address,
						inquiryEndTime: 'inquiryEndTime'
					})
					.set('azureAdUserId', azureAdUserId);

				expect(response.status).toEqual(400);
				expect(response.body).toEqual({
					errors: {
						inquiryEndTime: 'must be a valid utc date time format'
					}
				});
			});

			test('returns an error if addressLine1 is not provided', async () => {
				const { inquiry } = fullPlanningAppeal;

				// @ts-ignore
				databaseConnector.appeal.findUnique.mockResolvedValue(fullPlanningAppeal);

				const response = await request
					.post(`/appeals/${fullPlanningAppeal.id}/inquiry`)
					.send({
						...requestData,
						inquiryStartTime: inquiry.inquiryStartTime,
						inquiryEndTime: inquiry.inquiryEndTime,
						address: {
							addressLine2: inquiry.address.addressLine2,
							country: inquiry.address.addressCountry,
							county: inquiry.address.addressCounty,
							postcode: inquiry.address.postcode,
							town: inquiry.address.addressTown
						}
					})
					.set('azureAdUserId', azureAdUserId);

				expect(response.status).toEqual(400);
				expect(response.body).toEqual({
					errors: {
						'address.addressLine1': 'must be a string'
					}
				});
			});
			test('returns an error if addressLine1 is not a string', async () => {
				const { inquiry } = fullPlanningAppeal;

				// @ts-ignore
				databaseConnector.appeal.findUnique.mockResolvedValue(fullPlanningAppeal);

				const response = await request
					.post(`/appeals/${fullPlanningAppeal.id}/inquiry`)
					.send({
						...requestData,
						inquiryStartTime: inquiry.inquiryStartTime,
						inquiryEndTime: inquiry.inquiryEndTime,
						address: {
							addressLine1: 123,
							addressLine2: inquiry.address.addressLine2,
							country: inquiry.address.addressCountry,
							county: inquiry.address.addressCounty,
							postcode: inquiry.address.postcode,
							town: inquiry.address.addressTown
						}
					})
					.set('azureAdUserId', azureAdUserId);

				expect(response.status).toEqual(400);
				expect(response.body).toEqual({
					errors: {
						'address.addressLine1': 'must be a string'
					}
				});
			});
			test('returns an error if addressLine1 is greater than 250 characters', async () => {
				const { inquiry } = fullPlanningAppeal;

				// @ts-ignore
				databaseConnector.appeal.findUnique.mockResolvedValue(fullPlanningAppeal);

				const response = await request
					.post(`/appeals/${fullPlanningAppeal.id}/inquiry`)
					.send({
						...requestData,
						inquiryStartTime: inquiry.inquiryStartTime,
						inquiryEndTime: inquiry.inquiryEndTime,
						address: {
							addressLine1: 'a'.repeat(251),
							addressLine2: inquiry.address.addressLine2,
							country: inquiry.address.addressCountry,
							county: inquiry.address.addressCounty,
							postcode: inquiry.address.postcode,
							town: inquiry.address.addressTown
						}
					})
					.set('azureAdUserId', azureAdUserId);

				expect(response.status).toEqual(400);
				expect(response.body).toEqual({
					errors: {
						'address.addressLine1': 'must be 250 characters or less'
					}
				});
			});

			test('returns an error if addressLine2 is not a string', async () => {
				const { inquiry } = fullPlanningAppeal;

				// @ts-ignore
				databaseConnector.appeal.findUnique.mockResolvedValue(fullPlanningAppeal);

				const response = await request
					.post(`/appeals/${fullPlanningAppeal.id}/inquiry`)
					.send({
						...requestData,
						inquiryStartTime: inquiry.inquiryStartTime,
						inquiryEndTime: inquiry.inquiryEndTime,
						address: {
							addressLine1: inquiry.address.addressLine1,
							addressLine2: 123,
							country: inquiry.address.addressCountry,
							county: inquiry.address.addressCounty,
							postcode: inquiry.address.postcode,
							town: inquiry.address.addressTown
						}
					})
					.set('azureAdUserId', azureAdUserId);

				expect(response.status).toEqual(400);
				expect(response.body).toEqual({
					errors: {
						'address.addressLine2': 'must be a string'
					}
				});
			});
			test('returns an error if addressLine2 is greater than 250 characters', async () => {
				const { inquiry } = fullPlanningAppeal;

				// @ts-ignore
				databaseConnector.appeal.findUnique.mockResolvedValue(fullPlanningAppeal);

				const response = await request
					.post(`/appeals/${fullPlanningAppeal.id}/inquiry`)
					.send({
						...requestData,
						inquiryStartTime: inquiry.inquiryStartTime,
						inquiryEndTime: inquiry.inquiryEndTime,
						address: {
							addressLine1: inquiry.address.addressLine1,
							addressLine2: 'a'.repeat(251),
							country: inquiry.address.addressCountry,
							county: inquiry.address.addressCounty,
							postcode: inquiry.address.postcode,
							town: inquiry.address.addressTown
						}
					})
					.set('azureAdUserId', azureAdUserId);

				expect(response.status).toEqual(400);
				expect(response.body).toEqual({
					errors: {
						'address.addressLine2': 'must be 250 characters or less'
					}
				});
			});

			test('returns an error if town is not provided', async () => {
				const { inquiry } = fullPlanningAppeal;

				// @ts-ignore
				databaseConnector.appeal.findUnique.mockResolvedValue(fullPlanningAppeal);

				const response = await request
					.post(`/appeals/${fullPlanningAppeal.id}/inquiry`)
					.send({
						...requestData,
						inquiryStartTime: inquiry.inquiryStartTime,
						inquiryEndTime: inquiry.inquiryEndTime,
						address: {
							addressLine1: inquiry.address.addressLine1,
							addressLine2: inquiry.address.addressLine2,
							country: inquiry.address.addressCountry,
							county: inquiry.address.addressCounty,
							postcode: inquiry.address.postcode
						}
					})
					.set('azureAdUserId', azureAdUserId);

				expect(response.status).toEqual(400);
				expect(response.body).toEqual({
					errors: {
						'address.town': 'must be a string'
					}
				});
			});
			test('returns an error if town is not a string', async () => {
				const { inquiry } = fullPlanningAppeal;

				// @ts-ignore
				databaseConnector.appeal.findUnique.mockResolvedValue(fullPlanningAppeal);

				const response = await request
					.post(`/appeals/${fullPlanningAppeal.id}/inquiry`)
					.send({
						...requestData,
						inquiryStartTime: inquiry.inquiryStartTime,
						inquiryEndTime: inquiry.inquiryEndTime,
						address: {
							addressLine1: inquiry.address.addressLine1,
							addressLine2: inquiry.address.addressLine2,
							country: inquiry.address.addressCountry,
							county: inquiry.address.addressCounty,
							postcode: inquiry.address.postcode,
							town: 123
						}
					})
					.set('azureAdUserId', azureAdUserId);

				expect(response.status).toEqual(400);
				expect(response.body).toEqual({
					errors: {
						'address.town': 'must be a string'
					}
				});
			});
			test('returns an error if town is greater than 250 characters', async () => {
				const { inquiry } = fullPlanningAppeal;

				// @ts-ignore
				databaseConnector.appeal.findUnique.mockResolvedValue(fullPlanningAppeal);

				const response = await request
					.post(`/appeals/${fullPlanningAppeal.id}/inquiry`)
					.send({
						...requestData,
						inquiryStartTime: inquiry.inquiryStartTime,
						inquiryEndTime: inquiry.inquiryEndTime,
						address: {
							addressLine1: inquiry.address.addressLine1,
							addressLine2: inquiry.address.addressLine2,
							country: inquiry.address.addressCountry,
							county: inquiry.address.addressCounty,
							postcode: inquiry.address.postcode,
							town: 'a'.repeat(251)
						}
					})
					.set('azureAdUserId', azureAdUserId);

				expect(response.status).toEqual(400);
				expect(response.body).toEqual({
					errors: {
						'address.town': 'must be 250 characters or less'
					}
				});
			});

			test('returns an error if country is not a string', async () => {
				const { inquiry } = fullPlanningAppeal;

				// @ts-ignore
				databaseConnector.appeal.findUnique.mockResolvedValue(fullPlanningAppeal);

				const response = await request
					.post(`/appeals/${fullPlanningAppeal.id}/inquiry`)
					.send({
						...requestData,
						inquiryStartTime: inquiry.inquiryStartTime,
						inquiryEndTime: inquiry.inquiryEndTime,
						address: {
							addressLine1: inquiry.address.addressLine1,
							addressLine2: inquiry.address.addressLine2,
							country: 123,
							county: inquiry.address.addressCounty,
							postcode: inquiry.address.postcode,
							town: inquiry.address.addressTown
						}
					})
					.set('azureAdUserId', azureAdUserId);

				expect(response.status).toEqual(400);
				expect(response.body).toEqual({
					errors: {
						'address.country': 'must be a string'
					}
				});
			});
			test('returns an error if country is greater than 250 characters', async () => {
				const { inquiry } = fullPlanningAppeal;

				// @ts-ignore
				databaseConnector.appeal.findUnique.mockResolvedValue(fullPlanningAppeal);

				const response = await request
					.post(`/appeals/${fullPlanningAppeal.id}/inquiry`)
					.send({
						...requestData,
						inquiryStartTime: inquiry.inquiryStartTime,
						inquiryEndTime: inquiry.inquiryEndTime,
						address: {
							addressLine1: inquiry.address.addressLine1,
							addressLine2: inquiry.address.addressLine2,
							country: 'a'.repeat(251),
							county: inquiry.address.addressCounty,
							postcode: inquiry.address.postcode,
							town: inquiry.address.addressTown
						}
					})
					.set('azureAdUserId', azureAdUserId);

				expect(response.status).toEqual(400);
				expect(response.body).toEqual({
					errors: {
						'address.country': 'must be 250 characters or less'
					}
				});
			});

			test('returns an error if county is not a string', async () => {
				const { inquiry } = fullPlanningAppeal;

				// @ts-ignore
				databaseConnector.appeal.findUnique.mockResolvedValue(fullPlanningAppeal);

				const response = await request
					.post(`/appeals/${fullPlanningAppeal.id}/inquiry`)
					.send({
						...requestData,
						inquiryStartTime: inquiry.inquiryStartTime,
						inquiryEndTime: inquiry.inquiryEndTime,
						address: {
							addressLine1: inquiry.address.addressLine1,
							addressLine2: inquiry.address.addressLine2,
							country: inquiry.address.addressCountry,
							county: 123,
							postcode: inquiry.address.postcode,
							town: inquiry.address.addressTown
						}
					})
					.set('azureAdUserId', azureAdUserId);

				expect(response.status).toEqual(400);
				expect(response.body).toEqual({
					errors: {
						'address.county': 'must be a string'
					}
				});
			});
			test('returns an error if county is greater than 250 characters', async () => {
				const { inquiry } = fullPlanningAppeal;

				// @ts-ignore
				databaseConnector.appeal.findUnique.mockResolvedValue(fullPlanningAppeal);

				const response = await request
					.post(`/appeals/${fullPlanningAppeal.id}/inquiry`)
					.send({
						...requestData,
						inquiryStartTime: inquiry.inquiryStartTime,
						inquiryEndTime: inquiry.inquiryEndTime,
						address: {
							addressLine1: inquiry.address.addressLine1,
							addressLine2: inquiry.address.addressLine2,
							country: inquiry.address.addressCountry,
							county: 'a'.repeat(251),
							postcode: inquiry.address.postcode,
							town: inquiry.address.addressTown
						}
					})
					.set('azureAdUserId', azureAdUserId);

				expect(response.status).toEqual(400);
				expect(response.body).toEqual({
					errors: {
						'address.county': 'must be 250 characters or less'
					}
				});
			});

			test('returns an error if postcode is not provided', async () => {
				const { inquiry } = fullPlanningAppeal;

				// @ts-ignore
				databaseConnector.appeal.findUnique.mockResolvedValue(fullPlanningAppeal);

				const response = await request
					.post(`/appeals/${fullPlanningAppeal.id}/inquiry`)
					.send({
						...requestData,
						inquiryStartTime: inquiry.inquiryStartTime,
						inquiryEndTime: inquiry.inquiryEndTime,
						address: {
							addressLine1: inquiry.address.addressLine1,
							addressLine2: inquiry.address.addressLine2,
							country: inquiry.address.addressCountry,
							county: inquiry.address.addressCounty,
							town: inquiry.address.addressTown
						}
					})
					.set('azureAdUserId', azureAdUserId);

				expect(response.status).toEqual(400);
				expect(response.body).toEqual({
					errors: {
						'address.postcode': 'must be a string'
					}
				});
			});
			test('returns an error if postcode is not a string', async () => {
				const { inquiry } = fullPlanningAppeal;

				// @ts-ignore
				databaseConnector.appeal.findUnique.mockResolvedValue(fullPlanningAppeal);

				const response = await request
					.post(`/appeals/${fullPlanningAppeal.id}/inquiry`)
					.send({
						...requestData,
						inquiryStartTime: inquiry.inquiryStartTime,
						inquiryEndTime: inquiry.inquiryEndTime,
						address: {
							addressLine1: inquiry.address.addressLine1,
							addressLine2: inquiry.address.addressLine2,
							country: inquiry.address.addressCountry,
							county: inquiry.address.addressCounty,
							postcode: 123,
							town: inquiry.address.addressTown
						}
					})
					.set('azureAdUserId', azureAdUserId);

				expect(response.status).toEqual(400);
				expect(response.body).toEqual({
					errors: {
						'address.postcode': 'must be a string'
					}
				});
			});
			test('returns an error if postcode is greater than 8 characters', async () => {
				const { inquiry } = fullPlanningAppeal;

				// @ts-ignore
				databaseConnector.appeal.findUnique.mockResolvedValue(fullPlanningAppeal);

				const response = await request
					.post(`/appeals/${fullPlanningAppeal.id}/inquiry`)
					.send({
						...requestData,
						inquiryStartTime: inquiry.inquiryStartTime,
						inquiryEndTime: inquiry.inquiryEndTime,
						address: {
							addressLine1: inquiry.address.addressLine1,
							addressLine2: inquiry.address.addressLine2,
							country: inquiry.address.addressCountry,
							county: inquiry.address.addressCounty,
							postcode: 'a'.repeat(9),
							town: inquiry.address.addressTown
						}
					})
					.set('azureAdUserId', azureAdUserId);

				expect(response.status).toEqual(400);
				expect(response.body).toEqual({
					errors: {
						'address.postcode': 'must be 8 characters or less'
					}
				});
			});
			test('returns an error if postcode is not a valid UK postcode', async () => {
				const { inquiry } = fullPlanningAppeal;

				// @ts-ignore
				databaseConnector.appeal.findUnique.mockResolvedValue(fullPlanningAppeal);

				const response = await request
					.post(`/appeals/${fullPlanningAppeal.id}/inquiry`)
					.send({
						...requestData,
						inquiryStartTime: inquiry.inquiryStartTime,
						inquiryEndTime: inquiry.inquiryEndTime,
						address: {
							addressLine1: inquiry.address.addressLine1,
							addressLine2: inquiry.address.addressLine2,
							country: inquiry.address.addressCountry,
							county: inquiry.address.addressCounty,
							postcode: 'ZZ999XZZ',
							town: inquiry.address.addressTown
						}
					})
					.set('azureAdUserId', azureAdUserId);

				expect(response.status).toEqual(400);
				expect(response.body).toEqual({
					errors: {
						'address.postcode': 'needs to be a valid and include spaces'
					}
				});
			});
		});
	});

	describe('/:appealId/inquiry/:inquiryId', () => {
		describe('PATCH', () => {
			const inquiryAddress = {
				addressLine1: 'Court 2',
				addressLine2: '24 Court Street',
				country: 'United Kingdom',
				county: 'Test County',
				postcode: 'AB12 3CD',
				town: 'Test Town'
			};
			const inquiry = {
				id: 1,
				inquiryStartTime: new Date('2999-01-01T12:00:00.000Z'),
				inquiryEndTime: new Date('2999-01-01T13:00:00.000Z'),
				address: {
					addressLine1: inquiryAddress.addressLine1,
					addressLine2: inquiryAddress.addressLine2,
					addressTown: inquiryAddress.town,
					addressCounty: inquiryAddress.county,
					postcode: inquiryAddress.postcode,
					addressCountry: inquiryAddress.country
				}
			};
			const existingInquiry = {
				id: 1,
				inquiryStartTime: new Date('2999-01-01T12:00:00.000Z'),
				inquiryEndTime: new Date('2999-01-01T13:00:00.000Z'),
				address: {
					addressLine1: 'Court 2',
					addressLine2: '24 Court Street',
					addressTown: 'Test Town',
					addressCounty: 'Test County',
					postcode: 'AB12 3CD',
					addressCountry: 'United Kingdom'
				}
			};

			test('updates a single inquiry with address', async () => {
				databaseConnector.appeal.findUnique.mockResolvedValue({
					...fullPlanningAppeal,
					currentStatus: APPEAL_CASE_STATUS.EVENT,
					appealStatus: [
						{
							status: APPEAL_CASE_STATUS.EVENT,
							valid: true
						}
					]
				});
				databaseConnector.inquiry.findUnique.mockResolvedValue({
					...inquiry,
					addressId: null,
					address: null
				});
				databaseConnector.inquiry.update.mockResolvedValue(inquiry);

				const response = await request
					.patch(`/appeals/${fullPlanningAppeal.id}/inquiry/${inquiry.id}`)
					.send({
						inquiryStartTime: '2999-01-01T12:00:00.000Z',
						inquiryEndTime: '2999-01-01T13:00:00.000Z',
						estimatedDays: 6,
						address: inquiryAddress
					})
					.set('azureAdUserId', azureAdUserId);

				expect(databaseConnector.inquiry.update).toHaveBeenCalledWith({
					data: {
						appeal: {
							connect: {
								id: fullPlanningAppeal.id
							}
						},
						inquiryStartTime: '2999-01-01T12:00:00.000Z',
						estimatedDays: 6,
						address: {
							create: {
								addressLine1: inquiryAddress.addressLine1,
								addressLine2: inquiryAddress.addressLine2,
								addressTown: inquiryAddress.town,
								addressCounty: inquiryAddress.county,
								postcode: inquiryAddress.postcode,
								addressCountry: inquiryAddress.country
							}
						}
					},
					where: {
						id: inquiry.id
					},
					include: {
						address: true
					}
				});
				expect(databaseConnector.appealStatus.create).toHaveBeenCalledWith({
					data: {
						appealId: fullPlanningAppeal.id,
						createdAt: expect.any(Date),
						status: 'awaiting_event',
						valid: true
					}
				});

				expect(mockNotifySend).toHaveBeenCalledTimes(2);

				const personalisation = {
					appeal_reference_number: '1345264',
					inspector_name: null,
					site_address: '96 The Avenue, Leftfield, Maidstone, Kent, MD21 5XY, United Kingdom',
					lpa_reference: '48269/APP/2021/1482',
					team_email_address: 'caseofficers@planninginspectorate.gov.uk',
					appeal_type: 'Planning',
					inquiry_address:
						'Court 2, 24 Court Street, Test Town, Test County, AB12 3CD, United Kingdom',
					inquiry_date: '1 January 2999',
					inquiry_expected_days: '',
					inquiry_time: '12:00pm',
					ip_comments_deadline: '',
					start_date: '',
					statement_of_common_ground_deadline: '',
					lpa_statement_deadline: '',
					planning_obligation_deadline: '',
					final_comments_deadline: '',
					proof_of_evidence_and_witnesses_deadline: '',
					case_management_conference_deadline: '',
					questionnaire_due_date: ''
				};
				expect(mockNotifySend).toHaveBeenNthCalledWith(1, {
					notifyClient: expect.anything(),
					personalisation: {
						...personalisation,
						is_lpa: false
					},
					recipientEmail: fullPlanningAppeal.agent.email,
					templateName: 'inquiry-updated'
				});

				expect(mockNotifySend).toHaveBeenNthCalledWith(2, {
					notifyClient: expect.anything(),
					personalisation: {
						...personalisation,
						is_lpa: true
					},
					recipientEmail: fullPlanningAppeal.lpa.email,
					templateName: 'inquiry-updated'
				});

				expect(response.status).toEqual(201);

				expect(databaseConnector.auditTrail.create).toHaveBeenCalledTimes(4);
				expect(databaseConnector.auditTrail.create).toHaveBeenNthCalledWith(1, {
					data: {
						appealId: fullPlanningAppeal.id,
						details: 'Case progressed to awaiting_event',
						loggedAt: expect.any(Date),
						userId: 1
					}
				});

				expect(databaseConnector.auditTrail.create).toHaveBeenNthCalledWith(2, {
					data: {
						appealId: fullPlanningAppeal.id,
						details: 'Inquiry date updated to 1 Jan 2999',
						loggedAt: expect.any(Date),
						userId: 1
					}
				});

				expect(databaseConnector.auditTrail.create).toHaveBeenNthCalledWith(3, {
					data: {
						appealId: fullPlanningAppeal.id,
						details: 'Inquiry time updated to 12:00pm',
						loggedAt: expect.any(Date),
						userId: 1
					}
				});

				expect(mockBroadcasters.broadcastEvent).toHaveBeenCalledWith(
					inquiry.id,
					'inquiry',
					'Update'
				);
			});

			test('updates a single inquiry and notifies Rule 6 party', async () => {
				const rule6Party = {
					id: 1,
					serviceUser: {
						email: 'rule6@example.com'
					}
				};

				databaseConnector.appeal.findUnique.mockResolvedValue({
					...fullPlanningAppeal,
					appealRule6Parties: [rule6Party],
					currentStatus: APPEAL_CASE_STATUS.EVENT,
					appealStatus: [
						{
							status: APPEAL_CASE_STATUS.EVENT,
							valid: true
						}
					]
				});
				databaseConnector.inquiry.findUnique.mockResolvedValue({
					...inquiry,
					addressId: null,
					address: null
				});
				databaseConnector.inquiry.update.mockResolvedValue(inquiry);

				const response = await request
					.patch(`/appeals/${fullPlanningAppeal.id}/inquiry/${inquiry.id}`)
					.send({
						inquiryStartTime: '2999-01-01T12:00:00.000Z',
						inquiryEndTime: '2999-01-01T13:00:00.000Z',
						estimatedDays: 6,
						address: inquiryAddress
					})
					.set('azureAdUserId', azureAdUserId);

				expect(response.status).toEqual(201);

				expect(mockNotifySend).toHaveBeenCalledTimes(3);

				expect(mockNotifySend).toHaveBeenCalledWith(
					expect.objectContaining({
						recipientEmail: 'rule6@example.com',
						templateName: 'inquiry-updated',
						personalisation: expect.objectContaining({
							is_lpa: false
						})
					})
				);
			});

			test('does not create audit trail for date when date or time has not changed', async () => {
				databaseConnector.appeal.findUnique.mockResolvedValue({
					...fullPlanningAppeal,
					inquiry: existingInquiry,
					currentStatus: APPEAL_CASE_STATUS.AWAITING_EVENT,
					appealStatus: [
						{
							status: APPEAL_CASE_STATUS.AWAITING_EVENT,
							valid: true
						}
					]
				});
				databaseConnector.inquiry.findUnique.mockResolvedValue(existingInquiry);
				databaseConnector.inquiry.update.mockResolvedValue(existingInquiry);

				const response = await request
					.patch(`/appeals/${fullPlanningAppeal.id}/inquiry/${existingInquiry.id}`)
					.send({
						inquiryStartTime: '2999-01-01T12:00:00.000Z',
						estimatedDays: 6
					})
					.set('azureAdUserId', azureAdUserId);

				expect(response.status).toEqual(201);

				expect(databaseConnector.auditTrail.create).not.toHaveBeenCalled();
			});

			test('creates audit trail for date when only date changes', async () => {
				databaseConnector.appeal.findUnique.mockResolvedValue({
					...fullPlanningAppeal,
					inquiry: existingInquiry,
					currentStatus: APPEAL_CASE_STATUS.AWAITING_EVENT,
					appealStatus: [
						{
							status: APPEAL_CASE_STATUS.AWAITING_EVENT,
							valid: true
						}
					]
				});
				databaseConnector.inquiry.findUnique.mockResolvedValue(existingInquiry);
				databaseConnector.inquiry.update.mockResolvedValue({
					...existingInquiry,
					inquiryStartTime: new Date('2999-01-02T12:00:00.000Z')
				});

				const response = await request
					.patch(`/appeals/${fullPlanningAppeal.id}/inquiry/${existingInquiry.id}`)
					.send({
						inquiryStartTime: '2999-01-02T12:00:00.000Z',
						estimatedDays: 6
					})
					.set('azureAdUserId', azureAdUserId);

				expect(response.status).toEqual(201);

				expect(databaseConnector.auditTrail.create).toHaveBeenCalledTimes(1);
				expect(databaseConnector.auditTrail.create).toHaveBeenCalledWith({
					data: {
						appealId: fullPlanningAppeal.id,
						details: 'Inquiry date updated to 2 Jan 2999',
						loggedAt: expect.any(Date),
						userId: 1
					}
				});
			});

			test('creates audit trail for time when only time changes', async () => {
				databaseConnector.appeal.findUnique.mockResolvedValue({
					...fullPlanningAppeal,
					inquiry: existingInquiry,
					currentStatus: APPEAL_CASE_STATUS.AWAITING_EVENT,
					appealStatus: [
						{
							status: APPEAL_CASE_STATUS.AWAITING_EVENT,
							valid: true
						}
					]
				});
				databaseConnector.inquiry.findUnique.mockResolvedValue(existingInquiry);
				databaseConnector.inquiry.update.mockResolvedValue({
					...existingInquiry,
					inquiryStartTime: new Date('2999-01-01T14:30:00.000Z')
				});

				const response = await request
					.patch(`/appeals/${fullPlanningAppeal.id}/inquiry/${existingInquiry.id}`)
					.send({
						inquiryStartTime: '2999-01-01T14:30:00.000Z'
					})
					.set('azureAdUserId', azureAdUserId);

				expect(response.status).toEqual(201);

				expect(databaseConnector.auditTrail.create).toHaveBeenCalledTimes(1);
				expect(databaseConnector.auditTrail.create).toHaveBeenCalledWith({
					data: {
						appealId: fullPlanningAppeal.id,
						details: 'Inquiry time updated to 2:30pm',
						loggedAt: expect.any(Date),
						userId: 1
					}
				});
			});

			test('creates audit trails for both date and time when both change', async () => {
				databaseConnector.appeal.findUnique.mockResolvedValue({
					...fullPlanningAppeal,
					inquiry: existingInquiry,
					currentStatus: APPEAL_CASE_STATUS.AWAITING_EVENT,
					appealStatus: [
						{
							status: APPEAL_CASE_STATUS.AWAITING_EVENT,
							valid: true
						}
					]
				});
				databaseConnector.inquiry.findUnique.mockResolvedValue(existingInquiry);
				databaseConnector.inquiry.update.mockResolvedValue({
					...existingInquiry,
					inquiryStartTime: new Date('2999-01-02T14:30:00.000Z')
				});

				const response = await request
					.patch(`/appeals/${fullPlanningAppeal.id}/inquiry/${existingInquiry.id}`)
					.send({
						inquiryStartTime: '2999-01-02T14:30:00.000Z',
						estimatedDays: 6
					})
					.set('azureAdUserId', azureAdUserId);

				expect(response.status).toEqual(201);

				expect(databaseConnector.auditTrail.create).toHaveBeenCalledTimes(2);
				expect(databaseConnector.auditTrail.create).toHaveBeenNthCalledWith(1, {
					data: {
						appealId: fullPlanningAppeal.id,
						details: 'Inquiry date updated to 2 Jan 2999',
						loggedAt: expect.any(Date),
						userId: 1
					}
				});
				expect(databaseConnector.auditTrail.create).toHaveBeenNthCalledWith(2, {
					data: {
						appealId: fullPlanningAppeal.id,
						details: 'Inquiry time updated to 2:30pm',
						loggedAt: expect.any(Date),
						userId: 1
					}
				});
			});

			test('does not create audit trail for address when address is not provided', async () => {
				databaseConnector.appeal.findUnique.mockResolvedValue({
					...fullPlanningAppeal,
					inquiry: existingInquiry,
					currentStatus: APPEAL_CASE_STATUS.AWAITING_EVENT,
					appealStatus: [
						{
							status: APPEAL_CASE_STATUS.AWAITING_EVENT,
							valid: true
						}
					]
				});
				databaseConnector.inquiry.findUnique.mockResolvedValue(existingInquiry);
				databaseConnector.inquiry.update.mockResolvedValue(existingInquiry);

				const response = await request
					.patch(`/appeals/${fullPlanningAppeal.id}/inquiry/${existingInquiry.id}`)
					.send({
						inquiryStartTime: '2999-01-01T12:00:00.000Z',
						estimatedDays: 6
					})
					.set('azureAdUserId', azureAdUserId);

				expect(response.status).toEqual(201);

				expect(databaseConnector.auditTrail.create).not.toHaveBeenCalled();
			});

			test('creates audit trail when address is added for the first time', async () => {
				const inquiryAddress = {
					addressLine1: 'Court 2',
					addressLine2: '24 Court Street',
					country: 'United Kingdom',
					county: 'Test County',
					postcode: 'AB12 3CD',
					town: 'Test Town'
				};

				const existingInquiry = {
					id: 1,
					inquiryStartTime: new Date('2999-01-01T12:00:00.000Z'),
					inquiryEndTime: new Date('2999-01-01T13:00:00.000Z'),
					address: null
				};

				databaseConnector.appeal.findUnique.mockResolvedValue({
					...fullPlanningAppeal,
					inquiry: existingInquiry,
					currentStatus: APPEAL_CASE_STATUS.EVENT,
					appealStatus: [
						{
							status: APPEAL_CASE_STATUS.EVENT,
							valid: true
						}
					]
				});
				databaseConnector.inquiry.findUnique.mockResolvedValue({
					...existingInquiry,
					addressId: null
				});
				databaseConnector.inquiry.update.mockResolvedValue({
					...existingInquiry,
					address: {
						addressLine1: inquiryAddress.addressLine1,
						addressLine2: inquiryAddress.addressLine2,
						addressTown: inquiryAddress.town,
						addressCounty: inquiryAddress.county,
						postcode: inquiryAddress.postcode,
						addressCountry: inquiryAddress.country
					}
				});

				const response = await request
					.patch(`/appeals/${fullPlanningAppeal.id}/inquiry/${existingInquiry.id}`)
					.send({
						inquiryStartTime: '2999-01-01T12:00:00.000Z',
						estimatedDays: 6,
						address: inquiryAddress
					})
					.set('azureAdUserId', azureAdUserId);

				expect(response.status).toEqual(201);

				expect(databaseConnector.auditTrail.create).toHaveBeenCalledTimes(2);
				expect(databaseConnector.auditTrail.create).toHaveBeenNthCalledWith(1, {
					data: {
						appealId: fullPlanningAppeal.id,
						details: 'Case progressed to awaiting_event',
						loggedAt: expect.any(Date),
						userId: 1
					}
				});
				expect(databaseConnector.auditTrail.create).toHaveBeenNthCalledWith(2, {
					data: {
						appealId: fullPlanningAppeal.id,
						details: 'The inquiry address has been added',
						loggedAt: expect.any(Date),
						userId: 1
					}
				});
			});

			test('creates audit trail when address is updated', async () => {
				const oldAddress = {
					addressLine1: 'Old Court',
					addressLine2: 'Old Street',
					addressTown: 'Old Town',
					addressCounty: 'Old County',
					postcode: 'AB1 2CD',
					addressCountry: 'United Kingdom'
				};

				const newAddress = {
					addressLine1: 'New Court',
					addressLine2: 'New Street',
					town: 'New Town',
					county: 'New County',
					postcode: 'EF3 4GH',
					country: 'United Kingdom'
				};
				const existingInquiry = {
					id: 1,
					inquiryStartTime: new Date('2999-01-01T12:00:00.000Z'),
					inquiryEndTime: new Date('2999-01-01T13:00:00.000Z'),
					address: oldAddress
				};

				databaseConnector.appeal.findUnique.mockResolvedValue({
					...fullPlanningAppeal,
					inquiry: existingInquiry,
					currentStatus: APPEAL_CASE_STATUS.AWAITING_EVENT,
					appealStatus: [
						{
							status: APPEAL_CASE_STATUS.AWAITING_EVENT,
							valid: true
						}
					]
				});
				databaseConnector.inquiry.findUnique.mockResolvedValue({
					...existingInquiry,
					addressId: 99
				});
				databaseConnector.inquiry.update.mockResolvedValue({
					...existingInquiry,
					address: {
						addressLine1: newAddress.addressLine1,
						addressLine2: newAddress.addressLine2,
						addressTown: newAddress.town,
						addressCounty: newAddress.county,
						postcode: newAddress.postcode,
						addressCountry: newAddress.country
					}
				});

				const response = await request
					.patch(`/appeals/${fullPlanningAppeal.id}/inquiry/${existingInquiry.id}`)
					.send({
						inquiryStartTime: '2999-01-01T12:00:00.000Z',
						estimatedDays: 6,
						address: newAddress
					})
					.set('azureAdUserId', azureAdUserId);

				expect(response.status).toEqual(201);

				expect(databaseConnector.auditTrail.create).toHaveBeenCalledTimes(1);
				expect(databaseConnector.auditTrail.create).toHaveBeenCalledWith({
					data: {
						appealId: fullPlanningAppeal.id,
						details:
							'Inquiry address updated to New Court, New Street, New Town, New County, EF3 4GH, United Kingdom',
						loggedAt: expect.any(Date),
						userId: 1
					}
				});
			});

			test('updates a single inquiry with addressId', async () => {
				databaseConnector.inquiry.update.mockResolvedValue(inquiry);
				databaseConnector.appeal.findUnique.mockResolvedValue({
					...fullPlanningAppeal,
					currentStatus: APPEAL_CASE_STATUS.AWAITING_EVENT,
					appealStatus: [
						{
							status: APPEAL_CASE_STATUS.AWAITING_EVENT,
							valid: true
						}
					]
				});
				databaseConnector.inquiry.findUnique.mockResolvedValue({
					...inquiry,
					address: undefined,
					addressId: 99
				});

				const response = await request
					.patch(`/appeals/${fullPlanningAppeal.id}/inquiry/${inquiry.id}`)
					.send({
						inquiryStartTime: '2999-01-01T12:00:00.000Z',
						estimatedDays: 6,
						addressId: 42,
						address: inquiryAddress
					})
					.set('azureAdUserId', azureAdUserId);

				expect(databaseConnector.inquiry.update).toHaveBeenCalledWith({
					data: {
						appeal: {
							connect: {
								id: fullPlanningAppeal.id
							}
						},
						inquiryStartTime: '2999-01-01T12:00:00.000Z',
						estimatedDays: 6,
						inquiryEndTime: undefined,
						address: {
							update: {
								addressCountry: 'United Kingdom',
								addressCounty: 'Test County',
								addressLine1: 'Court 2',
								addressLine2: '24 Court Street',
								addressTown: 'Test Town',
								postcode: 'AB12 3CD'
							}
						}
					},
					where: {
						id: inquiry.id
					},
					include: {
						address: true
					}
				});

				expect(response.status).toEqual(201);

				const personalisation = {
					appeal_reference_number: '1345264',
					inspector_name: null,
					site_address: '96 The Avenue, Leftfield, Maidstone, Kent, MD21 5XY, United Kingdom',
					lpa_reference: '48269/APP/2021/1482',
					team_email_address: 'caseofficers@planninginspectorate.gov.uk',
					appeal_type: 'Planning',
					inquiry_address:
						'Court 2, 24 Court Street, Test Town, Test County, AB12 3CD, United Kingdom',
					inquiry_date: '1 January 2999',
					inquiry_expected_days: '',
					inquiry_time: '12:00pm',
					ip_comments_deadline: '',
					start_date: '',
					statement_of_common_ground_deadline: '',
					lpa_statement_deadline: '',
					planning_obligation_deadline: '',
					final_comments_deadline: '',
					proof_of_evidence_and_witnesses_deadline: '',
					case_management_conference_deadline: '',
					questionnaire_due_date: ''
				};
				expect(mockNotifySend).toHaveBeenNthCalledWith(1, {
					notifyClient: expect.anything(),
					personalisation: {
						...personalisation,
						is_lpa: false
					},
					recipientEmail: fullPlanningAppeal.agent.email,
					templateName: 'inquiry-updated'
				});

				expect(mockNotifySend).toHaveBeenNthCalledWith(2, {
					notifyClient: expect.anything(),
					personalisation: {
						...personalisation,
						is_lpa: true
					},
					recipientEmail: fullPlanningAppeal.lpa.email,
					templateName: 'inquiry-updated'
				});

				expect(databaseConnector.appealStatus.create).not.toHaveBeenCalled();

				expect(mockBroadcasters.broadcastEvent).toHaveBeenCalledWith(
					inquiry.id,
					'inquiry',
					'Update'
				);
			});

			test('updates a single inquiry with null address', async () => {
				databaseConnector.appeal.findUnique.mockResolvedValue(fullPlanningAppeal);
				databaseConnector.inquiry.findUnique.mockResolvedValue({ ...inquiry, address: undefined });
				databaseConnector.inquiry.update.mockResolvedValue({ ...inquiry, address: undefined });

				const response = await request
					.patch(`/appeals/${fullPlanningAppeal.id}/inquiry/${inquiry.id}`)
					.send({ inquiryStartTime: '2999-01-02T12:00:00.000Z', estimatedDays: 6, address: null })
					.set('azureAdUserId', azureAdUserId);

				expect(databaseConnector.inquiry.update).toHaveBeenCalledWith({
					data: {
						address: {
							disconnect: true
						},
						appeal: {
							connect: {
								id: fullPlanningAppeal.id
							}
						},
						inquiryStartTime: '2999-01-02T12:00:00.000Z',
						inquiryEndTime: undefined,
						estimatedDays: 6
					},
					where: {
						id: inquiry.id
					},
					include: {
						address: true
					}
				});

				expect(response.status).toEqual(201);

				expect(mockBroadcasters.broadcastEvent).toHaveBeenCalledWith(
					inquiry.id,
					'inquiry',
					'Update'
				);
			});

			test('updates a single inquiry with no address', async () => {
				databaseConnector.appeal.findUnique.mockResolvedValue(fullPlanningAppeal);
				databaseConnector.inquiry.findUnique.mockResolvedValue({ ...inquiry, address: undefined });
				databaseConnector.inquiry.update.mockResolvedValue({ ...inquiry, address: undefined });

				const response = await request
					.patch(`/appeals/${fullPlanningAppeal.id}/inquiry/${inquiry.id}`)
					.send({ inquiryStartTime: '2999-01-02T12:00:00.000Z', estimatedDays: 6 })
					.set('azureAdUserId', azureAdUserId);

				expect(databaseConnector.inquiry.update).toHaveBeenCalledWith({
					data: {
						appeal: {
							connect: {
								id: fullPlanningAppeal.id
							}
						},
						inquiryStartTime: '2999-01-02T12:00:00.000Z',
						inquiryEndTime: undefined,
						estimatedDays: 6
					},
					where: {
						id: inquiry.id
					},
					include: {
						address: true
					}
				});

				expect(response.status).toEqual(201);
				expect(mockNotifySend).not.toHaveBeenCalled();
				expect(mockBroadcasters.broadcastEvent).toHaveBeenCalledWith(
					inquiry.id,
					'inquiry',
					'Update'
				);
			});

			test('removes the address if address is null', async () => {
				const { inquiry } = fullPlanningAppeal;

				databaseConnector.appeal.findUnique.mockResolvedValue(fullPlanningAppeal);
				databaseConnector.inquiry.findUnique.mockResolvedValue({
					...inquiry,
					address: undefined,
					addressId: undefined
				});
				databaseConnector.inquiry.update.mockResolvedValue({ ...inquiry, address: null });

				const response = await request
					.patch(`/appeals/${fullPlanningAppeal.id}/inquiry/${inquiry.id}`)
					.send({ inquiryStartTime: inquiry.inquiryStartTime, estimatedDays: 6, address: null })
					.set('azureAdUserId', azureAdUserId);

				expect(databaseConnector.inquiry.update).toHaveBeenCalledWith({
					data: {
						appeal: {
							connect: {
								id: fullPlanningAppeal.id
							}
						},
						inquiryStartTime: inquiry.inquiryStartTime,
						inquiryEndTime: undefined,
						estimatedDays: 6,
						address: {
							disconnect: true
						}
					},
					where: {
						id: inquiry.id
					},
					include: {
						address: true
					}
				});
				expect(response.status).toEqual(201);

				expect(mockNotifySend).not.toHaveBeenCalled();

				expect(mockBroadcasters.broadcastEvent).toHaveBeenCalled();
			});

			test('updates a single inquiry with no estimation day', async () => {
				databaseConnector.appeal.findUnique.mockResolvedValue(fullPlanningAppeal);
				databaseConnector.inquiry.update.mockResolvedValue(inquiry);

				const response = await request
					.patch(`/appeals/${fullPlanningAppeal.id}/inquiry/${inquiry.id}`)
					.send({
						inquiryStartTime: '2999-01-02T12:00:00.000Z',
						estimatedDays: null,
						address: null
					})
					.set('azureAdUserId', azureAdUserId);

				expect(databaseConnector.inquiry.update).toHaveBeenCalledWith({
					data: {
						address: {
							disconnect: true
						},
						appeal: {
							connect: {
								id: fullPlanningAppeal.id
							}
						},
						inquiryStartTime: '2999-01-02T12:00:00.000Z',
						estimatedDays: null
					},
					where: {
						id: inquiry.id
					},
					include: {
						address: true
					}
				});

				expect(response.status).toEqual(201);
			});

			test('returns an error if appealId is not provided', async () => {
				const { inquiry } = fullPlanningAppeal;

				// @ts-ignore
				databaseConnector.appeal.findUnique.mockResolvedValue(fullPlanningAppeal);

				const response = await request
					.patch(`/appeals//inquiry/${inquiry.id}`)
					.send({
						inquiryStartTime: inquiry.inquiryStartTime,
						inquiryEndTime: inquiry.inquiryEndTime,
						address
					})
					.set('azureAdUserId', azureAdUserId);

				expect(response.status).toEqual(405);
				expect(response.body).toEqual({
					errors: 'Method is not allowed'
				});
			});

			test('returns an error if appealId is not a number', async () => {
				const { inquiry } = fullPlanningAppeal;

				// @ts-ignore
				databaseConnector.appeal.findUnique.mockResolvedValue(fullPlanningAppeal);

				const response = await request
					.patch(`/appeals/appealId/inquiry/${inquiry.id}`)
					.send({
						inquiryStartTime: inquiry.inquiryStartTime,
						inquiryEndTime: inquiry.inquiryEndTime,
						address
					})
					.set('azureAdUserId', azureAdUserId);

				expect(response.status).toEqual(400);
				expect(response.body).toEqual({
					errors: { appealId: 'must be a number' }
				});
			});

			test('returns an error if inquiryId is not provided', async () => {
				const { inquiry } = fullPlanningAppeal;

				// @ts-ignore
				databaseConnector.appeal.findUnique.mockResolvedValue(fullPlanningAppeal);

				const response = await request
					.patch(`/appeals/${fullPlanningAppeal.id}/inquiry/`)
					.send({
						inquiryStartTime: inquiry.inquiryStartTime,
						inquiryEndTime: inquiry.inquiryEndTime,
						address
					})
					.set('azureAdUserId', azureAdUserId);

				expect(response.status).toEqual(405);
				expect(response.body).toEqual({
					errors: 'Method is not allowed'
				});
			});

			test('returns an error if inquiryId is not a number', async () => {
				const { inquiry } = fullPlanningAppeal;

				// @ts-ignore
				databaseConnector.appeal.findUnique.mockResolvedValue(fullPlanningAppeal);

				const response = await request
					.patch(`/appeals/${fullPlanningAppeal.id}/inquiry/inquiryId`)
					.send({
						inquiryStartTime: inquiry.inquiryStartTime,
						inquiryEndTime: inquiry.inquiryEndTime,
						address
					})
					.set('azureAdUserId', azureAdUserId);

				expect(response.status).toEqual(400);
				expect(response.body).toEqual({
					errors: { inquiryId: 'must be a number' }
				});
			});

			test('returns an error if inquiryStartTime is not provided', async () => {
				const { inquiry } = fullPlanningAppeal;

				// @ts-ignore
				databaseConnector.appeal.findUnique.mockResolvedValue(fullPlanningAppeal);

				const response = await request
					.patch(`/appeals/${fullPlanningAppeal.id}/inquiry/${inquiry.id}`)
					.send({
						inquiryEndTime: inquiry.inquiryEndTime,
						address
					})
					.set('azureAdUserId', azureAdUserId);

				expect(response.status).toEqual(400);
				expect(response.body).toEqual({
					errors: {
						inquiryStartTime: 'must be a valid utc date time format'
					}
				});
			});
			test('returns an error if inquiryStartTime is not a valid date', async () => {
				const { inquiry } = fullPlanningAppeal;

				// @ts-ignore
				databaseConnector.appeal.findUnique.mockResolvedValue(fullPlanningAppeal);

				const response = await request
					.patch(`/appeals/${fullPlanningAppeal.id}/inquiry/${inquiry.id}`)
					.send({
						inquiryStartTime: 'inquiryStartTime',
						inquiryEndTime: inquiry.inquiryEndTime,
						address
					})
					.set('azureAdUserId', azureAdUserId);

				expect(response.status).toEqual(400);
				expect(response.body).toEqual({
					errors: {
						inquiryStartTime: 'must be a valid utc date time format'
					}
				});
			});

			test('does not return an error if inquiryEndTime is not provided', async () => {
				const { inquiry } = fullPlanningAppeal;

				// @ts-ignore
				databaseConnector.appeal.findUnique.mockResolvedValue(fullPlanningAppeal);

				const response = await request
					.patch(`/appeals/${fullPlanningAppeal.id}/inquiry/${inquiry.id}`)
					.send({ inquiryStartTime: inquiry.inquiryStartTime, address })
					.set('azureAdUserId', azureAdUserId);

				expect(response.status).toEqual(201);
			});

			test('returns an error if addressLine1 is not provided', async () => {
				const { inquiry } = fullPlanningAppeal;

				// @ts-ignore
				databaseConnector.appeal.findUnique.mockResolvedValue(fullPlanningAppeal);

				const response = await request
					.patch(`/appeals/${fullPlanningAppeal.id}/inquiry/${inquiry.id}`)
					.send({
						inquiryStartTime: inquiry.inquiryStartTime,
						inquiryEndTime: inquiry.inquiryEndTime,
						address: {
							addressLine2: inquiry.address.addressLine2,
							country: inquiry.address.addressCountry,
							county: inquiry.address.addressCounty,
							postcode: inquiry.address.postcode,
							town: inquiry.address.addressTown
						}
					})
					.set('azureAdUserId', azureAdUserId);

				expect(response.status).toEqual(400);
				expect(response.body).toEqual({
					errors: {
						'address.addressLine1': 'must be a string'
					}
				});
			});
			test('returns an error if addressLine1 is not a string', async () => {
				const { inquiry } = fullPlanningAppeal;

				// @ts-ignore
				databaseConnector.appeal.findUnique.mockResolvedValue(fullPlanningAppeal);

				const response = await request
					.patch(`/appeals/${fullPlanningAppeal.id}/inquiry/${inquiry.id}`)
					.send({
						inquiryStartTime: inquiry.inquiryStartTime,
						inquiryEndTime: inquiry.inquiryEndTime,
						address: {
							addressLine1: 123,
							addressLine2: inquiry.address.addressLine2,
							country: inquiry.address.addressCountry,
							county: inquiry.address.addressCounty,
							postcode: inquiry.address.postcode,
							town: inquiry.address.addressTown
						}
					})
					.set('azureAdUserId', azureAdUserId);

				expect(response.status).toEqual(400);
				expect(response.body).toEqual({
					errors: {
						'address.addressLine1': 'must be a string'
					}
				});
			});
			test('returns an error if addressLine1 is greater than 250 characters', async () => {
				const { inquiry } = fullPlanningAppeal;

				// @ts-ignore
				databaseConnector.appeal.findUnique.mockResolvedValue(fullPlanningAppeal);

				const response = await request
					.patch(`/appeals/${fullPlanningAppeal.id}/inquiry/${inquiry.id}`)
					.send({
						inquiryStartTime: inquiry.inquiryStartTime,
						inquiryEndTime: inquiry.inquiryEndTime,
						address: {
							addressLine1: 'a'.repeat(251),
							addressLine2: inquiry.address.addressLine2,
							country: inquiry.address.addressCountry,
							county: inquiry.address.addressCounty,
							postcode: inquiry.address.postcode,
							town: inquiry.address.addressTown
						}
					})
					.set('azureAdUserId', azureAdUserId);

				expect(response.status).toEqual(400);
				expect(response.body).toEqual({
					errors: {
						'address.addressLine1': 'must be 250 characters or less'
					}
				});
			});

			test('returns an error if addressLine2 is not a string', async () => {
				const { inquiry } = fullPlanningAppeal;

				// @ts-ignore
				databaseConnector.appeal.findUnique.mockResolvedValue(fullPlanningAppeal);

				const response = await request
					.patch(`/appeals/${fullPlanningAppeal.id}/inquiry/${inquiry.id}`)
					.send({
						inquiryStartTime: inquiry.inquiryStartTime,
						inquiryEndTime: inquiry.inquiryEndTime,
						address: {
							addressLine1: inquiry.address.addressLine1,
							addressLine2: 123,
							country: inquiry.address.addressCountry,
							county: inquiry.address.addressCounty,
							postcode: inquiry.address.postcode,
							town: inquiry.address.addressTown
						}
					})
					.set('azureAdUserId', azureAdUserId);

				expect(response.status).toEqual(400);
				expect(response.body).toEqual({
					errors: {
						'address.addressLine2': 'must be a string'
					}
				});
			});
			test('returns an error if addressLine2 is greater than 250 characters', async () => {
				const { inquiry } = fullPlanningAppeal;

				// @ts-ignore
				databaseConnector.appeal.findUnique.mockResolvedValue(fullPlanningAppeal);

				const response = await request
					.patch(`/appeals/${fullPlanningAppeal.id}/inquiry/${inquiry.id}`)
					.send({
						inquiryStartTime: inquiry.inquiryStartTime,
						inquiryEndTime: inquiry.inquiryEndTime,
						address: {
							addressLine1: inquiry.address.addressLine1,
							addressLine2: 'a'.repeat(251),
							country: inquiry.address.addressCountry,
							county: inquiry.address.addressCounty,
							postcode: inquiry.address.postcode,
							town: inquiry.address.addressTown
						}
					})
					.set('azureAdUserId', azureAdUserId);

				expect(response.status).toEqual(400);
				expect(response.body).toEqual({
					errors: {
						'address.addressLine2': 'must be 250 characters or less'
					}
				});
			});

			test('returns an error if town is not provided', async () => {
				const { inquiry } = fullPlanningAppeal;

				// @ts-ignore
				databaseConnector.appeal.findUnique.mockResolvedValue(fullPlanningAppeal);

				const response = await request
					.patch(`/appeals/${fullPlanningAppeal.id}/inquiry/${inquiry.id}`)
					.send({
						inquiryStartTime: inquiry.inquiryStartTime,
						inquiryEndTime: inquiry.inquiryEndTime,
						address: {
							addressLine1: inquiry.address.addressLine1,
							addressLine2: inquiry.address.addressLine2,
							country: inquiry.address.addressCountry,
							county: inquiry.address.addressCounty,
							postcode: inquiry.address.postcode
						}
					})
					.set('azureAdUserId', azureAdUserId);

				expect(response.status).toEqual(400);
				expect(response.body).toEqual({
					errors: {
						'address.town': 'must be a string'
					}
				});
			});
			test('returns an error if town is not a string', async () => {
				const { inquiry } = fullPlanningAppeal;

				// @ts-ignore
				databaseConnector.appeal.findUnique.mockResolvedValue(fullPlanningAppeal);

				const response = await request
					.patch(`/appeals/${fullPlanningAppeal.id}/inquiry/${inquiry.id}`)
					.send({
						inquiryStartTime: inquiry.inquiryStartTime,
						inquiryEndTime: inquiry.inquiryEndTime,
						address: {
							addressLine1: inquiry.address.addressLine1,
							addressLine2: inquiry.address.addressLine2,
							country: inquiry.address.addressCountry,
							county: inquiry.address.addressCounty,
							postcode: inquiry.address.postcode,
							town: 123
						}
					})
					.set('azureAdUserId', azureAdUserId);

				expect(response.status).toEqual(400);
				expect(response.body).toEqual({
					errors: {
						'address.town': 'must be a string'
					}
				});
			});
			test('returns an error if town is greater than 250 characters', async () => {
				const { inquiry } = fullPlanningAppeal;

				// @ts-ignore
				databaseConnector.appeal.findUnique.mockResolvedValue(fullPlanningAppeal);

				const response = await request
					.patch(`/appeals/${fullPlanningAppeal.id}/inquiry/${inquiry.id}`)
					.send({
						inquiryStartTime: inquiry.inquiryStartTime,
						inquiryEndTime: inquiry.inquiryEndTime,
						address: {
							addressLine1: inquiry.address.addressLine1,
							addressLine2: inquiry.address.addressLine2,
							country: inquiry.address.addressCountry,
							county: inquiry.address.addressCounty,
							postcode: inquiry.address.postcode,
							town: 'a'.repeat(251)
						}
					})
					.set('azureAdUserId', azureAdUserId);

				expect(response.status).toEqual(400);
				expect(response.body).toEqual({
					errors: {
						'address.town': 'must be 250 characters or less'
					}
				});
			});

			test('returns an error if country is not a string', async () => {
				const { inquiry } = fullPlanningAppeal;

				// @ts-ignore
				databaseConnector.appeal.findUnique.mockResolvedValue(fullPlanningAppeal);

				const response = await request
					.patch(`/appeals/${fullPlanningAppeal.id}/inquiry/${inquiry.id}`)
					.send({
						inquiryStartTime: inquiry.inquiryStartTime,
						inquiryEndTime: inquiry.inquiryEndTime,
						address: {
							addressLine1: inquiry.address.addressLine1,
							addressLine2: inquiry.address.addressLine2,
							country: 123,
							county: inquiry.address.addressCounty,
							postcode: inquiry.address.postcode,
							town: inquiry.address.addressTown
						}
					})
					.set('azureAdUserId', azureAdUserId);

				expect(response.status).toEqual(400);
				expect(response.body).toEqual({
					errors: {
						'address.country': 'must be a string'
					}
				});
			});
			test('returns an error if country is greater than 250 characters', async () => {
				const { inquiry } = fullPlanningAppeal;

				// @ts-ignore
				databaseConnector.appeal.findUnique.mockResolvedValue(fullPlanningAppeal);

				const response = await request
					.patch(`/appeals/${fullPlanningAppeal.id}/inquiry/${inquiry.id}`)
					.send({
						inquiryStartTime: inquiry.inquiryStartTime,
						inquiryEndTime: inquiry.inquiryEndTime,
						address: {
							addressLine1: inquiry.address.addressLine1,
							addressLine2: inquiry.address.addressLine2,
							country: 'a'.repeat(251),
							county: inquiry.address.addressCounty,
							postcode: inquiry.address.postcode,
							town: inquiry.address.addressTown
						}
					})
					.set('azureAdUserId', azureAdUserId);

				expect(response.status).toEqual(400);
				expect(response.body).toEqual({
					errors: {
						'address.country': 'must be 250 characters or less'
					}
				});
			});

			test('returns an error if county is not a string', async () => {
				const { inquiry } = fullPlanningAppeal;

				// @ts-ignore
				databaseConnector.appeal.findUnique.mockResolvedValue(fullPlanningAppeal);

				const response = await request
					.patch(`/appeals/${fullPlanningAppeal.id}/inquiry/${inquiry.id}`)
					.send({
						inquiryStartTime: inquiry.inquiryStartTime,
						inquiryEndTime: inquiry.inquiryEndTime,
						address: {
							addressLine1: inquiry.address.addressLine1,
							addressLine2: inquiry.address.addressLine2,
							country: inquiry.address.addressCountry,
							county: 123,
							postcode: inquiry.address.postcode,
							town: inquiry.address.addressTown
						}
					})
					.set('azureAdUserId', azureAdUserId);

				expect(response.status).toEqual(400);
				expect(response.body).toEqual({
					errors: {
						'address.county': 'must be a string'
					}
				});
			});
			test('returns an error if county is greater than 250 characters', async () => {
				const { inquiry } = fullPlanningAppeal;

				// @ts-ignore
				databaseConnector.appeal.findUnique.mockResolvedValue(fullPlanningAppeal);

				const response = await request
					.patch(`/appeals/${fullPlanningAppeal.id}/inquiry/${inquiry.id}`)
					.send({
						inquiryStartTime: inquiry.inquiryStartTime,
						inquiryEndTime: inquiry.inquiryEndTime,
						address: {
							addressLine1: inquiry.address.addressLine1,
							addressLine2: inquiry.address.addressLine2,
							country: inquiry.address.addressCountry,
							county: 'a'.repeat(251),
							postcode: inquiry.address.postcode,
							town: inquiry.address.addressTown
						}
					})
					.set('azureAdUserId', azureAdUserId);

				expect(response.status).toEqual(400);
				expect(response.body).toEqual({
					errors: {
						'address.county': 'must be 250 characters or less'
					}
				});
			});

			test('returns an error if postcode is not provided', async () => {
				const { inquiry } = fullPlanningAppeal;

				// @ts-ignore
				databaseConnector.appeal.findUnique.mockResolvedValue(fullPlanningAppeal);

				const response = await request
					.patch(`/appeals/${fullPlanningAppeal.id}/inquiry/${inquiry.id}`)
					.send({
						inquiryStartTime: inquiry.inquiryStartTime,
						inquiryEndTime: inquiry.inquiryEndTime,
						address: {
							addressLine1: inquiry.address.addressLine1,
							addressLine2: inquiry.address.addressLine2,
							country: inquiry.address.addressCountry,
							county: inquiry.address.addressCounty,
							town: inquiry.address.addressTown
						}
					})
					.set('azureAdUserId', azureAdUserId);

				expect(response.status).toEqual(400);
				expect(response.body).toEqual({
					errors: {
						'address.postcode': 'must be a string'
					}
				});
			});
			test('returns an error if postcode is not a string', async () => {
				const { inquiry } = fullPlanningAppeal;

				// @ts-ignore
				databaseConnector.appeal.findUnique.mockResolvedValue(fullPlanningAppeal);

				const response = await request
					.patch(`/appeals/${fullPlanningAppeal.id}/inquiry/${inquiry.id}`)
					.send({
						inquiryStartTime: inquiry.inquiryStartTime,
						inquiryEndTime: inquiry.inquiryEndTime,
						address: {
							addressLine1: inquiry.address.addressLine1,
							addressLine2: inquiry.address.addressLine2,
							country: inquiry.address.addressCountry,
							county: inquiry.address.addressCounty,
							postcode: 123,
							town: inquiry.address.addressTown
						}
					})
					.set('azureAdUserId', azureAdUserId);

				expect(response.status).toEqual(400);
				expect(response.body).toEqual({
					errors: {
						'address.postcode': 'must be a string'
					}
				});
			});
			test('returns an error if postcode is greater than 8 characters', async () => {
				const { inquiry } = fullPlanningAppeal;

				// @ts-ignore
				databaseConnector.appeal.findUnique.mockResolvedValue(fullPlanningAppeal);

				const response = await request
					.patch(`/appeals/${fullPlanningAppeal.id}/inquiry/${inquiry.id}`)
					.send({
						inquiryStartTime: inquiry.inquiryStartTime,
						inquiryEndTime: inquiry.inquiryEndTime,
						address: {
							addressLine1: inquiry.address.addressLine1,
							addressLine2: inquiry.address.addressLine2,
							country: inquiry.address.addressCountry,
							county: inquiry.address.addressCounty,
							postcode: 'a'.repeat(9),
							town: inquiry.address.addressTown
						}
					})
					.set('azureAdUserId', azureAdUserId);

				expect(response.status).toEqual(400);
				expect(response.body).toEqual({
					errors: {
						'address.postcode': 'must be 8 characters or less'
					}
				});
			});
			test('returns an error if postcode is not a valid UK postcode', async () => {
				const { inquiry } = fullPlanningAppeal;

				// @ts-ignore
				databaseConnector.appeal.findUnique.mockResolvedValue(fullPlanningAppeal);

				const response = await request
					.patch(`/appeals/${fullPlanningAppeal.id}/inquiry/${inquiry.id}`)
					.send({
						inquiryStartTime: inquiry.inquiryStartTime,
						inquiryEndTime: inquiry.inquiryEndTime,
						address: {
							addressLine1: inquiry.address.addressLine1,
							addressLine2: inquiry.address.addressLine2,
							country: inquiry.address.addressCountry,
							county: inquiry.address.addressCounty,
							postcode: 'ZZ999XZZ',
							town: inquiry.address.addressTown
						}
					})
					.set('azureAdUserId', azureAdUserId);

				expect(response.status).toEqual(400);
				expect(response.body).toEqual({
					errors: {
						'address.postcode': 'needs to be a valid and include spaces'
					}
				});
			});
		});
	});

	describe('DELETE', () => {
		test('returns an error for inquiry notifications when no appeal type can be resolved', async () => {
			databaseConnector.appeal.findUnique.mockResolvedValue({
				...fullPlanningAppeal,
				appealTypeId: null,
				appealType: { ...fullPlanningAppeal.appealType, id: undefined },
				inquiry
			});

			const response = await request
				.delete(`/appeals/${fullPlanningAppeal.id}/inquiry/${inquiry.id}`)
				.set('azureAdUserId', azureAdUserId);

			expect(response.status).toEqual(500);
			expect(response.body).toEqual({ errors: { body: ERROR_FAILED_TO_SAVE_DATA } });
			expect(databaseConnector.appealType.findFirst).not.toHaveBeenCalled();
			expect(mockNotifySend).not.toHaveBeenCalled();
		});

		test('deletes a single inquiry', async () => {
			databaseConnector.appeal.findUnique.mockResolvedValue({ ...fullPlanningAppeal, inquiry });

			const response = await request
				.delete(`/appeals/${fullPlanningAppeal.id}/inquiry/${inquiry.id}`)
				.set('azureAdUserId', azureAdUserId);

			expect(databaseConnector.inquiry.delete).toHaveBeenCalledWith({
				where: {
					id: inquiry.id
				}
			});
			expect(databaseConnector.auditTrail.create).toHaveBeenCalledWith({
				data: {
					appealId: fullPlanningAppeal.id,
					details: 'Inquiry cancelled',
					loggedAt: expect.any(Date),
					userId: 1
				}
			});
			const personalisation = {
				appeal_reference_number: '1345264',
				site_address: '96 The Avenue, Leftfield, Maidstone, Kent, MD21 5XY, United Kingdom',
				lpa_reference: '48269/APP/2021/1482',
				team_email_address: 'caseofficers@planninginspectorate.gov.uk'
			};

			expect(mockNotifySend).toHaveBeenCalledTimes(2);

			expect(mockNotifySend).toHaveBeenNthCalledWith(1, {
				notifyClient: expect.anything(),
				personalisation: {
					...personalisation,
					is_lpa: false
				},
				recipientEmail: fullPlanningAppeal.agent.email,
				templateName: 'inquiry-cancelled'
			});

			expect(mockNotifySend).toHaveBeenNthCalledWith(2, {
				notifyClient: expect.anything(),
				personalisation: {
					...personalisation,
					is_lpa: true
				},
				recipientEmail: fullPlanningAppeal.lpa.email,
				templateName: 'inquiry-cancelled'
			});
			expect(mockBroadcasters.broadcastEvent).toHaveBeenCalledWith(
				inquiry.id,
				'inquiry',
				'Delete',
				inquiry
			);

			expect(response.status).toEqual(200);
		});

		test('deletes a single inquiry and notifies Rule 6 party', async () => {
			const rule6Party = {
				id: 1,
				serviceUser: {
					email: 'rule6@example.com'
				}
			};

			databaseConnector.appeal.findUnique.mockResolvedValue({
				...fullPlanningAppeal,
				appealRule6Parties: [rule6Party],
				inquiry
			});

			const response = await request
				.delete(`/appeals/${fullPlanningAppeal.id}/inquiry/${inquiry.id}`)
				.set('azureAdUserId', azureAdUserId);

			expect(response.status).toEqual(200);

			expect(mockNotifySend).toHaveBeenCalledTimes(3);

			expect(mockNotifySend).toHaveBeenCalledWith(
				expect.objectContaining({
					recipientEmail: 'rule6@example.com',
					templateName: 'inquiry-cancelled',
					personalisation: expect.objectContaining({
						is_lpa: false
					})
				})
			);
		});

		test('returns an error if appealId is not a number', async () => {
			const { inquiry } = fullPlanningAppeal;

			// @ts-ignore
			databaseConnector.appeal.findUnique.mockResolvedValue(fullPlanningAppeal);

			const response = await request
				.delete(`/appeals/BUSSIN/inquiry/${inquiry.id}`)
				.set('azureAdUserId', azureAdUserId);

			expect(response.status).toEqual(400);
			expect(response.body).toEqual({
				errors: { appealId: 'must be a number' }
			});
		});

		test('returns an error if inquiryId is not a number', async () => {
			// @ts-ignore
			databaseConnector.appeal.findUnique.mockResolvedValue(fullPlanningAppeal);

			const response = await request
				.delete(`/appeals/${fullPlanningAppeal.id}/inquiry/BUSSIN`)
				.set('azureAdUserId', azureAdUserId);

			expect(response.status).toEqual(400);
			expect(response.body).toEqual({
				errors: { inquiryId: 'must be a number' }
			});
		});

		test('returns an error if the inquiry has already occurred', async () => {
			const appeal = {
				...fullPlanningAppeal,
				inquiry: {
					...fullPlanningAppeal.inquiry,
					inquiryStartTime: new Date('2020-01-01')
				}
			};
			const { inquiry } = appeal;

			// @ts-ignore
			databaseConnector.appeal.findUnique.mockResolvedValue(appeal);

			const response = await request
				.delete(`/appeals/${appeal.id}/inquiry/${inquiry.id}`)
				.set('azureAdUserId', azureAdUserId);

			expect(response.status).toEqual(400);
			expect(response.body).toEqual({
				errors: { inquiryStartTime: 'must be in the future' }
			});
		});
	});
});
