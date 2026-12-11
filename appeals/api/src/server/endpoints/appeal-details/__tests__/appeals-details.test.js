// @ts-nocheck
import { request } from '#server/app-test.js';
import { mocks } from '#tests/appeals/index.js';
import { savedFolder } from '#tests/documents/mocks.js';
import { azureAdUserId } from '#tests/shared/mocks.js';
import stringTokenReplacement from '#utils/string-token-replacement.js';
import { jest } from '@jest/globals';
import {
	AUDIT_TRAIL_ASSIGNED_CASE_OFFICER,
	AUDIT_TRAIL_ASSIGNED_INSPECTOR,
	AUDIT_TRAIL_UNASSIGNED_INSPECTOR,
	CASE_RELATIONSHIP_LINKED,
	CASE_RELATIONSHIP_RELATED,
	ERROR_CANNOT_BE_EMPTY_STRING,
	ERROR_FAILED_TO_SAVE_DATA,
	ERROR_MUST_BE_CORRECT_UTC_DATE_FORMAT,
	ERROR_MUST_BE_NUMBER,
	ERROR_MUST_BE_STRING,
	ERROR_MUST_BE_UUID,
	ERROR_MUST_NOT_BE_IN_FUTURE,
	ERROR_NOT_FOUND
} from '@pins/appeals/constants/support.js';
import { EventType } from '@pins/event-client';
import {
	APPEAL_CASE_STAGE,
	APPEAL_CASE_STATUS,
	APPEAL_CASE_SUB_TYPE,
	APPEAL_CASE_TYPE,
	APPEAL_DOCUMENT_TYPE,
	APPEAL_ENVIRONMENTAL_PERMIT_SUBTYPES,
	SERVICE_USER_TYPE
} from '@planning-inspectorate/data-model';
jest.mock('#notify/notify-send.js');

const { databaseConnector } = await import('#utils/database-connector.js');
const householdAppeal = mocks.householdAppeal;
const fullPlanningAppeal = mocks.s78Appeal;

const householdAppealDto = {
	neighbouringSites: [],
	agent: {
		serviceUserId: householdAppeal.agent.id,
		firstName: householdAppeal.agent.firstName,
		lastName: householdAppeal.agent.lastName,
		email: householdAppeal.agent.email,
		phoneNumber: householdAppeal.agent.phoneNumber || null,
		organisationName: householdAppeal.agent.organisationName || null
	},
	appellant: {
		serviceUserId: householdAppeal.appellant.id,
		firstName: householdAppeal.appellant.firstName,
		lastName: householdAppeal.appellant.lastName,
		email: householdAppeal.appellant.email,
		phoneNumber: householdAppeal.appellant.phoneNumber || null,
		organisationName: householdAppeal.appellant.organisationName || null
	},
	appealId: householdAppeal.id,
	appealReference: householdAppeal.reference,
	appealSite: {
		addressId: householdAppeal.address.id,
		addressLine1: householdAppeal.address.addressLine1,
		addressLine2: householdAppeal.address.addressLine2,
		town: householdAppeal.address.addressTown,
		postCode: householdAppeal.address.postcode
	},
	appealStatus: householdAppeal.appealStatus[0].status,
	stateList: householdAppeal.stateList,
	completedStateList: [],
	appealType: householdAppeal.appealType.type,
	appealTimetable: {
		appealTimetableId: householdAppeal.appealTimetable.id,
		caseResubmissionDueDate: null,
		lpaQuestionnaireDueDate: householdAppeal.appealTimetable.lpaQuestionnaireDueDate.toISOString()
	},
	assignedTeam: {
		id: 1,
		email: 'temp@email.com',
		name: 'temp'
	},
	appellantCaseId: householdAppeal.appellantCase.id,
	awaitingLinkedAppeal: false,
	caseOfficer: householdAppeal.caseOfficer.azureAdUserId,
	costs: {},
	costsDecision: {
		awaitingAppellantCostsDecision: false,
		awaitingLpaCostsDecision: false
	},
	padsInspector: null,
	internalCorrespondence: {},
	decision: {
		folderId: savedFolder.id,
		path: `${APPEAL_CASE_STAGE.APPEAL_DECISION}/${APPEAL_DOCUMENT_TYPE.CASE_DECISION_LETTER}`
	},
	documentationSummary: {
		appellantCase: {
			dueDate: null,
			status: 'Valid',
			receivedAt: householdAppeal.caseCreatedDate.toISOString()
		},
		lpaQuestionnaire: {
			dueDate: householdAppeal.appealTimetable.lpaQuestionnaireDueDate.toISOString(),
			status: 'received',
			receivedAt: householdAppeal.lpaQuestionnaire.lpaqCreatedDate.toISOString()
		}
	},
	healthAndSafety: {
		appellantCase: {
			details: householdAppeal.appellantCase.siteSafetyDetails,
			hasIssues: householdAppeal.appellantCase.siteSafetyDetails !== null
		},
		lpaQuestionnaire: {
			details: householdAppeal.lpaQuestionnaire.siteSafetyDetails,
			hasIssues: householdAppeal.lpaQuestionnaire.siteSafetyDetails !== null
		}
	},
	inspectorAccess: {
		appellantCase: {
			details: householdAppeal.appellantCase.siteAccessDetails,
			isRequired: householdAppeal.appellantCase.siteAccessDetails !== null
		},
		lpaQuestionnaire: {
			details: householdAppeal.lpaQuestionnaire.siteAccessDetails,
			isRequired: householdAppeal.lpaQuestionnaire.siteAccessDetails !== null
		}
	},
	isParentAppeal: false,
	isS78Expedited: false,
	isChildAppeal: false,
	linkedAppeals: [],
	otherAppeals: [],
	localPlanningDepartment: householdAppeal.lpa.name,
	lpaEmailAddress: householdAppeal.lpa.email,
	lpaQuestionnaireId: householdAppeal.lpaQuestionnaire.id,
	planningApplicationReference: householdAppeal.applicationReference,
	procedureType: 'Written',
	createdAt: householdAppeal.caseCreatedDate.toISOString(),
	startedAt: householdAppeal.caseStartedDate?.toISOString(),
	validAt: householdAppeal.caseValidDate?.toISOString(),
	enforcementNotice: { appellantCase: {}, appealOutcome: {} },
	appealRule6Parties: {},
	appellantCase: {
		applicationDate: '2024-10-16T14:08:50.409Z',
		applicationDecision: 'refused',
		numberOfResidencesNetChange: null,
		screeningOpinionIndicatesEiaRequired: null,
		applicationMadeUnderActSection: null,
		isEnforcementChild: false,
		planningObligation: {
			hasObligation: true,
			status: 'not_started'
		},
		enforcementNotice: null,
		typeOfPlanningApplication: null
	},
	resubmitTypeId: null,
	resubmitType: null,
	caseNotes: [],
	appealStatusHistory: householdAppeal.appealStatus.map((s) => ({
		status: s.status,
		createdAt: s.createdAt.toISOString()
	}))
};

const s78AppealDto = {
	neighbouringSites: [],
	appellant: {
		serviceUserId: fullPlanningAppeal.appellant.id,
		firstName: fullPlanningAppeal.appellant.firstName,
		lastName: fullPlanningAppeal.appellant.lastName,
		email: fullPlanningAppeal.appellant.email,
		phoneNumber: fullPlanningAppeal.appellant.phoneNumber,
		organisationName: fullPlanningAppeal.appellant.organisationName
	},
	appealId: fullPlanningAppeal.id,
	appealReference: fullPlanningAppeal.reference,
	appealSite: {
		addressId: fullPlanningAppeal.address.id,
		addressLine1: fullPlanningAppeal.address.addressLine1,
		town: fullPlanningAppeal.address.addressTown,
		postCode: fullPlanningAppeal.address.postcode
	},
	appealStatus: fullPlanningAppeal.appealStatus[0].status,
	stateList: fullPlanningAppeal.stateList,
	completedStateList: [],
	appealTimetable: {
		appealTimetableId: fullPlanningAppeal.appealTimetable.id,
		caseResubmissionDueDate: null,
		lpaQuestionnaireDueDate:
			fullPlanningAppeal.appealTimetable.lpaQuestionnaireDueDate.toISOString(),
		ipCommentsDueDate: fullPlanningAppeal.appealTimetable.ipCommentsDueDate.toISOString(),
		lpaStatementDueDate: fullPlanningAppeal.appealTimetable.lpaStatementDueDate.toISOString(),
		finalCommentsDueDate: fullPlanningAppeal.appealTimetable.finalCommentsDueDate.toISOString(),
		s106ObligationDueDate: fullPlanningAppeal.appealTimetable.s106ObligationDueDate.toISOString(),
		statementOfCommonGroundDueDate:
			fullPlanningAppeal.appealTimetable.statementOfCommonGroundDueDate.toISOString(),
		planningObligationDueDate:
			fullPlanningAppeal.appealTimetable.planningObligationDueDate.toISOString(),
		proofOfEvidenceAndWitnessesDueDate:
			fullPlanningAppeal.appealTimetable.proofOfEvidenceAndWitnessesDueDate.toISOString(),
		caseManagementConferenceDueDate:
			fullPlanningAppeal.appealTimetable.caseManagementConferenceDueDate.toISOString()
	},
	appealType: fullPlanningAppeal.appealType.type,
	appellantCaseId: fullPlanningAppeal.appellantCase.id,
	assignedTeam: {
		id: 1,
		email: 'temp@email.com',
		name: 'temp'
	},
	awaitingLinkedAppeal: false,
	caseOfficer: fullPlanningAppeal.caseOfficer.azureAdUserId,
	padsInspector: null,
	costs: {},
	costsDecision: {
		awaitingAppellantCostsDecision: false,
		awaitingLpaCostsDecision: false
	},
	decision: {
		folderId: savedFolder.id,
		path: `${APPEAL_CASE_STAGE.APPEAL_DECISION}/${APPEAL_DOCUMENT_TYPE.CASE_DECISION_LETTER}`
	},
	internalCorrespondence: {},
	documentationSummary: {
		appellantCase: {
			dueDate: null,
			status: 'Valid',
			receivedAt: fullPlanningAppeal.caseCreatedDate.toISOString()
		},
		appellantFinalComments: {
			receivedAt: '2024-11-27T15:08:55.704Z',
			representationStatus: 'awaiting_review',
			status: 'received'
		},
		lpaQuestionnaire: {
			dueDate: fullPlanningAppeal.appealTimetable.lpaQuestionnaireDueDate.toISOString(),
			status: 'received',
			receivedAt: fullPlanningAppeal.lpaQuestionnaire.lpaqCreatedDate.toISOString()
		},
		ipComments: {
			status: 'received',
			counts: {
				awaiting_review: 5,
				valid: 4,
				invalid: 1
			},
			isRedacted: false,
			receivedAt: '2024-11-27T15:08:55.670Z'
		},
		lpaFinalComments: {
			receivedAt: '2024-11-27T15:08:55.711Z',
			representationStatus: 'awaiting_review',
			status: 'received'
		},
		lpaStatement: {
			status: 'not_received',
			receivedAt: null,
			representationStatus: null,
			isRedacted: false
		},
		appellantStatement: {
			status: 'not_received',
			receivedAt: null,
			representationStatus: null
		},
		rule6PartyStatements: {},
		appellantProofOfEvidence: {
			status: 'received',
			receivedAt: '2024-11-27T15:08:55.704Z',
			representationStatus: 'awaiting_review'
		},
		lpaProofOfEvidence: {
			status: 'received',
			receivedAt: '2024-11-27T15:08:55.711Z',
			representationStatus: 'awaiting_review'
		},
		rule6PartyProofs: {}
	},
	appealRule6Parties: {},
	healthAndSafety: {
		appellantCase: {
			details: fullPlanningAppeal.appellantCase.siteSafetyDetails,
			hasIssues: fullPlanningAppeal.appellantCase.siteSafetyDetails !== null
		},
		lpaQuestionnaire: {
			details: fullPlanningAppeal.lpaQuestionnaire.siteSafetyDetails,
			hasIssues: fullPlanningAppeal.lpaQuestionnaire.siteSafetyDetails !== null
		}
	},
	inspectorAccess: {
		appellantCase: {
			details: fullPlanningAppeal.appellantCase.siteAccessDetails,
			isRequired: fullPlanningAppeal.appellantCase.siteAccessDetails !== null
		},
		lpaQuestionnaire: {
			details: fullPlanningAppeal.lpaQuestionnaire.siteAccessDetails,
			isRequired: fullPlanningAppeal.lpaQuestionnaire.siteAccessDetails !== null
		}
	},
	isParentAppeal: false,
	isChildAppeal: false,
	isS78Expedited: false,
	linkedAppeals: [],
	otherAppeals: [],
	localPlanningDepartment: fullPlanningAppeal.lpa.name,
	lpaEmailAddress: fullPlanningAppeal.lpa.email,
	lpaQuestionnaireId: fullPlanningAppeal.lpaQuestionnaire.id,
	planningApplicationReference: fullPlanningAppeal.applicationReference,
	procedureType: 'Written',
	createdAt: fullPlanningAppeal.caseCreatedDate.toISOString(),
	startedAt: fullPlanningAppeal.caseStartedDate?.toISOString(),
	validAt: fullPlanningAppeal.caseValidDate?.toISOString(),
	enforcementNotice: { appellantCase: {}, appealOutcome: {} },
	appellantCase: {
		applicationDate: '2024-10-16T14:08:50.409Z',
		applicationDecision: 'refused',
		numberOfResidencesNetChange: null,
		screeningOpinionIndicatesEiaRequired: null,
		applicationMadeUnderActSection: null,
		isEnforcementChild: false,
		planningObligation:
			fullPlanningAppeal.appellantCase.planningObligation !== undefined
				? {
						hasObligation: fullPlanningAppeal.appellantCase.planningObligation,
						status: fullPlanningAppeal.appellantCase.statusPlanningObligation
					}
				: null,
		enforcementNotice: null,
		typeOfPlanningApplication: null
	},
	resubmitTypeId: null,
	resubmitType: null,
	caseNotes: [],
	appealStatusHistory: fullPlanningAppeal.appealStatus.map((s) => ({
		status: s.status,
		createdAt: s.createdAt.toISOString()
	}))
};

const folders = [
	{
		...savedFolder,
		path: `${APPEAL_CASE_STAGE.APPEAL_DECISION}/${APPEAL_DOCUMENT_TYPE.CASE_DECISION_LETTER}`
	}
];

describe('Appeal detail routes', () => {
	beforeEach(() => {
		jest.clearAllMocks();
		process.env.FRONT_OFFICE_URL =
			'https://appeal-planning-decision.service.gov.uk/appeals/1345264';
	});
	afterEach(() => {
		jest.clearAllMocks();
	});
	describe('/appeals/:appealId', () => {
		describe('GET', () => {
			test('requires types when representations are explicitly included', async () => {
				const response = await request
					.get(`/appeals/${householdAppeal.id}?include=representations`)
					.set('azureAdUserId', azureAdUserId);

				expect(response.status).toBe(400);
				expect(response.body).toEqual({
					errors: {
						representationTypes:
							'Including representations requires a non-empty list of valid representation types'
					}
				});
				expect(databaseConnector.appeal.findUnique).not.toHaveBeenCalled();
			});

			test('passes representation types through API to the database', async () => {
				databaseConnector.appeal.findUnique.mockResolvedValue({
					...householdAppeal,
					folders
				});

				const response = await request
					.get(`/appeals/${householdAppeal.id}`)
					.query({ include: 'representations', representationTypes: 'comment,lpa_statement' })
					.set('azureAdUserId', azureAdUserId);

				expect(response.status).toBe(200);
				expect(databaseConnector.appeal.findUnique).toHaveBeenCalledWith({
					where: { id: householdAppeal.id },
					include: {
						appealType: { select: { key: true } },
						representations: {
							where: { representationType: { in: ['comment', 'lpa_statement'] } }
						}
					}
				});
			});

			test('requires a folder selector when folders are explicitly included', async () => {
				const response = await request
					.get(`/appeals/${householdAppeal.id}?include=folders`)
					.set('azureAdUserId', azureAdUserId);

				expect(response.status).toBe(400);
				expect(response.body).toEqual({
					errors: {
						folderSelector:
							'Including folders requires a folder selector with a non-empty stage or path selector'
					}
				});
				expect(databaseConnector.appeal.findUnique).not.toHaveBeenCalled();
			});

			test('passes folder path prefixes through API to the database', async () => {
				databaseConnector.appeal.findUnique.mockResolvedValue({
					...householdAppeal,
					folders: undefined
				});
				databaseConnector.folder.findMany.mockResolvedValueOnce(folders);
				databaseConnector.document.findMany.mockResolvedValueOnce([]);

				const response = await request
					.get(`/appeals/${householdAppeal.id}`)
					.query({ include: 'folders', folderPaths: folders[0].path })
					.set('azureAdUserId', azureAdUserId);

				expect(response.status).toBe(200);
				expect(databaseConnector.folder.findMany).toHaveBeenCalledWith({
					where: {
						caseId: householdAppeal.id,
						OR: [{ path: { startsWith: folders[0].path } }]
					}
				});
				expect(response.body.decision).toEqual(householdAppealDto.decision);
			});

			test('gets a single household appeal', async () => {
				// @ts-ignore
				databaseConnector.appeal.findUnique.mockResolvedValue({
					...mocks.householdAppeal,
					folders
				});

				const response = await request
					.get(`/appeals/${mocks.householdAppeal.id}`)
					.set('azureAdUserId', azureAdUserId);

				expect(response.status).toEqual(200);
				expect(response.body).toEqual(householdAppealDto);
			});

			test('gets a single full planning appeal', async () => {
				// @ts-ignore
				databaseConnector.appeal.findUnique.mockResolvedValue({
					...fullPlanningAppeal,
					folders: [
						{
							...savedFolder,
							path: `${APPEAL_CASE_STAGE.APPEAL_DECISION}/${APPEAL_DOCUMENT_TYPE.CASE_DECISION_LETTER}`
						}
					]
				});

				const response = await request
					.get(`/appeals/${fullPlanningAppeal.id}`)
					.set('azureAdUserId', azureAdUserId);

				expect(response.status).toEqual(200);
				expect(response.body).toEqual(s78AppealDto);
			});

			test('returns an error if appealId is not numeric', async () => {
				const response = await request.get('/appeals/one').set('azureAdUserId', azureAdUserId);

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
					.get('/appeals/3?include=all')
					.set('azureAdUserId', azureAdUserId);

				expect(response.status).toEqual(404);
				expect(response.body).toEqual({
					errors: {
						appealId: ERROR_NOT_FOUND
					}
				});
			});

			test('gets an appeal with a hearing', async () => {
				// @ts-ignore
				databaseConnector.appeal.findUnique.mockResolvedValue({
					...fullPlanningAppeal,
					folders,
					hearing: {
						id: '123',
						hearingStartTime: new Date('2025-05-15T12:00:00.000Z'),
						address: {
							id: '123',
							addressLine1: '123 Main St',
							addressLine2: 'Apt 1',
							addressTown: 'Anytown',
							addressCounty: 'Anycounty',
							postcode: 'AA1 1AA'
						}
					}
				});

				const response = await request
					.get(`/appeals/${fullPlanningAppeal.id}`)
					.set('azureAdUserId', azureAdUserId);

				expect(response.status).toEqual(200);
				expect(response.body).toEqual({
					...s78AppealDto,
					hearing: {
						hearingId: '123',
						hearingStartTime: '2025-05-15T12:00:00.000Z',
						hearingEndTime: '',
						address: {
							addressLine1: '123 Main St',
							addressLine2: 'Apt 1',
							town: 'Anytown',
							county: 'Anycounty',
							postcode: 'AA1 1AA'
						}
					}
				});
			});

			test('gets an appeal with a hearing with no address', async () => {
				// @ts-ignore
				databaseConnector.appeal.findUnique.mockResolvedValue({
					...fullPlanningAppeal,
					folders,
					hearing: {
						id: '123',
						hearingStartTime: new Date('2025-05-15T12:00:00.000Z'),
						address: null
					}
				});

				const response = await request
					.get(`/appeals/${fullPlanningAppeal.id}`)
					.set('azureAdUserId', azureAdUserId);

				expect(response.status).toEqual(200);
				expect(response.body).toEqual({
					...s78AppealDto,
					hearing: {
						hearingId: '123',
						hearingStartTime: '2025-05-15T12:00:00.000Z',
						hearingEndTime: ''
					}
				});
			});

			test('gets an appeal with rule 6 parties', async () => {
				const rule6Party = {
					id: '123',
					appealId: fullPlanningAppeal.id,
					serviceUserId: '234',
					serviceUser: {
						id: '234',
						organisationName: 'Test Organisation',
						email: 'test@example.com'
					}
				};

				// @ts-ignore
				databaseConnector.appeal.findUnique.mockResolvedValue({
					...fullPlanningAppeal,
					folders,
					appealRule6Parties: [rule6Party]
				});

				const response = await request
					.get(`/appeals/${fullPlanningAppeal.id}`)
					.set('azureAdUserId', azureAdUserId);

				expect(response.status).toEqual(200);
				expect(response.body).toEqual({
					...s78AppealDto,
					appealRule6Parties: [rule6Party],
					documentationSummary: {
						...s78AppealDto.documentationSummary,
						rule6PartyStatements: {
							234: {
								isRedacted: false,
								receivedAt: null,
								representationStatus: null,
								status: 'not_received',
								organisationName: 'Test Organisation',
								rule6PartyId: '123'
							}
						},
						rule6PartyProofs: {
							234: {
								isRedacted: false,
								receivedAt: null,
								representationStatus: null,
								status: 'not_received',
								organisationName: 'Test Organisation',
								rule6PartyId: '123'
							}
						}
					}
				});
			});
		});

		describe('PATCH', () => {
			test('updates an appeal', async () => {
				// @ts-ignore
				databaseConnector.appeal.findUnique.mockResolvedValue(householdAppeal);

				const response = await request
					.patch(`/appeals/${householdAppeal.id}`)
					.send({
						startedAt: '2023-05-05T00:00:00.000Z',
						validAt: '2023-05-25T00:00:00.000Z'
					})
					.set('azureAdUserId', azureAdUserId);

				expect(databaseConnector.appeal.update).toHaveBeenCalledWith({
					data: {
						caseStartedDate: '2023-05-05T00:00:00.000Z',
						caseValidDate: '2023-05-25T00:00:00.000Z',
						caseUpdatedDate: expect.any(Date)
					},
					include: {
						appealStatus: true,
						appealType: true,
						hearing: {
							select: {
								id: true
							}
						}
					},
					where: {
						id: householdAppeal.id
					}
				});
				expect(response.status).toEqual(200);
				expect(response.body).toEqual({
					startedAt: '2023-05-05T00:00:00.000Z',
					validAt: '2023-05-25T00:00:00.000Z'
				});
			});

			test('updates the planning application reference', async () => {
				// @ts-ignore
				databaseConnector.appeal.findUnique.mockResolvedValue(householdAppeal);

				const response = await request
					.patch(`/appeals/${householdAppeal.id}`)
					.send({
						planningApplicationReference: '1234/A/567890'
					})
					.set('azureAdUserId', azureAdUserId);

				expect(databaseConnector.appeal.update).toHaveBeenCalledWith({
					data: {
						applicationReference: '1234/A/567890',
						caseUpdatedDate: expect.any(Date)
					},
					include: {
						appealStatus: true,
						appealType: true,
						hearing: {
							select: {
								id: true
							}
						}
					},
					where: {
						id: householdAppeal.id
					}
				});
				expect(response.status).toEqual(200);
				expect(response.body).toEqual({
					planningApplicationReference: '1234/A/567890'
				});
			});

			test('sends a broadcastServiceUser command when an agent is added to a case in validation status', async () => {
				const agentServiceUserId = 999;
				const agent = {
					firstName: 'Jane',
					lastName: 'Doe',
					email: 'jane.doe@example.com',
					phoneNumber: '01234 567 890',
					organisationName: 'Doe Ltd'
				};
				// @ts-ignore
				databaseConnector.appeal.findUnique.mockResolvedValue({
					...householdAppeal,
					currentStatus: APPEAL_CASE_STATUS.VALIDATION,
					appealStatus: [{ status: APPEAL_CASE_STATUS.VALIDATION, valid: true }]
				});
				// @ts-ignore
				databaseConnector.serviceUser.create.mockResolvedValue({ id: agentServiceUserId });

				const response = await request
					.patch(`/appeals/${householdAppeal.id}`)
					.send({ agent })
					.set('azureAdUserId', azureAdUserId);

				expect(response.status).toEqual(200);
				expect(databaseConnector.serviceUser.create).toHaveBeenCalledWith({ data: agent });
				expect(mockBroadcasters.broadcastServiceUser).toHaveBeenCalledTimes(1);
				expect(mockBroadcasters.broadcastServiceUser).toHaveBeenCalledWith(
					agentServiceUserId,
					EventType.Create,
					SERVICE_USER_TYPE.AGENT,
					householdAppeal.reference
				);
			});

			test('updates the appellant', async () => {
				// @ts-ignore
				databaseConnector.appeal.findUnique.mockResolvedValue(householdAppeal);
				// @ts-ignore
				databaseConnector.serviceUser.create.mockResolvedValue({ id: 101 });

				const response = await request
					.patch(`/appeals/${householdAppeal.id}`)
					.send({
						appellant: {
							firstName: 'John',
							lastName: 'Doe',
							email: 'john.doe@example.com'
						}
					})
					.set('azureAdUserId', azureAdUserId);

				expect(databaseConnector.serviceUser.create).toHaveBeenCalledWith({
					data: {
						firstName: 'John',
						lastName: 'Doe',
						email: 'john.doe@example.com'
					}
				});
				expect(databaseConnector.appeal.update).toHaveBeenCalledWith({
					data: {
						appellantId: 101,
						caseUpdatedDate: expect.any(Date)
					},
					include: {
						appealStatus: true,
						appealType: true,
						hearing: {
							select: {
								id: true
							}
						}
					},
					where: {
						id: householdAppeal.id
					}
				});
				expect(response.status).toEqual(200);
			});

			test('assigns a case officer to an appeal', async () => {
				// @ts-ignore
				databaseConnector.appeal.findUnique.mockResolvedValue({
					...householdAppeal,
					caseOfficerId: null,
					caseOfficer: undefined
				});
				// @ts-ignore
				databaseConnector.user.upsert.mockResolvedValue(householdAppeal.caseOfficer);

				const response = await request
					.patch(`/appeals/${householdAppeal.id}`)
					.send({
						caseOfficerId: householdAppeal.caseOfficer.azureAdUserId
					})
					.set('azureAdUserId', azureAdUserId);

				expect(databaseConnector.appeal.update).toHaveBeenCalledTimes(1);

				expect(databaseConnector.appeal.update).toHaveBeenCalledWith({
					data: {
						caseOfficerUserId: householdAppeal.caseOfficer.id,
						caseUpdatedDate: expect.any(Date)
					},
					include: {
						appealStatus: true,
						appealType: true,
						hearing: {
							select: {
								id: true
							}
						}
					},
					where: {
						id: householdAppeal.id
					}
				});

				expect(databaseConnector.appealStatus.create).not.toHaveBeenCalled();

				expect(databaseConnector.auditTrail.create).toHaveBeenCalledWith({
					data: {
						appealId: householdAppeal.id,
						details: stringTokenReplacement(AUDIT_TRAIL_ASSIGNED_CASE_OFFICER, [
							householdAppeal.caseOfficer.azureAdUserId
						]),
						loggedAt: expect.any(Date),
						userId: householdAppeal.caseOfficer.id
					}
				});

				expect(response.status).toEqual(200);
				expect(response.body).toEqual({
					caseOfficerId: householdAppeal.caseOfficer.azureAdUserId
				});
			});

			test('replace a case officer in an appeal', async () => {
				// @ts-ignore
				databaseConnector.appeal.findUnique.mockResolvedValue(householdAppeal);
				// @ts-ignore
				databaseConnector.user.upsert.mockResolvedValue(householdAppeal.caseOfficer);

				const response = await request
					.patch(`/appeals/${householdAppeal.id}`)
					.send({
						caseOfficerId: householdAppeal.caseOfficer.azureAdUserId
					})
					.set('azureAdUserId', azureAdUserId);

				expect(databaseConnector.appeal.update).toHaveBeenCalledTimes(1);

				expect(databaseConnector.appeal.update).toHaveBeenCalledWith({
					data: {
						caseOfficerUserId: householdAppeal.caseOfficer.id,
						caseUpdatedDate: expect.any(Date)
					},
					include: {
						appealStatus: true,
						appealType: true,
						hearing: {
							select: {
								id: true
							}
						}
					},
					where: {
						id: householdAppeal.id
					}
				});
				expect(databaseConnector.appealStatus.create).not.toHaveBeenCalled();
				expect(databaseConnector.auditTrail.create).toHaveBeenCalledWith({
					data: {
						appealId: householdAppeal.id,
						details: stringTokenReplacement(AUDIT_TRAIL_ASSIGNED_CASE_OFFICER, [
							householdAppeal.caseOfficer.azureAdUserId
						]),
						loggedAt: expect.any(Date),
						userId: householdAppeal.caseOfficer.id
					}
				});
				expect(response.status).toEqual(200);
				expect(response.body).toEqual({
					caseOfficerId: householdAppeal.caseOfficer.azureAdUserId
				});
			});

			test('assigns an inspector to an appeal', async () => {
				const inspectorId = '37b537ee-8a4e-42c3-8b97-089ddb8949e7';
				// @ts-ignore
				databaseConnector.appeal.findUnique.mockResolvedValue(householdAppeal);
				// @ts-ignore
				databaseConnector.user.upsert.mockResolvedValue({ id: 10, azureAdUserId: inspectorId });

				const response = await request
					.patch(`/appeals/${householdAppeal.id}`)
					.send({
						inspectorId: inspectorId,
						inspectorName: 'Tom Harry',
						padsInspectorId: null
					})
					.set('azureAdUserId', azureAdUserId);

				expect(databaseConnector.appeal.update).toHaveBeenCalledTimes(1);

				expect(databaseConnector.appeal.update).toHaveBeenCalledWith({
					data: {
						inspectorUserId: 10,
						caseUpdatedDate: expect.any(Date),
						padsInspectorUserId: null
					},
					where: {
						id: householdAppeal.id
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
				expect(databaseConnector.auditTrail.create).toHaveBeenCalledTimes(1);
				expect(mockNotifySend).not.toHaveBeenCalled();

				expect(databaseConnector.appeal.update).toHaveBeenCalledTimes(1);
				expect(databaseConnector.auditTrail.create).toHaveBeenCalledWith({
					data: {
						appealId: householdAppeal.id,
						details: stringTokenReplacement(AUDIT_TRAIL_ASSIGNED_INSPECTOR, [inspectorId]),
						loggedAt: expect.any(Date),
						userId: 10
					}
				});
				expect(mockBroadcasters.broadcastAppeal).toHaveBeenCalledTimes(1);
				expect(response.status).toEqual(200);
				expect(response.body).toEqual({
					inspectorId,
					padsInspectorId: null
				});
			});

			test('unassigns an inspector from an appeal', async () => {
				const inspector = azureAdUserId;
				// @ts-ignore
				databaseConnector.appeal.findUnique.mockResolvedValue({
					...householdAppeal,
					inspector: { azureAdUserId: inspector }
				});
				databaseConnector.user.upsert.mockResolvedValue({ id: 10, azureAdUserId: inspector });

				// @ts-ignore
				const response = await request
					.patch(`/appeals/${householdAppeal.id}`)
					.send({
						inspectorId: null,
						inspectorName: null,
						padsInspectorId: null,
						prevUserName: 'Tom Harry'
					})
					.set('azureAdUserId', azureAdUserId);

				expect(databaseConnector.appeal.update).toHaveBeenCalledTimes(1);
				expect(databaseConnector.appeal.update).toHaveBeenCalledWith({
					data: {
						inspectorUserId: null,
						caseUpdatedDate: expect.any(Date),
						padsInspectorUserId: null
					},
					where: {
						id: householdAppeal.id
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
				expect(databaseConnector.auditTrail.create).toHaveBeenCalledTimes(1);
				expect(mockNotifySend).not.toHaveBeenCalled();

				expect(databaseConnector.appeal.update).toHaveBeenCalledTimes(1);
				expect(databaseConnector.auditTrail.create).toHaveBeenCalledWith({
					data: {
						appealId: householdAppeal.id,
						details: stringTokenReplacement(AUDIT_TRAIL_UNASSIGNED_INSPECTOR, [inspector]),
						loggedAt: expect.any(Date),
						userId: 10
					}
				});
				expect(mockBroadcasters.broadcastAppeal).toHaveBeenCalledTimes(1);
				expect(response.status).toEqual(200);
				expect(response.body).toEqual({
					inspectorId: null,
					padsInspectorId: null
				});
			});

			test('assigns a PADS inspector to an appeal', async () => {
				const padsInspectorId = '123345';
				// @ts-ignore
				databaseConnector.appeal.findUnique.mockResolvedValue(householdAppeal);
				// @ts-ignore
				const response = await request
					.patch(`/appeals/${householdAppeal.id}`)
					.send({
						inspectorId: null,
						inspectorName: 'Tom Harry',
						padsInspectorId: padsInspectorId
					})
					.set('azureAdUserId', azureAdUserId);

				expect(databaseConnector.appeal.update).toHaveBeenCalledTimes(1);

				expect(databaseConnector.appeal.update).toHaveBeenCalledWith({
					data: {
						inspectorUserId: null,
						caseUpdatedDate: expect.any(Date),
						padsInspectorUserId: padsInspectorId
					},
					where: {
						id: householdAppeal.id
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
				expect(databaseConnector.auditTrail.create).toHaveBeenCalledTimes(1);
				expect(mockNotifySend).not.toHaveBeenCalled();

				expect(databaseConnector.appeal.update).toHaveBeenCalledTimes(1);
				expect(databaseConnector.auditTrail.create).toHaveBeenCalledWith({
					data: {
						appealId: householdAppeal.id,
						details: stringTokenReplacement(AUDIT_TRAIL_ASSIGNED_INSPECTOR, [padsInspectorId]),
						loggedAt: expect.any(Date),
						userId: 10
					}
				});
				expect(mockBroadcasters.broadcastAppeal).toHaveBeenCalledTimes(1);
				expect(response.status).toEqual(200);
				expect(response.body).toEqual({
					padsInspectorId,
					inspectorId: null
				});
			});

			test('unassigns a PADS inspector from an appeal', async () => {
				const padsInspector = azureAdUserId;
				// @ts-ignore
				databaseConnector.appeal.findUnique.mockResolvedValue({
					...householdAppeal,
					padsInspector: { azureAdUserId: padsInspector }
				});

				// @ts-ignore
				const response = await request
					.patch(`/appeals/${householdAppeal.id}`)
					.send({
						inspectorId: null,
						inspectorName: null,
						padsInspectorId: null,
						prevUserName: 'Tom Harry'
					})
					.set('azureAdUserId', azureAdUserId);

				expect(databaseConnector.appeal.update).toHaveBeenCalledTimes(1);
				expect(databaseConnector.appeal.update).toHaveBeenCalledWith({
					data: {
						inspectorUserId: null,
						caseUpdatedDate: expect.any(Date),
						padsInspectorUserId: null
					},
					where: {
						id: householdAppeal.id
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

				expect(mockNotifySend).not.toHaveBeenCalled();

				expect(databaseConnector.appeal.update).toHaveBeenCalledTimes(1);
				expect(mockBroadcasters.broadcastAppeal).toHaveBeenCalledTimes(1);
				expect(response.status).toEqual(200);
				expect(response.body).toEqual({
					inspectorId: null,
					padsInspectorId: null
				});
			});

			test('assigns a case officer to linked appeals', async () => {
				const leadAppeal = structuredClone(householdAppeal);
				leadAppeal.childAppeals = [
					{ child: { id: 10 }, childId: 10, type: CASE_RELATIONSHIP_LINKED },
					{ child: { id: 20 }, childId: 20, type: CASE_RELATIONSHIP_RELATED },
					{ child: { id: 30 }, childId: 30, type: CASE_RELATIONSHIP_LINKED }
				];
				// @ts-ignore
				databaseConnector.appeal.findUnique.mockResolvedValue({
					...leadAppeal,
					caseOfficerId: null,
					caseOfficer: undefined
				});
				// @ts-ignore
				databaseConnector.user.upsert.mockResolvedValue(leadAppeal.caseOfficer);
				const response = await request
					.patch(`/appeals/${leadAppeal.id}`)
					.send({
						caseOfficerId: leadAppeal.caseOfficer.azureAdUserId
					})
					.set('azureAdUserId', azureAdUserId);
				expect(databaseConnector.appeal.update).toHaveBeenCalledTimes(3);
				expect(databaseConnector.appeal.update).toHaveBeenNthCalledWith(1, {
					data: {
						caseOfficerUserId: leadAppeal.caseOfficer.id,
						caseUpdatedDate: expect.any(Date)
					},
					include: {
						appealStatus: true,
						appealType: true,
						hearing: {
							select: {
								id: true
							}
						}
					},
					where: {
						id: leadAppeal.id
					}
				});
				expect(databaseConnector.appeal.update).toHaveBeenNthCalledWith(2, {
					data: {
						caseOfficerUserId: leadAppeal.caseOfficer.id,
						caseUpdatedDate: expect.any(Date)
					},
					include: {
						appealStatus: true,
						appealType: true,
						hearing: {
							select: {
								id: true
							}
						}
					},
					where: {
						id: leadAppeal.childAppeals[0].childId
					}
				});
				expect(databaseConnector.appeal.update).toHaveBeenNthCalledWith(3, {
					data: {
						caseOfficerUserId: leadAppeal.caseOfficer.id,
						caseUpdatedDate: expect.any(Date)
					},
					include: {
						appealStatus: true,
						appealType: true,
						hearing: {
							select: {
								id: true
							}
						}
					},
					where: {
						id: leadAppeal.childAppeals[2].childId
					}
				});

				expect(databaseConnector.appealStatus.create).not.toHaveBeenCalled();

				expect(databaseConnector.auditTrail.create).toHaveBeenCalledTimes(3);
				expect(databaseConnector.auditTrail.create).toHaveBeenNthCalledWith(1, {
					data: {
						appealId: leadAppeal.id,
						details: stringTokenReplacement(AUDIT_TRAIL_ASSIGNED_CASE_OFFICER, [
							leadAppeal.caseOfficer.azureAdUserId
						]),
						loggedAt: expect.any(Date),
						userId: leadAppeal.caseOfficer.id
					}
				});
				expect(databaseConnector.auditTrail.create).toHaveBeenNthCalledWith(2, {
					data: {
						appealId: leadAppeal.childAppeals[0].childId,
						details: stringTokenReplacement(AUDIT_TRAIL_ASSIGNED_CASE_OFFICER, [
							leadAppeal.caseOfficer.azureAdUserId
						]),
						loggedAt: expect.any(Date),
						userId: leadAppeal.caseOfficer.id
					}
				});
				expect(databaseConnector.auditTrail.create).toHaveBeenNthCalledWith(3, {
					data: {
						appealId: leadAppeal.childAppeals[2].childId,
						details: stringTokenReplacement(AUDIT_TRAIL_ASSIGNED_CASE_OFFICER, [
							leadAppeal.caseOfficer.azureAdUserId
						]),
						loggedAt: expect.any(Date),
						userId: leadAppeal.caseOfficer.id
					}
				});
				expect(mockBroadcasters.broadcastAppeal).toHaveBeenCalledTimes(3);

				expect(response.status).toEqual(200);
				expect(response.body).toEqual({
					caseOfficerId: leadAppeal.caseOfficer.azureAdUserId
				});
			});

			test('replace a case officer to linked appeals', async () => {
				const leadAppeal = structuredClone(householdAppeal);
				leadAppeal.childAppeals = [
					{ child: { id: 10 }, childId: 10, type: CASE_RELATIONSHIP_LINKED },
					{ child: { id: 20 }, childId: 20, type: CASE_RELATIONSHIP_RELATED },
					{ child: { id: 30 }, childId: 30, type: CASE_RELATIONSHIP_LINKED }
				];
				// @ts-ignore
				databaseConnector.appeal.findUnique.mockResolvedValue(leadAppeal);
				// @ts-ignore
				databaseConnector.user.upsert.mockResolvedValue(leadAppeal.caseOfficer);

				const response = await request
					.patch(`/appeals/${leadAppeal.id}`)
					.send({
						caseOfficerId: leadAppeal.caseOfficer.azureAdUserId
					})
					.set('azureAdUserId', azureAdUserId);

				expect(databaseConnector.appeal.update).toHaveBeenCalledTimes(3);
				expect(databaseConnector.appeal.update).toHaveBeenNthCalledWith(1, {
					data: {
						caseOfficerUserId: 1,
						caseUpdatedDate: expect.any(Date)
					},
					where: {
						id: leadAppeal.id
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
				expect(databaseConnector.appeal.update).toHaveBeenNthCalledWith(2, {
					data: {
						caseOfficerUserId: 1,
						caseUpdatedDate: expect.any(Date)
					},
					where: {
						id: leadAppeal.childAppeals[0].childId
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
				expect(databaseConnector.appeal.update).toHaveBeenNthCalledWith(3, {
					data: {
						caseOfficerUserId: 1,
						caseUpdatedDate: expect.any(Date)
					},
					where: {
						id: leadAppeal.childAppeals[2].childId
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

				expect(databaseConnector.appealStatus.create).not.toHaveBeenCalled();

				expect(databaseConnector.auditTrail.create).toHaveBeenCalledTimes(3);
				expect(databaseConnector.auditTrail.create).toHaveBeenNthCalledWith(1, {
					data: {
						appealId: leadAppeal.id,
						details: stringTokenReplacement(AUDIT_TRAIL_ASSIGNED_CASE_OFFICER, [
							leadAppeal.caseOfficer.azureAdUserId
						]),
						loggedAt: expect.any(Date),
						userId: leadAppeal.caseOfficer.id
					}
				});
				expect(databaseConnector.auditTrail.create).toHaveBeenNthCalledWith(2, {
					data: {
						appealId: leadAppeal.childAppeals[0].childId,
						details: stringTokenReplacement(AUDIT_TRAIL_ASSIGNED_CASE_OFFICER, [
							leadAppeal.caseOfficer.azureAdUserId
						]),
						loggedAt: expect.any(Date),
						userId: leadAppeal.caseOfficer.id
					}
				});
				expect(databaseConnector.auditTrail.create).toHaveBeenNthCalledWith(3, {
					data: {
						appealId: leadAppeal.childAppeals[2].childId,
						details: stringTokenReplacement(AUDIT_TRAIL_ASSIGNED_CASE_OFFICER, [
							leadAppeal.caseOfficer.azureAdUserId
						]),
						loggedAt: expect.any(Date),
						userId: leadAppeal.caseOfficer.id
					}
				});
				expect(mockBroadcasters.broadcastAppeal).toHaveBeenCalledTimes(3);
				expect(response.status).toEqual(200);
				expect(response.body).toEqual({
					caseOfficerId: leadAppeal.caseOfficer.azureAdUserId
				});
			});

			test('assigns an inspector to linked appeals', async () => {
				const leadAppeal = structuredClone(householdAppeal);
				leadAppeal.childAppeals = [
					{ child: { id: 10 }, childId: 10, type: CASE_RELATIONSHIP_LINKED },
					{ child: { id: 20 }, childId: 20, type: CASE_RELATIONSHIP_RELATED },
					{ child: { id: 30 }, childId: 30, type: CASE_RELATIONSHIP_LINKED }
				];
				const inspector = '37b537ee-8a4e-42c3-8b97-089ddb8949e7';
				// @ts-ignore
				databaseConnector.appeal.findUnique.mockResolvedValue(leadAppeal);
				// @ts-ignore
				databaseConnector.user.upsert.mockResolvedValue({ id: 10, azureAdUserId: inspector });

				const response = await request
					.patch(`/appeals/${leadAppeal.id}`)
					.send({
						inspectorId: inspector
					})
					.set('azureAdUserId', azureAdUserId);

				expect(databaseConnector.appeal.update).toHaveBeenCalledTimes(3);
				expect(databaseConnector.appeal.update).toHaveBeenNthCalledWith(1, {
					data: {
						inspectorUserId: 10,
						caseUpdatedDate: expect.any(Date),
						padsInspectorUserId: null
					},
					where: {
						id: leadAppeal.id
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
				expect(databaseConnector.appeal.update).toHaveBeenNthCalledWith(2, {
					data: {
						inspectorUserId: 10,
						caseUpdatedDate: expect.any(Date),
						padsInspectorUserId: null
					},
					where: {
						id: leadAppeal.childAppeals[0].childId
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
				expect(databaseConnector.appeal.update).toHaveBeenNthCalledWith(3, {
					data: {
						inspectorUserId: 10,
						caseUpdatedDate: expect.any(Date),
						padsInspectorUserId: null
					},
					where: {
						id: leadAppeal.childAppeals[2].childId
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

				expect(databaseConnector.auditTrail.create).toHaveBeenCalledTimes(3);
				expect(databaseConnector.auditTrail.create).toHaveBeenNthCalledWith(1, {
					data: {
						appealId: leadAppeal.id,
						details: stringTokenReplacement(AUDIT_TRAIL_ASSIGNED_INSPECTOR, [inspector]),
						loggedAt: expect.any(Date),
						userId: 10
					}
				});
				expect(databaseConnector.auditTrail.create).toHaveBeenNthCalledWith(2, {
					data: {
						appealId: leadAppeal.childAppeals[0].childId,
						details: stringTokenReplacement(AUDIT_TRAIL_ASSIGNED_INSPECTOR, [inspector]),
						loggedAt: expect.any(Date),
						userId: 10
					}
				});
				expect(databaseConnector.auditTrail.create).toHaveBeenNthCalledWith(3, {
					data: {
						appealId: leadAppeal.childAppeals[2].childId,
						details: stringTokenReplacement(AUDIT_TRAIL_ASSIGNED_INSPECTOR, [inspector]),
						loggedAt: expect.any(Date),
						userId: 10
					}
				});
				expect(mockBroadcasters.broadcastAppeal).toHaveBeenCalledTimes(3);

				expect(response.status).toEqual(200);
				expect(response.body).toEqual({
					inspectorId: inspector
				});
			});

			test('returns an error if startedAt is not in the correct format', async () => {
				const response = await request
					.patch(`/appeals/${householdAppeal.id}`)
					.send({
						startedAt: '05/05/2023'
					})
					.set('azureAdUserId', azureAdUserId);

				expect(response.status).toEqual(400);
				expect(response.body).toEqual({
					errors: {
						startedAt: ERROR_MUST_BE_CORRECT_UTC_DATE_FORMAT
					}
				});
			});

			test('returns an error if startedAt does not contain leading zeros', async () => {
				const response = await request
					.patch(`/appeals/${householdAppeal.id}`)
					.send({
						startedAt: '2023-5-5'
					})
					.set('azureAdUserId', azureAdUserId);

				expect(response.status).toEqual(400);
				expect(response.body).toEqual({
					errors: {
						startedAt: ERROR_MUST_BE_CORRECT_UTC_DATE_FORMAT
					}
				});
			});

			test('returns an error if startedAt is not a valid date', async () => {
				const response = await request
					.patch(`/appeals/${householdAppeal.id}`)
					.send({
						startedAt: '2023-02-30'
					})
					.set('azureAdUserId', azureAdUserId);

				expect(response.status).toEqual(400);
				expect(response.body).toEqual({
					errors: {
						startedAt: ERROR_MUST_BE_CORRECT_UTC_DATE_FORMAT
					}
				});
			});

			test('returns an error if validAt is not in the correct format', async () => {
				const response = await request
					.patch(`/appeals/${householdAppeal.id}`)
					.send({
						validAt: '05/05/2023'
					})
					.set('azureAdUserId', azureAdUserId);

				expect(response.status).toEqual(400);
				expect(response.body).toEqual({
					errors: {
						validAt: ERROR_MUST_BE_CORRECT_UTC_DATE_FORMAT
					}
				});
			});

			test('returns an error if validAt does not contain leading zeros', async () => {
				const response = await request
					.patch(`/appeals/${householdAppeal.id}`)
					.send({
						validAt: '2023-5-5'
					})
					.set('azureAdUserId', azureAdUserId);

				expect(response.status).toEqual(400);
				expect(response.body).toEqual({
					errors: {
						validAt: ERROR_MUST_BE_CORRECT_UTC_DATE_FORMAT
					}
				});
			});

			test('returns an error if validAt is not a valid date', async () => {
				const response = await request
					.patch(`/appeals/${householdAppeal.id}`)
					.send({
						validAt: '2023-02-30'
					})
					.set('azureAdUserId', azureAdUserId);

				expect(response.status).toEqual(400);
				expect(response.body).toEqual({
					errors: {
						validAt: ERROR_MUST_BE_CORRECT_UTC_DATE_FORMAT
					}
				});
			});

			test('returns an error if validAt is in the future', async () => {
				const response = await request
					.patch(`/appeals/${householdAppeal.id}`)
					.send({
						validAt: '3000-02-02T00:00:00.000Z'
					})
					.set('azureAdUserId', azureAdUserId);

				expect(response.status).toEqual(400);
				expect(response.body).toEqual({
					errors: {
						validAt: ERROR_MUST_NOT_BE_IN_FUTURE
					}
				});
			});

			test('returns an error if caseOfficer is not a valid uuid', async () => {
				const response = await request
					.patch(`/appeals/${householdAppeal.id}`)
					.send({
						caseOfficerId: '1'
					})
					.set('azureAdUserId', azureAdUserId);

				expect(response.status).toEqual(400);
				expect(response.body).toEqual({
					errors: {
						caseOfficerId: ERROR_MUST_BE_UUID
					}
				});
			});

			test('returns an error if inspector is not a valid uuid', async () => {
				const response = await request
					.patch(`/appeals/${householdAppeal.id}`)
					.send({
						inspectorId: '1'
					})
					.set('azureAdUserId', azureAdUserId);

				expect(response.status).toEqual(400);
				expect(response.body).toEqual({
					errors: {
						inspectorId: ERROR_MUST_BE_UUID
					}
				});
			});

			test('returns an error if given an incorrect field name', async () => {
				// @ts-ignore
				databaseConnector.appeal.findUnique.mockResolvedValue(householdAppeal);

				// @ts-ignore
				databaseConnector.appeal.update.mockImplementationOnce(() => {
					throw new Error(ERROR_FAILED_TO_SAVE_DATA);
				});

				const response = await request
					.patch(`/appeals/${householdAppeal.id}`)
					.send({
						startedAtDate: '2023-02-10'
					})
					.set('azureAdUserId', azureAdUserId);

				expect(response.status).toEqual(500);
				expect(response.body).toEqual({
					errors: {
						body: ERROR_FAILED_TO_SAVE_DATA
					}
				});
			});

			test('returns an error if the planning application reference is not a string', async () => {
				const response = await request
					.patch(`/appeals/${householdAppeal.id}`)
					.send({
						planningApplicationReference: 123
					})
					.set('azureAdUserId', azureAdUserId);

				expect(response.status).toEqual(400);
				expect(response.body).toEqual({
					errors: {
						planningApplicationReference: ERROR_MUST_BE_STRING
					}
				});
			});

			test('returns an error if the planning application reference is empty', async () => {
				const response = await request
					.patch(`/appeals/${householdAppeal.id}`)
					.send({
						planningApplicationReference: ''
					})
					.set('azureAdUserId', azureAdUserId);

				expect(response.status).toEqual(400);
				expect(response.body).toEqual({
					errors: {
						planningApplicationReference: ERROR_CANNOT_BE_EMPTY_STRING
					}
				});
			});

			test('returns an error if the planning application reference null', async () => {
				const response = await request
					.patch(`/appeals/${householdAppeal.id}`)
					.send({
						planningApplicationReference: null
					})
					.set('azureAdUserId', azureAdUserId);

				expect(response.status).toEqual(400);
				expect(response.body).toEqual({
					errors: {
						planningApplicationReference: ERROR_MUST_BE_STRING
					}
				});
			});

			test('does not throw an error if given an empty body', async () => {
				// @ts-ignore
				databaseConnector.appeal.update.mockResolvedValue(true);

				const response = await request
					.patch(`/appeals/${householdAppeal.id}`)
					.send({})
					.set('azureAdUserId', azureAdUserId);

				expect(response.status).toEqual(200);
				expect(response.body).toEqual({});
			});

			test('updates caseSubType and creates audit trail entry for an environmental appeal', async () => {
				const envAppeal = {
					...householdAppeal,
					appealType: {
						...householdAppeal.appealType,
						key: APPEAL_CASE_TYPE.ENV
					}
				};
				databaseConnector.appeal.findUnique.mockResolvedValue(envAppeal);
				// @ts-ignore
				databaseConnector.appeal.update.mockResolvedValue(true);

				const response = await request
					.patch(`/appeals/${envAppeal.id}`)
					.send({
						caseSubType: APPEAL_CASE_SUB_TYPE.MARINE_LICENSING
					})
					.set('azureAdUserId', azureAdUserId);

				expect(response.status).toEqual(200);
				expect(response.body).toEqual({
					caseSubType: APPEAL_CASE_SUB_TYPE.MARINE_LICENSING
				});
				expect(databaseConnector.appeal.update).toHaveBeenCalledWith(
					expect.objectContaining({
						where: { id: envAppeal.id },
						data: expect.objectContaining({
							caseSubType: APPEAL_CASE_SUB_TYPE.MARINE_LICENSING
						})
					})
				);
				expect(databaseConnector.auditTrail.create).toHaveBeenCalledWith(
					expect.objectContaining({
						data: expect.objectContaining({
							appealId: envAppeal.id,
							details: 'Environmental appeal type updated to Marine licensing'
						})
					})
				);
			});

			test('returns 400 when caseSubType is invalid for an environmental appeal', async () => {
				const envAppeal = {
					...householdAppeal,
					appealType: {
						...householdAppeal.appealType,
						key: APPEAL_CASE_TYPE.ENV
					}
				};
				databaseConnector.appeal.findUnique.mockResolvedValue(envAppeal);

				const response = await request
					.patch(`/appeals/${envAppeal.id}`)
					.send({
						caseSubType: APPEAL_CASE_SUB_TYPE.AFFORDABLE_HOUSING
					})
					.set('azureAdUserId', azureAdUserId);

				expect(response.status).toEqual(400);
				expect(response.body).toEqual({
					errors: {
						caseSubType: 'Must be a valid environmental appeal type'
					}
				});
			});

			test('returns 400 when caseSubType is provided for a non-environmental appeal', async () => {
				databaseConnector.appeal.findUnique.mockResolvedValue(householdAppeal);

				const response = await request
					.patch(`/appeals/${householdAppeal.id}`)
					.send({
						caseSubType: APPEAL_CASE_SUB_TYPE.MARINE_LICENSING
					})
					.set('azureAdUserId', azureAdUserId);

				expect(response.status).toEqual(400);
				expect(response.body).toEqual({
					errors: {
						caseSubType: 'caseSubType can only be set for environmental appeals'
					}
				});
				expect(databaseConnector.appeal.update).not.toHaveBeenCalled();
			});

			test('updates environmentalPermitSubtypes and creates audit trail entry', async () => {
				// @ts-ignore
				databaseConnector.appeal.update.mockResolvedValue(true);

				const response = await request
					.patch(`/appeals/${householdAppeal.id}`)
					.send({
						environmentalPermitSubtypes: APPEAL_ENVIRONMENTAL_PERMIT_SUBTYPES.CLOSURE_NOTICE
					})
					.set('azureAdUserId', azureAdUserId);

				expect(response.status).toEqual(200);
				expect(response.body).toEqual({
					environmentalPermitSubtypes: APPEAL_ENVIRONMENTAL_PERMIT_SUBTYPES.CLOSURE_NOTICE
				});
				expect(databaseConnector.appeal.update).toHaveBeenCalledWith(
					expect.objectContaining({
						where: { id: householdAppeal.id },
						data: expect.objectContaining({
							environmentalPermitSubtypes: APPEAL_ENVIRONMENTAL_PERMIT_SUBTYPES.CLOSURE_NOTICE
						})
					})
				);
				expect(databaseConnector.auditTrail.create).toHaveBeenCalledWith(
					expect.objectContaining({
						data: expect.objectContaining({
							appealId: householdAppeal.id,
							details: 'Environmental permitting type updated to Closure notice'
						})
					})
				);
			});

			test('returns 400 when environmentalPermitSubtypes is invalid', async () => {
				const response = await request
					.patch(`/appeals/${householdAppeal.id}`)
					.send({
						environmentalPermitSubtypes: 'invalid_permit_type'
					})
					.set('azureAdUserId', azureAdUserId);

				expect(response.status).toEqual(400);
				expect(response.body.errors.environmentalPermitSubtypes).toBeDefined();
			});

			test('updates createdAt on a generic appeal and logs audit trail', async () => {
				const genericAppeal = {
					...householdAppeal,
					appealType: {
						...householdAppeal.appealType,
						key: APPEAL_CASE_TYPE.TPO
					}
				};
				databaseConnector.appeal.findUnique.mockResolvedValueOnce(genericAppeal);
				const updatedCreatedAt = '2025-05-10T00:00:00.000Z';

				const response = await request
					.patch(`/appeals/${genericAppeal.id}`)
					.send({
						createdAt: updatedCreatedAt
					})
					.set('azureAdUserId', azureAdUserId);

				expect(response.status).toEqual(200);
				expect(response.body).toEqual({
					createdAt: updatedCreatedAt
				});
				expect(databaseConnector.appeal.update).toHaveBeenCalledWith(
					expect.objectContaining({
						where: { id: genericAppeal.id },
						data: expect.objectContaining({
							caseCreatedDate: updatedCreatedAt
						})
					})
				);
				expect(databaseConnector.auditTrail.create).toHaveBeenCalledWith(
					expect.objectContaining({
						data: expect.objectContaining({
							appealId: genericAppeal.id,
							details: 'Appeal submitted date updated'
						})
					})
				);
				expect(mockBroadcasters.broadcastAppeal).toHaveBeenCalledWith(genericAppeal.id);
			});

			test('returns 400 when createdAt is provided for a non-generic appeal', async () => {
				const response = await request
					.patch(`/appeals/${householdAppeal.id}`)
					.send({
						createdAt: '2025-05-10T00:00:00.000Z'
					})
					.set('azureAdUserId', azureAdUserId);

				expect(response.status).toEqual(400);
				expect(response.body.errors.createdAt).toBe(
					'createdAt can only be updated for generic appeals'
				);
			});

			test('returns 400 when createdAt is in the future', async () => {
				const response = await request
					.patch(`/appeals/${householdAppeal.id}`)
					.send({
						createdAt: '2099-01-01T00:00:00.000Z'
					})
					.set('azureAdUserId', azureAdUserId);

				expect(response.status).toEqual(400);
				expect(response.body.errors.createdAt).toBeDefined();
			});

			test('returns 400 when createdAt is not a valid ISO date', async () => {
				const response = await request
					.patch(`/appeals/${householdAppeal.id}`)
					.send({
						createdAt: 'not-a-date'
					})
					.set('azureAdUserId', azureAdUserId);

				expect(response.status).toEqual(400);
				expect(response.body.errors.createdAt).toBeDefined();
			});
		});
	});

	describe('/appeals/:appealId/exists', () => {
		describe('GET', () => {
			test('checks an appeal exists', async () => {
				databaseConnector.appeal.findUnique.mockResolvedValue({
					...mocks.householdAppeal,
					folders
				});

				const response = await request
					.get(`/appeals/${mocks.householdAppeal.id}/exists`)
					.set('azureAdUserId', azureAdUserId);

				expect(response.status).toEqual(200);
				expect(response.body).toEqual({
					id: mocks.householdAppeal.id,
					appealId: mocks.householdAppeal.id,
					appealReference: mocks.householdAppeal.reference
				});
			});

			test('returns an error if appealId is not numeric', async () => {
				const response = await request
					.get('/appeals/one/exists')
					.set('azureAdUserId', azureAdUserId);

				expect(response.status).toEqual(400);
				expect(response.body).toEqual({
					errors: {
						appealId: ERROR_MUST_BE_NUMBER
					}
				});
			});

			test('returns an error if appealId is not found', async () => {
				databaseConnector.appeal.findUnique.mockResolvedValue(null);

				const response = await request.get('/appeals/3/exists').set('azureAdUserId', azureAdUserId);

				expect(response.status).toEqual(404);
				expect(response.body).toEqual({
					errors: {
						appealId: ERROR_NOT_FOUND
					}
				});
			});
		});
	});
});

describe('appeals/case-reference/:caseReference', () => {
	beforeAll(() => {
		jest.clearAllMocks();
	});
	afterEach(() => {
		jest.clearAllMocks();
	});
	describe('GET', () => {
		test('gets a single household appeal', async () => {
			// @ts-ignore
			databaseConnector.appeal.findUnique.mockResolvedValue({
				...mocks.householdAppeal,
				folders: [
					{
						...savedFolder,
						path: `${APPEAL_CASE_STAGE.APPEAL_DECISION}/${APPEAL_DOCUMENT_TYPE.CASE_DECISION_LETTER}`
					}
				]
			});
			const response = await request
				.get(`/appeals/case-reference/${mocks.householdAppeal.id}`)
				.set('azureAdUserId', azureAdUserId);

			expect(response.status).toEqual(200);
			expect(response.body).toEqual(householdAppealDto);
		});

		test('gets a single full planning appeal', async () => {
			// @ts-ignore
			databaseConnector.appeal.findUnique.mockResolvedValue({
				...fullPlanningAppeal,
				folders: [
					{
						...savedFolder,
						path: `${APPEAL_CASE_STAGE.APPEAL_DECISION}/${APPEAL_DOCUMENT_TYPE.CASE_DECISION_LETTER}`
					}
				]
			});

			const response = await request
				.get(`/appeals/case-reference/${mocks.s78Appeal.reference}`)
				.set('azureAdUserId', azureAdUserId);

			expect(response.status).toEqual(200);
			expect(response.body).toEqual(s78AppealDto);
		});

		test('returns an error if a caseReference is not found', async () => {
			// @ts-ignore
			databaseConnector.appeal.findUnique.mockResolvedValue(null);

			const response = await request
				.get('/appeals/case-reference/5')
				.set('azureAdUserId', azureAdUserId);

			expect(response.status).toEqual(404);
			expect(response.body).toEqual({
				errors: {
					caseReference: ERROR_NOT_FOUND
				}
			});
		});
	});
});
