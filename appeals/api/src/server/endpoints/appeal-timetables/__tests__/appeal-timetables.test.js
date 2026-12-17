// @ts-nocheck
import { getStartCaseNotifyParams } from '#endpoints/appeal-timetables/appeal-timetables.service.js';
import {
	advertisementAppeal,
	appealEnforcementListed,
	casPlanningAppeal,
	enforcementNoticeAppeal,
	fullPlanningAppeal,
	householdAppeal,
	ldcAppeal,
	listedBuildingAppealAppellantCaseValid
} from '#tests/appeals/mocks.js';
import {
	advertisementAppealWithTimetable,
	casAdvertAppealWithTimetable,
	casPlanningAppealWithTimetable,
	enforcementNoticeHearingAppealWithTimetable,
	fullPlanningAppealExpediteWithTimetable,
	fullPlanningAppealWithTimetable,
	fullPlanningHearingAppealWithTimetable,
	fullPlanningInquiryAppealWithTimetable,
	houseAppealWithTimetable,
	ldcAppealWithTimetable,
	listedBuildingAppealWithTimetable
} from '#tests/appeals/timetableMocks.js';
import { azureAdUserId } from '#tests/shared/mocks.js';
import stringTokenReplacement from '#utils/string-token-replacement.js';
import { trimAppealType } from '#utils/string-utils.js';
import { expect, jest } from '@jest/globals';
import { PROCEDURE_TYPE_MAP } from '@pins/appeals/constants/common.js';
import { DEADLINE_HOUR, DEADLINE_MINUTE } from '@pins/appeals/constants/dates.js';
import {
	CASE_RELATIONSHIP_LINKED,
	CASE_RELATIONSHIP_RELATED,
	ERROR_FAILED_TO_SAVE_DATA,
	ERROR_MUST_BE_BUSINESS_DAY,
	ERROR_MUST_BE_CORRECT_UTC_DATE_FORMAT,
	ERROR_MUST_BE_IN_FUTURE,
	ERROR_MUST_NOT_HAVE_TIMETABLE_DATE,
	ERROR_NOT_FOUND
} from '@pins/appeals/constants/support.js';
import {
	recalculateDateIfNotBusinessDay,
	setTimeInTimeZone
} from '@pins/appeals/utils/business-days.js';
import { dateISOStringToDisplayDate } from '@pins/appeals/utils/date-formatter.js';
import { APPEAL_CASE_PROCEDURE, APPEAL_CASE_TYPE } from '@planning-inspectorate/data-model';
import { add } from 'date-fns';
import { mapValues } from 'lodash-es';
import { request } from '../../../app-test.js';

const { databaseConnector } = await import('#utils/database-connector.js');

const baseDate = '2024-06-05T22:50:00.000Z';
jest.useFakeTimers({ doNotFake: ['performance'] }).setSystemTime(new Date(baseDate));

const futureDate = add(new Date(baseDate), { days: 5 });
const withoutWeekends = await recalculateDateIfNotBusinessDay(futureDate.toISOString());
const utcDate = setTimeInTimeZone(withoutWeekends, 0, 0);
const responseDateSet = setTimeInTimeZone(utcDate, DEADLINE_HOUR, DEADLINE_MINUTE).toISOString();

describe('appeal timetables routes', () => {
	beforeEach(() => {
		// @ts-ignore
		databaseConnector.appealRelationship.findMany.mockResolvedValue([]);
	});
	afterEach(() => {
		jest.clearAllMocks();
	});

	describe('/appeals/:appealId/appeal-timetables/:appealTimetableId', () => {
		describe('PATCH', () => {
			const householdAppealRequestBody = {
				lpaQuestionnaireDueDate: utcDate.toISOString()
			};
			const fullPlanningAppealRequestBody = {
				lpaQuestionnaireDueDate: utcDate.toISOString(),
				lpaStatementDueDate: utcDate.toISOString()
			};
			const enforcementNoticeAppealRequestBody = {
				lpaQuestionnaireDueDate: utcDate.toISOString(),
				lpaStatementDueDate: utcDate.toISOString(),
				finalCommentsDueDate: utcDate.toISOString()
			};

			const householdAppealResponseBody = {
				lpaQuestionnaireDueDate: responseDateSet
			};
			const fullPlanningAppealResponseBody = {
				lpaQuestionnaireDueDate: responseDateSet,
				lpaStatementDueDate: responseDateSet
			};
			const enforcementNoticeAppealResponseBody = {
				lpaQuestionnaireDueDate: responseDateSet,
				lpaStatementDueDate: responseDateSet,
				finalCommentsDueDate: responseDateSet
			};

			test.each([
				[
					'householder',
					houseAppealWithTimetable,
					householdAppealRequestBody,
					householdAppealResponseBody
				],
				[
					'cas planning',
					casPlanningAppealWithTimetable,
					householdAppealRequestBody,
					householdAppealResponseBody
				],
				[
					'cas advert',
					casAdvertAppealWithTimetable,
					householdAppealRequestBody,
					householdAppealResponseBody
				]
			])(
				'updates a %s appeal timetable and sends notify',
				async (_, appealWithTimetable, requestBody, responseBody) => {
					// @ts-ignore
					databaseConnector.appeal.findUnique.mockResolvedValue(appealWithTimetable);
					// @ts-ignore
					databaseConnector.user.upsert.mockResolvedValue({
						id: 1,
						azureAdUserId
					});
					databaseConnector.appealTimetable.update.mockResolvedValue(1);

					const { appealTimetable, id } = appealWithTimetable;
					const response = await request
						.patch(`/appeals/${id}/appeal-timetables/${appealTimetable.id}`)
						.send(requestBody)
						.set('azureAdUserId', azureAdUserId);

					expect(databaseConnector.appealTimetable.update).toHaveBeenCalledWith({
						data: responseBody,
						where: {
							appealId: appealWithTimetable.id
						}
					});
					expect(databaseConnector.auditTrail.create).toHaveBeenCalledWith({
						data: {
							appealId: appealWithTimetable.id,
							details: 'Timetable updated:<br>• LPA questionnaire due date changed to 10 June 2024',
							loggedAt: expect.any(Date),
							userId: appealWithTimetable.caseOfficer.id
						}
					});

					expect(mockNotifySend).toHaveBeenNthCalledWith(1, {
						azureAdUserId: '6f930ec9-7f6f-448c-bb50-b3b898035959',
						notifyClient: expect.any(Object),
						personalisation: {
							appeal_reference_number: appealWithTimetable.reference,
							appeal_procedure: appealWithTimetable.procedureType?.key,
							case_management_conference_due_date: '',
							final_comments_due_date: dateISOStringToDisplayDate(
								responseBody?.finalCommentsDueDate
							),
							ip_comments_due_date: dateISOStringToDisplayDate(responseBody?.ipCommentsDueDate),
							lpa_questionnaire_due_date: dateISOStringToDisplayDate(
								responseBody?.lpaQuestionnaireDueDate
							),
							lpa_reference: appealWithTimetable.applicationReference,
							lpa_statement_due_date: dateISOStringToDisplayDate(responseBody?.lpaStatementDueDate),
							planning_obligation_due_date: '',
							proof_of_evidence_and_witnesses_due_date: '',
							site_address: `${appealWithTimetable.address.addressLine1}, ${appealWithTimetable.address.addressLine2}, ${appealWithTimetable.address.addressTown}, ${appealWithTimetable.address.addressCounty}, ${appealWithTimetable.address.postcode}, ${appealWithTimetable.address.addressCountry}`,
							statement_of_common_ground_due_date: '',
							team_email_address: 'caseofficers@planninginspectorate.gov.uk',
							appellant: true
						},
						recipientEmail: appealWithTimetable.agent.email,
						templateName: 'has-appeal-timetable-updated'
					});

					expect(mockNotifySend).toHaveBeenNthCalledWith(2, {
						azureAdUserId: '6f930ec9-7f6f-448c-bb50-b3b898035959',
						notifyClient: expect.any(Object),
						personalisation: {
							appeal_reference_number: appealWithTimetable.reference,
							appeal_procedure: appealWithTimetable.procedureType?.key,
							case_management_conference_due_date: '',
							final_comments_due_date: dateISOStringToDisplayDate(
								responseBody?.finalCommentsDueDate
							),
							ip_comments_due_date: dateISOStringToDisplayDate(responseBody?.ipCommentsDueDate),
							lpa_questionnaire_due_date: dateISOStringToDisplayDate(
								responseBody?.lpaQuestionnaireDueDate
							),
							lpa_reference: appealWithTimetable.applicationReference,
							lpa_statement_due_date: dateISOStringToDisplayDate(responseBody?.lpaStatementDueDate),
							planning_obligation_due_date: '',
							proof_of_evidence_and_witnesses_due_date: '',
							site_address: `${appealWithTimetable.address.addressLine1}, ${appealWithTimetable.address.addressLine2}, ${appealWithTimetable.address.addressTown}, ${appealWithTimetable.address.addressCounty}, ${appealWithTimetable.address.postcode}, ${appealWithTimetable.address.addressCountry}`,
							statement_of_common_ground_due_date: '',
							team_email_address: 'caseofficers@planninginspectorate.gov.uk',
							appellant: false
						},
						recipientEmail: appealWithTimetable.lpa.email,
						templateName: 'has-appeal-timetable-updated'
					});

					expect(response.status).toEqual(200);
					expect(response.body).toEqual(householdAppealRequestBody);
				}
			);

			test.each([
				[
					'full planning',
					fullPlanningAppealWithTimetable,
					fullPlanningAppealRequestBody,
					fullPlanningAppealResponseBody,
					'appeal-timetable-updated'
				],
				[
					'advert',
					advertisementAppealWithTimetable,
					householdAppealRequestBody,
					householdAppealResponseBody,
					'advertisement-appeal-timetable-updated'
				],
				[
					'full planning inquiry',
					fullPlanningInquiryAppealWithTimetable,
					fullPlanningAppealRequestBody,
					fullPlanningAppealResponseBody,
					'appeal-timetable-updated-inquiry'
				],
				[
					'full planning hearing',
					fullPlanningHearingAppealWithTimetable,
					fullPlanningAppealRequestBody,
					fullPlanningAppealResponseBody,
					'appeal-timetable-updated-hearing'
				],
				[
					'full planning written part 1',
					{
						...fullPlanningAppealWithTimetable,
						procedureType: {
							...fullPlanningAppealWithTimetable.procedureType,
							key: APPEAL_CASE_PROCEDURE.WRITTEN_PART_1
						}
					},
					fullPlanningAppealRequestBody,
					fullPlanningAppealResponseBody,
					'has-appeal-timetable-updated'
				]
			])(
				'updates a %s appeal timetable and sends notify',
				async (_, appealWithTimetable, requestBody, responseBody, expectedTemplateName) => {
					// @ts-ignore
					databaseConnector.appeal.findUnique.mockResolvedValue(appealWithTimetable);
					// @ts-ignore
					databaseConnector.user.upsert.mockResolvedValue({
						id: 1,
						azureAdUserId
					});

					const { appealTimetable, id } = appealWithTimetable;
					const response = await request
						.patch(`/appeals/${id}/appeal-timetables/${appealTimetable.id}`)
						.send(requestBody)
						.set('azureAdUserId', azureAdUserId);

					expect(databaseConnector.appealTimetable.update).toHaveBeenCalledWith({
						data: responseBody,
						where: {
							appealId: appealWithTimetable.id
						}
					});

					expect(mockNotifySend).toHaveBeenNthCalledWith(1, {
						azureAdUserId: '6f930ec9-7f6f-448c-bb50-b3b898035959',
						notifyClient: expect.any(Object),
						personalisation: {
							appeal_procedure: appealWithTimetable.procedureType?.key,
							appeal_reference_number: appealWithTimetable.reference,
							case_management_conference_due_date: '',
							final_comments_due_date: dateISOStringToDisplayDate(
								responseBody?.finalCommentsDueDate
							),
							ip_comments_due_date: dateISOStringToDisplayDate(responseBody?.ipCommentsDueDate),
							lpa_questionnaire_due_date: dateISOStringToDisplayDate(
								responseBody?.lpaQuestionnaireDueDate
							),
							lpa_reference: appealWithTimetable.applicationReference,
							lpa_statement_due_date: dateISOStringToDisplayDate(responseBody?.lpaStatementDueDate),
							planning_obligation_due_date: '',
							proof_of_evidence_and_witnesses_due_date: '',
							site_address: `${appealWithTimetable.address.addressLine1}, ${appealWithTimetable.address.addressLine2}, ${appealWithTimetable.address.addressTown}, ${appealWithTimetable.address.addressCounty}, ${appealWithTimetable.address.postcode}, ${appealWithTimetable.address.addressCountry}`,
							statement_of_common_ground_due_date: '',
							team_email_address: 'caseofficers@planninginspectorate.gov.uk',
							appellant: true
						},
						recipientEmail: appealWithTimetable.agent.email,
						templateName: expectedTemplateName
					});

					expect(mockNotifySend).toHaveBeenNthCalledWith(2, {
						azureAdUserId: '6f930ec9-7f6f-448c-bb50-b3b898035959',
						notifyClient: expect.any(Object),
						personalisation: {
							appeal_reference_number: appealWithTimetable.reference,
							appeal_procedure: appealWithTimetable.procedureType?.key,
							case_management_conference_due_date: '',
							final_comments_due_date: dateISOStringToDisplayDate(
								responseBody?.finalCommentsDueDate
							),
							ip_comments_due_date: dateISOStringToDisplayDate(responseBody?.ipCommentsDueDate),
							lpa_questionnaire_due_date: dateISOStringToDisplayDate(
								responseBody?.lpaQuestionnaireDueDate
							),
							lpa_reference: appealWithTimetable.applicationReference,
							lpa_statement_due_date: dateISOStringToDisplayDate(responseBody?.lpaStatementDueDate),
							planning_obligation_due_date: '',
							proof_of_evidence_and_witnesses_due_date: '',
							site_address: `${appealWithTimetable.address.addressLine1}, ${appealWithTimetable.address.addressLine2}, ${appealWithTimetable.address.addressTown}, ${appealWithTimetable.address.addressCounty}, ${appealWithTimetable.address.postcode}, ${appealWithTimetable.address.addressCountry}`,
							statement_of_common_ground_due_date: '',
							team_email_address: 'caseofficers@planninginspectorate.gov.uk',
							appellant: false
						},
						recipientEmail: appealWithTimetable.lpa.email,
						templateName: expectedTemplateName
					});

					expect(response.status).toEqual(200);
					expect(response.body).toEqual(requestBody);
				}
			);

			test.each([
				[
					'notice hearing',
					enforcementNoticeHearingAppealWithTimetable,
					enforcementNoticeAppealRequestBody,
					enforcementNoticeAppealResponseBody,
					'appeal-timetable-updated-enforcement'
				]
			])(
				'updates a enforcement %s appeal timetable and sends notify',
				async (_, appealWithTimetable, requestBody, responseBody, expectedTemplateName) => {
					// @ts-ignore
					databaseConnector.appeal.findUnique.mockResolvedValue(appealWithTimetable);
					// @ts-ignore
					databaseConnector.user.upsert.mockResolvedValue({
						id: 1,
						azureAdUserId
					});

					const { appealTimetable, id } = appealWithTimetable;
					const response = await request
						.patch(`/appeals/${id}/appeal-timetables/${appealTimetable.id}`)
						.send(requestBody)
						.set('azureAdUserId', azureAdUserId);

					expect(databaseConnector.appealTimetable.update).toHaveBeenCalledWith({
						data: responseBody,
						where: {
							appealId: appealWithTimetable.id
						}
					});

					expect(mockNotifySend).toHaveBeenNthCalledWith(1, {
						azureAdUserId: '6f930ec9-7f6f-448c-bb50-b3b898035959',
						notifyClient: expect.any(Object),
						personalisation: {
							appeal_reference_number: appealWithTimetable.reference,
							appeal_procedure: appealWithTimetable.procedureType?.key,
							case_management_conference_due_date: '',
							final_comments_due_date: dateISOStringToDisplayDate(
								responseBody?.finalCommentsDueDate
							),
							ip_comments_due_date: dateISOStringToDisplayDate(responseBody?.ipCommentsDueDate),
							lpa_questionnaire_due_date: dateISOStringToDisplayDate(
								responseBody?.lpaQuestionnaireDueDate
							),
							lpa_reference: appealWithTimetable.applicationReference,
							lpa_statement_due_date: dateISOStringToDisplayDate(responseBody?.lpaStatementDueDate),
							planning_obligation_due_date: '',
							proof_of_evidence_and_witnesses_due_date: '',
							site_address: `${appealWithTimetable.address.addressLine1}, ${appealWithTimetable.address.addressLine2}, ${appealWithTimetable.address.addressTown}, ${appealWithTimetable.address.addressCounty}, ${appealWithTimetable.address.postcode}, ${appealWithTimetable.address.addressCountry}`,
							statement_of_common_ground_due_date: '',
							team_email_address: 'caseofficers@planninginspectorate.gov.uk',
							enforcement_reference: 'Reference',
							appellant: true
						},
						recipientEmail: appealWithTimetable.agent.email,
						templateName: expectedTemplateName
					});

					expect(mockNotifySend).toHaveBeenNthCalledWith(2, {
						azureAdUserId: '6f930ec9-7f6f-448c-bb50-b3b898035959',
						notifyClient: expect.any(Object),
						personalisation: {
							appeal_reference_number: appealWithTimetable.reference,
							appeal_procedure: appealWithTimetable.procedureType?.key,
							case_management_conference_due_date: '',
							final_comments_due_date: dateISOStringToDisplayDate(
								responseBody?.finalCommentsDueDate
							),
							ip_comments_due_date: dateISOStringToDisplayDate(responseBody?.ipCommentsDueDate),
							lpa_questionnaire_due_date: dateISOStringToDisplayDate(
								responseBody?.lpaQuestionnaireDueDate
							),
							lpa_reference: appealWithTimetable.applicationReference,
							lpa_statement_due_date: dateISOStringToDisplayDate(responseBody?.lpaStatementDueDate),
							planning_obligation_due_date: '',
							proof_of_evidence_and_witnesses_due_date: '',
							site_address: `${appealWithTimetable.address.addressLine1}, ${appealWithTimetable.address.addressLine2}, ${appealWithTimetable.address.addressTown}, ${appealWithTimetable.address.addressCounty}, ${appealWithTimetable.address.postcode}, ${appealWithTimetable.address.addressCountry}`,
							statement_of_common_ground_due_date: '',
							team_email_address: 'caseofficers@planninginspectorate.gov.uk',
							enforcement_reference: 'Reference',
							appellant: false
						},
						recipientEmail: appealWithTimetable.lpa.email,
						templateName: expectedTemplateName
					});

					expect(response.status).toEqual(200);
					expect(response.body).toEqual(requestBody);
				}
			);

			test('updates a full planning appeal timetable when appeal is a linked lead appeal', async () => {
				databaseConnector.appealRelationship.findMany.mockResolvedValue([]);
				const child = { ...fullPlanningAppeal, id: 4 };
				const appealWithTimetable = structuredClone(fullPlanningAppealWithTimetable);
				appealWithTimetable.childAppeals = [{ child, type: CASE_RELATIONSHIP_LINKED }];
				const requestBody = structuredClone(householdAppealRequestBody);
				const responseBody = structuredClone(householdAppealResponseBody);
				// @ts-ignore
				databaseConnector.appeal.findUnique.mockResolvedValue(appealWithTimetable);
				// @ts-ignore
				databaseConnector.user.upsert.mockResolvedValue({
					id: 1,
					azureAdUserId
				});

				const { appealTimetable, id } = appealWithTimetable;
				const response = await request
					.patch(`/appeals/${id}/appeal-timetables/${appealTimetable.id}`)
					.send(requestBody)
					.set('azureAdUserId', azureAdUserId);

				expect(databaseConnector.appealTimetable.update).toHaveBeenCalledTimes(1);
				expect(databaseConnector.appealTimetable.upsert).toHaveBeenCalledTimes(1);

				expect(databaseConnector.appealTimetable.update).toHaveBeenCalledWith({
					data: responseBody,
					where: {
						appealId: appealWithTimetable.id
					}
				});

				expect(databaseConnector.appealTimetable.upsert).toHaveBeenCalledWith({
					where: {
						appealId: child.id
					},
					update: responseBody,
					create: {
						...responseBody,
						appealId: child.id
					},
					include: {
						appeal: true
					}
				});

				expect(databaseConnector.auditTrail.create).toHaveBeenCalledTimes(1);

				expect(databaseConnector.auditTrail.create).toHaveBeenCalledWith({
					data: {
						appealId: id,
						details: 'Timetable updated:<br>• LPA questionnaire due date changed to 10 June 2024',
						loggedAt: expect.any(Date),
						userId: 1
					}
				});

				expect(response.status).toEqual(200);
				expect(response.body).toEqual(requestBody);
			});

			test('updates appeal timetable and notifies Rule 6 party', async () => {
				const rule6Party = {
					id: 1,
					serviceUser: {
						email: 'rule6@example.com'
					}
				};
				const appealWithRule6 = {
					...fullPlanningAppealWithTimetable,
					appealRule6Parties: [rule6Party]
				};
				const requestBody = {
					lpaQuestionnaireDueDate: utcDate.toISOString(),
					lpaStatementDueDate: utcDate.toISOString()
				};

				databaseConnector.appeal.findUnique.mockResolvedValue(appealWithRule6);
				databaseConnector.user.upsert.mockResolvedValue({
					id: 1,
					azureAdUserId
				});
				databaseConnector.appealTimetable.update.mockResolvedValue(1);

				const { appealTimetable, id } = appealWithRule6;
				const response = await request
					.patch(`/appeals/${id}/appeal-timetables/${appealTimetable.id}`)
					.send(requestBody)
					.set('azureAdUserId', azureAdUserId);

				expect(response.status).toEqual(200);

				expect(mockNotifySend).toHaveBeenCalledTimes(3);

				expect(mockNotifySend).toHaveBeenCalledWith(
					expect.objectContaining({
						recipientEmail: 'rule6@example.com',
						templateName: 'appeal-timetable-updated',
						personalisation: expect.objectContaining({
							appeal_reference_number: appealWithRule6.reference
						})
					})
				);
			});

			test('returns an error if appealId is not numeric', async () => {
				// @ts-ignore
				databaseConnector.appeal.findUnique.mockResolvedValue(null);

				const response = await request
					.patch(`/appeals/one/appeal-timetables/${houseAppealWithTimetable.appealTimetable.id}`)
					.send(householdAppealRequestBody)
					.set('azureAdUserId', azureAdUserId);

				expect(response.status).toEqual(404);
				expect(response.body).toEqual({
					errors: {
						appealId: ERROR_NOT_FOUND
					}
				});
			});

			test('returns an error if appealId is not found', async () => {
				// @ts-ignore
				databaseConnector.appeal.findUnique.mockResolvedValue(null);

				const { appealTimetable } = houseAppealWithTimetable;
				const response = await request
					.patch(`/appeals/3/appeal-timetables/${appealTimetable.id}`)
					.send(householdAppealRequestBody)
					.set('azureAdUserId', azureAdUserId);

				expect(response.status).toEqual(404);
				expect(response.body).toEqual({
					errors: {
						appealId: ERROR_NOT_FOUND
					}
				});
			});

			test('returns an error if appealTimetableId is not numeric', async () => {
				// @ts-ignore
				databaseConnector.appeal.findUnique.mockResolvedValue(houseAppealWithTimetable);

				const response = await request
					.patch(`/appeals/${householdAppeal.id}/appeal-timetables/one`)
					.send(householdAppealRequestBody)
					.set('azureAdUserId', azureAdUserId);

				expect(response.status).toEqual(404);
				expect(response.body).toEqual({
					errors: {
						appealTimetableId: ERROR_NOT_FOUND
					}
				});
			});

			test('returns an error if appealTimetableId is not found', async () => {
				// @ts-ignore
				databaseConnector.appeal.findUnique.mockResolvedValue(houseAppealWithTimetable);

				const { id } = householdAppeal;
				const response = await request
					.patch(`/appeals/${id}/appeal-timetables/3`)
					.send(householdAppealRequestBody)
					.set('azureAdUserId', azureAdUserId);

				expect(response.status).toEqual(404);
				expect(response.body).toEqual({
					errors: {
						appealTimetableId: ERROR_NOT_FOUND
					}
				});
			});

			[
				'issueDeterminationDate',
				'lpaQuestionnaireDueDate',
				'lpaStatementDueDate',
				'statementOfCommonGroundDueDate',
				'planningObligationDueDate'
			].forEach((fieldName) => {
				test(`returns an error if ${fieldName} is not in the correct format`, async () => {
					// @ts-ignore
					databaseConnector.appeal.findUnique.mockResolvedValue(houseAppealWithTimetable);

					const { appealTimetable, id } = houseAppealWithTimetable;
					const response = await request
						.patch(`/appeals/${id}/appeal-timetables/${appealTimetable.id}`)
						.send({
							[fieldName]: '05/05/2023'
						})
						.set('azureAdUserId', azureAdUserId);

					expect(response.status).toEqual(400);
					expect(response.body).toEqual({
						errors: {
							[fieldName]: ERROR_MUST_BE_CORRECT_UTC_DATE_FORMAT
						}
					});
				});

				test(`returns an error if ${fieldName} does not contain leading zeros`, async () => {
					// @ts-ignore
					databaseConnector.appeal.findUnique.mockResolvedValue(houseAppealWithTimetable);

					const { appealTimetable, id } = houseAppealWithTimetable;
					const response = await request
						.patch(`/appeals/${id}/appeal-timetables/${appealTimetable.id}`)
						.send({
							[fieldName]: '2023-5-5'
						})
						.set('azureAdUserId', azureAdUserId);

					expect(response.status).toEqual(400);
					expect(response.body).toEqual({
						errors: {
							[fieldName]: ERROR_MUST_BE_CORRECT_UTC_DATE_FORMAT
						}
					});
				});

				test(`returns an error if ${fieldName} is not in the future`, async () => {
					// @ts-ignore
					databaseConnector.appeal.findUnique.mockResolvedValue(houseAppealWithTimetable);

					const { appealTimetable, id } = houseAppealWithTimetable;
					const body = {
						[fieldName]: '2023-06-04T23:59:00.000Z'
					};
					const response = await request
						.patch(`/appeals/${id}/appeal-timetables/${appealTimetable.id}`)
						.send(body)
						.set('azureAdUserId', azureAdUserId);

					expect(response.status).toEqual(400);
					expect(response.body).toEqual({
						errors: {
							[fieldName]: ERROR_MUST_BE_IN_FUTURE
						}
					});
				});

				test(`returns an error if ${fieldName} is a weekend day`, async () => {
					// @ts-ignore
					databaseConnector.appeal.findUnique.mockResolvedValue(houseAppealWithTimetable);

					const { appealTimetable, id } = houseAppealWithTimetable;
					const body = {
						[fieldName]: '2099-09-19T23:59:00.000Z'
					};
					const response = await request
						.patch(`/appeals/${id}/appeal-timetables/${appealTimetable.id}`)
						.send(body)
						.set('azureAdUserId', azureAdUserId);

					expect(response.status).toEqual(400);
					expect(response.body).toEqual({
						errors: {
							[fieldName]: ERROR_MUST_BE_BUSINESS_DAY
						}
					});
				});

				test(`returns an error if ${fieldName} is a bank holiday day`, async () => {
					// @ts-ignore
					databaseConnector.appeal.findUnique.mockResolvedValue(houseAppealWithTimetable);

					const { appealTimetable, id } = houseAppealWithTimetable;
					const body = {
						[fieldName]: '2025-12-25T23:59:00.000Z'
					};
					const response = await request
						.patch(`/appeals/${id}/appeal-timetables/${appealTimetable.id}`)
						.send(body)
						.set('azureAdUserId', azureAdUserId);

					expect(response.status).toEqual(400);
					expect(response.body).toEqual({
						errors: {
							[fieldName]: ERROR_MUST_BE_BUSINESS_DAY
						}
					});
				});

				test(`returns an error if ${fieldName} is not a valid date`, async () => {
					// @ts-ignore
					databaseConnector.appeal.findUnique.mockResolvedValue(houseAppealWithTimetable);

					const { appealTimetable, id } = houseAppealWithTimetable;
					const response = await request
						.patch(`/appeals/${id}/appeal-timetables/${appealTimetable.id}`)
						.send({
							[fieldName]: '2099-02-30'
						})
						.set('azureAdUserId', azureAdUserId);

					expect(response.status).toEqual(400);
					expect(response.body).toEqual({
						errors: {
							[fieldName]: ERROR_MUST_BE_CORRECT_UTC_DATE_FORMAT
						}
					});
				});
			});

			test('returns an error if lpaStatementDueDate is given for a household appeal', async () => {
				// @ts-ignore
				databaseConnector.appeal.findUnique.mockResolvedValue(houseAppealWithTimetable);

				const { appealTimetable, appealType, id } = houseAppealWithTimetable;
				const body = {
					lpaStatementDueDate: utcDate.toISOString()
				};
				const response = await request
					.patch(`/appeals/${id}/appeal-timetables/${appealTimetable.id}`)
					.send(body)
					.set('azureAdUserId', azureAdUserId);

				expect(response.status).toEqual(400);
				expect(response.body).toEqual({
					errors: {
						lpaStatementDueDate: stringTokenReplacement(ERROR_MUST_NOT_HAVE_TIMETABLE_DATE, [
							appealType.key
						])
					}
				});
			});

			test('does not return an error when given an empty body', async () => {
				// @ts-ignore
				databaseConnector.appeal.findUnique.mockResolvedValue(houseAppealWithTimetable);

				const { appealTimetable, id } = houseAppealWithTimetable;
				const response = await request
					.patch(`/appeals/${id}/appeal-timetables/${appealTimetable.id}`)
					.send({})
					.set('azureAdUserId', azureAdUserId);

				expect(response.status).toEqual(200);
				expect(response.body).toEqual({});
			});

			test('returns an error when unable to save the data', async () => {
				// @ts-ignore
				databaseConnector.appeal.findUnique.mockResolvedValue(houseAppealWithTimetable);
				// @ts-ignore
				databaseConnector.appealTimetable.update.mockImplementation(() => {
					throw new Error('Internal Server Error');
				});

				const { appealTimetable, id } = houseAppealWithTimetable;
				const response = await request
					.patch(`/appeals/${id}/appeal-timetables/${appealTimetable.id}`)
					.send(householdAppealRequestBody)
					.set('azureAdUserId', azureAdUserId);

				expect(databaseConnector.appealTimetable.update).toHaveBeenCalledWith({
					data: householdAppealResponseBody,
					where: {
						appealId: houseAppealWithTimetable.id
					}
				});
				expect(response.status).toEqual(500);
				expect(response.body).toEqual({
					errors: {
						body: ERROR_FAILED_TO_SAVE_DATA
					}
				});
			});

			test('updates a generic appeal timetable with past, present, and future business day dates when started with blank timetable', async () => {
				const genericAppealWithBlankTimetable = {
					...fullPlanningAppealWithTimetable,
					appealType: {
						id: 99,
						key: APPEAL_CASE_TYPE.TPO,
						type: 'Tree preservation order'
					},
					appealTimetable: {
						id: 50,
						appealId: fullPlanningAppealWithTimetable.id,
						lpaQuestionnaireDueDate: null,
						lpaStatementDueDate: null,
						ipCommentsDueDate: null,
						finalCommentsDueDate: null,
						statementOfCommonGroundDueDate: null,
						planningObligationDueDate: null,
						proofOfEvidenceAndWitnessesDueDate: null,
						caseManagementConferenceDueDate: null
					}
				};
				const pastBusinessDay = '2024-06-03T23:00:00.000Z';
				const presentBusinessDay = '2024-06-04T23:00:00.000Z';
				const futureBusinessDay = utcDate.toISOString();
				const expectedPastDeadline = setTimeInTimeZone(
					pastBusinessDay,
					DEADLINE_HOUR,
					DEADLINE_MINUTE
				).toISOString();
				const expectedPresentDeadline = setTimeInTimeZone(
					presentBusinessDay,
					DEADLINE_HOUR,
					DEADLINE_MINUTE
				).toISOString();
				const expectedFutureDeadline = setTimeInTimeZone(
					futureBusinessDay,
					DEADLINE_HOUR,
					DEADLINE_MINUTE
				).toISOString();

				// @ts-ignore
				databaseConnector.appeal.findUnique.mockResolvedValue(genericAppealWithBlankTimetable);
				// @ts-ignore
				databaseConnector.appealTimetable.update.mockResolvedValue({
					id: 50,
					appealId: genericAppealWithBlankTimetable.id
				});

				const response = await request
					.patch(`/appeals/${genericAppealWithBlankTimetable.id}/appeal-timetables/50`)
					.send({
						lpaQuestionnaireDueDate: pastBusinessDay,
						ipCommentsDueDate: presentBusinessDay,
						lpaStatementDueDate: futureBusinessDay
					})
					.set('azureAdUserId', azureAdUserId);

				expect(response.status).toEqual(200);
				expect(databaseConnector.appealTimetable.update).toHaveBeenCalledWith({
					data: {
						lpaQuestionnaireDueDate: expectedPastDeadline,
						ipCommentsDueDate: expectedPresentDeadline,
						lpaStatementDueDate: expectedFutureDeadline
					},
					where: {
						appealId: genericAppealWithBlankTimetable.id
					}
				});
			});

			test('rejects a weekend date for a generic appeal timetable', async () => {
				const genericAppealWithBlankTimetable = {
					...fullPlanningAppealWithTimetable,
					appealType: {
						id: 99,
						key: APPEAL_CASE_TYPE.TPO,
						type: 'Tree preservation order'
					},
					appealTimetable: {
						id: 50,
						appealId: fullPlanningAppealWithTimetable.id,
						lpaQuestionnaireDueDate: null
					}
				};

				// @ts-ignore
				databaseConnector.appeal.findUnique.mockResolvedValue(genericAppealWithBlankTimetable);

				const response = await request
					.patch(`/appeals/${genericAppealWithBlankTimetable.id}/appeal-timetables/50`)
					.send({
						lpaQuestionnaireDueDate: '2024-06-08T00:00:00.000Z'
					})
					.set('azureAdUserId', azureAdUserId);

				expect(response.status).toEqual(400);
				expect(response.body).toEqual({
					errors: {
						lpaQuestionnaireDueDate: ERROR_MUST_BE_BUSINESS_DAY
					}
				});
			});
		});
	});
	describe('/appeals/:appealId/appeal-timetables', () => {
		describe('POST', () => {
			describe('post 1 April 2026 expedited appeals', () => {
				test.each([
					['HAS', houseAppealWithTimetable],
					['CAS Planning', casPlanningAppealWithTimetable],
					['CAS Advert', casAdvertAppealWithTimetable]
				])(
					'defaults %s appeal to writtenPart1 when application date is on or after 1 April 2026',
					async (_, mockExpeditedAppeal) => {
						const testAppeal = {
							...mockExpeditedAppeal,
							caseStartedDate: null,
							procedureType: undefined,
							appellantCase: {
								...mockExpeditedAppeal.appellantCase,
								applicationDate: '2026-04-01T00:00:00.000Z'
							}
						};
						databaseConnector.appeal.findUnique.mockResolvedValue(testAppeal);
						databaseConnector.user.upsert.mockResolvedValue({ id: 1, azureAdUserId });

						const response = await request
							.post(`/appeals/${testAppeal.id}/appeal-timetables/`)
							.send()
							.set('azureAdUserId', azureAdUserId);

						expect(response.status).toEqual(201);
						expect(mockNotifySend).toHaveBeenNthCalledWith(
							1,
							expect.objectContaining({
								templateName: 'appeal-valid-start-case-appellant'
							})
						);
						expect(mockNotifySend).toHaveBeenNthCalledWith(
							2,
							expect.objectContaining({
								templateName: 'appeal-valid-start-case-lpa'
							})
						);
					}
				);
			});

			describe.each([
				[
					'householdAppeal',
					houseAppealWithTimetable,
					{ lpaQuestionnaireDueDate: '2024-06-12T22:59:00.000Z' },
					{}
				],
				[
					'casPlanningAppeal',
					casPlanningAppealWithTimetable,
					{ lpaQuestionnaireDueDate: '2024-06-12T22:59:00.000Z' },
					{}
				],
				[
					'casAdvertAppeal',
					casAdvertAppealWithTimetable,
					{ lpaQuestionnaireDueDate: '2024-06-12T22:59:00.000Z' },
					{}
				],
				[
					'advertisementAppeal',
					advertisementAppealWithTimetable,
					{
						finalCommentsDueDate: '2024-07-24T22:59:00.000Z',
						ipCommentsDueDate: '2024-07-10T22:59:00.000Z',
						lpaQuestionnaireDueDate: '2024-06-12T22:59:00.000Z',
						lpaStatementDueDate: '2024-07-10T22:59:00.000Z',
						s106ObligationDueDate: '2024-07-17T22:59:00.000Z'
					},
					{}
				],
				[
					'ldcAppeal',
					ldcAppealWithTimetable,
					{
						finalCommentsDueDate: '2024-08-07T22:59:00.000Z',
						ipCommentsDueDate: '2024-07-17T22:59:00.000Z',
						lpaQuestionnaireDueDate: '2024-06-19T22:59:00.000Z',
						lpaStatementDueDate: '2024-07-17T22:59:00.000Z',
						s106ObligationDueDate: '2024-07-17T22:59:00.000Z'
					},
					{}
				],
				[
					'fullPlanningAppeal',
					fullPlanningAppealWithTimetable,
					{
						lpaQuestionnaireDueDate: '2024-06-12T22:59:00.000Z',
						finalCommentsDueDate: '2024-07-24T22:59:00.000Z',
						ipCommentsDueDate: '2024-07-10T22:59:00.000Z',
						lpaStatementDueDate: '2024-07-10T22:59:00.000Z',
						s106ObligationDueDate: '2024-07-24T22:59:00.000Z'
					},
					{
						statement_of_common_ground_deadline: '',
						planning_obligation_deadline: ''
					}
				],
				[
					'listedBuildingAppeal',
					listedBuildingAppealWithTimetable,
					{
						lpaQuestionnaireDueDate: '2024-06-12T22:59:00.000Z',
						finalCommentsDueDate: '2024-07-24T22:59:00.000Z',
						ipCommentsDueDate: '2024-07-10T22:59:00.000Z',
						lpaStatementDueDate: '2024-07-10T22:59:00.000Z',
						s106ObligationDueDate: '2024-07-24T22:59:00.000Z'
					},
					{}
				]
			])(
				'updates a %s appeal timetable',
				(_, appeal, expectedResponse, additionalPersonalisation) => {
					describe('when procedure type is written or undefined', () => {
						test('when procedure type is written', async () => {
							const appealCopy = { ...appeal };
							// @ts-ignore
							databaseConnector.appeal.findUnique.mockResolvedValue(appealCopy);
							// @ts-ignore
							databaseConnector.user.upsert.mockResolvedValue({
								id: 1,
								azureAdUserId
							});

							const { id } = appeal;
							const response = await request
								.post(`/appeals/${id}/appeal-timetables/`)
								.send()
								.set('azureAdUserId', azureAdUserId);

							expect(response.status).toEqual(201);
							expect(response.body).toEqual(expectedResponse);

							expect(mockNotifySend).toHaveBeenCalledTimes(2);

							expect(mockNotifySend).toHaveBeenNthCalledWith(1, {
								azureAdUserId: '6f930ec9-7f6f-448c-bb50-b3b898035959',
								notifyClient: expect.anything(),
								personalisation: {
									appeal_reference_number: appeal.reference,
									inspector_name: null,
									appeal_type: trimAppealType(appeal.appealType.type),
									appellant_email_address: appeal.agent?.email || appeal.appellant.email,
									child_appeals: [],
									comment_deadline: '',
									due_date: dateISOStringToDisplayDate(
										expectedResponse.lpaQuestionnaireDueDate || ''
									),
									final_comments_deadline: dateISOStringToDisplayDate(
										expectedResponse.finalCommentsDueDate || ''
									),
									ip_comments_deadline: dateISOStringToDisplayDate(
										expectedResponse.ipCommentsDueDate || ''
									),
									local_planning_authority: appeal.lpa.name,
									lpa_reference: appeal.applicationReference,
									lpa_statement_deadline: dateISOStringToDisplayDate(
										expectedResponse.lpaStatementDueDate || ''
									),
									procedure_type: 'written representations',
									questionnaire_due_date: dateISOStringToDisplayDate(
										expectedResponse.lpaQuestionnaireDueDate || ''
									),
									site_address: `${appeal.address.addressLine1}, ${appeal.address.addressLine2}, ${appeal.address.addressTown}, ${appeal.address.addressCounty}, ${appeal.address.postcode}, ${appeal.address.addressCountry}`,
									start_date: '5 June 2024',
									site_visit: true,
									costs_info: true,
									statement_of_common_ground_deadline: '',
									team_email_address: 'caseofficers@planninginspectorate.gov.uk'
								},
								recipientEmail: appeal.agent?.email || appeal.appellant.email,
								templateName: 'appeal-start-date-change-appellant'
							});

							expect(mockNotifySend).toHaveBeenNthCalledWith(2, {
								azureAdUserId: '6f930ec9-7f6f-448c-bb50-b3b898035959',
								notifyClient: expect.anything(),
								personalisation: {
									appeal_reference_number: appeal.reference,
									inspector_name: null,
									appeal_type: trimAppealType(appeal.appealType.type),
									appellant_email_address: appeal.agent?.email || appeal.appellant.email,
									child_appeals: [],
									comment_deadline: '',
									due_date: dateISOStringToDisplayDate(
										expectedResponse.lpaQuestionnaireDueDate || ''
									),
									final_comments_deadline: dateISOStringToDisplayDate(
										expectedResponse.finalCommentsDueDate || ''
									),
									ip_comments_deadline: dateISOStringToDisplayDate(
										expectedResponse.ipCommentsDueDate || ''
									),
									local_planning_authority: appeal.lpa.name,
									lpa_reference: appeal.applicationReference,
									lpa_statement_deadline: dateISOStringToDisplayDate(
										expectedResponse.lpaStatementDueDate || ''
									),
									procedure_type: 'written representations',
									questionnaire_due_date: dateISOStringToDisplayDate(
										expectedResponse.lpaQuestionnaireDueDate || ''
									),
									site_address: `${appeal.address.addressLine1}, ${appeal.address.addressLine2}, ${appeal.address.addressTown}, ${appeal.address.addressCounty}, ${appeal.address.postcode}, ${appeal.address.addressCountry}`,
									start_date: '5 June 2024',
									statement_of_common_ground_deadline: '',
									...additionalPersonalisation,
									team_email_address: 'caseofficers@planninginspectorate.gov.uk'
								},
								recipientEmail: appeal.lpa.email,
								templateName: 'appeal-start-date-change-lpa'
							});
						});

						test('when procedure type is undefined', async () => {
							const appealCopy = {
								...appeal,
								procedureType: appeal.procedureType || { id: 3, name: 'Written', key: 'written' }
							};
							databaseConnector.appeal.findUnique.mockResolvedValue(appealCopy);
							// @ts-ignore
							databaseConnector.user.upsert.mockResolvedValue({
								id: 1,
								azureAdUserId
							});

							const { id } = appeal;
							const response = await request
								.post(`/appeals/${id}/appeal-timetables/`)
								.send()
								.set('azureAdUserId', azureAdUserId);

							expect(response.status).toEqual(201);
							expect(response.body).toEqual(expectedResponse);

							expect(mockNotifySend).toHaveBeenNthCalledWith(1, {
								azureAdUserId: '6f930ec9-7f6f-448c-bb50-b3b898035959',
								notifyClient: expect.anything(),
								personalisation: {
									appeal_reference_number: appeal.reference,
									inspector_name: null,
									appeal_type: trimAppealType(appeal.appealType.type),
									appellant_email_address: appeal.agent.email,
									child_appeals: [],
									comment_deadline: '',
									due_date: dateISOStringToDisplayDate(
										expectedResponse.lpaQuestionnaireDueDate || ''
									),
									final_comments_deadline: dateISOStringToDisplayDate(
										expectedResponse.finalCommentsDueDate || ''
									),
									ip_comments_deadline: dateISOStringToDisplayDate(
										expectedResponse.ipCommentsDueDate || ''
									),
									local_planning_authority: appeal.lpa.name,
									lpa_reference: appeal.applicationReference,
									lpa_statement_deadline: dateISOStringToDisplayDate(
										expectedResponse.lpaStatementDueDate || ''
									),
									procedure_type: 'written representations',
									questionnaire_due_date: dateISOStringToDisplayDate(
										expectedResponse.lpaQuestionnaireDueDate || ''
									),
									site_address: `${appeal.address.addressLine1}, ${appeal.address.addressLine2}, ${appeal.address.addressTown}, ${appeal.address.addressCounty}, ${appeal.address.postcode}, ${appeal.address.addressCountry}`,
									start_date: '5 June 2024',
									site_visit: true,
									costs_info: true,
									statement_of_common_ground_deadline: '',
									team_email_address: 'caseofficers@planninginspectorate.gov.uk'
								},
								recipientEmail: appeal.agent.email,
								templateName: 'appeal-start-date-change-appellant'
							});

							expect(mockNotifySend).toHaveBeenNthCalledWith(2, {
								azureAdUserId: '6f930ec9-7f6f-448c-bb50-b3b898035959',
								notifyClient: expect.anything(),
								personalisation: {
									appeal_reference_number: appeal.reference,
									inspector_name: null,
									appeal_type: trimAppealType(appeal.appealType.type),
									appellant_email_address: appeal.agent.email,
									child_appeals: [],
									comment_deadline: '',
									due_date: dateISOStringToDisplayDate(
										expectedResponse.lpaQuestionnaireDueDate || ''
									),
									final_comments_deadline: dateISOStringToDisplayDate(
										expectedResponse.finalCommentsDueDate || ''
									),
									ip_comments_deadline: dateISOStringToDisplayDate(
										expectedResponse.ipCommentsDueDate || ''
									),
									local_planning_authority: appeal.lpa.name,
									lpa_reference: appeal.applicationReference,
									lpa_statement_deadline: dateISOStringToDisplayDate(
										expectedResponse.lpaStatementDueDate || ''
									),
									procedure_type: 'written representations',
									questionnaire_due_date: dateISOStringToDisplayDate(
										expectedResponse.lpaQuestionnaireDueDate || ''
									),
									site_address: `${appeal.address.addressLine1}, ${appeal.address.addressLine2}, ${appeal.address.addressTown}, ${appeal.address.addressCounty}, ${appeal.address.postcode}, ${appeal.address.addressCountry}`,
									start_date: '5 June 2024',
									statement_of_common_ground_deadline: '',
									...additionalPersonalisation,
									team_email_address: 'caseofficers@planninginspectorate.gov.uk'
								},
								recipientEmail: appeal.lpa.email,
								templateName: 'appeal-start-date-change-lpa'
							});
						});
					});

					test.each([
						[
							'householdAppeal',
							houseAppealWithTimetable,
							{ lpaQuestionnaireDueDate: '2024-06-10T22:59:00.000Z' },
							{}
						],
						[
							'casPlanningAppeal',
							casPlanningAppealWithTimetable,
							{ lpaQuestionnaireDueDate: '2024-06-10T22:59:00.000Z' },
							{}
						],
						[
							'casAdvertAppeal',
							casAdvertAppealWithTimetable,
							{ lpaQuestionnaireDueDate: '2024-06-10T22:59:00.000Z' },
							{}
						],
						[
							'advertisementAppeal',
							advertisementAppealWithTimetable,
							{
								finalCommentsDueDate: '2024-07-22T22:59:00.000Z',
								ipCommentsDueDate: '2024-07-08T22:59:00.000Z',
								lpaQuestionnaireDueDate: '2024-06-10T22:59:00.000Z',
								lpaStatementDueDate: '2024-07-08T22:59:00.000Z',
								s106ObligationDueDate: '2024-07-15T22:59:00.000Z'
							},
							{}
						],
						[
							'ldcAppeal',
							ldcAppealWithTimetable,
							{
								finalCommentsDueDate: '2024-08-05T22:59:00.000Z',
								ipCommentsDueDate: '2024-07-15T22:59:00.000Z',
								lpaQuestionnaireDueDate: '2024-06-17T22:59:00.000Z',
								lpaStatementDueDate: '2024-07-15T22:59:00.000Z',
								s106ObligationDueDate: '2024-07-15T22:59:00.000Z'
							},
							{}
						],
						[
							'fullPlanningAppeal',
							fullPlanningAppealWithTimetable,
							{
								lpaQuestionnaireDueDate: '2024-06-10T22:59:00.000Z',
								finalCommentsDueDate: '2024-07-22T22:59:00.000Z',
								ipCommentsDueDate: '2024-07-08T22:59:00.000Z',
								lpaStatementDueDate: '2024-07-08T22:59:00.000Z',
								s106ObligationDueDate: '2024-07-22T22:59:00.000Z'
							},
							{
								statement_of_common_ground_deadline: '',
								planning_obligation_deadline: ''
							}
						],
						[
							'listedBuildingAppeal',
							listedBuildingAppealWithTimetable,
							{
								lpaQuestionnaireDueDate: '2024-06-10T22:59:00.000Z',
								finalCommentsDueDate: '2024-07-22T22:59:00.000Z',
								ipCommentsDueDate: '2024-07-08T22:59:00.000Z',
								lpaStatementDueDate: '2024-07-08T22:59:00.000Z',
								s106ObligationDueDate: '2024-07-22T22:59:00.000Z'
							},
							{}
						]
					])(
						'update the start date on a weekend should change it to the following working day %s appeal',
						async (_, appeal, expectedResponse, additionalPersonalisation) => {
							// @ts-ignore
							databaseConnector.appeal.findUnique.mockResolvedValue(appeal);
							// @ts-ignore
							databaseConnector.user.upsert.mockResolvedValue({
								id: 1,
								azureAdUserId
							});

							const { id } = appeal;
							const response = await request
								.post(`/appeals/${id}/appeal-timetables/`)
								.send({ startDate: '2024-06-01T22:59:00.000Z' }) // saturday
								.set('azureAdUserId', azureAdUserId);

							expect(response.status).toEqual(201);
							expect(response.body).toEqual(expectedResponse);

							expect(mockNotifySend).toHaveBeenCalledTimes(2);

							expect(mockNotifySend).toHaveBeenNthCalledWith(1, {
								azureAdUserId: '6f930ec9-7f6f-448c-bb50-b3b898035959',
								notifyClient: expect.anything(),
								personalisation: {
									appeal_reference_number: appeal.reference,
									inspector_name: null,
									appeal_type: trimAppealType(appeal.appealType.type),
									appellant_email_address: appeal.agent.email,
									child_appeals: [],
									comment_deadline: '',
									due_date: dateISOStringToDisplayDate(
										expectedResponse.lpaQuestionnaireDueDate || ''
									),
									final_comments_deadline: dateISOStringToDisplayDate(
										expectedResponse.finalCommentsDueDate || ''
									),
									ip_comments_deadline: dateISOStringToDisplayDate(
										expectedResponse.ipCommentsDueDate || ''
									),
									local_planning_authority: appeal.lpa.name,
									lpa_reference: appeal.applicationReference,
									lpa_statement_deadline: dateISOStringToDisplayDate(
										expectedResponse.lpaStatementDueDate || ''
									),
									procedure_type: 'written representations',
									questionnaire_due_date: dateISOStringToDisplayDate(
										expectedResponse.lpaQuestionnaireDueDate || ''
									),
									site_address: `${appeal.address.addressLine1}, ${appeal.address.addressLine2}, ${appeal.address.addressTown}, ${appeal.address.addressCounty}, ${appeal.address.postcode}, ${appeal.address.addressCountry}`,
									start_date: '3 June 2024', // the following working day
									site_visit: true,
									costs_info: true,
									statement_of_common_ground_deadline: '',
									team_email_address: 'caseofficers@planninginspectorate.gov.uk'
								},
								recipientEmail: appeal.agent.email,
								templateName: 'appeal-start-date-change-appellant'
							});

							expect(mockNotifySend).toHaveBeenNthCalledWith(2, {
								azureAdUserId: '6f930ec9-7f6f-448c-bb50-b3b898035959',
								notifyClient: expect.anything(),
								personalisation: {
									appeal_reference_number: appeal.reference,
									inspector_name: null,
									appeal_type: trimAppealType(appeal.appealType.type),
									appellant_email_address: appeal.agent.email,
									child_appeals: [],
									comment_deadline: '',
									due_date: dateISOStringToDisplayDate(
										expectedResponse.lpaQuestionnaireDueDate || ''
									),
									final_comments_deadline: dateISOStringToDisplayDate(
										expectedResponse.finalCommentsDueDate || ''
									),
									ip_comments_deadline: dateISOStringToDisplayDate(
										expectedResponse.ipCommentsDueDate || ''
									),
									local_planning_authority: appeal.lpa.name,
									lpa_reference: appeal.applicationReference,
									lpa_statement_deadline: dateISOStringToDisplayDate(
										expectedResponse.lpaStatementDueDate || ''
									),
									procedure_type: 'written representations',
									questionnaire_due_date: dateISOStringToDisplayDate(
										expectedResponse.lpaQuestionnaireDueDate || ''
									),
									site_address: `${appeal.address.addressLine1}, ${appeal.address.addressLine2}, ${appeal.address.addressTown}, ${appeal.address.addressCounty}, ${appeal.address.postcode}, ${appeal.address.addressCountry}`,
									start_date: '3 June 2024', // the following working day
									statement_of_common_ground_deadline: '',
									...additionalPersonalisation,
									team_email_address: 'caseofficers@planninginspectorate.gov.uk'
								},
								recipientEmail: appeal.lpa.email,
								templateName: 'appeal-start-date-change-lpa'
							});
						}
					);

					test.each([
						[
							'householdAppeal',
							householdAppeal,
							'appeal-valid-start-case-appellant',
							'appeal-valid-start-case-lpa',
							{ lpaQuestionnaireDueDate: '2024-06-12T22:59:00.000Z' }
						],
						[
							'casPlanningAppeal',
							casPlanningAppeal,
							'appeal-valid-start-case-appellant',
							'appeal-valid-start-case-lpa',
							{ lpaQuestionnaireDueDate: '2024-06-12T22:59:00.000Z' }
						],
						[
							'advertisementAppeal',
							advertisementAppeal,
							'appeal-valid-start-case-advertisement-appellant',
							'appeal-valid-start-case-advertisement-lpa',
							{
								lpaQuestionnaireDueDate: '2024-06-12T22:59:00.000Z',
								lpaStatementDueDate: '2024-07-10T22:59:00.000Z',
								s106ObligationDueDate: '2024-07-17T22:59:00.000Z',
								ipCommentsDueDate: '2024-07-10T22:59:00.000Z',
								finalCommentsDueDate: '2024-07-24T22:59:00.000Z'
							}
						],
						[
							'lcdAppeal',
							ldcAppeal,
							'appeal-valid-start-case-advertisement-appellant',
							'appeal-valid-start-case-advertisement-lpa',
							{
								lpaQuestionnaireDueDate: '2024-06-19T22:59:00.000Z',
								lpaStatementDueDate: '2024-07-17T22:59:00.000Z',
								s106ObligationDueDate: '2024-07-17T22:59:00.000Z',
								ipCommentsDueDate: '2024-07-17T22:59:00.000Z',
								finalCommentsDueDate: '2024-08-07T22:59:00.000Z'
							}
						]
					])(
						'start a %s timetable',
						async (
							_,
							appeal,
							expectedAppellantTemplateName,
							expectedLpaTemplateName,
							expectedResponseBody
						) => {
							// @ts-ignore
							databaseConnector.appeal.findUnique.mockResolvedValue(appeal);
							// @ts-ignore
							databaseConnector.user.upsert.mockResolvedValue({
								id: 1,
								azureAdUserId
							});

							const { id } = appeal;
							const response = await request
								.post(`/appeals/${id}/appeal-timetables/`)
								.send()
								.set('azureAdUserId', azureAdUserId);

							expect(response.status).toEqual(201);
							expect(response.body).toEqual(expectedResponseBody);

							expect(mockNotifySend).toHaveBeenCalledTimes(2);

							expect(mockNotifySend).toHaveBeenNthCalledWith(1, {
								azureAdUserId: '6f930ec9-7f6f-448c-bb50-b3b898035959',
								notifyClient: expect.anything(),
								personalisation: {
									appeal_reference_number: '1345264',
									inspector_name: null,
									appeal_type: trimAppealType(appeal.appealType.type),
									appellant_email_address: appeal.agent.email,
									child_appeals: [],
									comment_deadline: '',
									due_date: dateISOStringToDisplayDate(
										expectedResponseBody.lpaQuestionnaireDueDate
									),
									final_comments_deadline: dateISOStringToDisplayDate(
										expectedResponseBody.finalCommentsDueDate
									),
									ip_comments_deadline: dateISOStringToDisplayDate(
										expectedResponseBody.ipCommentsDueDate
									),
									local_planning_authority: appeal.lpa.name,
									lpa_reference: appeal.applicationReference,
									lpa_statement_deadline: dateISOStringToDisplayDate(
										expectedResponseBody.lpaStatementDueDate
									),
									procedure_type: PROCEDURE_TYPE_MAP[appeal.procedureType.key],
									questionnaire_due_date: dateISOStringToDisplayDate(
										expectedResponseBody.lpaQuestionnaireDueDate
									),
									site_address: `${appeal.address.addressLine1}, ${appeal.address.addressLine2}, ${appeal.address.addressTown}, ${appeal.address.addressCounty}, ${appeal.address.postcode}, ${appeal.address.addressCountry}`,
									start_date: '5 June 2024',
									site_visit: true,
									costs_info: true,
									statement_of_common_ground_deadline: '',
									team_email_address: 'caseofficers@planninginspectorate.gov.uk'
								},
								recipientEmail: appeal.agent.email,
								templateName: expectedAppellantTemplateName
							});

							expect(mockNotifySend).toHaveBeenNthCalledWith(2, {
								azureAdUserId: '6f930ec9-7f6f-448c-bb50-b3b898035959',
								notifyClient: expect.anything(),
								personalisation: {
									appeal_reference_number: appeal.reference,
									inspector_name: null,
									appeal_type: trimAppealType(appeal.appealType.type),
									appellant_email_address: appeal.agent.email,
									child_appeals: [],
									comment_deadline: '',
									due_date: dateISOStringToDisplayDate(
										expectedResponseBody.lpaQuestionnaireDueDate
									),
									final_comments_deadline: dateISOStringToDisplayDate(
										expectedResponseBody.finalCommentsDueDate
									),
									ip_comments_deadline: dateISOStringToDisplayDate(
										expectedResponseBody.ipCommentsDueDate
									),
									local_planning_authority: appeal.lpa.name,
									lpa_reference: appeal.applicationReference,
									lpa_statement_deadline: dateISOStringToDisplayDate(
										expectedResponseBody.lpaStatementDueDate
									),
									procedure_type: PROCEDURE_TYPE_MAP[appeal.procedureType.key],
									questionnaire_due_date: dateISOStringToDisplayDate(
										expectedResponseBody.lpaQuestionnaireDueDate
									),
									site_address: `${appeal.address.addressLine1}, ${appeal.address.addressLine2}, ${appeal.address.addressTown}, ${appeal.address.addressCounty}, ${appeal.address.postcode}, ${appeal.address.addressCountry}`,
									start_date: '5 June 2024',
									statement_of_common_ground_deadline: '',
									team_email_address: 'caseofficers@planninginspectorate.gov.uk'
								},
								recipientEmail: appeal.lpa.email,
								templateName: expectedLpaTemplateName
							});
						}
					);

					test('starts a full planning timetable with part 1 procedure', async () => {
						const appeal = {
							...fullPlanningAppeal,
							procedureType: { key: 'writtenPart1' }
						};
						const expectedTimetableDto = {
							lpaQuestionnaireDueDate: '2024-06-12T22:59:00.000Z',
							finalCommentsDueDate: '2024-07-24T22:59:00.000Z',
							ipCommentsDueDate: '2024-07-10T22:59:00.000Z',
							lpaStatementDueDate: '2024-07-10T22:59:00.000Z',
							s106ObligationDueDate: '2024-07-24T22:59:00.000Z'
						};
						// @ts-ignore
						databaseConnector.appeal.findUnique.mockResolvedValue(appeal);
						// @ts-ignore
						databaseConnector.user.upsert.mockResolvedValue({
							id: 1,
							azureAdUserId
						});

						const { id } = appeal;
						const response = await request
							.post(`/appeals/${id}/appeal-timetables/`)
							.send({ procedureType: 'writtenPart1' })
							.set('azureAdUserId', azureAdUserId);

						expect(response.status).toEqual(201);
						expect(response.body).toEqual(expectedTimetableDto);

						expect(databaseConnector.appeal.update).toHaveBeenCalledWith(
							expect.objectContaining({
								where: { id },
								data: expect.objectContaining({
									procedureTypeId: 4
								})
							})
						);

						expect(databaseConnector.auditTrail.create).toHaveBeenCalledWith({
							data: {
								appealId: id,
								details: 'Appeal started\nAppeal procedure: Part 1',
								loggedAt: expect.any(Date),
								userId: 1
							}
						});

						expect(mockNotifySend).toHaveBeenCalledTimes(2);
						expect(mockNotifySend).toHaveBeenNthCalledWith(
							1,
							expect.objectContaining({
								templateName: 'appeal-valid-start-case-s78-expedited-appellant',
								personalisation: expect.objectContaining({
									procedure_type: 'written representations (Part 1)',
									site_visit: true,
									costs_info: true
								})
							})
						);
						expect(mockNotifySend).toHaveBeenNthCalledWith(
							2,
							expect.objectContaining({
								templateName: 'appeal-valid-start-case-s78-expedited-lpa',
								personalisation: expect.objectContaining({
									procedure_type: 'written representations (Part 1)'
								})
							})
						);
					});

					describe.each([
						[
							'fullPlanning',
							{ ...fullPlanningAppeal, procedureType: { key: 'hearing' } },
							{
								finalCommentsDueDate: '2024-07-24T22:59:00.000Z',
								ipCommentsDueDate: '2024-07-10T22:59:00.000Z',
								lpaQuestionnaireDueDate: '2024-06-12T22:59:00.000Z',
								lpaStatementDueDate: '2024-07-10T22:59:00.000Z',
								s106ObligationDueDate: '2024-07-24T22:59:00.000Z',
								statementOfCommonGroundDueDate: '2024-07-10T22:59:00.000Z'
							},
							{
								statement_of_common_ground_deadline: '10 July 2024',
								planning_obligation_deadline: ''
							},
							'appeal-valid-start-case-s78-appellant',
							'appeal-valid-start-case-s78-lpa',
							'appeal-valid-start-case-s78-hearing-appellant',
							'appeal-valid-start-case-s78-hearing-lpa'
						],
						[
							'listedBuilding',
							{ ...listedBuildingAppealAppellantCaseValid, procedureType: { key: 'hearing' } },
							{
								finalCommentsDueDate: '2024-07-24T22:59:00.000Z',
								ipCommentsDueDate: '2024-07-10T22:59:00.000Z',
								lpaQuestionnaireDueDate: '2024-06-12T22:59:00.000Z',
								lpaStatementDueDate: '2024-07-10T22:59:00.000Z',
								s106ObligationDueDate: '2024-07-24T22:59:00.000Z',
								statementOfCommonGroundDueDate: '2024-07-10T22:59:00.000Z'
							},
							{},
							'appeal-valid-start-case-s78-appellant',
							'appeal-valid-start-case-s78-lpa',
							'appeal-valid-start-case-s78-hearing-appellant',
							'appeal-valid-start-case-s78-hearing-lpa'
						],
						[
							'advertisementAppeal',
							{ ...advertisementAppeal, procedureType: { key: 'hearing' } },
							{
								finalCommentsDueDate: '2024-07-24T22:59:00.000Z',
								ipCommentsDueDate: '2024-07-10T22:59:00.000Z',
								lpaQuestionnaireDueDate: '2024-06-12T22:59:00.000Z',
								lpaStatementDueDate: '2024-07-10T22:59:00.000Z',
								s106ObligationDueDate: '2024-07-17T22:59:00.000Z',
								statementOfCommonGroundDueDate: '2024-07-10T22:59:00.000Z'
							},
							{},
							'appeal-valid-start-case-advertisement-appellant',
							'appeal-valid-start-case-advertisement-lpa',
							'appeal-valid-start-case-advertisement-hearing-appellant',
							'appeal-valid-start-case-advertisement-hearing-lpa'
						],
						[
							'ldcAppeal',
							{ ...ldcAppeal, procedureType: { key: 'hearing' } },
							{
								finalCommentsDueDate: '2024-08-07T22:59:00.000Z',
								ipCommentsDueDate: '2024-07-17T22:59:00.000Z',
								lpaQuestionnaireDueDate: '2024-06-19T22:59:00.000Z',
								lpaStatementDueDate: '2024-07-17T22:59:00.000Z',
								s106ObligationDueDate: '2024-07-17T22:59:00.000Z',
								statementOfCommonGroundDueDate: '2024-07-10T22:59:00.000Z'
							},
							{},
							'appeal-valid-start-case-advertisement-appellant',
							'appeal-valid-start-case-advertisement-lpa',
							'appeal-valid-start-case-advertisement-hearing-appellant',
							'appeal-valid-start-case-advertisement-hearing-lpa'
						]
					])(
						'for a %s appeal',
						(
							appealType,
							appeal,
							expectedTimetableDto,
							personalisation,
							expectedAppellantTemplateName,
							expectedLpaTemplateName,
							expectedAppellantHearingTemplateName,
							expectedLpaHearingTemplateName
						) => {
							test(`start an appeal timetable with a hearing procedure type - no hearing dates and no hearing set up`, async () => {
								databaseConnector.appeal.findUnique.mockResolvedValue({
									...appeal
								});
								// @ts-ignore
								databaseConnector.user.upsert.mockResolvedValue({
									id: 1,
									azureAdUserId
								});
								const updatedAppeal = structuredClone(appeal);
								updatedAppeal.hearing = null;
								databaseConnector.appeal.update.mockResolvedValue(updatedAppeal);
								const timetable = mapValues(expectedTimetableDto, (date) => new Date(date));

								const { id } = appeal;
								const response = await request
									.post(`/appeals/${id}/appeal-timetables/`)
									.send({ procedureType: 'hearing' })
									.set('azureAdUserId', azureAdUserId);

								expect(response.status).toEqual(201);
								expect(response.body).toEqual(expectedTimetableDto);

								expect(databaseConnector.appealTimetable.upsert).toHaveBeenCalledWith({
									create: { ...timetable, appealId: id },
									update: { ...timetable },
									where: { appealId: id },
									include: { appeal: true }
								});

								const auditDetails =
									appealType === 'fullPlanning'
										? ['The case timeline was created', 'Appeal started\nAppeal procedure: hearing']
										: ['The case timeline was created'];

								auditDetails.forEach((details) => {
									expect(databaseConnector.auditTrail.create).toHaveBeenCalledWith({
										data: {
											appealId: id,
											details,
											loggedAt: expect.any(Date),
											userId: 1
										}
									});
								});

								expect(mockNotifySend).toHaveBeenCalledTimes(2);

								expect(mockNotifySend).toHaveBeenNthCalledWith(1, {
									azureAdUserId: '6f930ec9-7f6f-448c-bb50-b3b898035959',
									notifyClient: expect.anything(),
									personalisation: {
										appeal_reference_number: appeal.reference,
										inspector_name: null,
										appeal_type: trimAppealType(appeal.appealType.type),
										appellant_email_address: appeal.agent.email,
										child_appeals: [],
										comment_deadline: '',
										due_date: dateISOStringToDisplayDate(
											expectedTimetableDto.lpaQuestionnaireDueDate
										),
										final_comments_deadline: dateISOStringToDisplayDate(
											expectedTimetableDto.finalCommentsDueDate
										),
										ip_comments_deadline: dateISOStringToDisplayDate(
											expectedTimetableDto.ipCommentsDueDate
										),
										local_planning_authority: appeal.lpa.name,
										lpa_reference: appeal.applicationReference,
										lpa_statement_deadline: dateISOStringToDisplayDate(
											expectedTimetableDto.lpaStatementDueDate
										),
										procedure_type: PROCEDURE_TYPE_MAP[appeal.procedureType.key],
										questionnaire_due_date: dateISOStringToDisplayDate(
											expectedTimetableDto.lpaQuestionnaireDueDate
										),
										site_address: `${appeal.address.addressLine1}, ${appeal.address.addressLine2}, ${appeal.address.addressTown}, ${appeal.address.addressCounty}, ${appeal.address.postcode}, ${appeal.address.addressCountry}`,
										start_date: '5 June 2024',
										site_visit: false,
										costs_info: false,
										statement_of_common_ground_deadline: dateISOStringToDisplayDate(
											expectedTimetableDto.statementOfCommonGroundDueDate
										),
										team_email_address: 'caseofficers@planninginspectorate.gov.uk'
									},
									recipientEmail: appeal.agent.email,
									templateName: expectedAppellantTemplateName
								});

								expect(mockNotifySend).toHaveBeenNthCalledWith(2, {
									azureAdUserId: '6f930ec9-7f6f-448c-bb50-b3b898035959',
									notifyClient: expect.anything(),
									personalisation: {
										appeal_reference_number: appeal.reference,
										inspector_name: null,
										appeal_type: trimAppealType(appeal.appealType.type),
										appellant_email_address: appeal.agent.email,
										child_appeals: [],
										comment_deadline: '',
										due_date: dateISOStringToDisplayDate(
											expectedTimetableDto.lpaQuestionnaireDueDate
										),
										final_comments_deadline: dateISOStringToDisplayDate(
											expectedTimetableDto.finalCommentsDueDate
										),
										ip_comments_deadline: dateISOStringToDisplayDate(
											expectedTimetableDto.ipCommentsDueDate
										),
										local_planning_authority: appeal.lpa.name,
										lpa_reference: appeal.applicationReference,
										lpa_statement_deadline: dateISOStringToDisplayDate(
											expectedTimetableDto.lpaStatementDueDate
										),
										procedure_type: PROCEDURE_TYPE_MAP[appeal.procedureType.key],
										questionnaire_due_date: dateISOStringToDisplayDate(
											expectedTimetableDto.lpaQuestionnaireDueDate
										),
										site_address: `${appeal.address.addressLine1}, ${appeal.address.addressLine2}, ${appeal.address.addressTown}, ${appeal.address.addressCounty}, ${appeal.address.postcode}, ${appeal.address.addressCountry}`,
										start_date: '5 June 2024',
										...personalisation,
										statement_of_common_ground_deadline: dateISOStringToDisplayDate(
											expectedTimetableDto.statementOfCommonGroundDueDate
										),
										team_email_address: 'caseofficers@planninginspectorate.gov.uk'
									},
									recipientEmail: appeal.lpa.email,
									templateName: expectedLpaTemplateName
								});

								expect(mockBroadcasters.broadcastEvent).not.toHaveBeenCalled();
							});

							test(`start an appeal timetable with a hearing procedure type and a hearing start time`, async () => {
								databaseConnector.appeal.findUnique.mockResolvedValue({
									...appeal,
									hearing: null
								});
								// @ts-ignore
								databaseConnector.user.upsert.mockResolvedValue({
									id: 1,
									azureAdUserId
								});
								const updatedAppeal = structuredClone(appeal);
								databaseConnector.appeal.update.mockResolvedValue(updatedAppeal);

								const timetable = mapValues(expectedTimetableDto, (date) => new Date(date));

								const { id } = appeal;
								const response = await request
									.post(`/appeals/${id}/appeal-timetables/`)
									.send({
										procedureType: 'hearing',
										hearingStartTime: '2024-07-10T13:45:00.000Z',
										hearingEstimatedDays: 8
									})
									.set('azureAdUserId', azureAdUserId);

								expect(response.status).toEqual(201);
								expect(response.body).toEqual(expectedTimetableDto);

								expect(databaseConnector.appealTimetable.upsert).toHaveBeenCalledWith({
									create: { ...timetable, appealId: id },
									update: { ...timetable },
									where: { appealId: id },
									include: { appeal: true }
								});
								expect(databaseConnector.appeal.update).toHaveBeenCalledWith({
									where: { id },
									data: {
										caseStartedDate: '2024-06-04T23:00:00.000Z',
										caseUpdatedDate: new Date('2024-06-05T22:50:00.000Z'),
										hearing: {
											upsert: {
												create: {
													estimatedDays: 8,
													hearingStartTime: '2024-07-10T13:45:00.000Z'
												},
												update: {
													estimatedDays: 8,
													hearingStartTime: '2024-07-10T13:45:00.000Z'
												},
												where: {
													appealId: id
												}
											}
										},
										procedureTypeId: 1
									},
									include: {
										appealStatus: true,
										appealType: true,
										hearing: {
											select: {
												id: true
											}
										}
									}
								});

								const auditDetails =
									appealType === 'fullPlanning'
										? ['The case timeline was created', 'Appeal started\nAppeal procedure: hearing']
										: ['The case timeline was created'];

								auditDetails.forEach((details) => {
									expect(databaseConnector.auditTrail.create).toHaveBeenCalledWith({
										data: {
											appealId: id,
											details,
											loggedAt: expect.any(Date),
											userId: 1
										}
									});
								});

								expect(mockNotifySend).toHaveBeenCalledTimes(2);

								expect(mockNotifySend).toHaveBeenNthCalledWith(1, {
									azureAdUserId: '6f930ec9-7f6f-448c-bb50-b3b898035959',
									notifyClient: expect.anything(),
									personalisation: {
										appeal_reference_number: appeal.reference,
										inspector_name: null,
										appeal_type: trimAppealType(appeal.appealType.type),
										appellant_email_address: appeal.agent.email,
										child_appeals: [],
										comment_deadline: '',
										due_date: dateISOStringToDisplayDate(
											expectedTimetableDto.lpaQuestionnaireDueDate
										),
										final_comments_deadline: dateISOStringToDisplayDate(
											expectedTimetableDto.finalCommentsDueDate
										),
										ip_comments_deadline: dateISOStringToDisplayDate(
											expectedTimetableDto.ipCommentsDueDate
										),
										local_planning_authority: appeal.lpa.name,
										lpa_reference: appeal.applicationReference,
										lpa_statement_deadline: dateISOStringToDisplayDate(
											expectedTimetableDto.lpaStatementDueDate
										),
										procedure_type: PROCEDURE_TYPE_MAP[appeal.procedureType.key],
										questionnaire_due_date: dateISOStringToDisplayDate(
											expectedTimetableDto.lpaQuestionnaireDueDate
										),
										site_address: `${appeal.address.addressLine1}, ${appeal.address.addressLine2}, ${appeal.address.addressTown}, ${appeal.address.addressCounty}, ${appeal.address.postcode}, ${appeal.address.addressCountry}`,
										start_date: '5 June 2024',
										site_visit: false,
										costs_info: false,
										statement_of_common_ground_deadline: dateISOStringToDisplayDate(
											expectedTimetableDto.statementOfCommonGroundDueDate
										),
										hearing_date: '10 July 2024',
										hearing_time: '2:45pm',
										hearing_expected_days: 8,
										team_email_address: 'caseofficers@planninginspectorate.gov.uk'
									},
									recipientEmail: appeal.agent.email,
									templateName: expectedAppellantHearingTemplateName
								});

								expect(mockNotifySend).toHaveBeenNthCalledWith(2, {
									azureAdUserId: '6f930ec9-7f6f-448c-bb50-b3b898035959',
									notifyClient: expect.anything(),
									personalisation: {
										appeal_reference_number: appeal.reference,
										inspector_name: null,
										appeal_type: trimAppealType(appeal.appealType.type),
										appellant_email_address: appeal.agent.email,
										child_appeals: [],
										comment_deadline: '',
										due_date: dateISOStringToDisplayDate(
											expectedTimetableDto.lpaQuestionnaireDueDate
										),
										final_comments_deadline: dateISOStringToDisplayDate(
											expectedTimetableDto.finalCommentsDueDate
										),
										ip_comments_deadline: dateISOStringToDisplayDate(
											expectedTimetableDto.ipCommentsDueDate
										),
										local_planning_authority: appeal.lpa.name,
										lpa_reference: appeal.applicationReference,
										lpa_statement_deadline: dateISOStringToDisplayDate(
											expectedTimetableDto.lpaStatementDueDate
										),
										procedure_type: PROCEDURE_TYPE_MAP[appeal.procedureType.key],
										questionnaire_due_date: dateISOStringToDisplayDate(
											expectedTimetableDto.lpaQuestionnaireDueDate
										),
										site_address: `${appeal.address.addressLine1}, ${appeal.address.addressLine2}, ${appeal.address.addressTown}, ${appeal.address.addressCounty}, ${appeal.address.postcode}, ${appeal.address.addressCountry}`,
										start_date: '5 June 2024',
										statement_of_common_ground_deadline: dateISOStringToDisplayDate(
											expectedTimetableDto.statementOfCommonGroundDueDate
										),
										hearing_date: '10 July 2024',
										hearing_time: '2:45pm',
										hearing_expected_days: 8,
										...personalisation,
										team_email_address: 'caseofficers@planninginspectorate.gov.uk'
									},
									recipientEmail: appeal.lpa.email,
									templateName: expectedLpaHearingTemplateName
								});

								expect(mockBroadcasters.broadcastEvent).toHaveBeenCalledWith(
									appeal.hearing.id,
									'hearing',
									'Create'
								);
							});

							test(`start an appeal timetable with a hearing procedure type, a decimal duration and no hearing start time`, async () => {
								databaseConnector.appeal.findUnique.mockResolvedValue({
									...appeal,
									hearing: null
								});
								databaseConnector.user.upsert.mockResolvedValue({
									id: 1,
									azureAdUserId
								});
								const updatedAppeal = structuredClone(appeal);
								databaseConnector.appeal.update.mockResolvedValue(updatedAppeal);

								const timetable = mapValues(expectedTimetableDto, (date) => new Date(date));

								databaseConnector.appealTimetable.upsert.mockResolvedValue({
									...timetable,
									appeal: { ...appeal }
								});

								const { id } = appeal;
								const response = await request
									.post(`/appeals/${id}/appeal-timetables`)
									.send({
										hearingEstimatedDays: 3.5
									})
									.set('azureAdUserId', azureAdUserId);

								expect(response.status).toEqual(201);

								expect(databaseConnector.appeal.update).toHaveBeenCalledWith({
									where: { id },
									data: {
										caseStartedDate: '2024-06-04T23:00:00.000Z',
										caseUpdatedDate: new Date('2024-06-05T22:50:00.000Z'),
										hearing: {
											upsert: {
												create: {
													estimatedDays: 3.5
												},
												update: {
													estimatedDays: 3.5
												},
												where: {
													appealId: id
												}
											}
										},
										procedureTypeId: 1
									},
									include: {
										appealStatus: true,
										appealType: true,
										hearing: {
											select: {
												id: true
											}
										}
									}
								});

								expect(mockBroadcasters.broadcastEvent).toHaveBeenCalledWith(
									appeal.hearing.id,
									'hearing',
									'Create'
								);
							});

							test(`restart an appeal timetable with a hearing procedure type - no hearing details, no hearing event created`, async () => {
								databaseConnector.appeal.findUnique.mockResolvedValue({
									...appeal,
									hearing: null,
									caseStartedDate: '2024-06-05T22:59:00.000Z'
								});
								// @ts-ignore
								databaseConnector.user.upsert.mockResolvedValue({
									id: 1,
									azureAdUserId
								});
								const updatedAppeal = structuredClone(appeal);
								updatedAppeal.hearing = null;
								databaseConnector.appeal.update.mockResolvedValue(updatedAppeal);

								const timetable = mapValues(expectedTimetableDto, (date) => new Date(date));

								const { id } = appeal;
								const response = await request
									.post(`/appeals/${id}/appeal-timetables/`)
									.send({ startDate: '2024-06-05T22:59:00.000Z' })
									.set('azureAdUserId', azureAdUserId);

								expect(response.status).toEqual(201);
								expect(response.body).toEqual(expectedTimetableDto);

								expect(databaseConnector.appealTimetable.upsert).toHaveBeenCalledWith({
									create: { ...timetable, appealId: id },
									update: { ...timetable },
									where: { appealId: id },
									include: { appeal: true }
								});

								const auditDetails =
									appealType === 'fullPlanning'
										? ['The case timeline was created', 'Appeal started\nAppeal procedure: hearing']
										: ['The case timeline was created'];

								auditDetails.forEach((details) => {
									expect(databaseConnector.auditTrail.create).toHaveBeenCalledWith({
										data: {
											appealId: id,
											details,
											loggedAt: expect.any(Date),
											userId: 1
										}
									});
								});

								expect(mockNotifySend).toHaveBeenCalledTimes(2);

								expect(mockNotifySend).toHaveBeenNthCalledWith(1, {
									azureAdUserId: '6f930ec9-7f6f-448c-bb50-b3b898035959',
									notifyClient: expect.anything(),
									personalisation: {
										appeal_reference_number: appeal.reference,
										inspector_name: null,
										appeal_type: trimAppealType(appeal.appealType.type),
										appellant_email_address: appeal.agent.email,
										child_appeals: [],
										comment_deadline: '',
										due_date: dateISOStringToDisplayDate(
											expectedTimetableDto.lpaQuestionnaireDueDate
										),
										final_comments_deadline: dateISOStringToDisplayDate(
											expectedTimetableDto.finalCommentsDueDate
										),
										ip_comments_deadline: dateISOStringToDisplayDate(
											expectedTimetableDto.ipCommentsDueDate
										),
										local_planning_authority: appeal.lpa.name,
										lpa_reference: appeal.applicationReference,
										lpa_statement_deadline: dateISOStringToDisplayDate(
											expectedTimetableDto.lpaStatementDueDate
										),
										procedure_type: PROCEDURE_TYPE_MAP[appeal.procedureType.key],
										questionnaire_due_date: dateISOStringToDisplayDate(
											expectedTimetableDto.lpaQuestionnaireDueDate
										),
										site_address: `${appeal.address.addressLine1}, ${appeal.address.addressLine2}, ${appeal.address.addressTown}, ${appeal.address.addressCounty}, ${appeal.address.postcode}, ${appeal.address.addressCountry}`,
										start_date: '5 June 2024',
										site_visit: false,
										costs_info: false,
										statement_of_common_ground_deadline: dateISOStringToDisplayDate(
											expectedTimetableDto.statementOfCommonGroundDueDate
										),
										team_email_address: 'caseofficers@planninginspectorate.gov.uk'
									},
									recipientEmail: appeal.agent.email,
									templateName: 'appeal-start-date-change-appellant'
								});

								expect(mockNotifySend).toHaveBeenNthCalledWith(2, {
									azureAdUserId: '6f930ec9-7f6f-448c-bb50-b3b898035959',
									notifyClient: expect.anything(),
									personalisation: {
										appeal_reference_number: appeal.reference,
										inspector_name: null,
										appeal_type: trimAppealType(appeal.appealType.type),
										appellant_email_address: appeal.agent.email,
										child_appeals: [],
										comment_deadline: '',
										due_date: dateISOStringToDisplayDate(
											expectedTimetableDto.lpaQuestionnaireDueDate
										),
										final_comments_deadline: dateISOStringToDisplayDate(
											expectedTimetableDto.finalCommentsDueDate
										),
										ip_comments_deadline: dateISOStringToDisplayDate(
											expectedTimetableDto.ipCommentsDueDate
										),
										local_planning_authority: appeal.lpa.name,
										lpa_reference: appeal.applicationReference,
										lpa_statement_deadline: dateISOStringToDisplayDate(
											expectedTimetableDto.lpaStatementDueDate
										),
										procedure_type: PROCEDURE_TYPE_MAP[appeal.procedureType.key],
										questionnaire_due_date: dateISOStringToDisplayDate(
											expectedTimetableDto.lpaQuestionnaireDueDate
										),
										site_address: `${appeal.address.addressLine1}, ${appeal.address.addressLine2}, ${appeal.address.addressTown}, ${appeal.address.addressCounty}, ${appeal.address.postcode}, ${appeal.address.addressCountry}`,
										start_date: '5 June 2024',
										statement_of_common_ground_deadline: dateISOStringToDisplayDate(
											expectedTimetableDto.statementOfCommonGroundDueDate
										),
										...personalisation,
										team_email_address: 'caseofficers@planninginspectorate.gov.uk'
									},
									recipientEmail: appeal.lpa.email,
									templateName: 'appeal-start-date-change-lpa'
								});

								expect(mockBroadcasters.broadcastEvent).not.toHaveBeenCalled();
							});

							test(`restart an appeal timetable with a hearing procedure type - existing hearing, new hearing details`, async () => {
								databaseConnector.appeal.findUnique.mockResolvedValue({
									...appeal,
									caseStartedDate: '2024-06-05T22:59:00.000Z'
								});
								// @ts-ignore
								databaseConnector.user.upsert.mockResolvedValue({
									id: 1,
									azureAdUserId
								});
								const updatedAppeal = structuredClone(appeal);
								databaseConnector.appeal.update.mockResolvedValue(updatedAppeal);

								const timetable = mapValues(expectedTimetableDto, (date) => new Date(date));

								const { id } = appeal;
								const response = await request
									.post(`/appeals/${id}/appeal-timetables/`)
									.send({
										startDate: '2024-06-05T22:59:00.000Z',
										hearingStartTime: '2024-08-10T13:45:00.000Z',
										hearingEstimatedDays: 9
									})
									.set('azureAdUserId', azureAdUserId);

								expect(response.status).toEqual(201);
								expect(response.body).toEqual(expectedTimetableDto);

								expect(databaseConnector.appealTimetable.upsert).toHaveBeenCalledWith({
									create: { ...timetable, appealId: id },
									update: { ...timetable },
									where: { appealId: id },
									include: { appeal: true }
								});

								const auditDetails =
									appealType === 'fullPlanning'
										? ['The case timeline was created', 'Appeal started\nAppeal procedure: hearing']
										: ['The case timeline was created'];

								auditDetails.forEach((details) => {
									expect(databaseConnector.auditTrail.create).toHaveBeenCalledWith({
										data: {
											appealId: id,
											details,
											loggedAt: expect.any(Date),
											userId: 1
										}
									});
								});

								expect(mockNotifySend).toHaveBeenCalledTimes(2);

								expect(mockNotifySend).toHaveBeenNthCalledWith(1, {
									azureAdUserId: '6f930ec9-7f6f-448c-bb50-b3b898035959',
									notifyClient: expect.anything(),
									personalisation: {
										appeal_reference_number: appeal.reference,
										inspector_name: null,
										appeal_type: trimAppealType(appeal.appealType.type),
										appellant_email_address: appeal.agent.email,
										child_appeals: [],
										comment_deadline: '',
										due_date: dateISOStringToDisplayDate(
											expectedTimetableDto.lpaQuestionnaireDueDate
										),
										final_comments_deadline: dateISOStringToDisplayDate(
											expectedTimetableDto.finalCommentsDueDate
										),
										ip_comments_deadline: dateISOStringToDisplayDate(
											expectedTimetableDto.ipCommentsDueDate
										),
										local_planning_authority: appeal.lpa.name,
										lpa_reference: appeal.applicationReference,
										lpa_statement_deadline: dateISOStringToDisplayDate(
											expectedTimetableDto.lpaStatementDueDate
										),
										procedure_type: PROCEDURE_TYPE_MAP[appeal.procedureType.key],
										questionnaire_due_date: dateISOStringToDisplayDate(
											expectedTimetableDto.lpaQuestionnaireDueDate
										),
										site_address: `${appeal.address.addressLine1}, ${appeal.address.addressLine2}, ${appeal.address.addressTown}, ${appeal.address.addressCounty}, ${appeal.address.postcode}, ${appeal.address.addressCountry}`,
										start_date: '5 June 2024',
										site_visit: false,
										costs_info: false,
										statement_of_common_ground_deadline: dateISOStringToDisplayDate(
											expectedTimetableDto.statementOfCommonGroundDueDate
										),
										hearing_date: '10 August 2024',
										hearing_time: '2:45pm',
										hearing_expected_days: 9,
										team_email_address: 'caseofficers@planninginspectorate.gov.uk'
									},
									recipientEmail: appeal.agent.email,
									templateName: 'appeal-start-date-change-appellant'
								});

								expect(mockNotifySend).toHaveBeenNthCalledWith(2, {
									azureAdUserId: '6f930ec9-7f6f-448c-bb50-b3b898035959',
									notifyClient: expect.anything(),
									personalisation: {
										appeal_reference_number: appeal.reference,
										inspector_name: null,
										appeal_type: trimAppealType(appeal.appealType.type),
										appellant_email_address: appeal.agent.email,
										child_appeals: [],
										comment_deadline: '',
										due_date: dateISOStringToDisplayDate(
											expectedTimetableDto.lpaQuestionnaireDueDate
										),
										final_comments_deadline: dateISOStringToDisplayDate(
											expectedTimetableDto.finalCommentsDueDate
										),
										ip_comments_deadline: dateISOStringToDisplayDate(
											expectedTimetableDto.ipCommentsDueDate
										),
										local_planning_authority: appeal.lpa.name,
										lpa_reference: appeal.applicationReference,
										lpa_statement_deadline: dateISOStringToDisplayDate(
											expectedTimetableDto.lpaStatementDueDate
										),
										procedure_type: PROCEDURE_TYPE_MAP[appeal.procedureType.key],
										questionnaire_due_date: dateISOStringToDisplayDate(
											expectedTimetableDto.lpaQuestionnaireDueDate
										),
										site_address: `${appeal.address.addressLine1}, ${appeal.address.addressLine2}, ${appeal.address.addressTown}, ${appeal.address.addressCounty}, ${appeal.address.postcode}, ${appeal.address.addressCountry}`,
										start_date: '5 June 2024',
										statement_of_common_ground_deadline: dateISOStringToDisplayDate(
											expectedTimetableDto.statementOfCommonGroundDueDate
										),
										...personalisation,
										hearing_date: '10 August 2024',
										hearing_time: '2:45pm',
										hearing_expected_days: 9,
										team_email_address: 'caseofficers@planninginspectorate.gov.uk'
									},
									recipientEmail: appeal.lpa.email,
									templateName: 'appeal-start-date-change-lpa'
								});

								expect(mockBroadcasters.broadcastEvent).toHaveBeenCalledWith(
									appeal.hearing.id,
									'hearing',
									'Update'
								);
							});

							test(`start an appeal timetable for a lead appeal - no hearing details, no hearing event created`, async () => {
								databaseConnector.appeal.findUnique.mockResolvedValue({
									...appeal,
									childAppeals: [
										{ type: CASE_RELATIONSHIP_LINKED, childRef: '1111111' },
										{ type: CASE_RELATIONSHIP_RELATED, childRef: '2222222' },
										{ type: CASE_RELATIONSHIP_LINKED, childRef: '3333333' }
									]
								});
								// @ts-ignore
								databaseConnector.user.upsert.mockResolvedValue({
									id: 1,
									azureAdUserId
								});
								const updatedAppeal = structuredClone(appeal);
								databaseConnector.appeal.update.mockResolvedValue(updatedAppeal);

								const timetable = mapValues(expectedTimetableDto, (date) => new Date(date));

								const { id } = appeal;
								const response = await request
									.post(`/appeals/${id}/appeal-timetables/`)
									.send({ procedureType: 'hearing' })
									.set('azureAdUserId', azureAdUserId);

								expect(response.status).toEqual(201);
								expect(response.body).toEqual(expectedTimetableDto);

								expect(databaseConnector.appealTimetable.upsert).toHaveBeenCalledWith({
									create: { ...timetable, appealId: id },
									update: { ...timetable },
									where: { appealId: id },
									include: { appeal: true }
								});

								const auditDetails =
									appealType === 'fullPlanning'
										? ['The case timeline was created', 'Appeal started\nAppeal procedure: hearing']
										: ['The case timeline was created'];

								auditDetails.forEach((details) => {
									expect(databaseConnector.auditTrail.create).toHaveBeenCalledWith({
										data: {
											appealId: id,
											details,
											loggedAt: expect.any(Date),
											userId: 1
										}
									});
								});

								expect(mockNotifySend).toHaveBeenCalledTimes(2);

								expect(mockNotifySend).toHaveBeenNthCalledWith(1, {
									azureAdUserId: '6f930ec9-7f6f-448c-bb50-b3b898035959',
									notifyClient: expect.anything(),
									personalisation: {
										appeal_reference_number: appeal.reference,
										inspector_name: null,
										appeal_type: trimAppealType(appeal.appealType.type),
										appellant_email_address: appeal.agent.email,
										child_appeals: ['1111111', '3333333'],
										comment_deadline: '',
										due_date: dateISOStringToDisplayDate(
											expectedTimetableDto.lpaQuestionnaireDueDate
										),
										final_comments_deadline: dateISOStringToDisplayDate(
											expectedTimetableDto.finalCommentsDueDate
										),
										ip_comments_deadline: dateISOStringToDisplayDate(
											expectedTimetableDto.ipCommentsDueDate
										),
										local_planning_authority: appeal.lpa.name,
										lpa_reference: appeal.applicationReference,
										lpa_statement_deadline: dateISOStringToDisplayDate(
											expectedTimetableDto.lpaStatementDueDate
										),
										procedure_type: PROCEDURE_TYPE_MAP[appeal.procedureType.key],
										questionnaire_due_date: dateISOStringToDisplayDate(
											expectedTimetableDto.lpaQuestionnaireDueDate
										),
										site_address: `${appeal.address.addressLine1}, ${appeal.address.addressLine2}, ${appeal.address.addressTown}, ${appeal.address.addressCounty}, ${appeal.address.postcode}, ${appeal.address.addressCountry}`,
										start_date: '5 June 2024',
										site_visit: false,
										costs_info: false,
										statement_of_common_ground_deadline: dateISOStringToDisplayDate(
											expectedTimetableDto.statementOfCommonGroundDueDate
										),
										team_email_address: 'caseofficers@planninginspectorate.gov.uk'
									},
									recipientEmail: appeal.agent.email,
									templateName: expectedAppellantTemplateName
								});

								expect(mockNotifySend).toHaveBeenNthCalledWith(2, {
									azureAdUserId: '6f930ec9-7f6f-448c-bb50-b3b898035959',
									notifyClient: expect.anything(),
									personalisation: {
										appeal_reference_number: appeal.reference,
										inspector_name: null,
										appeal_type: trimAppealType(appeal.appealType.type),
										appellant_email_address: appeal.agent.email,
										child_appeals: ['1111111', '3333333'],
										comment_deadline: '',
										due_date: dateISOStringToDisplayDate(
											expectedTimetableDto.lpaQuestionnaireDueDate
										),
										final_comments_deadline: dateISOStringToDisplayDate(
											expectedTimetableDto.finalCommentsDueDate
										),
										ip_comments_deadline: dateISOStringToDisplayDate(
											expectedTimetableDto.ipCommentsDueDate
										),
										local_planning_authority: appeal.lpa.name,
										lpa_reference: appeal.applicationReference,
										lpa_statement_deadline: dateISOStringToDisplayDate(
											expectedTimetableDto.lpaStatementDueDate
										),
										procedure_type: PROCEDURE_TYPE_MAP[appeal.procedureType.key],
										questionnaire_due_date: dateISOStringToDisplayDate(
											expectedTimetableDto.lpaQuestionnaireDueDate
										),
										site_address: `${appeal.address.addressLine1}, ${appeal.address.addressLine2}, ${appeal.address.addressTown}, ${appeal.address.addressCounty}, ${appeal.address.postcode}, ${appeal.address.addressCountry}`,
										start_date: '5 June 2024',
										statement_of_common_ground_deadline: dateISOStringToDisplayDate(
											expectedTimetableDto.statementOfCommonGroundDueDate
										),
										...personalisation,
										team_email_address: 'caseofficers@planninginspectorate.gov.uk'
									},
									recipientEmail: appeal.lpa.email,
									templateName: expectedLpaTemplateName
								});

								expect(mockBroadcasters.broadcastEvent).not.toHaveBeenCalled();
							});
						}
					);

					describe('when changing the start date for inquiry appeals', () => {
						test.each([
							[
								'and using the existing procedure type on the appeal',
								{ startDate: '2024-06-05T22:59:00.000Z' }
							],
							[
								'and passing inquiry as the procedure type in the request body',
								{ startDate: '2024-06-05T22:59:00.000Z', procedureType: 'inquiry' }
							]
						])('uses inquiry start-date-change templates %s', async (_, requestBody) => {
							const restartedInquiryAppeal = {
								...fullPlanningAppeal,
								caseStartedDate: '2024-06-01T22:59:00.000Z',
								procedureType: { key: 'inquiry' }
							};

							databaseConnector.appeal.findUnique.mockResolvedValue(restartedInquiryAppeal);
							// @ts-ignore
							databaseConnector.user.upsert.mockResolvedValue({
								id: 1,
								azureAdUserId
							});

							const response = await request
								.post(`/appeals/${restartedInquiryAppeal.id}/appeal-timetables/`)
								.send(requestBody)
								.set('azureAdUserId', azureAdUserId);

							expect(response.status).toEqual(201);
							expect(mockNotifySend).toHaveBeenCalledTimes(2);
							expect(mockNotifySend).toHaveBeenNthCalledWith(
								1,
								expect.objectContaining({
									templateName: 'appeal-start-date-change-inquiry',
									recipientEmail: restartedInquiryAppeal.agent.email
								})
							);
							expect(mockNotifySend).toHaveBeenNthCalledWith(
								2,
								expect.objectContaining({
									templateName: 'appeal-start-date-change-inquiry',
									recipientEmail: restartedInquiryAppeal.lpa.email
								})
							);
						});
					});

					describe('for an enforcement notice appeal', () => {
						const appeal = {
							...enforcementNoticeAppeal,
							appealGrounds: [
								{ ground: { groundRef: 'c' } },
								{ ground: { groundRef: 'a' } },
								{ ground: { groundRef: 'b' } }
							]
						};
						const baseExpectedTimetableDto = {
							finalCommentsDueDate: '2024-08-07T22:59:00.000Z',
							ipCommentsDueDate: '2024-07-17T22:59:00.000Z',
							lpaQuestionnaireDueDate: '2024-06-19T22:59:00.000Z',
							lpaStatementDueDate: '2024-07-17T22:59:00.000Z',
							planningObligationDueDate: '2024-07-17T22:59:00.000Z',
							s106ObligationDueDate: '2024-07-17T22:59:00.000Z'
						};

						test(`start an appeal timetable with written reps`, async () => {
							const expectedTimetableDto = {
								...baseExpectedTimetableDto
							};
							databaseConnector.appeal.findUnique.mockResolvedValue({
								...appeal
							});
							// @ts-ignore
							databaseConnector.user.upsert.mockResolvedValue({
								id: 1,
								azureAdUserId
							});
							const timetable = mapValues(expectedTimetableDto, (date) => new Date(date));

							const { id } = appeal;
							const response = await request
								.post(`/appeals/${id}/appeal-timetables/`)
								.send({ procedureType: 'written' })
								.set('azureAdUserId', azureAdUserId);

							expect(response.status).toEqual(201);
							expect(response.body).toEqual(expectedTimetableDto);

							expect(databaseConnector.appealTimetable.upsert).toHaveBeenCalledWith({
								create: { ...timetable, appealId: id },
								update: { ...timetable },
								where: { appealId: id },
								include: { appeal: true }
							});

							const auditDetails = [
								'The case timeline was created',
								'Appeal started\nAppeal procedure: written'
							];

							auditDetails.forEach((details) => {
								expect(databaseConnector.auditTrail.create).toHaveBeenCalledWith({
									data: {
										appealId: id,
										details,
										loggedAt: expect.any(Date),
										userId: 1
									}
								});
							});

							expect(mockNotifySend).toHaveBeenCalledTimes(2);

							expect(mockNotifySend).toHaveBeenNthCalledWith(1, {
								azureAdUserId: '6f930ec9-7f6f-448c-bb50-b3b898035959',
								notifyClient: expect.anything(),
								personalisation: {
									appeal_reference_number: appeal.reference,
									inspector_name: null,
									appeal_type: trimAppealType(appeal.appealType.type),
									appellant_email_address: appeal.agent.email,
									child_appeals: [],
									comment_deadline: '',
									due_date: dateISOStringToDisplayDate(
										expectedTimetableDto.lpaQuestionnaireDueDate
									),
									final_comments_deadline: dateISOStringToDisplayDate(
										expectedTimetableDto.finalCommentsDueDate
									),
									ip_comments_deadline: dateISOStringToDisplayDate(
										expectedTimetableDto.ipCommentsDueDate
									),
									local_planning_authority: appeal.lpa.name,
									lpa_reference: appeal.applicationReference,
									lpa_statement_deadline: dateISOStringToDisplayDate(
										expectedTimetableDto.lpaStatementDueDate
									),
									procedure_type: PROCEDURE_TYPE_MAP[appeal.procedureType.key],
									questionnaire_due_date: dateISOStringToDisplayDate(
										expectedTimetableDto.lpaQuestionnaireDueDate
									),
									site_address: `${appeal.address.addressLine1}, ${appeal.address.addressLine2}, ${appeal.address.addressTown}, ${appeal.address.addressCounty}, ${appeal.address.postcode}, ${appeal.address.addressCountry}`,
									start_date: '5 June 2024',
									site_visit: true,
									costs_info: true,
									statement_of_common_ground_deadline: '',
									appeal_grounds: ['a', 'b', 'c'],
									other_appeals_grounds_group: [],
									enforcement_reference: appeal.appellantCase.enforcementReference,
									team_email_address: 'caseofficers@planninginspectorate.gov.uk'
								},
								recipientEmail: appeal.agent.email,
								templateName: 'appeal-valid-start-case-enforcement-appellant'
							});

							expect(mockNotifySend).toHaveBeenNthCalledWith(2, {
								azureAdUserId: '6f930ec9-7f6f-448c-bb50-b3b898035959',
								notifyClient: expect.anything(),
								personalisation: {
									appeal_reference_number: appeal.reference,
									inspector_name: null,
									appeal_type: trimAppealType(appeal.appealType.type),
									appellant_email_address: appeal.agent.email,
									child_appeals: [],
									comment_deadline: '',
									due_date: dateISOStringToDisplayDate(
										expectedTimetableDto.lpaQuestionnaireDueDate
									),
									final_comments_deadline: dateISOStringToDisplayDate(
										expectedTimetableDto.finalCommentsDueDate
									),
									ip_comments_deadline: dateISOStringToDisplayDate(
										expectedTimetableDto.ipCommentsDueDate
									),
									local_planning_authority: appeal.lpa.name,
									lpa_reference: appeal.applicationReference,
									lpa_statement_deadline: dateISOStringToDisplayDate(
										expectedTimetableDto.lpaStatementDueDate
									),
									procedure_type: PROCEDURE_TYPE_MAP[appeal.procedureType.key],
									questionnaire_due_date: dateISOStringToDisplayDate(
										expectedTimetableDto.lpaQuestionnaireDueDate
									),
									site_address: `${appeal.address.addressLine1}, ${appeal.address.addressLine2}, ${appeal.address.addressTown}, ${appeal.address.addressCounty}, ${appeal.address.postcode}, ${appeal.address.addressCountry}`,
									start_date: '5 June 2024',
									statement_of_common_ground_deadline: '',
									appeal_grounds: ['a', 'b', 'c'],
									other_appeals_grounds_group: [],
									enforcement_reference: appeal.appellantCase.enforcementReference,
									team_email_address: 'caseofficers@planninginspectorate.gov.uk'
								},
								recipientEmail: appeal.lpa.email,
								templateName: 'appeal-valid-start-case-enforcement-lpa'
							});
						});

						test(`start an appeal timetable with written reps with multiple appellants (e.g. child appeals)`, async () => {
							const childAppeals = [
								{
									child: {
										id: 101,
										reference: 6000101,
										appealType: {
											key: 'C',
											type: 'Enforcement Notice appeal'
										}
									},
									childId: 101,
									type: CASE_RELATIONSHIP_LINKED
								},
								{
									child: {
										id: 100,
										reference: 6000100,
										appealType: {
											key: 'C',
											type: 'Enforcement Notice appeal'
										}
									},
									childId: 100,
									type: CASE_RELATIONSHIP_LINKED
								}
							];

							const expectedTimetableDto = {
								...baseExpectedTimetableDto
							};
							databaseConnector.appeal.findUnique.mockResolvedValue({
								...appeal,
								childAppeals
							});
							// @ts-ignore
							databaseConnector.user.upsert.mockResolvedValue({
								id: 1,
								azureAdUserId
							});
							const timetable = mapValues(expectedTimetableDto, (date) => new Date(date));

							const { id } = appeal;
							const response = await request
								.post(`/appeals/${id}/appeal-timetables/`)
								.send({ procedureType: 'written' })
								.set('azureAdUserId', azureAdUserId);

							expect(response.status).toEqual(201);
							expect(response.body).toEqual(expectedTimetableDto);

							expect(databaseConnector.appealTimetable.upsert).toHaveBeenCalledWith({
								create: { ...timetable, appealId: id },
								update: { ...timetable },
								where: { appealId: id },
								include: { appeal: true }
							});

							const auditDetails = [
								'The case timeline was created',
								'Appeal started\nAppeal procedure: written'
							];

							auditDetails.forEach((details) => {
								expect(databaseConnector.auditTrail.create).toHaveBeenCalledWith({
									data: {
										appealId: id,
										details,
										loggedAt: expect.any(Date),
										userId: 1
									}
								});
							});

							expect(mockNotifySend).toHaveBeenCalledTimes(2);

							expect(mockNotifySend).toHaveBeenNthCalledWith(1, {
								azureAdUserId: '6f930ec9-7f6f-448c-bb50-b3b898035959',
								notifyClient: expect.anything(),
								personalisation: {
									appeal_reference_number: appeal.reference,
									inspector_name: null,
									appeal_type: trimAppealType(appeal.appealType.type),
									appellant_email_address: appeal.agent.email,
									child_appeals: [],
									comment_deadline: '',
									due_date: dateISOStringToDisplayDate(
										expectedTimetableDto.lpaQuestionnaireDueDate
									),
									final_comments_deadline: dateISOStringToDisplayDate(
										expectedTimetableDto.finalCommentsDueDate
									),
									ip_comments_deadline: dateISOStringToDisplayDate(
										expectedTimetableDto.ipCommentsDueDate
									),
									local_planning_authority: appeal.lpa.name,
									lpa_reference: appeal.applicationReference,
									lpa_statement_deadline: dateISOStringToDisplayDate(
										expectedTimetableDto.lpaStatementDueDate
									),
									procedure_type: PROCEDURE_TYPE_MAP[appeal.procedureType.key],
									questionnaire_due_date: dateISOStringToDisplayDate(
										expectedTimetableDto.lpaQuestionnaireDueDate
									),
									site_address: `${appeal.address.addressLine1}, ${appeal.address.addressLine2}, ${appeal.address.addressTown}, ${appeal.address.addressCounty}, ${appeal.address.postcode}, ${appeal.address.addressCountry}`,
									start_date: '5 June 2024',
									site_visit: true,
									costs_info: true,
									statement_of_common_ground_deadline: '',
									appeal_grounds: ['a', 'b', 'c'],
									other_appeals_grounds_group: [
										{ reference: 6000100, id: 100, grounds: ['a', 'b', 'c'] },
										{ reference: 6000101, id: 101, grounds: ['a', 'b', 'c'] }
									],
									enforcement_reference: appeal.appellantCase.enforcementReference,
									team_email_address: 'caseofficers@planninginspectorate.gov.uk'
								},
								recipientEmail: appeal.agent.email,
								templateName: 'appeal-valid-start-case-enforcement-appellant'
							});

							expect(mockNotifySend).toHaveBeenNthCalledWith(2, {
								azureAdUserId: '6f930ec9-7f6f-448c-bb50-b3b898035959',
								notifyClient: expect.anything(),
								personalisation: {
									appeal_reference_number: appeal.reference,
									inspector_name: null,
									appeal_type: trimAppealType(appeal.appealType.type),
									appellant_email_address: appeal.agent.email,
									child_appeals: [],
									comment_deadline: '',
									due_date: dateISOStringToDisplayDate(
										expectedTimetableDto.lpaQuestionnaireDueDate
									),
									final_comments_deadline: dateISOStringToDisplayDate(
										expectedTimetableDto.finalCommentsDueDate
									),
									ip_comments_deadline: dateISOStringToDisplayDate(
										expectedTimetableDto.ipCommentsDueDate
									),
									local_planning_authority: appeal.lpa.name,
									lpa_reference: appeal.applicationReference,
									lpa_statement_deadline: dateISOStringToDisplayDate(
										expectedTimetableDto.lpaStatementDueDate
									),
									procedure_type: PROCEDURE_TYPE_MAP[appeal.procedureType.key],
									questionnaire_due_date: dateISOStringToDisplayDate(
										expectedTimetableDto.lpaQuestionnaireDueDate
									),
									site_address: `${appeal.address.addressLine1}, ${appeal.address.addressLine2}, ${appeal.address.addressTown}, ${appeal.address.addressCounty}, ${appeal.address.postcode}, ${appeal.address.addressCountry}`,
									start_date: '5 June 2024',
									statement_of_common_ground_deadline: '',
									appeal_grounds: ['a', 'b', 'c'],
									other_appeals_grounds_group: [
										{ reference: 6000100, id: 100, grounds: ['a', 'b', 'c'] },
										{ reference: 6000101, id: 101, grounds: ['a', 'b', 'c'] }
									],
									enforcement_reference: appeal.appellantCase.enforcementReference,
									team_email_address: 'caseofficers@planninginspectorate.gov.uk'
								},
								recipientEmail: appeal.lpa.email,
								templateName: 'appeal-valid-start-case-enforcement-lpa'
							});
						});

						test('start an appeal timetable with written reps and a planning obligation', async () => {
							const expectedTimetableDto = {
								...baseExpectedTimetableDto,
								planningObligationDueDate: '2024-07-17T22:59:00.000Z'
							};
							databaseConnector.appeal.findUnique.mockResolvedValue({
								...appeal,
								appellantCase: {
									...appeal.appellantCase,
									planningObligation: true
								}
							});
							// @ts-ignore
							databaseConnector.user.upsert.mockResolvedValue({
								id: 1,
								azureAdUserId
							});
							const timetable = mapValues(expectedTimetableDto, (date) => new Date(date));

							const { id } = appeal;
							const response = await request
								.post(`/appeals/${id}/appeal-timetables/`)
								.send({ procedureType: 'written' })
								.set('azureAdUserId', azureAdUserId);

							expect(response.status).toEqual(201);
							expect(response.body).toEqual(expectedTimetableDto);

							expect(databaseConnector.appealTimetable.upsert).toHaveBeenCalledWith({
								create: { ...timetable, appealId: id },
								update: { ...timetable },
								where: { appealId: id },
								include: { appeal: true }
							});

							const auditDetails = [
								'The case timeline was created',
								'Appeal started\nAppeal procedure: written'
							];

							auditDetails.forEach((details) => {
								expect(databaseConnector.auditTrail.create).toHaveBeenCalledWith({
									data: {
										appealId: id,
										details,
										loggedAt: expect.any(Date),
										userId: 1
									}
								});
							});

							expect(mockNotifySend).toHaveBeenCalledTimes(2);

							expect(mockNotifySend).toHaveBeenNthCalledWith(1, {
								azureAdUserId: '6f930ec9-7f6f-448c-bb50-b3b898035959',
								notifyClient: expect.anything(),
								personalisation: {
									appeal_reference_number: appeal.reference,
									inspector_name: null,
									appeal_type: trimAppealType(appeal.appealType.type),
									appellant_email_address: appeal.agent.email,
									child_appeals: [],
									comment_deadline: '',
									due_date: dateISOStringToDisplayDate(
										expectedTimetableDto.lpaQuestionnaireDueDate
									),
									final_comments_deadline: dateISOStringToDisplayDate(
										expectedTimetableDto.finalCommentsDueDate
									),
									ip_comments_deadline: dateISOStringToDisplayDate(
										expectedTimetableDto.ipCommentsDueDate
									),
									local_planning_authority: appeal.lpa.name,
									lpa_reference: appeal.applicationReference,
									lpa_statement_deadline: dateISOStringToDisplayDate(
										expectedTimetableDto.lpaStatementDueDate
									),
									procedure_type: PROCEDURE_TYPE_MAP[appeal.procedureType.key],
									questionnaire_due_date: dateISOStringToDisplayDate(
										expectedTimetableDto.lpaQuestionnaireDueDate
									),
									site_address: `${appeal.address.addressLine1}, ${appeal.address.addressLine2}, ${appeal.address.addressTown}, ${appeal.address.addressCounty}, ${appeal.address.postcode}, ${appeal.address.addressCountry}`,
									start_date: '5 June 2024',
									site_visit: true,
									costs_info: true,
									statement_of_common_ground_deadline: '',
									planning_obligation_deadline: dateISOStringToDisplayDate(
										expectedTimetableDto.planningObligationDueDate
									),
									appeal_grounds: ['a', 'b', 'c'],
									other_appeals_grounds_group: [],
									enforcement_reference: appeal.appellantCase.enforcementReference,
									team_email_address: 'caseofficers@planninginspectorate.gov.uk'
								},
								recipientEmail: appeal.agent.email,
								templateName: 'appeal-valid-start-case-enforcement-appellant'
							});

							expect(mockNotifySend).toHaveBeenNthCalledWith(2, {
								azureAdUserId: '6f930ec9-7f6f-448c-bb50-b3b898035959',
								notifyClient: expect.anything(),
								personalisation: {
									appeal_reference_number: appeal.reference,
									inspector_name: null,
									appeal_type: trimAppealType(appeal.appealType.type),
									appellant_email_address: appeal.agent.email,
									child_appeals: [],
									comment_deadline: '',
									due_date: dateISOStringToDisplayDate(
										expectedTimetableDto.lpaQuestionnaireDueDate
									),
									final_comments_deadline: dateISOStringToDisplayDate(
										expectedTimetableDto.finalCommentsDueDate
									),
									ip_comments_deadline: dateISOStringToDisplayDate(
										expectedTimetableDto.ipCommentsDueDate
									),
									local_planning_authority: appeal.lpa.name,
									lpa_reference: appeal.applicationReference,
									lpa_statement_deadline: dateISOStringToDisplayDate(
										expectedTimetableDto.lpaStatementDueDate
									),
									procedure_type: PROCEDURE_TYPE_MAP[appeal.procedureType.key],
									questionnaire_due_date: dateISOStringToDisplayDate(
										expectedTimetableDto.lpaQuestionnaireDueDate
									),
									site_address: `${appeal.address.addressLine1}, ${appeal.address.addressLine2}, ${appeal.address.addressTown}, ${appeal.address.addressCounty}, ${appeal.address.postcode}, ${appeal.address.addressCountry}`,
									start_date: '5 June 2024',
									statement_of_common_ground_deadline: '',
									appeal_grounds: ['a', 'b', 'c'],
									other_appeals_grounds_group: [],
									enforcement_reference: appeal.appellantCase.enforcementReference,
									team_email_address: 'caseofficers@planninginspectorate.gov.uk'
								},
								recipientEmail: appeal.lpa.email,
								templateName: 'appeal-valid-start-case-enforcement-lpa'
							});
						});
					});

					describe('for an enforcement listed building appeal', () => {
						const appeal = {
							...appealEnforcementListed,
							appealGrounds: [
								{ ground: { groundRef: 'c' } },
								{ ground: { groundRef: 'a' } },
								{ ground: { groundRef: 'b' } }
							],
							caseStartedDate: undefined
						};
						const baseExpectedTimetableDto = {
							finalCommentsDueDate: '2024-08-07T22:59:00.000Z',
							ipCommentsDueDate: '2024-07-17T22:59:00.000Z',
							lpaQuestionnaireDueDate: '2024-06-19T22:59:00.000Z',
							lpaStatementDueDate: '2024-07-17T22:59:00.000Z',
							planningObligationDueDate: '2024-07-17T22:59:00.000Z',
							s106ObligationDueDate: '2024-07-17T22:59:00.000Z'
						};

						test(`start an appeal timetable with written reps`, async () => {
							const expectedTimetableDto = {
								...baseExpectedTimetableDto
							};
							databaseConnector.appeal.findUnique.mockResolvedValue({
								...appeal
							});
							// @ts-ignore
							databaseConnector.user.upsert.mockResolvedValue({
								id: 1,
								azureAdUserId
							});
							const timetable = mapValues(expectedTimetableDto, (date) => new Date(date));

							const { id } = appeal;
							const response = await request
								.post(`/appeals/${id}/appeal-timetables/`)
								.send({ procedureType: 'written' })
								.set('azureAdUserId', azureAdUserId);

							expect(response.status).toEqual(201);
							expect(response.body).toEqual(expectedTimetableDto);

							expect(databaseConnector.appealTimetable.upsert).toHaveBeenCalledWith({
								create: { ...timetable, appealId: id },
								update: { ...timetable },
								where: { appealId: id },
								include: { appeal: true }
							});

							const auditDetails = [
								'The case timeline was created',
								'Appeal started\nAppeal procedure: written'
							];

							auditDetails.forEach((details) => {
								expect(databaseConnector.auditTrail.create).toHaveBeenCalledWith({
									data: {
										appealId: id,
										details,
										loggedAt: expect.any(Date),
										userId: 1
									}
								});
							});

							expect(mockNotifySend).toHaveBeenCalledTimes(2);

							expect(mockNotifySend).toHaveBeenNthCalledWith(1, {
								azureAdUserId: '6f930ec9-7f6f-448c-bb50-b3b898035959',
								notifyClient: expect.anything(),
								personalisation: {
									appeal_reference_number: appeal.reference,
									inspector_name: null,
									appeal_type: trimAppealType(appeal.appealType.type),
									appellant_email_address: appeal.agent.email,
									child_appeals: [],
									comment_deadline: '',
									due_date: dateISOStringToDisplayDate(
										expectedTimetableDto.lpaQuestionnaireDueDate
									),
									final_comments_deadline: dateISOStringToDisplayDate(
										expectedTimetableDto.finalCommentsDueDate
									),
									ip_comments_deadline: dateISOStringToDisplayDate(
										expectedTimetableDto.ipCommentsDueDate
									),
									local_planning_authority: appeal.lpa.name,
									lpa_reference: appeal.applicationReference,
									lpa_statement_deadline: dateISOStringToDisplayDate(
										expectedTimetableDto.lpaStatementDueDate
									),
									procedure_type: PROCEDURE_TYPE_MAP[appeal.procedureType.key],
									questionnaire_due_date: dateISOStringToDisplayDate(
										expectedTimetableDto.lpaQuestionnaireDueDate
									),
									site_address: `${appeal.address.addressLine1}, ${appeal.address.addressLine2}, ${appeal.address.addressTown}, ${appeal.address.addressCounty}, ${appeal.address.postcode}, ${appeal.address.addressCountry}`,
									start_date: '5 June 2024',
									site_visit: true,
									costs_info: true,
									statement_of_common_ground_deadline: '',
									appeal_grounds: ['a', 'b', 'c'],
									other_appeals_grounds_group: [],
									enforcement_reference: appeal.appellantCase.enforcementReference,
									team_email_address: 'caseofficers@planninginspectorate.gov.uk'
								},
								recipientEmail: appeal.agent.email,
								templateName: 'appeal-valid-start-case-enforcement-appellant'
							});

							expect(mockNotifySend).toHaveBeenNthCalledWith(2, {
								azureAdUserId: '6f930ec9-7f6f-448c-bb50-b3b898035959',
								notifyClient: expect.anything(),
								personalisation: {
									appeal_reference_number: appeal.reference,
									inspector_name: null,
									appeal_type: trimAppealType(appeal.appealType.type),
									appellant_email_address: appeal.agent.email,
									child_appeals: [],
									comment_deadline: '',
									due_date: dateISOStringToDisplayDate(
										expectedTimetableDto.lpaQuestionnaireDueDate
									),
									final_comments_deadline: dateISOStringToDisplayDate(
										expectedTimetableDto.finalCommentsDueDate
									),
									ip_comments_deadline: dateISOStringToDisplayDate(
										expectedTimetableDto.ipCommentsDueDate
									),
									local_planning_authority: appeal.lpa.name,
									lpa_reference: appeal.applicationReference,
									lpa_statement_deadline: dateISOStringToDisplayDate(
										expectedTimetableDto.lpaStatementDueDate
									),
									procedure_type: PROCEDURE_TYPE_MAP[appeal.procedureType.key],
									questionnaire_due_date: dateISOStringToDisplayDate(
										expectedTimetableDto.lpaQuestionnaireDueDate
									),
									site_address: `${appeal.address.addressLine1}, ${appeal.address.addressLine2}, ${appeal.address.addressTown}, ${appeal.address.addressCounty}, ${appeal.address.postcode}, ${appeal.address.addressCountry}`,
									start_date: '5 June 2024',
									statement_of_common_ground_deadline: '',
									appeal_grounds: ['a', 'b', 'c'],
									other_appeals_grounds_group: [],
									enforcement_reference: appeal.appellantCase.enforcementReference,
									team_email_address: 'caseofficers@planninginspectorate.gov.uk'
								},
								recipientEmail: appeal.lpa.email,
								templateName: 'appeal-valid-start-case-enforcement-lpa'
							});
						});
						test(`restart an appeal timetable (start date change)`, async () => {
							const expectedTimetableDto = {
								...baseExpectedTimetableDto
							};
							const restartedAppeal = {
								...appeal,
								caseStartedDate: '2024-06-01T22:59:00.000Z'
							};

							databaseConnector.appeal.findUnique.mockResolvedValue(restartedAppeal);
							// @ts-ignore
							databaseConnector.user.upsert.mockResolvedValue({
								id: 1,
								azureAdUserId
							});
							const timetable = mapValues(expectedTimetableDto, (date) => new Date(date));

							const { id } = restartedAppeal;
							const response = await request
								.post(`/appeals/${id}/appeal-timetables/`)
								.send({ startDate: '2024-06-05T22:59:00.000Z' })
								.set('azureAdUserId', azureAdUserId);

							expect(response.status).toEqual(201);
							expect(response.body).toEqual(expectedTimetableDto);

							expect(databaseConnector.appealTimetable.upsert).toHaveBeenCalledWith({
								create: { ...timetable, appealId: id },
								update: { ...timetable },
								where: { appealId: id },
								include: { appeal: true }
							});

							const auditDetails = [
								'The case timeline was created',
								'Appeal started\nAppeal procedure: written'
							];

							auditDetails.forEach((details) => {
								expect(databaseConnector.auditTrail.create).toHaveBeenCalledWith({
									data: {
										appealId: id,
										details,
										loggedAt: expect.any(Date),
										userId: 1
									}
								});
							});

							expect(mockNotifySend).toHaveBeenCalledTimes(2);

							expect(mockNotifySend).toHaveBeenNthCalledWith(1, {
								azureAdUserId: '6f930ec9-7f6f-448c-bb50-b3b898035959',
								notifyClient: expect.anything(),
								personalisation: {
									appeal_reference_number: restartedAppeal.reference,
									inspector_name: null,
									appeal_type: trimAppealType(restartedAppeal.appealType.type),
									appellant_email_address: restartedAppeal.agent.email,
									child_appeals: [],
									comment_deadline: '',
									due_date: dateISOStringToDisplayDate(
										expectedTimetableDto.lpaQuestionnaireDueDate
									),
									final_comments_deadline: dateISOStringToDisplayDate(
										expectedTimetableDto.finalCommentsDueDate
									),
									ip_comments_deadline: dateISOStringToDisplayDate(
										expectedTimetableDto.ipCommentsDueDate
									),
									local_planning_authority: restartedAppeal.lpa.name,
									lpa_reference: restartedAppeal.applicationReference,
									lpa_statement_deadline: dateISOStringToDisplayDate(
										expectedTimetableDto.lpaStatementDueDate
									),
									procedure_type: PROCEDURE_TYPE_MAP[restartedAppeal.procedureType.key],
									questionnaire_due_date: dateISOStringToDisplayDate(
										expectedTimetableDto.lpaQuestionnaireDueDate
									),
									site_address: `${restartedAppeal.address.addressLine1}, ${restartedAppeal.address.addressLine2}, ${restartedAppeal.address.addressTown}, ${restartedAppeal.address.addressCounty}, ${restartedAppeal.address.postcode}, ${restartedAppeal.address.addressCountry}`,
									start_date: '5 June 2024',
									site_visit: true,
									costs_info: true,
									statement_of_common_ground_deadline: '',
									appeal_grounds: ['a', 'b', 'c'],
									other_appeals_grounds_group: [],
									enforcement_reference: restartedAppeal.appellantCase.enforcementReference,
									team_email_address: 'caseofficers@planninginspectorate.gov.uk'
								},
								recipientEmail: restartedAppeal.agent.email,
								templateName: 'appeal-start-date-change-appellant'
							});

							expect(mockNotifySend).toHaveBeenNthCalledWith(2, {
								azureAdUserId: '6f930ec9-7f6f-448c-bb50-b3b898035959',
								notifyClient: expect.anything(),
								personalisation: {
									appeal_reference_number: restartedAppeal.reference,
									inspector_name: null,
									appeal_type: trimAppealType(restartedAppeal.appealType.type),
									appellant_email_address: restartedAppeal.agent.email,
									child_appeals: [],
									comment_deadline: '',
									due_date: dateISOStringToDisplayDate(
										expectedTimetableDto.lpaQuestionnaireDueDate
									),
									final_comments_deadline: dateISOStringToDisplayDate(
										expectedTimetableDto.finalCommentsDueDate
									),
									ip_comments_deadline: dateISOStringToDisplayDate(
										expectedTimetableDto.ipCommentsDueDate
									),
									local_planning_authority: restartedAppeal.lpa.name,
									lpa_reference: restartedAppeal.applicationReference,
									lpa_statement_deadline: dateISOStringToDisplayDate(
										expectedTimetableDto.lpaStatementDueDate
									),
									procedure_type: PROCEDURE_TYPE_MAP[restartedAppeal.procedureType.key],
									questionnaire_due_date: dateISOStringToDisplayDate(
										expectedTimetableDto.lpaQuestionnaireDueDate
									),
									site_address: `${restartedAppeal.address.addressLine1}, ${restartedAppeal.address.addressLine2}, ${restartedAppeal.address.addressTown}, ${restartedAppeal.address.addressCounty}, ${restartedAppeal.address.postcode}, ${restartedAppeal.address.addressCountry}`,
									start_date: '5 June 2024',
									statement_of_common_ground_deadline: '',
									appeal_grounds: ['a', 'b', 'c'],
									other_appeals_grounds_group: [],
									enforcement_reference: restartedAppeal.appellantCase.enforcementReference,
									team_email_address: 'caseofficers@planninginspectorate.gov.uk'
								},
								recipientEmail: restartedAppeal.lpa.email,
								templateName: 'appeal-start-date-change-lpa'
							});
						});
					});

					describe('for a generic appeal', () => {
						const appeal = {
							...householdAppeal,
							appealType: {
								id: 99,
								type: 'Tree preservation order',
								key: 'Tree preservation order'
							},
							caseStartedDate: undefined
						};

						test('start a generic appeal timetable with blank timetable when no dates provided, delegating to notifySend and suppressing email dispatch', async () => {
							mockNotifySend.useRealNotifySend = true;
							databaseConnector.appeal.findUnique.mockResolvedValue({
								...appeal,
								suppressNotifications: null,
								appealType: {
									...appeal.appealType,
									suppressNotifications: true
								}
							});
							// @ts-ignore
							databaseConnector.user.upsert.mockResolvedValue({
								id: 1,
								azureAdUserId
							});

							const { id } = appeal;
							const response = await request
								.post(`/appeals/${id}/appeal-timetables/`)
								.send({ procedureType: 'written' })
								.set('azureAdUserId', azureAdUserId);

							expect(response.status).toEqual(201);
							expect(response.body).toEqual({});

							expect(databaseConnector.appealTimetable.upsert).toHaveBeenCalledWith({
								create: { appealId: id },
								update: {},
								where: { appealId: id },
								include: { appeal: true }
							});

							// Timetable workflow dispatches notifications to notifySend; suppression is handled downstream by notifySend
							expect(mockNotifySend).toHaveBeenCalledTimes(2);
							expect(global.mockSendEmail).not.toHaveBeenCalled();
							expect(databaseConnector.appealNotification.createMany).not.toHaveBeenCalled();
						});

						test('start a generic appeal timetable with custom timetable dates when provided, delegating to notifySend and suppressing email dispatch', async () => {
							mockNotifySend.useRealNotifySend = true;
							databaseConnector.appeal.findUnique.mockResolvedValue({
								...appeal,
								suppressNotifications: null,
								appealType: {
									...appeal.appealType,
									suppressNotifications: true
								}
							});
							// @ts-ignore
							databaseConnector.user.upsert.mockResolvedValue({
								id: 1,
								azureAdUserId
							});

							const customTimetable = {
								lpaQuestionnaireDueDate: '2026-03-27T00:00:00.000Z'
							};

							const { id } = appeal;
							const response = await request
								.post(`/appeals/${id}/appeal-timetables/`)
								.send({ procedureType: 'written', timetable: customTimetable })
								.set('azureAdUserId', azureAdUserId);

							expect(response.status).toEqual(201);
							expect(response.body).toEqual(customTimetable);

							expect(databaseConnector.appealTimetable.upsert).toHaveBeenCalledWith({
								create: { ...customTimetable, appealId: id },
								update: { ...customTimetable },
								where: { appealId: id },
								include: { appeal: true }
							});

							// Timetable workflow dispatches notifications to notifySend; suppression is handled downstream by notifySend
							expect(mockNotifySend).toHaveBeenCalledTimes(2);
							expect(global.mockSendEmail).not.toHaveBeenCalled();
							expect(databaseConnector.appealNotification.createMany).not.toHaveBeenCalled();
						});
					});

					test('empty object', async () => {
						// @ts-ignore
						databaseConnector.appeal.findUnique.mockResolvedValue({});
						// @ts-ignore
						databaseConnector.user.upsert.mockResolvedValue({
							id: 1,
							azureAdUserId
						});

						const { id } = householdAppeal;
						const response = await request
							.post(`/appeals/${id}/appeal-timetables/`)
							.send()
							.set('azureAdUserId', azureAdUserId);

						expect(response.status).toEqual(404);
						expect(response.body).toEqual({ errors: { appealId: 'Not found' } });
					});

					test('null return', async () => {
						// @ts-ignore
						databaseConnector.appeal.findUnique.mockResolvedValue(null);
						// @ts-ignore
						databaseConnector.user.upsert.mockResolvedValue({
							id: 1,
							azureAdUserId
						});

						const { id } = householdAppeal;
						const response = await request
							.post(`/appeals/${id}/appeal-timetables/`)
							.send()
							.set('azureAdUserId', azureAdUserId);

						expect(response.status).toEqual(404);
						expect(response.body).toEqual({ errors: { appealId: 'Not found' } });
					});

					test('start an appeal timetable with no appeal type', async () => {
						databaseConnector.appeal.findUnique.mockResolvedValue({
							...householdAppeal,
							appealType: {}
						});
						databaseConnector.user.upsert.mockResolvedValue({
							id: 1,
							azureAdUserId
						});

						const { id } = householdAppeal;
						const response = await request
							.post(`/appeals/${id}/appeal-timetables/`)
							.send()
							.set('azureAdUserId', azureAdUserId);

						expect(response.status).toEqual(404);
						expect(response.body).toEqual({
							errors: { appealId: 'Not found' }
						});
					});

					test('start an expedited appeal timetable', async () => {
						databaseConnector.appeal.findUnique.mockResolvedValue({
							...fullPlanningAppealExpediteWithTimetable
						});
						databaseConnector.user.upsert.mockResolvedValue({
							id: 1,
							azureAdUserId
						});
						const { id } = fullPlanningAppealExpediteWithTimetable;
						const response = await request
							.post(`/appeals/${id}/appeal-timetables/`)
							.send()
							.set('azureAdUserId', azureAdUserId);

						expect(response.status).toEqual(201);
						expect(mockNotifySend).toHaveBeenCalledTimes(2);
						expect(mockNotifySend).toHaveBeenNthCalledWith(1, {
							azureAdUserId: '6f930ec9-7f6f-448c-bb50-b3b898035959',
							notifyClient: expect.anything(),
							personalisation: expect.anything(),
							recipientEmail: expect.anything(),
							templateName: 'appeal-valid-start-case-s78-expedited-appellant'
						});

						expect(mockNotifySend).toHaveBeenNthCalledWith(2, {
							azureAdUserId: '6f930ec9-7f6f-448c-bb50-b3b898035959',
							notifyClient: expect.anything(),
							personalisation: expect.anything(),
							recipientEmail: expect.anything(),
							templateName: 'appeal-valid-start-case-s78-expedited-lpa'
						});
					});
				}
			);
		});

		describe('GET /appeals/:appealId/appeal-timetables/calculate', () => {
			beforeEach(() => {
				databaseConnector.appeal.findUnique.mockResolvedValue(fullPlanningAppealWithTimetable);
			});

			test('returns the calculated appeal timetable', async () => {
				const { id } = fullPlanningAppeal;
				const response = await request
					.get(
						`/appeals/${id}/appeal-timetables/calculate?startDate=2024-06-12T22:59:00.000Z&procedureType=hearing`
					)
					.set('azureAdUserId', azureAdUserId);

				expect(response.status).toEqual(200);
				expect(response.body).toEqual({
					finalCommentsDueDate: '2024-07-31T22:59:00.000Z',
					ipCommentsDueDate: '2024-07-17T22:59:00.000Z',
					lpaQuestionnaireDueDate: '2024-06-19T22:59:00.000Z',
					lpaStatementDueDate: '2024-07-17T22:59:00.000Z',
					s106ObligationDueDate: '2024-07-31T22:59:00.000Z',
					statementOfCommonGroundDueDate: '2024-07-17T22:59:00.000Z',
					startDate: '2024-06-11T23:00:00.000Z'
				});
			});

			test('returns the calculated appeal timetable for a weekend start date', async () => {
				const { id } = fullPlanningAppeal;
				const response = await request
					.get(
						`/appeals/${id}/appeal-timetables/calculate?startDate=2024-06-15T22:59:00.000Z&procedureType=hearing`
					)
					.set('azureAdUserId', azureAdUserId);

				expect(response.status).toEqual(200);
				expect(response.body).toEqual({
					finalCommentsDueDate: '2024-08-05T22:59:00.000Z',
					ipCommentsDueDate: '2024-07-22T22:59:00.000Z',
					lpaQuestionnaireDueDate: '2024-06-24T22:59:00.000Z',
					lpaStatementDueDate: '2024-07-22T22:59:00.000Z',
					s106ObligationDueDate: '2024-08-05T22:59:00.000Z',
					statementOfCommonGroundDueDate: '2024-07-22T22:59:00.000Z',
					startDate: '2024-06-16T23:00:00.000Z'
				});
			});

			test('returns the calculated appeal timetable with no start date', async () => {
				const { id } = fullPlanningAppeal;
				const response = await request
					.get(`/appeals/${id}/appeal-timetables/calculate?procedureType=hearing`)
					.set('azureAdUserId', azureAdUserId);

				expect(response.status).toEqual(200);
				expect(response.body).toEqual({
					finalCommentsDueDate: '2024-07-24T22:59:00.000Z',
					ipCommentsDueDate: '2024-07-10T22:59:00.000Z',
					lpaQuestionnaireDueDate: '2024-06-12T22:59:00.000Z',
					lpaStatementDueDate: '2024-07-10T22:59:00.000Z',
					s106ObligationDueDate: '2024-07-24T22:59:00.000Z',
					startDate: '2024-06-04T23:00:00.000Z',
					statementOfCommonGroundDueDate: '2024-07-10T22:59:00.000Z'
				});
			});
		});

		describe('POST /appeals/:appealId/appeal-timetables/notify-preview for hearing', () => {
			test('returns the rendered HTML of the emails that would be sent to the relevant parties', async () => {
				const appeal = {
					...fullPlanningAppeal
				};
				databaseConnector.appeal.findUnique.mockResolvedValue(appeal);

				const { id } = fullPlanningAppeal;
				const response = await request
					.post(`/appeals/${id}/appeal-timetables/notify-preview`)
					.set('azureAdUserId', azureAdUserId)
					.send({
						startDate: '2024-06-12T22:59:00.000Z',
						procedureType: 'hearing',
						hearingStartTime: '2024-06-12T12:00:00.000Z',
						hearingEstimatedDays: '5'
					});

				expect(response.status).toEqual(200);
				const appellantPreview = response.body.appellant;
				const lpaPreview = response.body.lpa;
				expect(appellantPreview).toContain(
					'Your appeal started on 12 June 2024. The timetable for the appeal begins from this date'
				);
				expect(lpaPreview).toContain(
					'You have a new planning appeal against the application 48269/APP/2021/1482.'
				);
				expect(appellantPreview).toContain('Expected days: 5');
				expect(lpaPreview).toContain('Expected days: 5');
			});

			test('hides expected days in the rendered HTML when hearingEstimatedDays is not provided', async () => {
				const appeal = {
					...fullPlanningAppeal
				};
				databaseConnector.appeal.findUnique.mockResolvedValue(appeal);

				const { id } = fullPlanningAppeal;
				const response = await request
					.post(`/appeals/${id}/appeal-timetables/notify-preview`)
					.set('azureAdUserId', azureAdUserId)
					.send({
						startDate: '2024-06-12T22:59:00.000Z',
						procedureType: 'hearing',
						hearingStartTime: '2024-06-12T12:00:00.000Z'
					});

				expect(response.status).toEqual(200);
				const appellantPreview = response.body.appellant;
				const lpaPreview = response.body.lpa;
				expect(appellantPreview).not.toContain('Expected days:');
				expect(lpaPreview).not.toContain('Expected days:');
			});

			test('returns an error if the appeal is a child appeal', async () => {
				const appeal = {
					...fullPlanningAppeal,
					parentAppeals: [{ type: CASE_RELATIONSHIP_LINKED }]
				};
				databaseConnector.appeal.findUnique.mockResolvedValue(appeal);
				const { id } = fullPlanningAppeal;
				const response = await request
					.post(`/appeals/${id}/appeal-timetables/notify-preview`)
					.set('azureAdUserId', azureAdUserId)
					.send({
						startDate: '2024-06-12T22:59:00.000Z',
						procedureType: 'hearing',
						hearingStartTime: '2024-06-12T12:00:00.000Z'
					});

				expect(response.status).toEqual(500);
				expect(response.body).toMatchObject({
					errors: {
						body: 'failed to populate notification email due to Emails are not sent for child appeals.'
					}
				});
			});

			test('returns an error if the appeal is not found', async () => {
				databaseConnector.appeal.findUnique.mockResolvedValue(null);
				const { id } = fullPlanningAppeal;
				const response = await request
					.post(`/appeals/${id}/appeal-timetables/notify-preview`)
					.set('azureAdUserId', azureAdUserId)
					.send({
						startDate: '2024-06-12T22:59:00.000Z',
						procedureType: 'hearing',
						hearingStartTime: '2024-06-12T12:00:00.000Z'
					});

				expect(response.status).toEqual(404);
				expect(response.body).toMatchObject({
					errors: { appealId: 'Not found' }
				});
			});
		});

		describe('POST /appeals/:appealId/appeal-timetables/notify-preview for inquiry', () => {
			test('returns the rendered HTML of the emails that would be sent to the relevant parties', async () => {
				const appeal = {
					...fullPlanningAppeal
				};
				databaseConnector.appeal.findUnique.mockResolvedValue(appeal);

				const { id } = fullPlanningAppeal;
				const response = await request
					.post(`/appeals/${id}/appeal-timetables/notify-preview`)
					.set('azureAdUserId', azureAdUserId)
					.send({
						startDate: '2024-06-12T22:59:00.000Z',
						procedureType: 'inquiry',
						inquiry: {
							inquiryStartTime: '2024-06-12T12:00:00.000Z',
							inquiryAddress: '123 my home, London',
							inquiryEstimationDays: '5',
							timetable: {
								lpaQuestionnaireDueDate: '2024-05-09T00:00:00.000Z',
								statementDueDate: '2024-05-10T00:00:00.000Z',
								ipCommentsDueDate: '2024-05-11T00:00:00.000Z',
								statementOfCommonGroundDueDate: '2024-05-12T00:00:00.000Z',
								proofOfEvidenceAndWitnessesDueDate: '2024-05-13T00:00:00.000Z',
								planningObligationDueDate: '2024-05-14T00:00:00.000Z',
								caseManagementConferenceDueDate: '2024-05-15T00:00:00.000Z'
							}
						}
					});

				expect(response.status).toEqual(200);
				const appellantPreview = response.body.appellant;
				const lpaPreview = response.body.lpa;
				expect(appellantPreview).toContain('The timetable for the appeal begins from this date.');
				expect(appellantPreview).not.toContain(
					'We will decide the appeal by inquiry. You can tell us if you think a different procedure is more appropriate in the questionnaire'
				);
				expect(appellantPreview).toContain('Proof of evidence and witnesses');
				expect(appellantPreview).toContain('Due by 13 May 2024.');
				expect(appellantPreview).toContain('Inquiry details');
				expect(appellantPreview).toContain('Date: 12 June 2024');
				expect(appellantPreview).toContain('Expected days: 5');
				expect(appellantPreview).toContain('Venue address: 123 my home, London');

				expect(lpaPreview).toContain(
					'You have a new planning appeal against the application 48269/APP/2021/1482.'
				);
				expect(lpaPreview).toContain(
					'We will decide the appeal by an inquiry. You can tell us if you think a different procedure is more appropriate in the questionnaire'
				);
				expect(lpaPreview).toContain('Proof of evidence and witnesses');
				expect(lpaPreview).toContain('Due by 13 May 2024.');
				expect(lpaPreview).toContain('Inquiry details');
				expect(lpaPreview).toContain('Date: 12 June 2024');
				expect(lpaPreview).toContain('Expected days: 5');
				expect(lpaPreview).toContain('Venue address: 123 my home, London');
			});

			test('returns an error if the appeal is a child appeal', async () => {
				const appeal = {
					...fullPlanningAppeal,
					parentAppeals: [{ type: CASE_RELATIONSHIP_LINKED }]
				};
				databaseConnector.appeal.findUnique.mockResolvedValue(appeal);
				const { id } = fullPlanningAppeal;
				const response = await request
					.post(`/appeals/${id}/appeal-timetables/notify-preview`)
					.set('azureAdUserId', azureAdUserId)
					.send({
						startDate: '2024-06-12T22:59:00.000Z',
						procedureType: 'hearing',
						hearingStartTime: '2024-06-12T12:00:00.000Z'
					});

				expect(response.status).toEqual(500);
				expect(response.body).toMatchObject({
					errors: {
						body: 'failed to populate notification email due to Emails are not sent for child appeals.'
					}
				});
			});

			test('returns an error if the appeal is not found', async () => {
				databaseConnector.appeal.findUnique.mockResolvedValue(null);
				const { id } = fullPlanningAppeal;
				const response = await request
					.post(`/appeals/${id}/appeal-timetables/notify-preview`)
					.set('azureAdUserId', azureAdUserId)
					.send({
						startDate: '2024-06-12T22:59:00.000Z',
						procedureType: 'hearing',
						hearingStartTime: '2024-06-12T12:00:00.000Z'
					});

				expect(response.status).toEqual(404);
				expect(response.body).toMatchObject({
					errors: { appealId: 'Not found' }
				});
			});

			test('returns the inquiry start date change template when the appeal has already started', async () => {
				const appeal = {
					...fullPlanningAppeal,
					caseStartedDate: '2024-06-01T22:59:00.000Z'
				};
				databaseConnector.appeal.findUnique.mockResolvedValue(appeal);

				const { id } = fullPlanningAppeal;
				const response = await request
					.post(`/appeals/${id}/appeal-timetables/notify-preview`)
					.set('azureAdUserId', azureAdUserId)
					.send({
						startDate: '2024-06-12T22:59:00.000Z',
						procedureType: 'inquiry',
						inquiry: {
							inquiryStartTime: '2024-06-12T12:00:00.000Z',
							inquiryAddress: '123 my home, London',
							inquiryEstimationDays: '5',
							timetable: {
								lpaQuestionnaireDueDate: '2024-05-09T00:00:00.000Z',
								statementDueDate: '2024-05-10T00:00:00.000Z',
								ipCommentsDueDate: '2024-05-11T00:00:00.000Z',
								statementOfCommonGroundDueDate: '2024-05-12T00:00:00.000Z',
								proofOfEvidenceAndWitnessesDueDate: '2024-05-13T00:00:00.000Z',
								planningObligationDueDate: '2024-05-14T00:00:00.000Z',
								caseManagementConferenceDueDate: '2024-05-15T00:00:00.000Z'
							}
						}
					});

				expect(response.status).toEqual(200);

				const appellantPreview = response.body.appellant;
				const lpaPreview = response.body.lpa;

				expect(appellantPreview).toContain('New start date for your appeal');
				expect(appellantPreview).toContain(
					'The start date of your appeal has changed. Your new start date is'
				);
				expect(appellantPreview).toContain('Next steps');
				expect(appellantPreview).not.toContain('We have set up your timetable');

				expect(lpaPreview).toContain('New start date for your appeal');
				expect(lpaPreview).toContain(
					'The start date of your appeal has changed. Your new start date is'
				);
				expect(lpaPreview).toContain('Next steps');
				expect(lpaPreview).not.toContain(
					'You have a new planning appeal against the application 48269/APP/2021/1482.'
				);
			});
		});

		describe('getStartCaseNotifyParams', () => {
			const startDate = '2024-06-12T22:59:00.000Z';
			const siteAddress = '123 Test Street, London';
			const timetable = {
				lpaQuestionnaireDueDate: '2024-06-19T22:59:00.000Z',
				lpaStatementDueDate: '2024-07-17T22:59:00.000Z',
				ipCommentsDueDate: '2024-07-17T22:59:00.000Z',
				finalCommentsDueDate: '2024-07-31T22:59:00.000Z',
				statementOfCommonGroundDueDate: '2024-07-17T22:59:00.000Z',
				commentDeadline: '2024-07-17T22:59:00.000Z',
				planningObligationDueDate: '2024-07-14T22:59:00.000Z',
				proofOfEvidenceAndWitnessesDueDate: '2024-05-13T00:00:00.000Z',
				caseManagementConferenceDueDate: '2024-05-15T00:00:00.000Z'
			};
			const notifyClient = {};
			const inquiry = {
				inquiryStartTime: '2024-06-12T12:00:00.000Z',
				inquiryAddress: '123 Inquiry Place, London',
				inquiryEstimationDays: 5,
				timetable
			};

			const testCases = [
				// HAS- only has written
				{
					appealTypeName: 'HAS',
					appealType: { key: APPEAL_CASE_TYPE.D, type: 'D' },
					procedureType: APPEAL_CASE_PROCEDURE.WRITTEN_PART_2,
					expectedTemplatePrefix: 'appeal-valid-start-case'
				},
				// S78 appeal types
				{
					appealTypeName: 'S78',
					appealType: { key: APPEAL_CASE_TYPE.W, type: 'W' },
					procedureType: APPEAL_CASE_PROCEDURE.WRITTEN_PART_1,
					expectedTemplatePrefix: 'appeal-valid-start-case-s78-expedited'
				},
				{
					appealTypeName: 'S78',
					appealType: { key: APPEAL_CASE_TYPE.W, type: 'W' },
					procedureType: APPEAL_CASE_PROCEDURE.WRITTEN_PART_2,
					expectedTemplatePrefix: 'appeal-valid-start-case-s78'
				},
				{
					appealTypeName: 'S78',
					appealType: { key: APPEAL_CASE_TYPE.W, type: 'W' },
					procedureType: APPEAL_CASE_PROCEDURE.HEARING,
					expectedTemplatePrefix: 'appeal-valid-start-case-s78'
				},
				{
					appealTypeName: 'S78',
					appealType: { key: APPEAL_CASE_TYPE.W, type: 'W' },
					procedureType: APPEAL_CASE_PROCEDURE.HEARING,
					expectedTemplatePrefix: 'appeal-valid-start-case-s78-hearing',
					hearingStartTime: futureDate
				},
				{
					appealTypeName: 'S78',
					appealType: { key: APPEAL_CASE_TYPE.W, type: 'W' },
					procedureType: APPEAL_CASE_PROCEDURE.INQUIRY,
					expectedTemplatePrefix: 'appeal-valid-start-case-s78-inquiry'
				},
				{
					appealTypeName: 'S20',
					appealType: { key: APPEAL_CASE_TYPE.Y, type: 'Y' },
					procedureType: APPEAL_CASE_PROCEDURE.WRITTEN_PART_2,
					expectedTemplatePrefix: 'appeal-valid-start-case-s78'
				},
				{
					appealTypeName: 'S20',
					appealType: { key: APPEAL_CASE_TYPE.Y, type: 'Y' },
					procedureType: APPEAL_CASE_PROCEDURE.HEARING,
					expectedTemplatePrefix: 'appeal-valid-start-case-s78'
				},
				{
					appealTypeName: 'S20',
					appealType: { key: APPEAL_CASE_TYPE.Y, type: 'Y' },
					procedureType: APPEAL_CASE_PROCEDURE.HEARING,
					expectedTemplatePrefix: 'appeal-valid-start-case-s78-hearing',
					hearingStartTime: futureDate
				},
				{
					appealTypeName: 'S20',
					appealType: { key: APPEAL_CASE_TYPE.Y, type: 'Y' },
					procedureType: APPEAL_CASE_PROCEDURE.INQUIRY,
					expectedTemplatePrefix: 'appeal-valid-start-case-s78-inquiry'
				},
				// Advertisement appeal types
				{
					appealTypeName: 'Advertisement',
					appealType: { key: APPEAL_CASE_TYPE.H, type: 'H' },
					procedureType: APPEAL_CASE_PROCEDURE.WRITTEN_PART_2,
					expectedTemplatePrefix: 'appeal-valid-start-case-advertisement'
				},
				{
					appealTypeName: 'Advertisement',
					appealType: { key: APPEAL_CASE_TYPE.H, type: 'H' },
					procedureType: APPEAL_CASE_PROCEDURE.HEARING,
					expectedTemplatePrefix: 'appeal-valid-start-case-advertisement'
				},
				{
					appealTypeName: 'Advertisement',
					appealType: { key: APPEAL_CASE_TYPE.H, type: 'H' },
					procedureType: APPEAL_CASE_PROCEDURE.HEARING,
					expectedTemplatePrefix: 'appeal-valid-start-case-advertisement-hearing',
					hearingStartTime: futureDate
				},
				{
					appealTypeName: 'LDC',
					appealType: { key: APPEAL_CASE_TYPE.X, type: 'X' },
					procedureType: APPEAL_CASE_PROCEDURE.WRITTEN_PART_2,
					expectedTemplatePrefix: 'appeal-valid-start-case-advertisement'
				},
				{
					appealTypeName: 'LDC',
					appealType: { key: APPEAL_CASE_TYPE.X, type: 'X' },
					procedureType: APPEAL_CASE_PROCEDURE.HEARING,
					expectedTemplatePrefix: 'appeal-valid-start-case-advertisement'
				},
				{
					appealTypeName: 'LDC',
					appealType: { key: APPEAL_CASE_TYPE.X, type: 'X' },
					procedureType: APPEAL_CASE_PROCEDURE.HEARING,
					expectedTemplatePrefix: 'appeal-valid-start-case-advertisement-hearing',
					hearingStartTime: futureDate
				},
				// Enforcement appeal types
				{
					appealTypeName: 'Enforcement',
					appealType: { key: APPEAL_CASE_TYPE.C, type: 'C' },
					procedureType: APPEAL_CASE_PROCEDURE.WRITTEN_PART_2,
					expectedTemplatePrefix: 'appeal-valid-start-case-enforcement'
				},
				{
					appealTypeName: 'Enforcement',
					appealType: { key: APPEAL_CASE_TYPE.C, type: 'C' },
					procedureType: APPEAL_CASE_PROCEDURE.HEARING,
					expectedTemplatePrefix: 'appeal-valid-start-case-enforcement'
				},
				{
					appealTypeName: 'Enforcement',
					appealType: { key: APPEAL_CASE_TYPE.C, type: 'C' },
					procedureType: APPEAL_CASE_PROCEDURE.HEARING,
					expectedTemplatePrefix: 'appeal-valid-start-case-enforcement-hearing',
					hearingStartTime: futureDate
				},
				{
					appealTypeName: 'ELB',
					appealType: { key: APPEAL_CASE_TYPE.F, type: 'F' },
					procedureType: APPEAL_CASE_PROCEDURE.WRITTEN_PART_2,
					expectedTemplatePrefix: 'appeal-valid-start-case-enforcement'
				},
				{
					appealTypeName: 'ELB',
					appealType: { key: APPEAL_CASE_TYPE.F, type: 'F' },
					procedureType: APPEAL_CASE_PROCEDURE.HEARING,
					expectedTemplatePrefix: 'appeal-valid-start-case-enforcement'
				},
				{
					appealTypeName: 'ELB',
					appealType: { key: APPEAL_CASE_TYPE.F, type: 'F' },
					procedureType: APPEAL_CASE_PROCEDURE.HEARING,
					expectedTemplatePrefix: 'appeal-valid-start-case-enforcement-hearing',
					hearingStartTime: futureDate
				}
			];

			testCases.forEach((testCase) => {
				test(`returns correct templates for ${testCase.appealTypeName} with procedure type ${testCase.procedureType}`, async () => {
					const appeal = {
						...fullPlanningAppeal,
						appealType: testCase.appealType,
						appellant: { email: 'appellant@test.com' },
						lpa: { email: 'lpa@test.com' }
					};

					const result = await getStartCaseNotifyParams({
						appeal,
						startDate,
						notifyClient,
						siteAddress,
						azureAdUserId,
						timetable,
						procedureType: testCase.procedureType,
						hearingStartTime: testCase.hearingStartTime ? testCase.hearingStartTime : null,
						...(testCase.procedureType === APPEAL_CASE_PROCEDURE.INQUIRY && { inquiry })
					});

					expect(result).toHaveProperty('appellant');
					expect(result).toHaveProperty('lpa');

					let expectedAppellantTemplate = testCase.expectedTemplatePrefix;
					let expectedLpaTemplate = testCase.expectedTemplatePrefix;
					if (
						testCase.appealTypeName === 'S78' ||
						testCase.appealTypeName === 'S20' ||
						testCase.procedureType !== APPEAL_CASE_PROCEDURE.INQUIRY
					) {
						expectedAppellantTemplate += '-appellant';
						expectedLpaTemplate += '-lpa';
					}
					expect(result.appellant.templateName).toBe(expectedAppellantTemplate);
					expect(result.lpa.templateName).toBe(expectedLpaTemplate);
				});
			});
		});
	});
});
