// @ts-nocheck

import { fullPlanningAppeal } from '#tests/appeals/mocks.js';
import { isCaseInvalid } from '#utils/case-invalid.js';
import { findStatusDate } from '#utils/mapping/map-dates.js';
import { APPEAL_REPRESENTATION_TYPE } from '@pins/appeals/constants/common.js';
import { REP_ATTACHMENT_DOCTYPE } from '@pins/appeals/constants/documents.js';
import { EventType } from '@pins/event-client';
import {
	APPEAL_CASE_STAGE,
	APPEAL_CASE_STATUS,
	APPEAL_CASE_SUB_TYPE,
	APPEAL_CASE_TYPE,
	APPEAL_DOCUMENT_TYPE,
	APPEAL_ENVIRONMENTAL_PERMIT_SUBTYPES
} from '@planning-inspectorate/data-model';
import { mapAppellantCaseIn } from '../commands/appellant-case.mapper.js';
import { mapDesignatedSiteNames, mapQuestionnaireIn } from '../commands/questionnaire.mapper.js';
import { mapCaseAttributes } from '../group-c/map-case-attributes.js';
import { mapDocumentEntity } from '../map-document-entity.js';
import { mapSiteVisitEntity } from '../map-event-entity.js';
import { mapCaseDates } from '../shared/s20s78/map-case-dates.js';

describe('appeals generic mappers', () => {
	test('map case validation date on invalid appeal', async () => {
		const input = {
			appeal: {
				appealStatus: [
					{
						status: APPEAL_CASE_STATUS.ASSIGN_CASE_OFFICER,
						valid: false,
						createdAt: new Date('2025-03-16T09:12:33.334Z'),
						subStateMachineName: null,
						compoundStateName: null,
						id: 1,
						appealId: 1
					},
					{
						status: APPEAL_CASE_STATUS.VALIDATION,
						valid: false,
						createdAt: new Date('2025-03-17T09:12:33.334Z'),
						subStateMachineName: null,
						compoundStateName: null,
						id: 1,
						appealId: 1
					},
					{
						status: APPEAL_CASE_STATUS.READY_TO_START,
						valid: false,
						createdAt: new Date('2025-03-18T09:12:33.334Z'),
						subStateMachineName: null,
						compoundStateName: null,
						id: 1,
						appealId: 1
					},
					{
						status: APPEAL_CASE_STATUS.LPA_QUESTIONNAIRE,
						valid: false,
						createdAt: new Date('2025-03-19T09:12:33.334Z'),
						subStateMachineName: null,
						compoundStateName: null,
						id: 1,
						appealId: 1
					},
					{
						status: APPEAL_CASE_STATUS.ISSUE_DETERMINATION,
						valid: false,
						createdAt: new Date('2025-03-20T09:12:33.334Z'),
						subStateMachineName: null,
						compoundStateName: null,
						id: 1,
						appealId: 1
					},
					{
						status: APPEAL_CASE_STATUS.INVALID,
						valid: true,
						createdAt: new Date('2025-03-21T09:12:33.334Z'),
						subStateMachineName: null,
						compoundStateName: null,
						id: 1,
						appealId: 1
					}
				]
			}
		};

		const { appeal } = input;
		const output = isCaseInvalid(appeal.appealStatus)
			? findStatusDate(appeal.appealStatus, APPEAL_CASE_STATUS.READY_TO_START)
			: (findStatusDate(appeal.appealStatus, APPEAL_CASE_STATUS.INVALID) ??
				findStatusDate(appeal.appealStatus, APPEAL_CASE_STATUS.READY_TO_START));

		expect(output).toBe('2025-03-18T09:12:33.334Z');
	});

	test('map case validation date on invalid appellant case', async () => {
		const input = {
			appeal: {
				appealStatus: [
					{
						status: APPEAL_CASE_STATUS.ASSIGN_CASE_OFFICER,
						valid: false,
						createdAt: new Date('2025-03-16T09:12:33.334Z'),
						subStateMachineName: null,
						compoundStateName: null,
						id: 1,
						appealId: 1
					},
					{
						status: APPEAL_CASE_STATUS.VALIDATION,
						valid: false,
						createdAt: new Date('2025-03-17T09:12:33.334Z'),
						subStateMachineName: null,
						compoundStateName: null,
						id: 1,
						appealId: 1
					},
					{
						status: APPEAL_CASE_STATUS.READY_TO_START,
						valid: false,
						createdAt: new Date('2025-03-18T09:12:33.334Z'),
						subStateMachineName: null,
						compoundStateName: null,
						id: 1,
						appealId: 1
					},
					{
						status: APPEAL_CASE_STATUS.INVALID,
						valid: true,
						createdAt: new Date('2025-03-19T09:12:33.334Z'),
						subStateMachineName: null,
						compoundStateName: null,
						id: 1,
						appealId: 1
					}
				]
			}
		};

		const { appeal } = input;
		const output = isCaseInvalid(appeal.appealStatus)
			? findStatusDate(appeal.appealStatus, APPEAL_CASE_STATUS.READY_TO_START)
			: (findStatusDate(appeal.appealStatus, APPEAL_CASE_STATUS.INVALID) ??
				findStatusDate(appeal.appealStatus, APPEAL_CASE_STATUS.READY_TO_START));

		expect(output).toBe('2025-03-19T09:12:33.334Z');
	});
});

describe('mapDesignatedSiteNames', () => {
	test('mapDesignatedSiteNames should connect predefined sites and manually insert a single custom answer', async () => {
		/**
		 * @type {import('@planning-inspectorate/data-model').Schemas.LPAQS78SubmissionProperties}
		 */
		const input = {
			caseReference: '',
			lpaQuestionnaireSubmittedDate: '',
			siteAccessDetails: [],
			siteSafetyDetails: [],
			nearbyCaseReferences: [],
			neighbouringSiteAddresses: [],
			designatedSitesNames: ['expected', 'first, custom', 'second custom']
		};
		const expected = [
			{ key: 'expected', name: 'Expected', id: 1 },
			{ key: 'expected2', name: 'Expected 2', id: 2 }
		];

		const result = mapDesignatedSiteNames(input, expected);

		expect(result).toEqual({
			designatedSiteNames: {
				create: [{ designatedSite: { connect: { key: 'expected' } } }]
			},
			designatedSiteNameCustom: 'first, custom'
		});
	});
});

describe('mapCaseDates', () => {
	test('mapCaseDates should return the correct dates', async () => {
		const input = {
			appeal: {
				...fullPlanningAppeal,
				appealTimetable: {
					...fullPlanningAppeal.appealTimetable,
					finalCommentsDueDate: new Date('2025-03-03T09:12:33.334Z'),
					ipCommentsDueDate: new Date('2025-03-04T09:12:33.334Z'),
					lpaProofsSubmittedDate: new Date('2025-03-06T09:12:33.334Z'),
					lpaQuestionnairePublishedDate: new Date('2025-03-07T09:12:33.334Z'),
					lpaQuestionnaireValidationOutcomeDate: new Date('2025-03-08T09:12:33.334Z'),
					proofOfEvidenceAndWitnessesDueDate: new Date('2025-03-10T09:12:33.334Z'),
					caseManagementConferenceDueDate: new Date('2025-03-17T09:12:33.334Z'),
					siteNoticesSentDate: new Date('2025-03-11T09:12:33.334Z'),
					lpaStatementDueDate: new Date('2025-03-12T09:12:33.334Z'),
					statementOfCommonGroundDueDate: new Date('2025-03-13T09:12:33.334Z'),
					planningObligationDueDate: new Date('2025-03-14T09:12:33.334Z')
				},
				representations: [
					{
						representationType: APPEAL_REPRESENTATION_TYPE.APPELLANT_FINAL_COMMENT,
						dateCreated: new Date('2025-03-15T09:12:33.334Z')
					},
					{
						representationType: APPEAL_REPRESENTATION_TYPE.APPELLANT_STATEMENT,
						dateCreated: new Date('2025-03-16T09:12:33.334Z')
					},
					{
						representationType: APPEAL_REPRESENTATION_TYPE.LPA_FINAL_COMMENT,
						dateCreated: new Date('2025-03-17T09:12:33.334Z')
					},
					{
						representationType: APPEAL_REPRESENTATION_TYPE.LPA_STATEMENT,
						dateCreated: new Date('2025-03-18T09:12:33.334Z')
					},
					{
						representationType: APPEAL_REPRESENTATION_TYPE.LPA_PROOFS_EVIDENCE,
						dateCreated: new Date('2025-03-19T09:12:33.334Z')
					},
					{
						representationType: APPEAL_REPRESENTATION_TYPE.APPELLANT_PROOFS_EVIDENCE,
						dateCreated: new Date('2025-03-20T09:12:33.334Z')
					}
				],
				appealStatus: [
					{
						status: APPEAL_CASE_STATUS.STATEMENTS,
						createdAt: new Date('2025-03-20T09:12:33.334Z')
					}
				]
			}
		};

		const result = mapCaseDates(input);

		expect(result).toEqual({
			appellantCommentsSubmittedDate: '2025-03-15T09:12:33.334Z',
			appellantStatementSubmittedDate: '2025-03-16T09:12:33.334Z',
			finalCommentsDueDate: '2025-03-03T09:12:33.334Z',
			interestedPartyRepsDueDate: '2025-03-04T09:12:33.334Z',
			lpaCommentsSubmittedDate: '2025-03-17T09:12:33.334Z',
			lpaQuestionnairePublishedDate: '2025-03-20T09:12:33.334Z',
			lpaQuestionnaireValidationOutcomeDate: '2025-03-20T09:12:33.334Z',
			lpaStatementSubmittedDate: '2025-03-18T09:12:33.334Z',
			statementDueDate: '2025-03-12T09:12:33.334Z',
			statementOfCommonGroundDueDate: '2025-03-13T09:12:33.334Z',
			planningObligationDueDate: '2025-03-14T09:12:33.334Z',
			proofsOfEvidenceDueDate: '2025-03-10T09:12:33.334Z',
			caseManagementConferenceDueDate: '2025-03-17T09:12:33.334Z',
			lpaProofsSubmittedDate: '2025-03-19T09:12:33.334Z',
			appellantProofsSubmittedDate: '2025-03-20T09:12:33.334Z',
			siteNoticesSentDate: null
		});
	});
});

describe('map-event-entity', () => {
	const input = {
		id: 2160,
		appealId: 7179,
		appeal: { reference: '6007179', address: undefined },
		siteVisitType: { id: 3, key: 'site_visit_unaccompanied', name: 'Unaccompanied' },
		siteVisitTypeId: null,
		visitDate: '2026-09-20T23:00:00.000Z',
		visitStartTime: '2026-09-20T23:00:00.000Z',
		visitEndTime: '2026-10-20T23:00:00.000Z',
		whoMissedSiteVisit: null
	};

	test('map event entity should map and create correct message for when site visit is deleted', async () => {
		const result = mapSiteVisitEntity(input, EventType.Delete);
		expect(result).toEqual({
			addressCounty: '',
			addressLine1: '',
			addressLine2: '',
			addressPostcode: '',
			addressTown: '',
			caseReference: '6007179',
			eventEndDateTime: null,
			eventId: '6007179-1',
			eventName: 'Site visit #2160',
			eventPublished: true,
			eventStartDateTime: null,
			eventStatus: 'withdrawn',
			eventType: 'site_visit_unaccompanied',
			isUrgent: false,
			notificationOfSiteVisit: null
		});
	});
});

describe('map-document-entity', () => {
	const internalRepDocType = REP_ATTACHMENT_DOCTYPE;
	const testUri = 'http://doc.uri';
	test.each([
		{
			desc: 'representationAttachments - APPELLANT_FINAL_COMMENT',
			documentType: internalRepDocType,
			representationType: APPEAL_REPRESENTATION_TYPE.APPELLANT_FINAL_COMMENT,
			expectedDocumentType: APPEAL_DOCUMENT_TYPE.APPELLANT_FINAL_COMMENT,
			expectedCaseStage: APPEAL_CASE_STAGE.FINAL_COMMENTS,
			expectedPublishedDocumentUri: testUri
		},
		{
			desc: 'representationAttachments - LPA_FINAL_COMMENT',
			documentType: internalRepDocType,
			representationType: APPEAL_REPRESENTATION_TYPE.LPA_FINAL_COMMENT,
			expectedDocumentType: APPEAL_DOCUMENT_TYPE.LPA_FINAL_COMMENT,
			expectedCaseStage: APPEAL_CASE_STAGE.FINAL_COMMENTS,
			expectedPublishedDocumentUri: testUri
		},
		{
			desc: 'representationAttachments - APPELLANT_STATEMENT',
			documentType: internalRepDocType,
			representationType: APPEAL_REPRESENTATION_TYPE.APPELLANT_STATEMENT,
			expectedDocumentType: APPEAL_DOCUMENT_TYPE.APPELLANT_STATEMENT,
			expectedCaseStage: APPEAL_CASE_STAGE.STATEMENTS,
			expectedPublishedDocumentUri: testUri
		},
		{
			desc: 'representationAttachments - LPA_STATEMENT',
			documentType: internalRepDocType,
			representationType: APPEAL_REPRESENTATION_TYPE.LPA_STATEMENT,
			expectedDocumentType: APPEAL_DOCUMENT_TYPE.LPA_STATEMENT,
			expectedCaseStage: APPEAL_CASE_STAGE.STATEMENTS,
			expectedPublishedDocumentUri: testUri
		},
		{
			desc: 'representationAttachments - RULE_6_PARTY_STATEMENT',
			documentType: internalRepDocType,
			representationType: APPEAL_REPRESENTATION_TYPE.RULE_6_PARTY_STATEMENT,
			expectedDocumentType: APPEAL_DOCUMENT_TYPE.RULE_6_STATEMENT,
			expectedCaseStage: APPEAL_CASE_STAGE.STATEMENTS,
			expectedPublishedDocumentUri: testUri
		},
		{
			desc: 'representationAttachments - APPELLANT_PROOFS_EVIDENCE',
			documentType: internalRepDocType,
			representationType: APPEAL_REPRESENTATION_TYPE.APPELLANT_PROOFS_EVIDENCE,
			expectedDocumentType: APPEAL_DOCUMENT_TYPE.APPELLANT_PROOF_OF_EVIDENCE,
			expectedCaseStage: APPEAL_CASE_STAGE.EVIDENCE,
			expectedPublishedDocumentUri: testUri
		},
		{
			desc: 'representationAttachments - LPA_PROOFS_EVIDENCE',
			documentType: internalRepDocType,
			representationType: APPEAL_REPRESENTATION_TYPE.LPA_PROOFS_EVIDENCE,
			expectedDocumentType: APPEAL_DOCUMENT_TYPE.LPA_PROOF_OF_EVIDENCE,
			expectedCaseStage: APPEAL_CASE_STAGE.EVIDENCE,
			expectedPublishedDocumentUri: testUri
		},
		{
			desc: 'representationAttachments - RULE_6_PARTY_PROOFS_EVIDENCE',
			documentType: internalRepDocType,
			representationType: APPEAL_REPRESENTATION_TYPE.RULE_6_PARTY_PROOFS_EVIDENCE,
			expectedDocumentType: APPEAL_DOCUMENT_TYPE.RULE_6_PROOF_OF_EVIDENCE,
			expectedCaseStage: APPEAL_CASE_STAGE.EVIDENCE,
			expectedPublishedDocumentUri: testUri
		},
		{
			desc: 'representationAttachments - COMMENT',
			documentType: internalRepDocType,
			representationType: APPEAL_REPRESENTATION_TYPE.COMMENT,
			expectedDocumentType: APPEAL_DOCUMENT_TYPE.INTERESTED_PARTY_COMMENT,
			expectedCaseStage: APPEAL_CASE_STAGE.THIRD_PARTY_COMMENTS,
			expectedPublishedDocumentUri: testUri
		},
		{
			desc: 'other documentType',
			documentType: 'someOtherType',
			representationType: null,
			expectedDocumentType: 'someOtherType',
			expectedCaseStage: APPEAL_CASE_STAGE.APPEAL_DECISION,
			expectedPublishedDocumentUri: testUri
		},
		{
			desc: 'documentType undefined',
			documentType: undefined,
			representationType: null,
			expectedDocumentType: APPEAL_DOCUMENT_TYPE.UNCATEGORISED,
			expectedCaseStage: APPEAL_CASE_STAGE.APPEAL_DECISION,
			expectedPublishedDocumentUri: testUri
		},
		{
			desc: 'documentType internal',
			documentType: APPEAL_DOCUMENT_TYPE.INSPECTOR_CORRESPONDENCE,
			representationType: null,
			caseStage: APPEAL_CASE_STAGE.INTERNAL,
			expectedDocumentType: APPEAL_DOCUMENT_TYPE.INSPECTOR_CORRESPONDENCE,
			expectedCaseStage: APPEAL_CASE_STAGE.INTERNAL,
			expectedPublishedDocumentUri: null
		},
		{
			desc: 'cost published',
			documentType: APPEAL_DOCUMENT_TYPE.APPELLANT_COSTS_CORRESPONDENCE,
			representationType: null,
			caseStage: APPEAL_CASE_STAGE.COSTS,
			isPublished: true,
			expectedDocumentType: APPEAL_DOCUMENT_TYPE.APPELLANT_COSTS_CORRESPONDENCE,
			expectedCaseStage: APPEAL_CASE_STAGE.COSTS,
			expectedPublishedDocumentUri: testUri
		},
		{
			desc: 'cost unpublished',
			documentType: APPEAL_DOCUMENT_TYPE.APPELLANT_COSTS_CORRESPONDENCE,
			representationType: null,
			caseStage: APPEAL_CASE_STAGE.COSTS,
			isPublished: false,
			expectedDocumentType: APPEAL_DOCUMENT_TYPE.APPELLANT_COSTS_CORRESPONDENCE,
			expectedCaseStage: APPEAL_CASE_STAGE.COSTS,
			expectedPublishedDocumentUri: null
		},
		{
			desc: 'supporting document published',
			documentType: APPEAL_DOCUMENT_TYPE.GENERAL_SUPPORTING,
			representationType: null,
			caseStage: 'general',
			isPublished: true,
			expectedDocumentType: APPEAL_DOCUMENT_TYPE.GENERAL_SUPPORTING,
			expectedCaseStage: null,
			expectedPublishedDocumentUri: testUri
		},
		{
			desc: 'supporting document unpublished',
			documentType: APPEAL_DOCUMENT_TYPE.GENERAL_SUPPORTING,
			representationType: null,
			caseStage: 'general',
			isPublished: false,
			expectedDocumentType: APPEAL_DOCUMENT_TYPE.GENERAL_SUPPORTING,
			expectedCaseStage: null,
			expectedPublishedDocumentUri: null
		},
		{
			desc: 'inquiry document published',
			documentType: APPEAL_DOCUMENT_TYPE.INQUIRY_CORE,
			representationType: null,
			caseStage: 'general',
			isPublished: true,
			expectedDocumentType: APPEAL_DOCUMENT_TYPE.INQUIRY_CORE,
			expectedCaseStage: null,
			expectedPublishedDocumentUri: testUri
		},
		{
			desc: 'inquiry event document published',
			documentType: APPEAL_DOCUMENT_TYPE.INQUIRY_POST_EVENT,
			representationType: null,
			caseStage: 'inquiry',
			isPublished: true,
			expectedDocumentType: APPEAL_DOCUMENT_TYPE.INQUIRY_POST_EVENT,
			expectedCaseStage: null,
			expectedPublishedDocumentUri: testUri
		},
		{
			desc: 'hearing document published',
			documentType: APPEAL_DOCUMENT_TYPE.HEARING_PROCESS,
			representationType: null,
			caseStage: 'hearing',
			isPublished: true,
			expectedDocumentType: APPEAL_DOCUMENT_TYPE.HEARING_PROCESS,
			expectedCaseStage: null,
			expectedPublishedDocumentUri: testUri
		},
		{
			desc: 'appellant case cost unpublished - still broadcast as published',
			documentType: APPEAL_DOCUMENT_TYPE.APPELLANT_COSTS_CORRESPONDENCE,
			representationType: null,
			caseStage: APPEAL_CASE_STAGE.APPELLANT_CASE,
			isPublished: false,
			expectedDocumentType: APPEAL_DOCUMENT_TYPE.APPELLANT_COSTS_CORRESPONDENCE,
			expectedCaseStage: APPEAL_CASE_STAGE.APPELLANT_CASE,
			expectedPublishedDocumentUri: testUri
		}
	])(
		'handles document type: $desc',
		({
			documentType,
			representationType,
			caseStage,
			isPublished,
			expectedDocumentType,
			expectedCaseStage,
			expectedPublishedDocumentUri
		}) => {
			const doc = {
				guid: 'doc-123',
				caseId: 'case-456',
				name: '123e4567-e89b-12d3-a456-426614174000_test.pdf',
				case: { reference: 'REF-1', appealType: { key: APPEAL_CASE_TYPE.D } },
				versions: [
					{
						version: 1,
						originalFilename: 'test.pdf',
						size: 1000,
						mime: 'application/pdf',
						documentURI: testUri,
						fileMD5: 'md5hash',
						dateCreated: new Date('2025-01-01T10:00:00.000Z'),
						dateReceived: new Date('2025-01-01T11:00:00.000Z'),
						lastModified: new Date('2025-01-01T12:00:00.000Z'),
						documentType,
						published: isPublished ?? false,
						stage: caseStage ?? APPEAL_CASE_STAGE.APPEAL_DECISION,
						redactionStatus: { key: 'NOT_REDACTED' },
						representation: representationType
							? { representation: { representationType } }
							: undefined
					}
				]
			};
			const result = mapDocumentEntity(doc);
			expect(result.documentType).toBe(expectedDocumentType);
			expect(result.caseStage).toBe(expectedCaseStage);
			expect(result.publishedDocumentURI).toBe(expectedPublishedDocumentUri);
		}
	);

	test('should handle unknown doc/rep type', () => {
		const doc = {
			guid: 'doc-123',
			caseId: 'case-456',
			name: '123e4567-e89b-12d3-a456-426614174000_test.pdf',
			case: { reference: 'REF-1', appealType: { key: APPEAL_CASE_TYPE.D } },
			versions: [
				{
					version: 1,
					originalFilename: 'test.pdf',
					size: 1000,
					mime: 'application/pdf',
					documentURI: testUri,
					fileMD5: 'md5hash',
					dateCreated: new Date('2025-01-01T10:00:00.000Z'),
					dateReceived: new Date('2025-01-01T11:00:00.000Z'),
					lastModified: new Date('2025-01-01T12:00:00.000Z'),
					documentType: internalRepDocType,
					published: true,
					stage: APPEAL_CASE_STAGE.THIRD_PARTY_COMMENTS,
					redactionStatus: { key: 'NOT_REDACTED' },
					representation: { representation: { representationType: 'SOMETHING_UNKNOWN' } }
				}
			]
		};
		const result = mapDocumentEntity(doc);
		expect(result).toBeNull();
	});
});

describe('mapAppellantCaseIn', () => {
	test.each([
		{
			desc: 'minimal input',
			input: { casedata: {} },
			expected: {
				applicationDate: undefined,
				applicationDecision: undefined,
				applicationDecisionDate: undefined,
				caseSubmittedDate: undefined,
				caseSubmissionDueDate: undefined,
				siteAccessDetails: null,
				siteSafetyDetails: null,
				siteAreaSquareMetres: undefined,
				floorSpaceSquareMetres: undefined,
				siteGridReferenceEasting: undefined,
				siteGridReferenceNorthing: undefined,
				ownsAllLand: undefined,
				ownsSomeLand: undefined,
				hasAdvertisedAppeal: undefined,
				appellantCostsAppliedFor: undefined,
				originalDevelopmentDescription: undefined,
				changedDevelopmentDescription: undefined,
				ownersInformed: undefined,
				isGreenBelt: undefined,
				typeOfPlanningApplication: undefined,
				numberOfResidencesNetChange: undefined
			}
		},
		{
			desc: 'common fields',
			input: {
				casedata: {
					applicationDate: '2025-10-22T00:00:00.000Z',
					applicationDecision: 'refused',
					applicationDecisionDate: '2025-10-22T00:00:00.000Z',
					caseSubmittedDate: '2025-10-22T00:00:00.000Z',
					caseSubmissionDueDate: '2025-10-22T00:00:00.000Z',
					siteAreaSquareMetres: 12,
					floorSpaceSquareMetres: 13,
					siteGridReferenceEasting: '012345',
					siteGridReferenceNorthing: '678910',
					ownsAllLand: true,
					ownsSomeLand: true,
					advertisedAppeal: true,
					appellantCostsAppliedFor: true,
					originalDevelopmentDescription: 'test',
					changedDevelopmentDescription: 'test 2',
					ownersInformed: true,
					isGreenBelt: true,
					typeOfPlanningApplication: 'full',
					numberOfResidencesNetChange: 123,
					reasonForAppealAppellant: 'My reason for appeal',
					significantChangesAffectingApplicationAppellant: [
						{ value: 'adopted-a-new-local-plan', comment: 'local plan' }
					]
				}
			},
			expected: {
				applicationDate: '2025-10-22T00:00:00.000Z',
				applicationDecision: 'refused',
				applicationDecisionDate: '2025-10-22T00:00:00.000Z',
				caseSubmittedDate: '2025-10-22T00:00:00.000Z',
				caseSubmissionDueDate: '2025-10-22T00:00:00.000Z',
				siteAreaSquareMetres: 12,
				floorSpaceSquareMetres: 13,
				siteGridReferenceEasting: '012345',
				siteGridReferenceNorthing: '678910',
				ownsAllLand: true,
				ownsSomeLand: true,
				hasAdvertisedAppeal: true,
				appellantCostsAppliedFor: true,
				originalDevelopmentDescription: 'test',
				changedDevelopmentDescription: 'test 2',
				ownersInformed: true,
				isGreenBelt: true,
				typeOfPlanningApplication: 'full',
				numberOfResidencesNetChange: 123,
				reasonForAppealAppellant: 'My reason for appeal',
				anySignificantChanges: 'Yes',
				anySignificantChanges_localPlanSignificantChanges: 'local plan',
				anySignificantChanges_nationalPolicySignificantChanges: null,
				anySignificantChanges_courtJudgementSignificantChanges: null,
				anySignificantChanges_otherSignificantChanges: null,
				siteAccessDetails: null,
				siteSafetyDetails: null
			}
		},
		{
			desc: 'S20 case',
			input: {
				casedata: { caseType: APPEAL_CASE_TYPE.Y, knowsAllOwners: 'yes', knowsOtherOwners: 'no' }
			},
			expected: expect.objectContaining({
				knowsAllOwners: { connect: { key: 'yes' } },
				knowsOtherOwners: { connect: { key: 'no' } }
			})
		},
		{
			desc: 'S78 case',
			input: {
				casedata: {
					caseType: APPEAL_CASE_TYPE.W,
					agriculturalHolding: true,
					tenantAgriculturalHolding: false,
					otherTenantsAgriculturalHolding: true,
					informedTenantsAgriculturalHolding: false
				}
			},
			expected: expect.objectContaining({
				agriculturalHolding: true,
				tenantAgriculturalHolding: false,
				otherTenantsAgriculturalHolding: true,
				informedTenantsAgriculturalHolding: false
			})
		},
		{
			desc: 'S78 case with expedited fields',
			input: {
				casedata: {
					caseType: APPEAL_CASE_TYPE.W,
					reasonForAppealAppellant: 'reason',
					significantChangesAffectingApplicationAppellant: [
						{ value: 'adopted-a-new-local-plan', comment: 'lp' },
						{ value: 'national-policy-change', comment: 'np' },
						{ value: 'court-judgement', comment: 'cj' },
						{ value: 'other', comment: 'o' }
					],
					screeningOpinionIndicatesEiaRequired: true,
					ownershipCertificate: true
				}
			},
			expected: expect.objectContaining({
				reasonForAppealAppellant: 'reason',
				anySignificantChanges: 'Yes',
				anySignificantChanges_localPlanSignificantChanges: 'lp',
				anySignificantChanges_nationalPolicySignificantChanges: 'np',
				anySignificantChanges_courtJudgementSignificantChanges: 'cj',
				anySignificantChanges_otherSignificantChanges: 'o',
				screeningOpinionIndicatesEiaRequired: true,
				ownershipCertificate: true
			})
		},
		{
			desc: 'Enforcement case (C)',
			input: {
				casedata: {
					caseType: APPEAL_CASE_TYPE.C,
					enforcementNotice: true,
					enforcementNoticeListedBuilding: false,
					enforcementReference: 'abcd1234',
					enforcementIssueDate: '2025-03-16T09:12:33.334Z',
					enforcementEffectiveDate: '2025-03-15T09:12:33.334Z',
					contactPlanningInspectorateDate: '2025-03-18T09:12:33.334Z',
					contactAddressLine1: 'contactAddressLine1',
					contactAddressLine2: 'contactAddressLine2',
					contactAddressCounty: 'contactAddressCounty',
					contactAddressPostcode: 'contactAddressPostcode',
					contactAddressTown: 'contactAddressTown',
					interestInLand: 'owner',
					writtenOrVerbalPermission: true,
					descriptionOfAllegedBreach: 'decription of alleged breach',
					applicationDevelopmentAllOrPart: 'all-of-the-development',
					appealDecisionDate: '2025-03-17T09:12:33.334Z'
				}
			},
			expected: expect.objectContaining({
				enforcementNotice: true,
				enforcementReference: 'abcd1234',
				enforcementNoticeListedBuilding: false,
				enforcementIssueDate: '2025-03-16T09:12:33.334Z',
				enforcementEffectiveDate: '2025-03-15T09:12:33.334Z',
				contactPlanningInspectorateDate: '2025-03-18T09:12:33.334Z',
				contactAddress: {
					create: {
						addressLine1: 'contactAddressLine1',
						addressLine2: 'contactAddressLine2',
						addressCounty: 'contactAddressCounty',
						postcode: 'contactAddressPostcode',
						addressTown: 'contactAddressTown'
					}
				},
				interestInLand: 'owner',
				writtenOrVerbalPermission: true,
				descriptionOfAllegedBreach: 'decription of alleged breach',
				applicationDevelopmentAllOrPart: 'all-of-the-development',
				appealDecisionDate: '2025-03-17T09:12:33.334Z'
			})
		},
		{
			desc: 'CAS adverts case (ZA)',
			input: {
				casedata: {
					caseType: APPEAL_CASE_TYPE.ZA,
					advertDetails: [
						{
							isAdvertInPosition: true,
							isSiteOnHighwayLand: false
						}
					],
					hasLandownersPermission: true,
					reasonForAppealAppellant: 'Adverts reason',
					significantChangesAffectingApplicationAppellant: [
						{ value: 'national-policy-change', comment: 'national policy change' }
					]
				}
			},
			expected: expect.objectContaining({
				appellantCaseAdvertDetails: {
					createMany: {
						data: [
							{
								advertInPosition: true,
								highwayLand: false
							}
						]
					}
				},
				landownerPermission: true,
				reasonForAppealAppellant: 'Adverts reason',
				anySignificantChanges: 'Yes',
				anySignificantChanges_nationalPolicySignificantChanges: 'national policy change'
			})
		},
		{
			desc: 'Adverts case (H)',
			input: {
				casedata: {
					caseType: APPEAL_CASE_TYPE.H,
					advertDetails: [
						{
							isAdvertInPosition: true,
							isSiteOnHighwayLand: false
						}
					],
					hasLandownersPermission: true
				}
			},
			expected: expect.objectContaining({
				appellantCaseAdvertDetails: {
					createMany: {
						data: [
							{
								advertInPosition: true,
								highwayLand: false
							}
						]
					}
				},
				landownerPermission: true
			})
		},
		{
			desc: 'LDC case (X)',
			input: {
				casedata: {
					caseType: APPEAL_CASE_TYPE.X,
					siteUseAtTimeOfApplication: 'test',
					applicationMadeUnderActSection: 'proposed-use-of-a-development'
				}
			},
			expected: expect.objectContaining({
				siteUseAtTimeOfApplication: 'test',
				applicationMadeUnderActSection: 'proposed-use-of-a-development'
			})
		},
		{
			desc: 'Enforcement listed building case (F)',
			input: {
				casedata: {
					caseType: APPEAL_CASE_TYPE.F,
					enforcementNotice: true,
					enforcementNoticeListedBuilding: true,
					enforcementReference: 'abcd1234',
					enforcementIssueDate: '2025-03-16T09:12:33.334Z',
					enforcementEffectiveDate: '2025-03-15T09:12:33.334Z',
					contactPlanningInspectorateDate: '2025-03-18T09:12:33.334Z',
					contactAddressLine1: 'contactAddressLine1',
					contactAddressLine2: 'contactAddressLine2',
					contactAddressCounty: 'contactAddressCounty',
					contactAddressPostcode: 'contactAddressPostcode',
					contactAddressTown: 'contactAddressTown',
					interestInLand: 'owner',
					descriptionOfAllegedBreach: 'decription of alleged breach'
				}
			},
			expected: expect.objectContaining({
				enforcementNotice: true,
				enforcementReference: 'abcd1234',
				enforcementNoticeListedBuilding: true,
				enforcementIssueDate: '2025-03-16T09:12:33.334Z',
				enforcementEffectiveDate: '2025-03-15T09:12:33.334Z',
				contactPlanningInspectorateDate: '2025-03-18T09:12:33.334Z',
				contactAddress: {
					create: {
						addressLine1: 'contactAddressLine1',
						addressLine2: 'contactAddressLine2',
						addressCounty: 'contactAddressCounty',
						postcode: 'contactAddressPostcode',
						addressTown: 'contactAddressTown'
					}
				},
				interestInLand: 'owner',
				descriptionOfAllegedBreach: 'decription of alleged breach'
			})
		},
		{
			desc: 'siteAccessDetails and siteSafetyDetails arrays',
			input: {
				casedata: { siteAccessDetails: ['access1', 'access2'], siteSafetyDetails: ['safety1'] }
			},
			expected: expect.objectContaining({
				siteAccessDetails: 'access1',
				siteSafetyDetails: 'safety1'
			})
		}
	])('mapAppellantCaseIn: $desc', ({ input, expected }) => {
		const result = mapAppellantCaseIn(input);
		expect(result).toMatchObject(expected);
	});
});

describe('mapQuestionnaireIn', () => {
	const designatedSites = [
		{ key: 'siteA', name: 'Site A', id: 1 },
		{ key: 'siteB', name: 'Site B', id: 2 }
	];

	test.each([
		{
			desc: 'common fields D',
			input: {
				casedata: {
					caseType: APPEAL_CASE_TYPE.D,
					lpaQuestionnaireSubmittedDate: '2025-10-22',
					siteAccessDetails: ['access1'],
					siteSafetyDetails: ['safety1'],
					reasonForNeighbourVisits: 'visit',
					lpaStatement: 'statement',
					isCorrectAppealType: true,
					isGreenBelt: false,
					inConservationArea: true,
					newConditionDetails: 'details',
					lpaCostsAppliedFor: true,
					notificationMethod: ['email', 'post'],
					affectedListedBuildingNumbers: ['LB1']
				}
			},
			expected: expect.objectContaining({
				lpaQuestionnaireSubmittedDate: '2025-10-22',
				siteAccessDetails: 'access1',
				siteSafetyDetails: 'safety1',
				reasonForNeighbourVisits: 'visit',
				lpaStatement: 'statement',
				isCorrectAppealType: true,
				isGreenBelt: false,
				inConservationArea: true,
				newConditionDetails: 'details',
				lpaCostsAppliedFor: true,
				listedBuildingDetails: { create: [{ listEntry: 'LB1', affectsListedBuilding: true }] },
				lpaNotificationMethods: {
					create: [
						{ lpaNotificationMethod: { connect: { key: 'email' } } },
						{ lpaNotificationMethod: { connect: { key: 'post' } } }
					]
				}
			})
		},
		{
			desc: 'S78 case with expedited fields',
			input: {
				casedata: {
					caseType: APPEAL_CASE_TYPE.W,
					lpaQuestionnaireSubmittedDate: '2025-10-22',
					siteAccessDetails: ['access1'],
					siteSafetyDetails: ['safety1'],
					notificationMethod: ['email'],
					affectedListedBuildingNumbers: ['LB1'],
					designatedSitesNames: ['siteA'],
					significantChangesAffectingApplicationLpa: [
						{ value: 'adopted-a-new-local-plan', comment: 'lp' },
						{ value: 'national-policy-change', comment: 'np' },
						{ value: 'court-judgement', comment: 'cj' },
						{ value: 'other', comment: 'o' }
					],
					listOfDocumentsBeforeDecision: 'docs'
				}
			},
			expected: expect.objectContaining({
				anySignificantChangesLpa: 'Yes',
				anySignificantChangesLpa_localPlanSignificantChanges: 'lp',
				anySignificantChangesLpa_nationalPolicySignificantChanges: 'np',
				anySignificantChangesLpa_courtJudgementSignificantChanges: 'cj',
				anySignificantChangesLpa_otherSignificantChanges: 'o',
				listOfDocumentsBeforeDecision: 'docs'
			})
		},
		{
			desc: 'S20 case',
			input: {
				casedata: {
					caseType: APPEAL_CASE_TYPE.Y,
					lpaQuestionnaireSubmittedDate: '2025-10-22',
					siteAccessDetails: ['access1'],
					siteSafetyDetails: ['safety1'],
					notificationMethod: ['email'],
					affectedListedBuildingNumbers: ['LB1'],
					designatedSitesNames: ['siteB'],
					preserveGrantLoan: true,
					consultHistoricEngland: false
				}
			},
			expected: expect.objectContaining({
				lpaQuestionnaireSubmittedDate: '2025-10-22',
				siteAccessDetails: 'access1',
				siteSafetyDetails: 'safety1',
				listedBuildingDetails: { create: [{ listEntry: 'LB1', affectsListedBuilding: true }] },
				lpaNotificationMethods: {
					create: [{ lpaNotificationMethod: { connect: { key: 'email' } } }]
				},
				designatedSiteNames: {
					create: [{ designatedSite: { connect: { key: 'siteB' } } }]
				},
				preserveGrantLoan: true,
				historicEnglandConsultation: false
			})
		},
		{
			desc: 'CAS adverts case (ZA)',
			input: {
				casedata: {
					caseType: APPEAL_CASE_TYPE.ZA,
					lpaQuestionnaireSubmittedDate: '2025-10-22',
					siteAccessDetails: ['access1'],
					siteSafetyDetails: ['safety1'],
					notificationMethod: ['post'],
					affectedListedBuildingNumbers: ['LB1'],
					designatedSitesNames: ['siteA'],
					affectsScheduledMonument: true,
					hasProtectedSpecies: true,
					isAonbNationalLandscape: true,
					hasStatutoryConsultees: true,
					consultedBodiesDetails: 'details',
					hasEmergingPlan: true,
					lpaProcedurePreference: 'written',
					lpaProcedurePreferenceDetails: 'preference details',
					lpaProcedurePreferenceDuration: 12,
					siteWithinSSSI: true,
					isSiteInAreaOfSpecialControlAdverts: true,
					wasApplicationRefusedDueToHighwayOrTraffic: true,
					didAppellantSubmitCompletePhotosAndPlans: true
				}
			},
			expected: expect.objectContaining({
				lpaQuestionnaireSubmittedDate: '2025-10-22',
				siteAccessDetails: 'access1',
				siteSafetyDetails: 'safety1',
				listedBuildingDetails: { create: [{ listEntry: 'LB1', affectsListedBuilding: true }] },
				lpaNotificationMethods: {
					create: [{ lpaNotificationMethod: { connect: { key: 'post' } } }]
				},
				designatedSiteNames: {
					create: [{ designatedSite: { connect: { key: 'siteA' } } }]
				},
				affectsScheduledMonument: true,
				hasProtectedSpecies: true,
				isAonbNationalLandscape: true,
				hasStatutoryConsultees: true,
				consultedBodiesDetails: 'details',
				hasEmergingPlan: true,
				lpaProcedurePreference: 'written',
				lpaProcedurePreferenceDetails: 'preference details',
				lpaProcedurePreferenceDuration: 12,
				isSiteInAreaOfSpecialControlAdverts: true,
				wasApplicationRefusedDueToHighwayOrTraffic: true,
				didAppellantSubmitCompletePhotosAndPlans: true
			})
		},
		{
			desc: 'CAS adverts case expedited(ZA)',
			input: {
				casedata: {
					caseType: APPEAL_CASE_TYPE.ZA,
					lpaQuestionnaireSubmittedDate: '2026-10-22',
					siteAccessDetails: ['access1'],
					siteSafetyDetails: ['safety1'],
					notificationMethod: ['post'],
					affectedListedBuildingNumbers: ['LB1'],
					designatedSitesNames: ['siteA'],
					affectsScheduledMonument: true,
					hasProtectedSpecies: true,
					isAonbNationalLandscape: true,
					hasStatutoryConsultees: true,
					consultedBodiesDetails: 'details',
					hasEmergingPlan: true,
					lpaProcedurePreference: 'written',
					lpaProcedurePreferenceDetails: 'preference details',
					lpaProcedurePreferenceDuration: 12,
					siteWithinSSSI: true,
					isSiteInAreaOfSpecialControlAdverts: true,
					wasApplicationRefusedDueToHighwayOrTraffic: true,
					didAppellantSubmitCompletePhotosAndPlans: true,
					significantChangesAffectingApplicationLpa: [
						{ value: 'adopted-a-new-local-plan', comment: 'lp' },
						{ value: 'national-policy-change', comment: 'np' },
						{ value: 'court-judgement', comment: 'cj' },
						{ value: 'other', comment: 'o' }
					],
					listOfDocumentsBeforeDecision: 'docs'
				},
				appeal: {
					appellantCase: {
						applicationDate: '2026-10-22'
					}
				}
			},
			expected: expect.objectContaining({
				lpaQuestionnaireSubmittedDate: '2026-10-22',
				siteAccessDetails: 'access1',
				siteSafetyDetails: 'safety1',
				listedBuildingDetails: { create: [{ listEntry: 'LB1', affectsListedBuilding: true }] },
				lpaNotificationMethods: {
					create: [{ lpaNotificationMethod: { connect: { key: 'post' } } }]
				},
				designatedSiteNames: {
					create: [{ designatedSite: { connect: { key: 'siteA' } } }]
				},
				affectsScheduledMonument: true,
				hasProtectedSpecies: true,
				isAonbNationalLandscape: true,
				hasStatutoryConsultees: true,
				consultedBodiesDetails: 'details',
				hasEmergingPlan: true,
				lpaProcedurePreference: 'written',
				lpaProcedurePreferenceDetails: 'preference details',
				lpaProcedurePreferenceDuration: 12,
				isSiteInAreaOfSpecialControlAdverts: true,
				wasApplicationRefusedDueToHighwayOrTraffic: true,
				didAppellantSubmitCompletePhotosAndPlans: true,
				anySignificantChangesLpa: 'Yes',
				anySignificantChangesLpa_otherSignificantChanges: 'o',
				anySignificantChangesLpa_localPlanSignificantChanges: 'lp',
				anySignificantChangesLpa_nationalPolicySignificantChanges: 'np',
				anySignificantChangesLpa_courtJudgementSignificantChanges: 'cj',
				listOfDocumentsBeforeDecision: 'docs'
			})
		},
		{
			desc: 'CAS adverts case (H)',
			input: {
				casedata: {
					caseType: APPEAL_CASE_TYPE.H,
					lpaQuestionnaireSubmittedDate: '2025-10-22',
					siteAccessDetails: ['access1'],
					siteSafetyDetails: ['safety1'],
					notificationMethod: ['post'],
					affectedListedBuildingNumbers: ['LB1'],
					changedListedBuildingNumbers: ['LB2'],
					designatedSitesNames: ['siteA'],
					affectsScheduledMonument: true,
					hasProtectedSpecies: true,
					isAonbNationalLandscape: true,
					hasStatutoryConsultees: true,
					consultedBodiesDetails: 'details',
					hasEmergingPlan: true,
					lpaProcedurePreference: 'written',
					lpaProcedurePreferenceDetails: 'preference details',
					lpaProcedurePreferenceDuration: 12,
					siteWithinSSSI: true,
					isSiteInAreaOfSpecialControlAdverts: true,
					wasApplicationRefusedDueToHighwayOrTraffic: true,
					didAppellantSubmitCompletePhotosAndPlans: true
				}
			},
			expected: expect.objectContaining({
				lpaQuestionnaireSubmittedDate: '2025-10-22',
				siteAccessDetails: 'access1',
				siteSafetyDetails: 'safety1',
				listedBuildingDetails: {
					create: [
						{ listEntry: 'LB1', affectsListedBuilding: true },
						{ listEntry: 'LB2', affectsListedBuilding: false }
					]
				},
				lpaNotificationMethods: {
					create: [{ lpaNotificationMethod: { connect: { key: 'post' } } }]
				},
				designatedSiteNames: {
					create: [{ designatedSite: { connect: { key: 'siteA' } } }]
				},
				affectsScheduledMonument: true,
				hasProtectedSpecies: true,
				isAonbNationalLandscape: true,
				hasStatutoryConsultees: true,
				consultedBodiesDetails: 'details',
				hasEmergingPlan: true,
				lpaProcedurePreference: 'written',
				lpaProcedurePreferenceDetails: 'preference details',
				lpaProcedurePreferenceDuration: 12,
				isSiteInAreaOfSpecialControlAdverts: true,
				wasApplicationRefusedDueToHighwayOrTraffic: true,
				didAppellantSubmitCompletePhotosAndPlans: true
			})
		},
		{
			desc: 'LDC case (X)',
			input: {
				casedata: {
					caseType: APPEAL_CASE_TYPE.X,
					appealUnderActSection: 'proposed-use-of-a-development',
					lpaConsiderAppealInvalid: true,
					lpaAppealInvalidReasons: 'test'
				}
			},
			expected: expect.objectContaining({
				appealUnderActSection: 'proposed-use-of-a-development',
				lpaConsiderAppealInvalid: true,
				lpaAppealInvalidReasons: 'test'
			})
		},
		{
			desc: 'Enforcement case (C)',
			input: {
				casedata: {
					caseType: APPEAL_CASE_TYPE.C,
					lpaQuestionnaireSubmittedDate: '2025-10-22',
					siteAccessDetails: ['access1'],
					affectedListedBuildingNumbers: ['LB1'],
					noticeRelatesToBuildingEngineeringMiningOther: true,
					siteAreaSquareMetres: 150,
					changeOfUseRefuseOrWaste: true,
					isSiteOnCrownLand: false
				}
			},
			expected: expect.objectContaining({
				lpaQuestionnaireSubmittedDate: '2025-10-22',
				siteAccessDetails: 'access1',
				listedBuildingDetails: { create: [{ listEntry: 'LB1', affectsListedBuilding: true }] },
				noticeRelatesToBuildingEngineeringMiningOther: true,
				siteAreaSquareMetres: 150,
				changeOfUseRefuseOrWaste: true,
				isSiteOnCrownLand: false
			})
		},
		{
			desc: 'Enforcement listed building case (F)',
			input: {
				casedata: {
					caseType: APPEAL_CASE_TYPE.F,
					lpaQuestionnaireSubmittedDate: '2025-10-22',
					siteAccessDetails: ['access1'],
					affectedListedBuildingNumbers: ['LB1'],
					noticeRelatesToBuildingEngineeringMiningOther: true,
					areaOfAllegedBreachInSquareMetres: 50,
					preserveGrantLoan: true,
					consultHistoricEngland: true
				}
			},
			expected: expect.objectContaining({
				lpaQuestionnaireSubmittedDate: '2025-10-22',
				siteAccessDetails: 'access1',
				listedBuildingDetails: { create: [{ listEntry: 'LB1', affectsListedBuilding: true }] },
				noticeRelatesToBuildingEngineeringMiningOther: true,
				areaOfAllegedBreachInSquareMetres: 50,
				preserveGrantLoan: true,
				historicEnglandConsultation: true
			})
		},
		{
			desc: 'CAS Planning Expedite',
			input: {
				casedata: {
					caseType: APPEAL_CASE_TYPE.ZP,
					lpaQuestionnaireSubmittedDate: '2026-10-22',
					inConservationArea: true,
					isCorrectAppealType: true,
					isGreenBelt: false,
					siteAccessDetails: ['access1'],
					siteSafetyDetails: ['safety1'],
					notificationMethod: ['post'],
					affectedListedBuildingNumbers: ['LB1'],
					designatedSitesNames: ['siteA'],
					hasProtectedSpecies: true,
					isAonbNationalLandscape: true,
					hasStatutoryConsultees: true,
					consultedBodiesDetails: 'details',
					hasEmergingPlan: true,
					lpaProcedurePreference: 'written',
					lpaProcedurePreferenceDetails: 'preference details',
					lpaProcedurePreferenceDuration: 12,
					lpaStatement: 'statement',
					newConditionDetails: 'details',
					reasonForNeighbourVisits: 'visit',
					siteWithinSSSI: true,
					isSiteInAreaOfSpecialControlAdverts: true,
					wasApplicationRefusedDueToHighwayOrTraffic: true,
					didAppellantSubmitCompletePhotosAndPlans: true,
					significantChangesAffectingApplicationLpa: [
						{ value: 'adopted-a-new-local-plan', comment: 'lp' },
						{ value: 'national-policy-change', comment: 'np' },
						{ value: 'court-judgement', comment: 'cj' },
						{ value: 'other', comment: 'o' }
					],
					listOfDocumentsBeforeDecision: 'docs'
				},
				appeal: {
					appellantCase: {
						applicationDate: '2026-10-22'
					}
				}
			},
			expected: expect.objectContaining({
				lpaQuestionnaireSubmittedDate: '2026-10-22',
				siteAccessDetails: 'access1',
				siteSafetyDetails: 'safety1',
				listedBuildingDetails: { create: [{ listEntry: 'LB1', affectsListedBuilding: true }] },
				lpaNotificationMethods: {
					create: [{ lpaNotificationMethod: { connect: { key: 'post' } } }]
				},
				anySignificantChangesLpa: 'Yes',
				anySignificantChangesLpa_otherSignificantChanges: 'o',
				anySignificantChangesLpa_localPlanSignificantChanges: 'lp',
				anySignificantChangesLpa_nationalPolicySignificantChanges: 'np',
				anySignificantChangesLpa_courtJudgementSignificantChanges: 'cj',
				listOfDocumentsBeforeDecision: 'docs',
				inConservationArea: true,
				isCorrectAppealType: true,
				isGreenBelt: false,
				lpaStatement: 'statement',
				newConditionDetails: 'details',
				reasonForNeighbourVisits: 'visit'
			})
		}
	])('mapQuestionnaireIn: $desc', ({ input, expected }) => {
		const result = mapQuestionnaireIn(
			input,
			designatedSites,
			input.appeal?.appellantCase?.applicationDate || null
		);
		expect(result).toMatchObject(expected);
	});

	it('should map caseSubType and environmentalPermitSubtypes in group-c mapCaseAttributes when set', () => {
		const result = mapCaseAttributes({
			appeal: {
				caseSubType: APPEAL_CASE_SUB_TYPE.CONTAMINATED_LAND,
				environmentalPermitSubtypes: APPEAL_ENVIRONMENTAL_PERMIT_SUBTYPES.CLOSURE_NOTICE
			}
		});

		expect(result).toEqual({
			enforcementNoticeReference: null,
			caseSubType: APPEAL_CASE_SUB_TYPE.CONTAMINATED_LAND,
			environmentalPermitSubtypes: APPEAL_ENVIRONMENTAL_PERMIT_SUBTYPES.CLOSURE_NOTICE
		});
	});

	it('should map caseSubType and environmentalPermitSubtypes as null in group-c mapCaseAttributes when not set', () => {
		const result = mapCaseAttributes({
			appeal: {}
		});

		expect(result).toEqual({
			enforcementNoticeReference: null,
			caseSubType: null,
			environmentalPermitSubtypes: null
		});
	});
});
