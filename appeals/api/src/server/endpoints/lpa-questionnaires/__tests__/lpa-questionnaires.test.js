// @ts-nocheck
import {
	advertisementAppeal,
	casAdvertAppeal,
	casAdvertAppealLPAQuestionnaireIncomplete,
	casPlanningAppeal,
	casPlanningAppealLPAQuestionnaireIncomplete,
	enforcementListedAppealAppellantCaseIncomplete,
	enforcementNoticeAppeal,
	fullPlanningAppeal,
	fullPlanningAppealLPAQuestionnaireIncomplete,
	fullPlanningS78ExpeditedAppeal,
	householdAppeal,
	householdAppealLPAQuestionnaireComplete,
	householdAppealLPAQuestionnaireIncomplete,
	ldcAppeal,
	ldcAppealLPAQuestionnaireIncomplete,
	listedBuildingAppeal,
	listedBuildingAppealLPAQuestionnaireIncomplete
} from '#tests/appeals/mocks.js';
import {
	azureAdUserId,
	lpaQuestionnaireIncompleteReasons,
	lpaQuestionnaireValidationOutcomes
} from '#tests/shared/mocks.js';
import createManyToManyRelationData from '#utils/create-many-to-many-relation-data.js';
import stringTokenReplacement from '#utils/string-token-replacement.js';
import { jest } from '@jest/globals';
import { APPEAL_TYPE, APPEAL_TYPE_CHANGE_APPEALS } from '@pins/appeals/constants/common.js';
import {
	AUDIT_TRAIL_LPAQ_INCOMPLETE,
	AUDIT_TRAIL_LPAQ_IS_CORRECT_APPEAL_TYPE_UPDATED,
	AUDIT_TRAIL_PROGRESSED_TO_STATUS,
	CASE_RELATIONSHIP_LINKED,
	ERROR_FAILED_TO_SAVE_DATA,
	ERROR_INVALID_LPA_QUESTIONNAIRE_VALIDATION_OUTCOME,
	ERROR_LPA_QUESTIONNAIRE_VALID_VALIDATION_OUTCOME_REASONS_REQUIRED,
	ERROR_MAX_LENGTH_CHARACTERS,
	ERROR_MUST_BE_BOOLEAN,
	ERROR_MUST_BE_CORRECT_UTC_DATE_FORMAT,
	ERROR_MUST_BE_INCOMPLETE_INVALID_REASON,
	ERROR_MUST_BE_IN_FUTURE,
	ERROR_MUST_BE_NUMBER,
	ERROR_NOT_FOUND,
	ERROR_ONLY_FOR_INCOMPLETE_VALIDATION_OUTCOME,
	LENGTH_10,
	LENGTH_8
} from '@pins/appeals/constants/support.js';
import { EventType } from '@pins/event-client';
import {
	APPEAL_CASE_STAGE,
	APPEAL_CASE_STATUS,
	APPEAL_CASE_TYPE,
	APPEAL_DOCUMENT_TYPE,
	APPEAL_VIRUS_CHECK_STATUS
} from '@planning-inspectorate/data-model';
import { request } from '../../../app-test.js';

const { databaseConnector } = await import('#utils/database-connector.js');

describe('lpa questionnaires routes', () => {
	afterEach(() => {
		jest.clearAllMocks();
	});

	describe('/appeals/:appealId/lpa-questionnaire', () => {
		describe('GET', () => {
			test('gets a single lpa questionnaire with no outcome', async () => {
				// @ts-ignore
				databaseConnector.appeal.findUnique.mockResolvedValue(householdAppeal);
				databaseConnector.folder.findMany.mockResolvedValue([]);

				const { id } = householdAppeal;
				const response = await request
					.get(`/appeals/${id}/lpa-questionnaire`)
					.set('azureAdUserId', azureAdUserId);

				expect(response.status).toEqual(200);
				expect(response.body).toMatchSnapshot();
			});

			test('gets a single lpa questionnaire with an outcome of Complete', async () => {
				// @ts-ignore
				databaseConnector.appeal.findUnique.mockResolvedValue(
					householdAppealLPAQuestionnaireComplete
				);

				const { id } = householdAppealLPAQuestionnaireComplete;
				const response = await request
					.get(`/appeals/${id}/lpa-questionnaire`)
					.set('azureAdUserId', azureAdUserId);

				expect(response.status).toEqual(200);
				expect(response.body).toMatchSnapshot();
			});

			test('gets a single lpa questionnaire with an outcome of Incomplete', async () => {
				// @ts-ignore
				databaseConnector.appeal.findUnique.mockResolvedValue(
					householdAppealLPAQuestionnaireIncomplete
				);
				databaseConnector.folder.findMany.mockResolvedValue([]);

				const { id } = householdAppealLPAQuestionnaireIncomplete;
				const response = await request
					.get(`/appeals/${id}/lpa-questionnaire`)
					.set('azureAdUserId', azureAdUserId);

				expect(response.status).toEqual(200);
				expect(response.body).toMatchSnapshot();
			});

			test('returns an error if appealId is not numeric', async () => {
				const response = await request
					.get(`/appeals/one/lpa-questionnaire`)
					.set('azureAdUserId', azureAdUserId);

				expect(response.status).toEqual(400);
				expect(response.body).toEqual({
					errors: {
						appealId: ERROR_MUST_BE_NUMBER
					}
				});
			});

			test('returns an error if appealId is not found', async () => {
				// @ts-ignore
				databaseConnector.appeal.findUnique.mockResolvedValue(null);

				const response = await request
					.get(`/appeals/3/lpa-questionnaire`)
					.set('azureAdUserId', azureAdUserId);

				expect(response.status).toEqual(404);
				expect(response.body).toEqual({
					errors: {
						appealId: ERROR_NOT_FOUND
					}
				});
			});

			test('returns an error if lpaQuestionnaireId is not found', async () => {
				const data = structuredClone(householdAppeal);
				data.lpaQuestionnaire = undefined;
				databaseConnector.appeal.findUnique.mockResolvedValue(data);
				databaseConnector.folder.findMany.mockResolvedValue([]);

				const { id } = householdAppeal;
				const response = await request
					.get(`/appeals/${id}/lpa-questionnaire`)
					.set('azureAdUserId', azureAdUserId);

				expect(response.status).toEqual(404);
				expect(response.body).toEqual({
					errors: {
						lpaQuestionnaireId: ERROR_NOT_FOUND
					}
				});
			});
		});
	});

	describe('/appeals/:appealId/lpa-questionnaires/:lpaQuestionnaireId', () => {
		describe('GET', () => {
			test('gets a single lpa questionnaire with no outcome', async () => {
				// @ts-ignore
				databaseConnector.appeal.findUnique.mockResolvedValue(householdAppeal);
				databaseConnector.folder.findMany.mockResolvedValue([]);

				const { id, lpaQuestionnaire } = householdAppeal;
				const response = await request
					.get(`/appeals/${id}/lpa-questionnaires/${lpaQuestionnaire.id}`)
					.set('azureAdUserId', azureAdUserId);

				expect(response.status).toEqual(200);
				expect(response.body).toMatchSnapshot();
			});

			test('gets a single lpa questionnaire with an outcome of Complete', async () => {
				// @ts-ignore
				databaseConnector.appeal.findUnique.mockResolvedValue(
					householdAppealLPAQuestionnaireComplete
				);

				const { id, lpaQuestionnaire } = householdAppealLPAQuestionnaireComplete;
				const response = await request
					.get(`/appeals/${id}/lpa-questionnaires/${lpaQuestionnaire.id}`)
					.set('azureAdUserId', azureAdUserId);

				expect(response.status).toEqual(200);
				expect(response.body).toMatchSnapshot();
			});

			test('gets a single lpa questionnaire with an outcome of Incomplete', async () => {
				// @ts-ignore
				databaseConnector.appeal.findUnique.mockResolvedValue(
					householdAppealLPAQuestionnaireIncomplete
				);
				databaseConnector.folder.findMany.mockResolvedValue([]);

				const { id, lpaQuestionnaire } = householdAppealLPAQuestionnaireIncomplete;
				const response = await request
					.get(`/appeals/${id}/lpa-questionnaires/${lpaQuestionnaire.id}`)
					.set('azureAdUserId', azureAdUserId);

				expect(response.status).toEqual(200);
				expect(response.body).toMatchSnapshot();
			});

			test('returns an error if appealId is not numeric', async () => {
				const response = await request
					.get(`/appeals/one/lpa-questionnaires/${householdAppeal.lpaQuestionnaire.id}`)
					.set('azureAdUserId', azureAdUserId);

				expect(response.status).toEqual(400);
				expect(response.body).toEqual({
					errors: {
						appealId: ERROR_MUST_BE_NUMBER
					}
				});
			});

			test('returns an error if appealId is not found', async () => {
				// @ts-ignore
				databaseConnector.appeal.findUnique.mockResolvedValue(null);

				const { lpaQuestionnaire } = householdAppeal;
				const response = await request
					.get(`/appeals/3/lpa-questionnaires/${lpaQuestionnaire.id}`)
					.set('azureAdUserId', azureAdUserId);

				expect(response.status).toEqual(404);
				expect(response.body).toEqual({
					errors: {
						appealId: ERROR_NOT_FOUND
					}
				});
			});

			test('returns an error if lpaQuestionnaireId is not found', async () => {
				const data = structuredClone(householdAppeal);
				data.lpaQuestionnaire = undefined;
				databaseConnector.appeal.findUnique.mockResolvedValue(data);
				databaseConnector.folder.findMany.mockResolvedValue([]);

				const { id } = householdAppeal;
				const response = await request
					.get(`/appeals/${id}/lpa-questionnaires/3`)
					.set('azureAdUserId', azureAdUserId);

				expect(response.status).toEqual(404);
				expect(response.body).toEqual({
					errors: {
						lpaQuestionnaireId: ERROR_NOT_FOUND
					}
				});
			});
		});

		describe('PATCH', () => {
			test('updates an lpa questionnaire when the validation outcome is complete for a household appeal', async () => {
				// @ts-ignore
				databaseConnector.appeal.findUnique
					.mockResolvedValueOnce({
						...householdAppeal,
						currentStatus: APPEAL_CASE_STATUS.LPA_QUESTIONNAIRE,
						appealStatus: [
							{
								status: APPEAL_CASE_STATUS.LPA_QUESTIONNAIRE,
								valid: true
							}
						]
					})
					.mockResolvedValueOnce({
						...householdAppeal,
						currentStatus: APPEAL_CASE_STATUS.EVENT,
						appealStatus: [
							{
								status: APPEAL_CASE_STATUS.EVENT,
								valid: true
							}
						]
					});
				// @ts-ignore
				databaseConnector.lPAQuestionnaireValidationOutcome.findMany.mockResolvedValue(
					lpaQuestionnaireValidationOutcomes
				);
				// @ts-ignore
				databaseConnector.lPAQuestionnaireIncompleteReason.findMany.mockResolvedValue(
					lpaQuestionnaireIncompleteReasons
				);
				// @ts-ignore
				databaseConnector.documentVersion.findMany.mockResolvedValue([]);
				// @ts-ignore
				databaseConnector.documentVersion.update.mockResolvedValue([]);
				// @ts-ignore
				databaseConnector.document.findUnique.mockResolvedValue(null);
				databaseConnector.$queryRaw.mockResolvedValue([
					{
						guid: '123',
						name: 'document.pdf',
						version: 1,
						documentURI: 'https://example.com/document.pdf',
						originalFilename: 'document.pdf',
						size: 1024,
						mime: 'application/pdf',
						fileMD5: 'abc123',
						virusCheckStatus: APPEAL_VIRUS_CHECK_STATUS.SCANNED,
						stage: APPEAL_CASE_STAGE.LPA_QUESTIONNAIRE,
						documentType: APPEAL_DOCUMENT_TYPE.APPEAL_NOTIFICATION,
						published: true,
						datePublished: new Date(),
						dateCreated: new Date(),
						dateReceived: new Date(),
						lastModified: new Date(),
						representationType: null
					}
				]);
				// @ts-ignore
				databaseConnector.user.upsert.mockResolvedValue({
					id: 1,
					azureAdUserId
				});
				const redactionStatusId = 123;
				databaseConnector.documentRedactionStatus.findMany.mockResolvedValue([
					{ id: redactionStatusId, key: 'no_redaction_required' }
				]);
				databaseConnector.documentRedactionStatus.findUnique.mockResolvedValue({
					id: redactionStatusId,
					key: 'no_redaction_required'
				});

				const body = {
					validationOutcome: 'complete'
				};
				const { id, lpaQuestionnaire } = householdAppeal;
				const response = await request
					.patch(`/appeals/${id}/lpa-questionnaires/${lpaQuestionnaire.id}`)
					.send(body)
					.set('azureAdUserId', azureAdUserId);

				expect(databaseConnector.lPAQuestionnaire.update).toHaveBeenCalledWith({
					data: {
						lpaQuestionnaireValidationOutcomeId: lpaQuestionnaireValidationOutcomes[0].id
					},
					where: {
						id: householdAppeal.lpaQuestionnaire.id
					}
				});
				expect(databaseConnector.appealStatus.create).toHaveBeenCalledWith({
					data: {
						appealId: householdAppeal.id,
						createdAt: expect.any(Date),
						status: APPEAL_CASE_STATUS.AWAITING_EVENT,
						valid: true
					}
				});
				expect(databaseConnector.auditTrail.create).toHaveBeenCalledWith({
					data: {
						appealId: householdAppeal.id,
						details: stringTokenReplacement(AUDIT_TRAIL_PROGRESSED_TO_STATUS, [
							APPEAL_CASE_STATUS.AWAITING_EVENT
						]),
						loggedAt: expect.any(Date),
						userId: householdAppeal.caseOfficer.id
					}
				});
				expect(
					databaseConnector.lPAQuestionnaireIncompleteReasonsSelected.update
				).not.toHaveBeenCalled();

				expect(mockNotifySend).toHaveBeenCalledTimes(2);

				expect(response.status).toEqual(200);
				expect(databaseConnector.$queryRaw).toHaveBeenCalledWith(
					expect.arrayContaining([expect.stringContaining('SET redactionStatusId =')]),
					redactionStatusId,
					householdAppeal.id
				);
				expect(mockBroadcasters.broadcastDocuments).toHaveBeenCalledWith(
					[
						expect.objectContaining({
							guid: '123'
						})
					],
					EventType.Update
				);
			});

			test.each([
				[
					'householdAppeal',
					{
						appeal: householdAppeal,
						templateName: 'lpaq-complete-has-appellant',
						personalisation: {
							lpa_reference: householdAppeal.applicationReference,
							appeal_reference_number: householdAppeal.reference,
							site_address: `${householdAppeal.address.addressLine1}, ${householdAppeal.address.addressLine2}, ${householdAppeal.address.addressTown}, ${householdAppeal.address.addressCounty}, ${householdAppeal.address.postcode}, ${householdAppeal.address.addressCountry}`,
							team_email_address: 'caseofficers@planninginspectorate.gov.uk'
						}
					}
				],
				[
					'casPlanningAppeal',
					{
						appeal: casPlanningAppeal,
						templateName: 'lpaq-complete-has-appellant',
						personalisation: {
							lpa_reference: casPlanningAppeal.applicationReference,
							appeal_reference_number: casPlanningAppeal.reference,
							site_address: `${casPlanningAppeal.address.addressLine1}, ${casPlanningAppeal.address.addressLine2}, ${casPlanningAppeal.address.addressTown}, ${casPlanningAppeal.address.addressCounty}, ${casPlanningAppeal.address.postcode}, ${casPlanningAppeal.address.addressCountry}`,
							team_email_address: 'caseofficers@planninginspectorate.gov.uk'
						}
					}
				],
				[
					'casAdvertAppeal',
					{
						appeal: casAdvertAppeal,
						templateName: 'lpaq-complete-has-appellant',
						personalisation: {
							lpa_reference: casAdvertAppeal.applicationReference,
							appeal_reference_number: casAdvertAppeal.reference,
							site_address: `${fullPlanningAppeal.address.addressLine1}, ${fullPlanningAppeal.address.addressLine2}, ${fullPlanningAppeal.address.addressTown}, ${fullPlanningAppeal.address.addressCounty}, ${fullPlanningAppeal.address.postcode}, ${fullPlanningAppeal.address.addressCountry}`,
							team_email_address: 'caseofficers@planninginspectorate.gov.uk'
						}
					}
				],
				[
					'advertisementAppeal',
					{
						appeal: advertisementAppeal,
						templateName: 'lpaq-complete-appellant',
						personalisation: {
							lpa_reference: advertisementAppeal.applicationReference,
							appeal_reference_number: advertisementAppeal.reference,
							site_address: `${fullPlanningAppeal.address.addressLine1}, ${fullPlanningAppeal.address.addressLine2}, ${fullPlanningAppeal.address.addressTown}, ${fullPlanningAppeal.address.addressCounty}, ${fullPlanningAppeal.address.postcode}, ${fullPlanningAppeal.address.addressCountry}`,
							what_happens_next:
								'We will send you another email when the local planning authority submits their statement and we receive any comments from interested parties.',
							team_email_address: 'caseofficers@planninginspectorate.gov.uk'
						}
					}
				],
				[
					'enforcementNoticeAppeal',
					{
						appeal: enforcementNoticeAppeal,
						templateName: 'lpaq-complete-appellant',
						personalisation: {
							lpa_reference: enforcementNoticeAppeal.applicationReference,
							appeal_reference_number: enforcementNoticeAppeal.reference,
							site_address: `${enforcementNoticeAppeal.address.addressLine1}, ${enforcementNoticeAppeal.address.addressLine2}, ${enforcementNoticeAppeal.address.addressTown}, ${enforcementNoticeAppeal.address.addressCounty}, ${enforcementNoticeAppeal.address.postcode}, ${fullPlanningAppeal.address.addressCountry}`,
							what_happens_next:
								'We will send you another email when the local planning authority submits their statement and we receive any comments from interested parties.',
							team_email_address: 'caseofficers@planninginspectorate.gov.uk',
							enforcement_reference: enforcementNoticeAppeal.appellantCase.enforcementReference
						}
					}
				],
				[
					'enforcementNoticeAppeal linked',
					{
						appeal: {
							...enforcementNoticeAppeal,
							childAppeals: [
								{ type: 'linked', childId: 98, parentId: 35 },
								{ type: 'linked', childId: 99, parentId: 35 }
							]
						},
						templateName: 'lpaq-complete-appellant',
						personalisation: {
							lpa_reference: enforcementNoticeAppeal.applicationReference,
							appeal_reference_number: enforcementNoticeAppeal.reference,
							site_address: `${enforcementNoticeAppeal.address.addressLine1}, ${enforcementNoticeAppeal.address.addressLine2}, ${enforcementNoticeAppeal.address.addressTown}, ${enforcementNoticeAppeal.address.addressCounty}, ${enforcementNoticeAppeal.address.postcode}, ${fullPlanningAppeal.address.addressCountry}`,
							what_happens_next:
								'We will send you another email when the local planning authority submits their statement and we receive any comments from interested parties.',
							team_email_address: 'caseofficers@planninginspectorate.gov.uk',
							enforcement_reference: enforcementNoticeAppeal.appellantCase.enforcementReference
						}
					}
				],
				[
					'fullPlanningAppeal',
					{
						appeal: fullPlanningAppeal,
						templateName: 'lpaq-complete-appellant',
						personalisation: {
							lpa_reference: fullPlanningAppeal.applicationReference,
							appeal_reference_number: fullPlanningAppeal.reference,
							site_address: `${fullPlanningAppeal.address.addressLine1}, ${fullPlanningAppeal.address.addressLine2}, ${fullPlanningAppeal.address.addressTown}, ${fullPlanningAppeal.address.addressCounty}, ${fullPlanningAppeal.address.postcode}, ${fullPlanningAppeal.address.addressCountry}`,
							what_happens_next:
								'We will send you another email when the local planning authority submits their statement and we receive any comments from interested parties.',
							team_email_address: 'caseofficers@planninginspectorate.gov.uk'
						}
					}
				],
				[
					'fullPlanningExpeditedAppeal',
					{
						appeal: fullPlanningS78ExpeditedAppeal,
						templateName: 'lpaq-complete-s78-expedite-appellant',
						personalisation: {
							lpa_reference: fullPlanningS78ExpeditedAppeal.applicationReference,
							appeal_reference_number: fullPlanningS78ExpeditedAppeal.reference,
							site_address: `${fullPlanningS78ExpeditedAppeal.address.addressLine1}, ${fullPlanningS78ExpeditedAppeal.address.addressLine2}, ${fullPlanningS78ExpeditedAppeal.address.addressTown}, ${fullPlanningS78ExpeditedAppeal.address.addressCounty}, ${fullPlanningS78ExpeditedAppeal.address.postcode}, ${fullPlanningS78ExpeditedAppeal.address.addressCountry}`,
							due_date: expect.stringMatching(/^\d{1,2} [A-Z][a-z]+ \d{4}$/),
							team_email_address: 'caseofficers@planninginspectorate.gov.uk'
						}
					}
				],
				[
					'listedBuildingAppeal',
					{
						appeal: listedBuildingAppeal,
						templateName: 'lpaq-complete-appellant',
						personalisation: {
							lpa_reference: listedBuildingAppeal.applicationReference,
							appeal_reference_number: listedBuildingAppeal.reference,
							site_address: `${listedBuildingAppeal.address.addressLine1}, ${listedBuildingAppeal.address.addressLine2}, ${listedBuildingAppeal.address.addressTown}, ${listedBuildingAppeal.address.addressCounty}, ${listedBuildingAppeal.address.postcode}, ${listedBuildingAppeal.address.addressCountry}`,
							what_happens_next:
								'We will send you another email when the local planning authority submits their statement and we receive any comments from interested parties.',
							team_email_address: 'caseofficers@planninginspectorate.gov.uk'
						}
					}
				],
				[
					'ldcAppeal',
					{
						appeal: ldcAppeal,
						templateName: 'lpaq-complete-appellant',
						personalisation: {
							lpa_reference: ldcAppeal.applicationReference,
							appeal_reference_number: ldcAppeal.reference,
							site_address: `${ldcAppeal.address.addressLine1}, ${ldcAppeal.address.addressLine2}, ${ldcAppeal.address.addressTown}, ${ldcAppeal.address.addressCounty}, ${ldcAppeal.address.postcode}, ${ldcAppeal.address.addressCountry}`,
							what_happens_next:
								'We will send you another email when the local planning authority submits their statement and we receive any comments from interested parties.',
							team_email_address: 'caseofficers@planninginspectorate.gov.uk'
						}
					}
				],
				[
					'enforcementListedBuildingAppeal',
					{
						appeal: enforcementListedAppealAppellantCaseIncomplete,
						templateName: 'lpaq-complete-appellant',
						personalisation: {
							lpa_reference: enforcementListedAppealAppellantCaseIncomplete.applicationReference,
							appeal_reference_number: enforcementListedAppealAppellantCaseIncomplete.reference,
							site_address: `${enforcementListedAppealAppellantCaseIncomplete.address.addressLine1}, ${enforcementListedAppealAppellantCaseIncomplete.address.addressLine2}, ${enforcementListedAppealAppellantCaseIncomplete.address.addressTown}, ${enforcementListedAppealAppellantCaseIncomplete.address.addressCounty}, ${enforcementListedAppealAppellantCaseIncomplete.address.postcode}, ${enforcementListedAppealAppellantCaseIncomplete.address.addressCountry}`,
							what_happens_next:
								'We will send you another email when the local planning authority submits their statement and we receive any comments from interested parties.',
							team_email_address: 'caseofficers@planninginspectorate.gov.uk',
							enforcement_reference:
								enforcementListedAppealAppellantCaseIncomplete.appellantCase.enforcementReference
						}
					}
				]
			])(
				'sends a correctly formatted notify email when the outcome is complete for an appeal of type %s',
				async (_, test) => {
					// @ts-ignore
					databaseConnector.appeal.findUnique
						.mockResolvedValueOnce({
							...test.appeal,
							currentStatus: APPEAL_CASE_STATUS.LPA_QUESTIONNAIRE,
							appealStatus: [
								{
									status: APPEAL_CASE_STATUS.LPA_QUESTIONNAIRE,
									valid: true
								}
							]
						})
						.mockResolvedValue({
							...test.appeal,
							currentStatus: APPEAL_CASE_STATUS.EVENT,
							appealStatus: [
								{
									status: APPEAL_CASE_STATUS.EVENT,
									valid: true
								}
							]
						});
					// @ts-ignore
					databaseConnector.appealRelationship.findMany.mockResolvedValue([
						{ child: { id: 98 }, parent: { id: 35 } },
						{ child: { id: 99 }, parent: { id: 35 } }
					]);
					// @ts-ignore
					databaseConnector.lPAQuestionnaireValidationOutcome.findMany.mockResolvedValue(
						lpaQuestionnaireValidationOutcomes
					);
					// @ts-ignore
					databaseConnector.documentVersion.findMany.mockResolvedValue([]);
					// @ts-ignore
					databaseConnector.documentVersion.update.mockResolvedValue([]);
					// @ts-ignore
					databaseConnector.document.findUnique.mockResolvedValue(null);
					// @ts-ignore
					databaseConnector.documentRedactionStatus.findMany.mockResolvedValue([
						{ id: 1, key: 'no_redaction_required' }
					]);

					const body = {
						validationOutcome: 'complete'
					};
					const { id, lpaQuestionnaire } = test.appeal;
					const response = await request
						.patch(`/appeals/${id}/lpa-questionnaires/${lpaQuestionnaire.id}`)
						.send(body)
						.set('azureAdUserId', azureAdUserId);

					expect(mockNotifySend).toHaveBeenCalledTimes(2);

					expect(mockNotifySend).toHaveBeenNthCalledWith(1, {
						azureAdUserId: '6f930ec9-7f6f-448c-bb50-b3b898035959',
						notifyClient: expect.anything(),
						personalisation: {
							lpa_reference: test.appeal.applicationReference,
							appeal_reference_number: test.appeal.reference,
							site_address: `${test.appeal.address.addressLine1}, ${test.appeal.address.addressLine2}, ${test.appeal.address.addressTown}, ${test.appeal.address.addressCounty}, ${test.appeal.address.postcode}, ${test.appeal.address.addressCountry}`,
							team_email_address: 'caseofficers@planninginspectorate.gov.uk',
							...(test.personalisation.enforcement_reference && {
								enforcement_reference: test.personalisation.enforcement_reference
							})
						},
						recipientEmail: test.appeal.lpa.email,
						templateName: 'lpaq-complete-lpa'
					});

					expect(mockNotifySend).toHaveBeenNthCalledWith(2, {
						azureAdUserId: '6f930ec9-7f6f-448c-bb50-b3b898035959',
						notifyClient: expect.anything(),
						personalisation: test.personalisation,
						recipientEmail: test.appeal.agent?.email || test.appeal.appellant.email,
						templateName: test.templateName
					});

					expect(response.status).toEqual(200);
				}
			);

			test('updates an lpa questionnaire when the validation outcome is complete for a full planning appeal', async () => {
				// @ts-ignore
				databaseConnector.appeal.findUnique.mockResolvedValue({
					...fullPlanningAppeal,
					currentStatus: APPEAL_CASE_STATUS.LPA_QUESTIONNAIRE,
					appealStatus: [
						{
							status: APPEAL_CASE_STATUS.LPA_QUESTIONNAIRE,
							valid: true
						}
					]
				});
				// @ts-ignore
				databaseConnector.lPAQuestionnaireValidationOutcome.findMany.mockResolvedValue(
					lpaQuestionnaireValidationOutcomes
				);
				// @ts-ignore
				databaseConnector.lPAQuestionnaireIncompleteReason.findMany.mockResolvedValue(
					lpaQuestionnaireIncompleteReasons
				);
				// @ts-ignore
				databaseConnector.documentVersion.findMany.mockResolvedValue([]);
				// @ts-ignore
				databaseConnector.documentRedactionStatus.findMany.mockResolvedValue([
					{ id: 1, key: 'no_redaction_required' }
				]);
				// @ts-ignore
				databaseConnector.user.upsert.mockResolvedValue({
					id: 1,
					azureAdUserId
				});

				const body = {
					validationOutcome: 'Complete'
				};
				const { id, lpaQuestionnaire } = fullPlanningAppeal;
				const response = await request
					.patch(`/appeals/${id}/lpa-questionnaires/${lpaQuestionnaire.id}`)
					.send(body)
					.set('azureAdUserId', azureAdUserId);

				expect(databaseConnector.lPAQuestionnaire.update).toHaveBeenCalledWith({
					data: {
						lpaQuestionnaireValidationOutcomeId: lpaQuestionnaireValidationOutcomes[0].id
					},
					where: {
						id: fullPlanningAppeal.lpaQuestionnaire.id
					}
				});
				expect(databaseConnector.appealStatus.create).toHaveBeenCalledWith({
					data: {
						appealId: fullPlanningAppeal.id,
						createdAt: expect.any(Date),
						status: APPEAL_CASE_STATUS.STATEMENTS,
						valid: true
					}
				});
				expect(databaseConnector.auditTrail.create).toHaveBeenCalledWith({
					data: {
						appealId: fullPlanningAppeal.id,
						details: stringTokenReplacement(AUDIT_TRAIL_PROGRESSED_TO_STATUS, [
							APPEAL_CASE_STATUS.STATEMENTS
						]),
						loggedAt: expect.any(Date),
						userId: fullPlanningAppeal.caseOfficer.id
					}
				});
				expect(
					databaseConnector.lPAQuestionnaireIncompleteReasonsSelected.update
				).not.toHaveBeenCalled();
				expect(response.status).toEqual(200);
			});

			test('updates an lpa questionnaire when the validation outcome is complete for a full planning appeal with rule 6 parties', async () => {
				// @ts-ignore
				databaseConnector.appeal.findUnique.mockResolvedValue({
					...fullPlanningAppeal,
					currentStatus: APPEAL_CASE_STATUS.LPA_QUESTIONNAIRE,
					appealRule6Parties: [
						{
							serviceUser: {
								email: 'rule6@example.com'
							}
						}
					],
					appealStatus: [
						{
							status: APPEAL_CASE_STATUS.LPA_QUESTIONNAIRE,
							valid: true
						}
					]
				});
				// @ts-ignore
				databaseConnector.lPAQuestionnaireValidationOutcome.findMany.mockResolvedValue(
					lpaQuestionnaireValidationOutcomes
				);
				// @ts-ignore
				databaseConnector.lPAQuestionnaireIncompleteReason.findMany.mockResolvedValue(
					lpaQuestionnaireIncompleteReasons
				);
				// @ts-ignore
				databaseConnector.documentVersion.findMany.mockResolvedValue([]);
				// @ts-ignore
				databaseConnector.documentRedactionStatus.findMany.mockResolvedValue([
					{ id: 1, key: 'no_redaction_required' }
				]);
				// @ts-ignore
				databaseConnector.user.upsert.mockResolvedValue({
					id: 1,
					azureAdUserId
				});

				const body = {
					validationOutcome: 'Complete'
				};
				const { id, lpaQuestionnaire } = fullPlanningAppeal;
				const response = await request
					.patch(`/appeals/${id}/lpa-questionnaires/${lpaQuestionnaire.id}`)
					.send(body)
					.set('azureAdUserId', azureAdUserId);

				expect(mockNotifySend).toHaveBeenCalledTimes(3);
				expect(mockNotifySend).toHaveBeenLastCalledWith(
					expect.objectContaining({
						recipientEmail: 'rule6@example.com',
						templateName: 'lpaq-complete-appellant'
					})
				);

				expect(response.status).toEqual(200);
			});

			test('updates an lpa questionnaire when the validation outcome is complete for a S78 Expedited appeal', async () => {
				// @ts-ignore
				databaseConnector.appeal.findUnique.mockResolvedValue({
					...fullPlanningS78ExpeditedAppeal,
					currentStatus: APPEAL_CASE_STATUS.LPA_QUESTIONNAIRE,
					appealStatus: [
						{
							status: APPEAL_CASE_STATUS.LPA_QUESTIONNAIRE,
							valid: true
						}
					]
				});
				// @ts-ignore
				databaseConnector.lPAQuestionnaireValidationOutcome.findMany.mockResolvedValue(
					lpaQuestionnaireValidationOutcomes
				);
				// @ts-ignore
				databaseConnector.lPAQuestionnaireIncompleteReason.findMany.mockResolvedValue(
					lpaQuestionnaireIncompleteReasons
				);
				// @ts-ignore
				databaseConnector.documentVersion.findMany.mockResolvedValue([]);
				// @ts-ignore
				databaseConnector.documentRedactionStatus.findMany.mockResolvedValue([
					{ id: 1, key: 'no_redaction_required' }
				]);
				// @ts-ignore
				databaseConnector.user.upsert.mockResolvedValue({
					id: 1,
					azureAdUserId
				});

				const body = {
					validationOutcome: 'Complete'
				};
				const { id, lpaQuestionnaire } = fullPlanningS78ExpeditedAppeal;
				const response = await request
					.patch(`/appeals/${id}/lpa-questionnaires/${lpaQuestionnaire.id}`)
					.send(body)
					.set('azureAdUserId', azureAdUserId);

				expect(databaseConnector.lPAQuestionnaire.update).toHaveBeenCalledWith({
					data: {
						lpaQuestionnaireValidationOutcomeId: lpaQuestionnaireValidationOutcomes[0].id
					},
					where: {
						id: fullPlanningS78ExpeditedAppeal.lpaQuestionnaire.id
					}
				});
				expect(databaseConnector.appealStatus.create).toHaveBeenCalledWith({
					data: {
						appealId: fullPlanningS78ExpeditedAppeal.id,
						createdAt: expect.any(Date),
						status: APPEAL_CASE_STATUS.STATEMENTS,
						valid: true
					}
				});
				expect(databaseConnector.auditTrail.create).toHaveBeenCalledWith({
					data: {
						appealId: fullPlanningS78ExpeditedAppeal.id,
						details: stringTokenReplacement(AUDIT_TRAIL_PROGRESSED_TO_STATUS, [
							APPEAL_CASE_STATUS.STATEMENTS
						]),
						loggedAt: expect.any(Date),
						userId: fullPlanningS78ExpeditedAppeal.caseOfficer.id
					}
				});
				expect(
					databaseConnector.lPAQuestionnaireIncompleteReasonsSelected.update
				).not.toHaveBeenCalled();
				expect(response.status).toEqual(200);
			});

			test('updates an lpa questionnaire when the validation outcome is incomplete and lpaQuestionnaireDueDate is a weekday', async () => {
				const householdAppeal = householdAppealLPAQuestionnaireIncomplete;
				// @ts-ignore
				databaseConnector.appeal.findUnique.mockResolvedValue(householdAppeal);
				// @ts-ignore
				databaseConnector.lPAQuestionnaireValidationOutcome.findMany.mockResolvedValue(
					lpaQuestionnaireValidationOutcomes
				);
				// @ts-ignore
				databaseConnector.lPAQuestionnaireIncompleteReason.findMany.mockResolvedValue(
					lpaQuestionnaireIncompleteReasons
				);
				// @ts-ignore
				databaseConnector.user.upsert.mockResolvedValue({
					id: 1,
					azureAdUserId
				});

				const body = {
					incompleteReasons: [{ id: 1 }, { id: 2 }],
					lpaQuestionnaireDueDate: '2099-06-22T23:59:00.000Z',
					validationOutcome: 'incomplete'
				};
				const { id, lpaQuestionnaire } = householdAppeal;
				const response = await request
					.patch(`/appeals/${id}/lpa-questionnaires/${lpaQuestionnaire.id}`)
					.send(body)
					.set('azureAdUserId', azureAdUserId);

				expect(databaseConnector.lPAQuestionnaire.update).toHaveBeenCalledWith({
					data: {
						lpaQuestionnaireValidationOutcomeId: lpaQuestionnaireValidationOutcomes[1].id
					},
					where: {
						id: householdAppeal.lpaQuestionnaire.id
					}
				});
				expect(
					databaseConnector.lPAQuestionnaireIncompleteReasonsSelected.createMany
				).toHaveBeenCalledWith({
					data: createManyToManyRelationData({
						data: body.incompleteReasons.map(({ id }) => id),
						relationOne: 'lpaQuestionnaireId',
						relationTwo: 'lpaQuestionnaireIncompleteReasonId',
						relationOneId: householdAppeal.lpaQuestionnaire.id
					})
				});
				expect(databaseConnector.auditTrail.create).toHaveBeenCalledWith({
					data: {
						appealId: householdAppeal.id,
						details: stringTokenReplacement(AUDIT_TRAIL_LPAQ_INCOMPLETE, ['LPA questionnaire']),
						loggedAt: expect.any(Date),
						userId: householdAppeal.caseOfficer.id
					}
				});
				expect(databaseConnector.$executeRawUnsafe).toHaveBeenCalledTimes(1);
				expect(databaseConnector.$executeRawUnsafe).toHaveBeenCalledWith(
					expect.stringContaining('EXEC dbo.spSetPersonalList')
				);
				expect(databaseConnector.appealStatus.create).not.toHaveBeenCalled();
				expect(response.status).toEqual(200);
			});

			test('updates an lpa questionnaire when the validation outcome is incomplete and lpaQuestionnaireDueDate is a weekend day with a bank holiday on the following Monday', async () => {
				const householdAppeal = householdAppealLPAQuestionnaireIncomplete;
				// @ts-ignore
				databaseConnector.appeal.findUnique.mockResolvedValue(householdAppeal);
				// @ts-ignore
				databaseConnector.lPAQuestionnaireValidationOutcome.findMany.mockResolvedValue(
					lpaQuestionnaireValidationOutcomes
				);
				// @ts-ignore
				databaseConnector.lPAQuestionnaireIncompleteReason.findMany.mockResolvedValue(
					lpaQuestionnaireIncompleteReasons
				);

				const body = {
					incompleteReasons: [{ id: 1 }, { id: 2 }],
					lpaQuestionnaireDueDate: '2125-08-26T00:00:00.000Z',
					validationOutcome: 'incomplete'
				};
				const { id, lpaQuestionnaire } = householdAppeal;
				const response = await request
					.patch(`/appeals/${id}/lpa-questionnaires/${lpaQuestionnaire.id}`)
					.send(body)
					.set('azureAdUserId', azureAdUserId);

				expect(databaseConnector.lPAQuestionnaire.update).toHaveBeenCalledWith({
					data: {
						lpaQuestionnaireValidationOutcomeId: lpaQuestionnaireValidationOutcomes[1].id
					},
					where: {
						id: householdAppeal.lpaQuestionnaire.id
					}
				});
				expect(
					databaseConnector.lPAQuestionnaireIncompleteReasonsSelected.createMany
				).toHaveBeenCalledWith({
					data: createManyToManyRelationData({
						data: body.incompleteReasons.map(({ id }) => id),
						relationOne: 'lpaQuestionnaireId',
						relationTwo: 'lpaQuestionnaireIncompleteReasonId',
						relationOneId: householdAppeal.lpaQuestionnaire.id
					})
				});
				expect(databaseConnector.auditTrail.create).toHaveBeenCalledWith({
					data: {
						appealId: householdAppeal.id,
						details: stringTokenReplacement(AUDIT_TRAIL_LPAQ_INCOMPLETE, ['LPA questionnaire']),
						loggedAt: expect.any(Date),
						userId: householdAppeal.caseOfficer.id
					}
				});
				expect(databaseConnector.$executeRawUnsafe).toHaveBeenCalledTimes(1);
				expect(databaseConnector.$executeRawUnsafe).toHaveBeenCalledWith(
					expect.stringContaining('EXEC dbo.spSetPersonalList')
				);
				expect(databaseConnector.appealStatus.create).not.toHaveBeenCalled();
				expect(response.status).toEqual(200);
			});

			test('updates an lpa questionnaire when the validation outcome is incomplete and lpaQuestionnaireDueDate is a bank holiday Friday with a following bank holiday Monday', async () => {
				const householdAppeal = householdAppealLPAQuestionnaireIncomplete;
				// @ts-ignore
				databaseConnector.appeal.findUnique.mockResolvedValue(householdAppeal);
				// @ts-ignore
				databaseConnector.lPAQuestionnaireValidationOutcome.findMany.mockResolvedValue(
					lpaQuestionnaireValidationOutcomes
				);
				// @ts-ignore
				databaseConnector.lPAQuestionnaireIncompleteReason.findMany.mockResolvedValue(
					lpaQuestionnaireIncompleteReasons
				);

				const body = {
					incompleteReasons: [{ id: 1 }, { id: 2 }],
					lpaQuestionnaireDueDate: '2125-04-18T00:00:00.000Z',
					validationOutcome: 'incomplete'
				};
				const { id, lpaQuestionnaire } = householdAppeal;
				const response = await request
					.patch(`/appeals/${id}/lpa-questionnaires/${lpaQuestionnaire.id}`)
					.send(body)
					.set('azureAdUserId', azureAdUserId);

				expect(databaseConnector.lPAQuestionnaire.update).toHaveBeenCalledWith({
					data: {
						lpaQuestionnaireValidationOutcomeId: lpaQuestionnaireValidationOutcomes[1].id
					},
					where: {
						id: householdAppeal.lpaQuestionnaire.id
					}
				});
				expect(
					databaseConnector.lPAQuestionnaireIncompleteReasonsSelected.createMany
				).toHaveBeenCalledWith({
					data: createManyToManyRelationData({
						data: body.incompleteReasons.map(({ id }) => id),
						relationOne: 'lpaQuestionnaireId',
						relationTwo: 'lpaQuestionnaireIncompleteReasonId',
						relationOneId: householdAppeal.lpaQuestionnaire.id
					})
				});
				expect(databaseConnector.auditTrail.create).toHaveBeenCalledWith({
					data: {
						appealId: householdAppeal.id,
						details: stringTokenReplacement(AUDIT_TRAIL_LPAQ_INCOMPLETE, ['LPA questionnaire']),
						loggedAt: expect.any(Date),
						userId: householdAppeal.caseOfficer.id
					}
				});
				expect(databaseConnector.$executeRawUnsafe).toHaveBeenCalledTimes(1);
				expect(databaseConnector.$executeRawUnsafe).toHaveBeenCalledWith(
					expect.stringContaining('EXEC dbo.spSetPersonalList')
				);
				expect(databaseConnector.appealStatus.create).not.toHaveBeenCalled();
				expect(response.status).toEqual(200);
			});

			test('updates an lpa questionnaire when the validation outcome is incomplete and lpaQuestionnaireDueDate is a bank holiday with a bank holiday the next day', async () => {
				const householdAppeal = householdAppealLPAQuestionnaireIncomplete;
				// @ts-ignore
				databaseConnector.appeal.findUnique.mockResolvedValue(householdAppeal);
				// @ts-ignore
				databaseConnector.lPAQuestionnaireValidationOutcome.findMany.mockResolvedValue(
					lpaQuestionnaireValidationOutcomes
				);
				// @ts-ignore
				databaseConnector.lPAQuestionnaireIncompleteReason.findMany.mockResolvedValue(
					lpaQuestionnaireIncompleteReasons
				);

				const body = {
					incompleteReasons: [{ id: 1 }, { id: 2 }],
					lpaQuestionnaireDueDate: '2090-12-25T00:00:00.000Z',
					validationOutcome: 'incomplete'
				};
				const { id, lpaQuestionnaire } = householdAppeal;
				const response = await request
					.patch(`/appeals/${id}/lpa-questionnaires/${lpaQuestionnaire.id}`)
					.send(body)
					.set('azureAdUserId', azureAdUserId);

				expect(databaseConnector.lPAQuestionnaire.update).toHaveBeenCalledWith({
					data: {
						lpaQuestionnaireValidationOutcomeId: lpaQuestionnaireValidationOutcomes[1].id
					},
					where: {
						id: householdAppeal.lpaQuestionnaire.id
					}
				});
				expect(
					databaseConnector.lPAQuestionnaireIncompleteReasonsSelected.createMany
				).toHaveBeenCalledWith({
					data: createManyToManyRelationData({
						data: body.incompleteReasons.map(({ id }) => id),
						relationOne: 'lpaQuestionnaireId',
						relationTwo: 'lpaQuestionnaireIncompleteReasonId',
						relationOneId: householdAppeal.lpaQuestionnaire.id
					})
				});
				expect(databaseConnector.auditTrail.create).toHaveBeenCalledWith({
					data: {
						appealId: householdAppeal.id,
						details: stringTokenReplacement(AUDIT_TRAIL_LPAQ_INCOMPLETE, ['LPA questionnaire']),
						loggedAt: expect.any(Date),
						userId: householdAppeal.caseOfficer.id
					}
				});
				expect(databaseConnector.$executeRawUnsafe).toHaveBeenCalledTimes(1);
				expect(databaseConnector.$executeRawUnsafe).toHaveBeenCalledWith(
					expect.stringContaining('EXEC dbo.spSetPersonalList')
				);
				expect(databaseConnector.appealStatus.create).not.toHaveBeenCalled();
				expect(response.status).toEqual(200);
			});

			test('updates an lpa questionnaire when the validation outcome is Incomplete without reason text', async () => {
				const householdAppeal = householdAppealLPAQuestionnaireIncomplete;
				// @ts-ignore
				databaseConnector.appeal.findUnique.mockResolvedValue(householdAppeal);
				// @ts-ignore
				databaseConnector.lPAQuestionnaireValidationOutcome.findMany.mockResolvedValue(
					lpaQuestionnaireValidationOutcomes
				);
				// @ts-ignore
				databaseConnector.lPAQuestionnaireIncompleteReason.findMany.mockResolvedValue(
					lpaQuestionnaireIncompleteReasons
				);

				const body = {
					incompleteReasons: [{ id: 1 }, { id: 2 }],
					lpaQuestionnaireDueDate: '2099-06-22T00:00:00.000Z',
					validationOutcome: 'Incomplete'
				};
				const { id, lpaQuestionnaire } = householdAppeal;
				const response = await request
					.patch(`/appeals/${id}/lpa-questionnaires/${lpaQuestionnaire.id}`)
					.send(body)
					.set('azureAdUserId', azureAdUserId);

				expect(databaseConnector.lPAQuestionnaire.update).toHaveBeenCalledWith({
					data: {
						lpaQuestionnaireValidationOutcomeId: lpaQuestionnaireValidationOutcomes[1].id
					},
					where: {
						id: householdAppeal.lpaQuestionnaire.id
					}
				});
				expect(
					databaseConnector.lPAQuestionnaireIncompleteReasonsSelected.createMany
				).toHaveBeenCalledWith({
					data: createManyToManyRelationData({
						data: body.incompleteReasons.map(({ id }) => id),
						relationOne: 'lpaQuestionnaireId',
						relationTwo: 'lpaQuestionnaireIncompleteReasonId',
						relationOneId: householdAppeal.lpaQuestionnaire.id
					})
				});
				expect(databaseConnector.auditTrail.create).toHaveBeenCalledWith({
					data: {
						appealId: householdAppeal.id,
						details: stringTokenReplacement(AUDIT_TRAIL_LPAQ_INCOMPLETE, ['LPA questionnaire']),
						loggedAt: expect.any(Date),
						userId: householdAppeal.caseOfficer.id
					}
				});
				expect(databaseConnector.$executeRawUnsafe).toHaveBeenCalledTimes(1);
				expect(databaseConnector.$executeRawUnsafe).toHaveBeenCalledWith(
					expect.stringContaining('EXEC dbo.spSetPersonalList')
				);
				expect(databaseConnector.appealStatus.create).not.toHaveBeenCalled();
				expect(response.status).toEqual(200);
			});

			test('updates an lpa questionnaire when the validation outcome is Incomplete with reason text', async () => {
				const householdAppeal = householdAppealLPAQuestionnaireIncomplete;
				// @ts-ignore
				databaseConnector.appeal.findUnique.mockResolvedValue(householdAppeal);
				// @ts-ignore
				databaseConnector.lPAQuestionnaireValidationOutcome.findMany.mockResolvedValue(
					lpaQuestionnaireValidationOutcomes
				);
				// @ts-ignore
				databaseConnector.lPAQuestionnaireIncompleteReason.findMany.mockResolvedValue(
					lpaQuestionnaireIncompleteReasons
				);

				const body = {
					incompleteReasons: [
						{
							id: 1,
							text: ['Reason 1', 'Reason 2']
						},
						{
							id: 2,
							text: ['Reason 3', 'Reason 4']
						}
					],
					lpaQuestionnaireDueDate: '2099-06-22T00:00:00.000Z',
					validationOutcome: 'Incomplete'
				};
				const { id, lpaQuestionnaire } = householdAppeal;
				const response = await request
					.patch(`/appeals/${id}/lpa-questionnaires/${lpaQuestionnaire.id}`)
					.send(body)
					.set('azureAdUserId', azureAdUserId);

				expect(databaseConnector.lPAQuestionnaire.update).toHaveBeenCalledWith({
					data: {
						lpaQuestionnaireValidationOutcomeId: lpaQuestionnaireValidationOutcomes[1].id
					},
					where: {
						id: householdAppeal.lpaQuestionnaire.id
					}
				});
				expect(
					databaseConnector.lPAQuestionnaireIncompleteReasonsSelected.createMany
				).toHaveBeenCalledWith({
					data: createManyToManyRelationData({
						data: body.incompleteReasons.map(({ id }) => id),
						relationOne: 'lpaQuestionnaireId',
						relationTwo: 'lpaQuestionnaireIncompleteReasonId',
						relationOneId: householdAppeal.lpaQuestionnaire.id
					})
				});
				expect(databaseConnector.auditTrail.create).toHaveBeenCalledWith({
					data: {
						appealId: householdAppeal.id,
						details: stringTokenReplacement(AUDIT_TRAIL_LPAQ_INCOMPLETE, ['LPA questionnaire']),
						loggedAt: expect.any(Date),
						userId: householdAppeal.caseOfficer.id
					}
				});
				expect(databaseConnector.appealStatus.create).not.toHaveBeenCalled();
				expect(
					databaseConnector.lPAQuestionnaireIncompleteReasonText.deleteMany
				).toHaveBeenCalled();
				expect(
					databaseConnector.lPAQuestionnaireIncompleteReasonText.createMany
				).toHaveBeenCalledWith({
					data: [
						{
							lpaQuestionnaireId: lpaQuestionnaire.id,
							lpaQuestionnaireIncompleteReasonId: 1,
							text: 'Reason 1'
						},
						{
							lpaQuestionnaireId: lpaQuestionnaire.id,
							lpaQuestionnaireIncompleteReasonId: 1,
							text: 'Reason 2'
						},
						{
							lpaQuestionnaireId: lpaQuestionnaire.id,
							lpaQuestionnaireIncompleteReasonId: 2,
							text: 'Reason 3'
						},
						{
							lpaQuestionnaireId: lpaQuestionnaire.id,
							lpaQuestionnaireIncompleteReasonId: 2,
							text: 'Reason 4'
						}
					]
				});

				expect(databaseConnector.$executeRawUnsafe).toHaveBeenCalledTimes(1);
				expect(databaseConnector.$executeRawUnsafe).toHaveBeenCalledWith(
					expect.stringContaining('EXEC dbo.spSetPersonalList')
				);
				expect(response.status).toEqual(200);
			});

			test('updates an lpa questionnaire when the validation outcome is Incomplete with reason text containing blank strings', async () => {
				const householdAppeal = householdAppealLPAQuestionnaireIncomplete;
				// @ts-ignore
				databaseConnector.appeal.findUnique.mockResolvedValue(householdAppeal);
				// @ts-ignore
				databaseConnector.lPAQuestionnaireValidationOutcome.findMany.mockResolvedValue(
					lpaQuestionnaireValidationOutcomes
				);
				// @ts-ignore
				databaseConnector.lPAQuestionnaireIncompleteReason.findMany.mockResolvedValue(
					lpaQuestionnaireIncompleteReasons
				);

				const body = {
					incompleteReasons: [
						{
							id: 1,
							text: ['Reason 1', 'Reason 2', '']
						},
						{
							id: 2,
							text: ['Reason 3', 'Reason 4', '']
						}
					],
					lpaQuestionnaireDueDate: '2099-06-22T00:00:00.000Z',
					validationOutcome: 'Incomplete'
				};
				const { id, lpaQuestionnaire } = householdAppeal;
				const response = await request
					.patch(`/appeals/${id}/lpa-questionnaires/${lpaQuestionnaire.id}`)
					.send(body)
					.set('azureAdUserId', azureAdUserId);

				expect(databaseConnector.lPAQuestionnaire.update).toHaveBeenCalledWith({
					data: {
						lpaQuestionnaireValidationOutcomeId: lpaQuestionnaireValidationOutcomes[1].id
					},
					where: {
						id: householdAppeal.lpaQuestionnaire.id
					}
				});
				expect(
					databaseConnector.lPAQuestionnaireIncompleteReasonsSelected.createMany
				).toHaveBeenCalledWith({
					data: createManyToManyRelationData({
						data: body.incompleteReasons.map(({ id }) => id),
						relationOne: 'lpaQuestionnaireId',
						relationTwo: 'lpaQuestionnaireIncompleteReasonId',
						relationOneId: householdAppeal.lpaQuestionnaire.id
					})
				});
				expect(databaseConnector.auditTrail.create).toHaveBeenCalledWith({
					data: {
						appealId: householdAppeal.id,
						details: stringTokenReplacement(AUDIT_TRAIL_LPAQ_INCOMPLETE, ['LPA questionnaire']),
						loggedAt: expect.any(Date),
						userId: householdAppeal.caseOfficer.id
					}
				});
				expect(databaseConnector.appealStatus.create).not.toHaveBeenCalled();
				expect(
					databaseConnector.lPAQuestionnaireIncompleteReasonText.deleteMany
				).toHaveBeenCalled();
				expect(
					databaseConnector.lPAQuestionnaireIncompleteReasonText.createMany
				).toHaveBeenCalledWith({
					data: [
						{
							lpaQuestionnaireId: lpaQuestionnaire.id,
							lpaQuestionnaireIncompleteReasonId: 1,
							text: 'Reason 1'
						},
						{
							lpaQuestionnaireId: lpaQuestionnaire.id,
							lpaQuestionnaireIncompleteReasonId: 1,
							text: 'Reason 2'
						},
						{
							lpaQuestionnaireId: lpaQuestionnaire.id,
							lpaQuestionnaireIncompleteReasonId: 2,
							text: 'Reason 3'
						},
						{
							lpaQuestionnaireId: lpaQuestionnaire.id,
							lpaQuestionnaireIncompleteReasonId: 2,
							text: 'Reason 4'
						}
					]
				});
				expect(databaseConnector.$executeRawUnsafe).toHaveBeenCalledTimes(1);
				expect(databaseConnector.$executeRawUnsafe).toHaveBeenCalledWith(
					expect.stringContaining('EXEC dbo.spSetPersonalList')
				);
				expect(response.status).toEqual(200);
			});

			test('updates an lpa questionnaire when the validation outcome is Incomplete with reason text where blank strings takes the text over 10 items', async () => {
				const householdAppeal = householdAppealLPAQuestionnaireIncomplete;
				// @ts-ignore
				databaseConnector.appeal.findUnique.mockResolvedValue(householdAppeal);
				// @ts-ignore
				databaseConnector.lPAQuestionnaireValidationOutcome.findMany.mockResolvedValue(
					lpaQuestionnaireValidationOutcomes
				);
				// @ts-ignore
				databaseConnector.lPAQuestionnaireIncompleteReason.findMany.mockResolvedValue(
					lpaQuestionnaireIncompleteReasons
				);

				const eightItemArray = new Array(LENGTH_8).fill('A');
				const body = {
					incompleteReasons: [
						{
							id: 1,
							text: [...eightItemArray, '', '']
						}
					],
					lpaQuestionnaireDueDate: '2099-06-22T00:00:00.000Z',
					validationOutcome: 'Incomplete'
				};
				const { id, lpaQuestionnaire } = householdAppeal;
				const response = await request
					.patch(`/appeals/${id}/lpa-questionnaires/${lpaQuestionnaire.id}`)
					.send(body)
					.set('azureAdUserId', azureAdUserId);

				expect(databaseConnector.lPAQuestionnaire.update).toHaveBeenCalledWith({
					data: {
						lpaQuestionnaireValidationOutcomeId: lpaQuestionnaireValidationOutcomes[1].id
					},
					where: {
						id: householdAppeal.lpaQuestionnaire.id
					}
				});
				expect(
					databaseConnector.lPAQuestionnaireIncompleteReasonsSelected.createMany
				).toHaveBeenCalledWith({
					data: createManyToManyRelationData({
						data: body.incompleteReasons.map(({ id }) => id),
						relationOne: 'lpaQuestionnaireId',
						relationTwo: 'lpaQuestionnaireIncompleteReasonId',
						relationOneId: householdAppeal.lpaQuestionnaire.id
					})
				});
				expect(databaseConnector.auditTrail.create).toHaveBeenCalledWith({
					data: {
						appealId: householdAppeal.id,
						details: stringTokenReplacement(AUDIT_TRAIL_LPAQ_INCOMPLETE, ['LPA questionnaire']),
						loggedAt: expect.any(Date),
						userId: householdAppeal.caseOfficer.id
					}
				});
				expect(databaseConnector.appealStatus.create).not.toHaveBeenCalled();
				expect(
					databaseConnector.lPAQuestionnaireIncompleteReasonText.deleteMany
				).toHaveBeenCalled();
				expect(
					databaseConnector.lPAQuestionnaireIncompleteReasonText.createMany
				).toHaveBeenCalledWith({
					data: new Array(LENGTH_8).fill({
						lpaQuestionnaireId: lpaQuestionnaire.id,
						lpaQuestionnaireIncompleteReasonId: 1,
						text: 'A'
					})
				});
				expect(databaseConnector.$executeRawUnsafe).toHaveBeenCalledTimes(1);
				expect(databaseConnector.$executeRawUnsafe).toHaveBeenCalledWith(
					expect.stringContaining('EXEC dbo.spSetPersonalList')
				);
				expect(response.status).toEqual(200);
			});

			test.each([
				['household', householdAppealLPAQuestionnaireIncomplete],
				['cas planning', casPlanningAppealLPAQuestionnaireIncomplete],
				['cas advert', casAdvertAppealLPAQuestionnaireIncomplete],
				['full planning', fullPlanningAppealLPAQuestionnaireIncomplete],
				['listed building', listedBuildingAppealLPAQuestionnaireIncomplete],
				['ldc', ldcAppealLPAQuestionnaireIncomplete],
				['enforcement', enforcementNoticeAppeal],
				['enforcement listed building', enforcementListedAppealAppellantCaseIncomplete]
			])(
				'sends a correctly formatted notify email when the outcome is incomplete for a %s appeal',
				async (_, appealLPAQIncomplete) => {
					const appeal = {
						...appealLPAQIncomplete,
						currentStatus: APPEAL_CASE_STATUS.LPA_QUESTIONNAIRE,
						appealStatus: [
							{
								status: APPEAL_CASE_STATUS.LPA_QUESTIONNAIRE,
								valid: true
							}
						],
						lpa: {
							...(appealLPAQIncomplete.lpa || {}),
							email: appealLPAQIncomplete.lpa?.email || 'lpa@example.com'
						},
						lpaQuestionnaire: {
							id: appealLPAQIncomplete.lpaQuestionnaire?.id || 1,
							...(appealLPAQIncomplete.lpaQuestionnaire || {}),
							lpaQuestionnaireIncompleteReasonsSelected: [
								{
									lpaQuestionnaireIncompleteReason: {
										name: 'Documents or information are missing'
									},
									lpaQuestionnaireIncompleteReasonText: [{ text: 'Policy is missing' }]
								},
								{
									lpaQuestionnaireIncompleteReason: {
										name: 'Other'
									},
									lpaQuestionnaireIncompleteReasonText: [
										{ text: 'Addresses are incorrect or missing' }
									]
								}
							]
						}
					};
					// @ts-ignore
					databaseConnector.appeal.findUnique.mockResolvedValue(appeal);
					// @ts-ignore
					databaseConnector.lPAQuestionnaireValidationOutcome.findMany.mockResolvedValue(
						lpaQuestionnaireValidationOutcomes
					);
					// @ts-ignore
					databaseConnector.lPAQuestionnaireIncompleteReason.findMany.mockResolvedValue(
						lpaQuestionnaireIncompleteReasons
					);
					// @ts-ignore
					databaseConnector.user.upsert.mockResolvedValue({
						id: 1,
						azureAdUserId
					});

					const body = {
						incompleteReasons: [{ id: 1 }, { id: 2 }],
						lpaQuestionnaireDueDate: '2099-06-22T00:00:00.000Z',
						validationOutcome: 'Incomplete'
					};
					const { id, lpaQuestionnaire } = appeal;
					const response = await request
						.patch(`/appeals/${id}/lpa-questionnaires/${lpaQuestionnaire.id}`)
						.send(body)
						.set('azureAdUserId', azureAdUserId);

					expect(mockNotifySend).toHaveBeenCalledTimes(1);

					expect(mockNotifySend).toHaveBeenCalledWith({
						azureAdUserId: '6f930ec9-7f6f-448c-bb50-b3b898035959',
						notifyClient: expect.anything(),
						personalisation: {
							lpa_reference: appeal.applicationReference,
							appeal_reference_number: appeal.reference,
							site_address: `${appeal.address.addressLine1}, ${appeal.address.addressLine2}, ${appeal.address.addressTown}, ${appeal.address.addressCounty}, ${appeal.address.postcode}, ${appeal.address.addressCountry}`,
							due_date: '22 June 2099',
							reasons: [
								'Documents or information are missing: Policy is missing',
								'Other: Addresses are incorrect or missing'
							],
							team_email_address: 'caseofficers@planninginspectorate.gov.uk',
							...(appeal.appellantCase?.enforcementReference && {
								enforcement_reference: appeal.appellantCase.enforcementReference
							})
						},
						recipientEmail: appeal.lpa.email,
						templateName: 'lpaq-incomplete'
					});
					expect(response.status).toEqual(200);
				}
			);

			test('returns an error if appealId is not numeric', async () => {
				const { lpaQuestionnaire } = householdAppeal;
				const response = await request
					.patch(`/appeals/one/lpa-questionnaires/${lpaQuestionnaire.id}`)
					.send({
						validationOutcome: 'Complete'
					})
					.set('azureAdUserId', azureAdUserId);

				expect(response.status).toEqual(400);
				expect(response.body).toEqual({
					errors: {
						appealId: ERROR_MUST_BE_NUMBER
					}
				});
			});

			test('returns an error if appealId is not found', async () => {
				// @ts-ignore
				databaseConnector.appeal.findUnique.mockResolvedValue(null);

				const { lpaQuestionnaire } = householdAppeal;
				const response = await request
					.patch(`/appeals/3/lpa-questionnaires/${lpaQuestionnaire.id}`)
					.send({
						validationOutcome: 'Complete'
					})
					.set('azureAdUserId', azureAdUserId);

				expect(response.status).toEqual(404);
				expect(response.body).toEqual({
					errors: {
						appealId: ERROR_NOT_FOUND
					}
				});
			});

			test('returns an error if lpaQuestionnaireId is not numeric', async () => {
				const { id } = householdAppeal;
				const response = await request
					.patch(`/appeals/${id}/lpa-questionnaires/one`)
					.send({
						validationOutcome: 'Complete'
					})
					.set('azureAdUserId', azureAdUserId);

				expect(response.status).toEqual(400);
				expect(response.body).toEqual({
					errors: {
						lpaQuestionnaireId: ERROR_MUST_BE_NUMBER
					}
				});
			});

			test('returns an error if lpaQuestionnaireId is not found', async () => {
				// @ts-ignore
				databaseConnector.appeal.findUnique.mockResolvedValue(householdAppeal);

				const { id } = householdAppeal;
				const response = await request
					.patch(`/appeals/${id}/lpa-questionnaires/3`)
					.send({
						validationOutcome: 'Complete'
					})
					.set('azureAdUserId', azureAdUserId);

				expect(response.status).toEqual(404);
				expect(response.body).toEqual({
					errors: {
						lpaQuestionnaireId: ERROR_NOT_FOUND
					}
				});
			});

			test('returns an error if incompleteReasons is not a numeric array', async () => {
				// @ts-ignore
				databaseConnector.appeal.findUnique.mockResolvedValue(householdAppeal);

				const body = {
					incompleteReasons: [{ id: '1' }, { id: '2' }],
					lpaQuestionnaireDueDate: '2099-06-22T00:00:00.000Z',
					validationOutcome: 'incomplete'
				};
				const { id, lpaQuestionnaire } = householdAppeal;
				const response = await request
					.patch(`/appeals/${id}/lpa-questionnaires/${lpaQuestionnaire.id}`)
					.send(body)
					.set('azureAdUserId', azureAdUserId);

				expect(response.status).toEqual(400);
				expect(response.body).toEqual({
					errors: {
						incompleteReasons: ERROR_MUST_BE_INCOMPLETE_INVALID_REASON
					}
				});
			});

			test('returns an error if incompleteReasons text contains more than 10 items', async () => {
				const body = {
					incompleteReasons: [
						{
							id: '1',
							text: new Array(LENGTH_10 + 1).fill('A')
						}
					],
					lpaQuestionnaireDueDate: '2099-06-22T00:00:00.000Z',
					validationOutcome: 'incomplete'
				};
				const { id, lpaQuestionnaire } = householdAppeal;
				const response = await request
					.patch(`/appeals/${id}/lpa-questionnaires/${lpaQuestionnaire.id}`)
					.send(body)
					.set('azureAdUserId', azureAdUserId);

				expect(response.status).toEqual(400);
				expect(response.body).toEqual({
					errors: {
						incompleteReasons: ERROR_MUST_BE_INCOMPLETE_INVALID_REASON
					}
				});
			});

			test('returns an error if validationOutcome is Complete and incompleteReasons is given', async () => {
				// @ts-ignore
				databaseConnector.appeal.findUnique.mockResolvedValue(householdAppeal);

				const { id, lpaQuestionnaire } = householdAppeal;
				const response = await request
					.patch(`/appeals/${id}/lpa-questionnaires/${lpaQuestionnaire.id}`)
					.send({
						incompleteReasons: [{ id: 1 }],
						validationOutcome: 'Complete'
					})
					.set('azureAdUserId', azureAdUserId);

				expect(response.status).toEqual(400);
				expect(response.body).toEqual({
					errors: {
						incompleteReasons: ERROR_ONLY_FOR_INCOMPLETE_VALIDATION_OUTCOME
					}
				});
			});

			test('returns an error if validationOutcome is Complete and lpaQuestionnaireDueDate is given', async () => {
				// @ts-ignore
				databaseConnector.appeal.findUnique.mockResolvedValue(householdAppeal);

				const { id, lpaQuestionnaire } = householdAppeal;
				const response = await request
					.patch(`/appeals/${id}/lpa-questionnaires/${lpaQuestionnaire.id}`)
					.send({
						lpaQuestionnaireDueDate: '2099-06-22T00:00:00.000Z',
						validationOutcome: 'Complete'
					})
					.set('azureAdUserId', azureAdUserId);

				expect(response.status).toEqual(400);
				expect(response.body).toEqual({
					errors: {
						lpaQuestionnaireDueDate: ERROR_ONLY_FOR_INCOMPLETE_VALIDATION_OUTCOME
					}
				});
			});

			test('returns an error if validationOutcome is Incomplete and incompleteReasons is not given', async () => {
				// @ts-ignore
				databaseConnector.appeal.findUnique.mockResolvedValue(householdAppeal);

				const { id, lpaQuestionnaire } = householdAppeal;
				const response = await request
					.patch(`/appeals/${id}/lpa-questionnaires/${lpaQuestionnaire.id}`)
					.send({
						validationOutcome: 'Incomplete'
					})
					.set('azureAdUserId', azureAdUserId);

				expect(response.status).toEqual(400);
				expect(response.body).toEqual({
					errors: {
						validationOutcome: ERROR_LPA_QUESTIONNAIRE_VALID_VALIDATION_OUTCOME_REASONS_REQUIRED
					}
				});
			});

			test('returns an error if lpaQuestionnaireDueDate is not in the correct format', async () => {
				const { id, lpaQuestionnaire } = householdAppeal;
				const response = await request
					.patch(`/appeals/${id}/lpa-questionnaires/${lpaQuestionnaire.id}`)
					.send({
						incompleteReasons: [{ id: 1 }],
						lpaQuestionnaireDueDate: '05/05/2099',
						validationOutcome: 'Incomplete'
					})
					.set('azureAdUserId', azureAdUserId);

				expect(response.status).toEqual(400);
				expect(response.body).toEqual({
					errors: {
						lpaQuestionnaireDueDate: ERROR_MUST_BE_CORRECT_UTC_DATE_FORMAT
					}
				});
			});

			test('returns an error if lpaQuestionnaireDueDate does not contain leading zeros', async () => {
				const { id, lpaQuestionnaire } = householdAppeal;
				const response = await request
					.patch(`/appeals/${id}/lpa-questionnaires/${lpaQuestionnaire.id}`)
					.send({
						incompleteReasons: [{ id: 1 }],
						lpaQuestionnaireDueDate: '2099-5-5',
						validationOutcome: 'Incomplete'
					})
					.set('azureAdUserId', azureAdUserId);

				expect(response.status).toEqual(400);
				expect(response.body).toEqual({
					errors: {
						lpaQuestionnaireDueDate: ERROR_MUST_BE_CORRECT_UTC_DATE_FORMAT
					}
				});
			});

			test('returns an error if lpaQuestionnaireDueDate is in the past', async () => {
				jest.useFakeTimers({ doNotFake: ['performance'] }).setSystemTime(new Date('2023-06-05'));

				const { id, lpaQuestionnaire } = householdAppeal;
				const response = await request
					.patch(`/appeals/${id}/lpa-questionnaires/${lpaQuestionnaire.id}`)
					.send({
						incompleteReasons: [{ id: 1 }],
						lpaQuestionnaireDueDate: '2023-06-04T00:00:00.000Z',
						validationOutcome: 'Incomplete'
					})
					.set('azureAdUserId', azureAdUserId);

				expect(response.status).toEqual(400);
				expect(response.body).toEqual({
					errors: {
						lpaQuestionnaireDueDate: ERROR_MUST_BE_IN_FUTURE
					}
				});
			});

			test('returns an error if lpaQuestionnaireDueDate is not a valid date', async () => {
				const { id, lpaQuestionnaire } = householdAppeal;
				const response = await request
					.patch(`/appeals/${id}/lpa-questionnaires/${lpaQuestionnaire.id}`)
					.send({
						incompleteReasons: [{ id: 1 }],
						lpaQuestionnaireDueDate: '2099-02-30X765273865',
						validationOutcome: 'Incomplete'
					})
					.set('azureAdUserId', azureAdUserId);

				expect(response.status).toEqual(400);
				expect(response.body).toEqual({
					errors: {
						lpaQuestionnaireDueDate: ERROR_MUST_BE_CORRECT_UTC_DATE_FORMAT
					}
				});
			});

			test('returns an error if validationOutcome is invalid', async () => {
				// @ts-ignore
				databaseConnector.appeal.findUnique.mockResolvedValue(householdAppeal);
				// @ts-ignore
				databaseConnector.lPAQuestionnaireValidationOutcome.findMany.mockResolvedValue([]);

				const { id, lpaQuestionnaire } = householdAppeal;
				const response = await request
					.patch(`/appeals/${id}/lpa-questionnaires/${lpaQuestionnaire.id}`)
					.send({
						validationOutcome: 'invalid'
					})
					.set('azureAdUserId', azureAdUserId);

				expect(response.status).toEqual(400);
				expect(response.body).toEqual({
					errors: {
						validationOutcome: ERROR_INVALID_LPA_QUESTIONNAIRE_VALIDATION_OUTCOME
					}
				});
			});

			test('returns an error if incompleteReasons contains an invalid value', async () => {
				// @ts-ignore
				databaseConnector.appeal.findUnique.mockResolvedValue(householdAppeal);
				// @ts-ignore
				databaseConnector.lPAQuestionnaireValidationOutcome.findMany.mockResolvedValue(
					lpaQuestionnaireValidationOutcomes
				);
				// @ts-ignore
				databaseConnector.lPAQuestionnaireIncompleteReason.findMany.mockResolvedValue(
					lpaQuestionnaireIncompleteReasons
				);

				const { id, lpaQuestionnaire } = householdAppeal;
				const response = await request
					.patch(`/appeals/${id}/lpa-questionnaires/${lpaQuestionnaire.id}`)
					.send({
						incompleteReasons: [{ id: 1 }, { id: 10 }],
						lpaQuestionnaireDueDate: '2099-06-22T00:00:00.000Z',
						validationOutcome: 'Incomplete'
					})
					.set('azureAdUserId', azureAdUserId);

				expect(response.status).toEqual(404);
				expect(response.body).toEqual({
					errors: {
						incompleteReasons: ERROR_NOT_FOUND
					}
				});
			});

			test('returns an error if isConservationArea is not a boolean', async () => {
				// @ts-ignore
				databaseConnector.appeal.findUnique.mockResolvedValue(householdAppeal);

				const { id, lpaQuestionnaire } = householdAppeal;
				const body = {
					isConservationArea: 'yes'
				};
				const response = await request
					.patch(`/appeals/${id}/lpa-questionnaires/${lpaQuestionnaire.id}`)
					.send(body)
					.set('azureAdUserId', azureAdUserId);

				expect(response.status).toEqual(400);
				expect(response.body).toEqual({
					errors: {
						isConservationArea: ERROR_MUST_BE_BOOLEAN
					}
				});
			});

			test('updates isConservationArea when given boolean true', async () => {
				// @ts-ignore
				databaseConnector.appeal.findUnique.mockResolvedValue(householdAppeal);

				const body = {
					isConservationArea: true
				};
				const { id, lpaQuestionnaire } = householdAppeal;
				const response = await request
					.patch(`/appeals/${id}/lpa-questionnaires/${lpaQuestionnaire.id}`)
					.send(body)
					.set('azureAdUserId', azureAdUserId);

				expect(databaseConnector.lPAQuestionnaire.update).toHaveBeenCalledWith({
					where: { id: householdAppeal.lpaQuestionnaire.id },
					data: {
						inConservationArea: true
					}
				});
				expect(response.status).toEqual(200);
				expect(response.body).toEqual(body);
			});

			test('updates isConservationArea when given boolean false', async () => {
				// @ts-ignore
				databaseConnector.appeal.findUnique.mockResolvedValue(householdAppeal);

				const body = {
					isConservationArea: false
				};
				const { id, lpaQuestionnaire } = householdAppeal;
				const response = await request
					.patch(`/appeals/${id}/lpa-questionnaires/${lpaQuestionnaire.id}`)
					.send(body)
					.set('azureAdUserId', azureAdUserId);

				expect(databaseConnector.lPAQuestionnaire.update).toHaveBeenCalledWith({
					where: { id: householdAppeal.lpaQuestionnaire.id },
					data: {
						inConservationArea: false
					}
				});
				expect(response.status).toEqual(200);
				expect(response.body).toEqual(body);
			});

			test('updates isConservationArea when given string true', async () => {
				// @ts-ignore
				databaseConnector.appeal.findUnique.mockResolvedValue(householdAppeal);

				const requestBody = {
					isConservationArea: 'true'
				};
				const responseBody = {
					isConservationArea: true
				};
				const { id, lpaQuestionnaire } = householdAppeal;
				const response = await request
					.patch(`/appeals/${id}/lpa-questionnaires/${lpaQuestionnaire.id}`)
					.send(requestBody)
					.set('azureAdUserId', azureAdUserId);

				expect(databaseConnector.lPAQuestionnaire.update).toHaveBeenCalledWith({
					where: { id: householdAppeal.lpaQuestionnaire.id },
					data: {
						inConservationArea: true
					}
				});
				expect(response.status).toEqual(200);
				expect(response.body).toEqual(responseBody);
			});

			test('updates isConservationArea when given string false', async () => {
				// @ts-ignore
				databaseConnector.appeal.findUnique.mockResolvedValue(householdAppeal);

				const requestBody = {
					isConservationArea: 'false'
				};
				const responseBody = {
					isConservationArea: false
				};
				const { id, lpaQuestionnaire } = householdAppeal;
				const response = await request
					.patch(`/appeals/${id}/lpa-questionnaires/${lpaQuestionnaire.id}`)
					.send(requestBody)
					.set('azureAdUserId', azureAdUserId);

				expect(databaseConnector.lPAQuestionnaire.update).toHaveBeenCalledWith({
					where: { id: householdAppeal.lpaQuestionnaire.id },
					data: {
						inConservationArea: false
					}
				});
				expect(response.status).toEqual(200);
				expect(response.body).toEqual(responseBody);
			});

			test('updates isConservationArea when given numeric 1', async () => {
				// @ts-ignore
				databaseConnector.appeal.findUnique.mockResolvedValue(householdAppeal);

				const requestBody = {
					isConservationArea: 1
				};
				const responseBody = {
					isConservationArea: true
				};
				const { id, lpaQuestionnaire } = householdAppeal;
				const response = await request
					.patch(`/appeals/${id}/lpa-questionnaires/${lpaQuestionnaire.id}`)
					.send(requestBody)
					.set('azureAdUserId', azureAdUserId);

				expect(databaseConnector.lPAQuestionnaire.update).toHaveBeenCalledWith({
					where: { id: householdAppeal.lpaQuestionnaire.id },
					data: {
						inConservationArea: true
					}
				});
				expect(response.status).toEqual(200);
				expect(response.body).toEqual(responseBody);
			});

			test('updates isConservationArea when given numeric 0', async () => {
				// @ts-ignore
				databaseConnector.appeal.findUnique.mockResolvedValue(householdAppeal);

				const requestBody = {
					isConservationArea: 0
				};
				const responseBody = {
					isConservationArea: false
				};
				const { id, lpaQuestionnaire } = householdAppeal;
				const response = await request
					.patch(`/appeals/${id}/lpa-questionnaires/${lpaQuestionnaire.id}`)
					.send(requestBody)
					.set('azureAdUserId', azureAdUserId);

				expect(databaseConnector.lPAQuestionnaire.update).toHaveBeenCalledWith({
					where: { id: householdAppeal.lpaQuestionnaire.id },
					data: {
						inConservationArea: false
					}
				});
				expect(response.status).toEqual(200);
				expect(response.body).toEqual(responseBody);
			});

			test('updates isConservationArea when given string 1', async () => {
				// @ts-ignore
				databaseConnector.appeal.findUnique.mockResolvedValue(householdAppeal);

				const requestBody = {
					isConservationArea: '1'
				};
				const responseBody = {
					isConservationArea: true
				};
				const { id, lpaQuestionnaire } = householdAppeal;
				const response = await request
					.patch(`/appeals/${id}/lpa-questionnaires/${lpaQuestionnaire.id}`)
					.send(requestBody)
					.set('azureAdUserId', azureAdUserId);

				expect(databaseConnector.lPAQuestionnaire.update).toHaveBeenCalledWith({
					where: { id: householdAppeal.lpaQuestionnaire.id },
					data: {
						inConservationArea: true
					}
				});
				expect(response.status).toEqual(200);
				expect(response.body).toEqual(responseBody);
			});

			test('updates isConservationArea when given string 0', async () => {
				// @ts-ignore
				databaseConnector.appeal.findUnique.mockResolvedValue(householdAppeal);

				const requestBody = {
					isConservationArea: '0'
				};
				const responseBody = {
					isConservationArea: false
				};
				const { id, lpaQuestionnaire } = householdAppeal;
				const response = await request
					.patch(`/appeals/${id}/lpa-questionnaires/${lpaQuestionnaire.id}`)
					.send(requestBody)
					.set('azureAdUserId', azureAdUserId);

				expect(databaseConnector.lPAQuestionnaire.update).toHaveBeenCalledWith({
					where: { id: householdAppeal.lpaQuestionnaire.id },
					data: {
						inConservationArea: false
					}
				});
				expect(response.status).toEqual(200);
				expect(response.body).toEqual(responseBody);
			});

			test('updates isCorrectAppealType when given boolean false', async () => {
				// @ts-ignore
				databaseConnector.appeal.findUnique.mockResolvedValue(householdAppeal);
				// @ts-ignore
				databaseConnector.user.upsert.mockResolvedValue({
					id: 1,
					azureAdUserId
				});

				const body = {
					isCorrectAppealType: false
				};

				const { id, lpaQuestionnaire } = householdAppeal;
				const response = await request
					.patch(`/appeals/${id}/lpa-questionnaires/${lpaQuestionnaire.id}`)
					.send(body)
					.set('azureAdUserId', azureAdUserId);

				expect(databaseConnector.lPAQuestionnaire.update).toHaveBeenCalledWith({
					where: { id: householdAppeal.lpaQuestionnaire.id },
					data: {
						isCorrectAppealType: false
					}
				});

				expect(databaseConnector.auditTrail.create).toHaveBeenCalledWith({
					data: {
						appealId: householdAppeal.id,
						details: AUDIT_TRAIL_LPAQ_IS_CORRECT_APPEAL_TYPE_UPDATED,
						loggedAt: expect.any(Date),
						userId: householdAppeal.caseOfficer.id
					}
				});

				expect(response.status).toEqual(200);
				expect(response.body).toEqual(body);
			});

			test('updates hasStatutoryConsultees to true when consultedBodiesDetails is present', async () => {
				// @ts-ignore
				databaseConnector.appeal.findUnique.mockResolvedValue(householdAppeal);
				// @ts-ignore
				databaseConnector.user.upsert.mockResolvedValue({
					id: 1,
					azureAdUserId
				});

				const body = {
					consultedBodiesDetails: 'test'
				};

				const { id, lpaQuestionnaire } = householdAppeal;
				const response = await request
					.patch(`/appeals/${id}/lpa-questionnaires/${lpaQuestionnaire.id}`)
					.send(body)
					.set('azureAdUserId', azureAdUserId);

				expect(databaseConnector.lPAQuestionnaire.update).toHaveBeenCalledWith({
					where: { id: householdAppeal.lpaQuestionnaire.id },
					data: {
						consultedBodiesDetails: 'test',
						hasStatutoryConsultees: true
					}
				});

				expect(response.status).toEqual(200);
				expect(response.body).toEqual({});
			});

			test('updates hasStatutoryConsultees to false when consultedBodiesDetails is null', async () => {
				// @ts-ignore
				databaseConnector.appeal.findUnique.mockResolvedValue(householdAppeal);
				// @ts-ignore
				databaseConnector.user.upsert.mockResolvedValue({
					id: 1,
					azureAdUserId
				});

				const body = {
					consultedBodiesDetails: null
				};

				const { id, lpaQuestionnaire } = householdAppeal;
				const response = await request
					.patch(`/appeals/${id}/lpa-questionnaires/${lpaQuestionnaire.id}`)
					.send(body)
					.set('azureAdUserId', azureAdUserId);

				expect(databaseConnector.lPAQuestionnaire.update).toHaveBeenCalledWith({
					where: { id: householdAppeal.lpaQuestionnaire.id },
					data: {
						consultedBodiesDetails: null,
						hasStatutoryConsultees: false
					}
				});

				expect(response.status).toEqual(200);
				expect(response.body).toEqual({});
			});

			test('does not update hasStatutoryConsultees when consultedBodiesDetails is undefined', async () => {
				// @ts-ignore
				databaseConnector.appeal.findUnique.mockResolvedValue(householdAppeal);
				// @ts-ignore
				databaseConnector.user.upsert.mockResolvedValue({
					id: 1,
					azureAdUserId
				});

				const body = {
					consultedBodiesDetails: undefined
				};

				const { id, lpaQuestionnaire } = householdAppeal;
				const response = await request
					.patch(`/appeals/${id}/lpa-questionnaires/${lpaQuestionnaire.id}`)
					.send(body)
					.set('azureAdUserId', azureAdUserId);

				expect(databaseConnector.lPAQuestionnaire.update).toHaveBeenCalledWith({
					where: { id: householdAppeal.lpaQuestionnaire.id },
					data: {}
				});

				expect(response.status).toEqual(200);
				expect(response.body).toEqual({});
			});

			test('updates newConditionDetails when given string is less than 8000 characters', async () => {
				// @ts-ignore
				databaseConnector.appeal.findUnique.mockResolvedValue(householdAppeal);

				const requestBody = {
					extraConditions: 'a'.repeat(6000)
				};
				const responseBody = {
					extraConditions: 'a'.repeat(6000)
				};
				const { id, lpaQuestionnaire } = householdAppeal;
				const response = await request
					.patch(`/appeals/${id}/lpa-questionnaires/${lpaQuestionnaire.id}`)
					.send(requestBody)
					.set('azureAdUserId', azureAdUserId);

				expect(databaseConnector.lPAQuestionnaire.update).toHaveBeenCalledWith({
					where: { id: householdAppeal.lpaQuestionnaire.id },
					data: {
						newConditionDetails: 'a'.repeat(6000)
					}
				});
				expect(response.status).toEqual(200);
				expect(response.body).toEqual(responseBody);
			});

			test('returns an error if newConditionDetails is more than 8000 characters', async () => {
				// @ts-ignore
				databaseConnector.appeal.findUnique.mockResolvedValue(householdAppeal);

				const { id, lpaQuestionnaire } = householdAppeal;
				const body = {
					extraConditions: 'a'.repeat(8001)
				};
				const response = await request
					.patch(`/appeals/${id}/lpa-questionnaires/${lpaQuestionnaire.id}`)
					.send(body)
					.set('azureAdUserId', azureAdUserId);

				expect(response.status).toEqual(400);
				expect(response.body).toEqual({
					errors: {
						extraConditions: stringTokenReplacement(ERROR_MAX_LENGTH_CHARACTERS, [8000])
					}
				});
			});

			test('does not return an error when given an empty body', async () => {
				// @ts-ignore
				databaseConnector.appeal.findUnique.mockResolvedValue(householdAppeal);

				const { lpaQuestionnaire, id } = householdAppeal;
				const response = await request
					.patch(`/appeals/${id}/lpa-questionnaires/${lpaQuestionnaire.id}`)
					.send({})
					.set('azureAdUserId', azureAdUserId);

				expect(response.status).toEqual(200);
				expect(response.body).toEqual({});
			});

			test('returns an error when unable to save the data', async () => {
				// @ts-ignore
				databaseConnector.appeal.findUnique.mockResolvedValue(householdAppeal);
				// @ts-ignore
				databaseConnector.lPAQuestionnaireValidationOutcome.findMany.mockResolvedValue(
					lpaQuestionnaireValidationOutcomes
				);
				// @ts-ignore
				databaseConnector.lPAQuestionnaireIncompleteReason.findMany.mockResolvedValue(
					lpaQuestionnaireIncompleteReasons
				);
				// @ts-ignore
				databaseConnector.lPAQuestionnaire.update.mockImplementation(() => {
					throw new Error('Internal Server Error');
				});

				const body = {
					validationOutcome: 'complete'
				};
				const { id, lpaQuestionnaire } = householdAppeal;
				const response = await request
					.patch(`/appeals/${id}/lpa-questionnaires/${lpaQuestionnaire.id}`)
					.send(body)
					.set('azureAdUserId', azureAdUserId);

				expect(response.status).toEqual(500);
				expect(response.body).toEqual({
					errors: {
						body: ERROR_FAILED_TO_SAVE_DATA
					}
				});
			});

			test('updates an lpa questionnaire with a new due date on child appeals when parent enforcement appeal is marked incomplete', async () => {
				// Setup: Parent enforcement appeal with child appeals
				const childAppeal1 = {
					id: 101,
					type: CASE_RELATIONSHIP_LINKED,
					appealType: {
						type: APPEAL_TYPE.ENFORCEMENT_NOTICE,
						key: APPEAL_CASE_TYPE.C
					},
					lpaQuestionnaire: {
						id: 201,
						validationOutcomeId: null
					}
				};

				const childAppeal2 = {
					id: 102,
					type: CASE_RELATIONSHIP_LINKED,
					appealType: {
						type: APPEAL_TYPE.ENFORCEMENT_NOTICE,
						key: APPEAL_CASE_TYPE.C
					},
					lpaQuestionnaire: {
						id: 202,
						validationOutcomeId: null
					}
				};

				const parentAppeal = {
					...householdAppealLPAQuestionnaireIncomplete,
					id: 1,
					appealType: {
						id: 2,
						key: APPEAL_CASE_TYPE.C,
						type: APPEAL_TYPE.ENFORCEMENT_NOTICE,
						changeAppealType: APPEAL_TYPE_CHANGE_APPEALS.ENFORCEMENT_NOTICE
					},
					lpaQuestionnaire: householdAppealLPAQuestionnaireIncomplete.lpaQuestionnaire,
					childAppeals: [
						{
							type: CASE_RELATIONSHIP_LINKED,
							child: childAppeal1
						},
						{
							type: CASE_RELATIONSHIP_LINKED,
							child: childAppeal2
						}
					]
				};

				// @ts-ignore
				databaseConnector.appeal.findUnique.mockResolvedValue(parentAppeal);
				// @ts-ignore
				databaseConnector.lPAQuestionnaireValidationOutcome.findMany.mockResolvedValue(
					lpaQuestionnaireValidationOutcomes
				);
				// @ts-ignore
				databaseConnector.lPAQuestionnaireIncompleteReason.findMany.mockResolvedValue(
					lpaQuestionnaireIncompleteReasons
				);
				// @ts-ignore
				databaseConnector.user.upsert.mockResolvedValue({
					id: 1,
					azureAdUserId
				});
				// @ts-ignore
				// Create $transaction mock to handle array of promises
				databaseConnector.$transaction = jest.fn((promises) => {
					// $transaction receives an array of promises and resolves them all
					return Promise.all(promises);
				});
				// @ts-ignore
				databaseConnector.lPAQuestionnaire.update.mockResolvedValue({
					id: parentAppeal.lpaQuestionnaire.id,
					lpaQuestionnaireValidationOutcomeId: lpaQuestionnaireValidationOutcomes[1].id
				});
				// @ts-ignore
				databaseConnector.appealTimetable.upsert.mockResolvedValue({
					appealId: parentAppeal.id,
					lpaQuestionnaireDueDate: new Date()
				});
				// @ts-ignore
				databaseConnector.lPAQuestionnaireIncompleteReasonsSelected.deleteMany.mockResolvedValue({
					count: 0
				});
				// @ts-ignore
				databaseConnector.lPAQuestionnaireIncompleteReasonsSelected.createMany.mockResolvedValue({
					count: 1
				});

				const newDueDate = '2099-07-15T23:59:00.000Z';
				const body = {
					incompleteReasons: [{ id: 1 }],
					lpaQuestionnaireDueDate: newDueDate,
					validationOutcome: 'incomplete'
				};

				const { id, lpaQuestionnaire } = parentAppeal;
				const response = await request
					.patch(`/appeals/${id}/lpa-questionnaires/${lpaQuestionnaire.id}`)
					.send(body)
					.set('azureAdUserId', azureAdUserId);

				// Verify parent LPAQ is updated with correct validation outcome
				expect(databaseConnector.lPAQuestionnaire.update).toHaveBeenCalledWith(
					expect.objectContaining({
						where: { id: parentAppeal.lpaQuestionnaire.id },
						data: expect.objectContaining({
							lpaQuestionnaireValidationOutcomeId: lpaQuestionnaireValidationOutcomes[1].id
						})
					})
				);

				// Verify that upsertAppealTimetableById is called with PARENT appeal ID for parent's timetable
				expect(databaseConnector.appealTimetable.upsert).toHaveBeenCalledWith(
					expect.objectContaining({
						where: { appealId: parentAppeal.id },
						update: expect.objectContaining({
							lpaQuestionnaireDueDate: '2099-07-15T23:00:00.000Z'
						})
					})
				);

				// Verify that upsertAppealTimetableById is called with CHILD appeal IDs for their timetables
				// First child (101)
				expect(databaseConnector.appealTimetable.upsert).toHaveBeenCalledWith(
					expect.objectContaining({
						where: { appealId: 101 },
						update: expect.objectContaining({
							lpaQuestionnaireDueDate: '2099-07-15T23:00:00.000Z'
						})
					})
				);

				// Second child (102)
				expect(databaseConnector.appealTimetable.upsert).toHaveBeenCalledWith(
					expect.objectContaining({
						where: { appealId: 102 },
						update: expect.objectContaining({
							lpaQuestionnaireDueDate: '2099-07-15T23:00:00.000Z'
						})
					})
				);

				// Verify response is successful
				expect(response.status).toEqual(200);
			});
		});
	});
});
