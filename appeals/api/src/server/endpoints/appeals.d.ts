import { ServiceUser } from '#server/openapi-types';
import {
	Address,
	AppealTimetable,
	ContactAddress,
	CostsDecision,
	DocumentationSummary,
	DocumentationSummaryEntry
} from '@pins/appeals';
import { Schema } from 'index';
import { AppealGround, Ground } from '../../database/schema';

declare global {
	namespace Express {
		interface Request {
			appeal: Schema.Appeal;
			appealTypes: Schema.AppealType[];
			designatedSites: Schema.DesignatedSite[];
			document: Schema.Document;
			notifyClient: NotifyClient;
			visitType: SiteVisitType;
			ground: Ground;
			validationOutcome: ValidationOutcome;
			documentRedactionStatusIds: number[];
			address: Schema.Address;
		}
	}
}

interface NotifyClient {
	sendEmail: (
		template: NotifyTemplate,
		recipientEmail?: string,
		personalisation: { [key: string]: string | string[] }
	) => void;
}

interface NotifyTemplate {
	id: string;
}

interface StateStub {
	key: string;
	completed: boolean;
}

interface SingleAppealDetailsResponse {
	allocationDetails: AppealAllocation | null;
	appealId: number;
	appealReference: string;
	appealSite: AppealSite;
	appealStatus: string;
	stateList: StateStub[];
	completedStateList: string[];
	transferStatus?: {
		transferredAppealType: string;
		transferredAppealReference: string;
	} | null;
	appealTimetable: AppealTimetable | null;
	appealType?: string | null;
	caseSubType?: string | null;
	environmentalPermitSubtypes?: string | null;
	resubmitTypeId?: number | null;
	appellantCaseId: number;
	appellant?: ServiceUserResponse | null;
	agent?: ServiceUserResponse | null;
	assignedTeamId?: number | null;
	assignedTeam?: {
		name: string | null;
		email: string | null;
	};
	caseOfficer?: string | null;
	costs: {
		appellantApplicationFolder?: FolderInfo | null;
		appellantWithdrawalFolder?: FolderInfo | null;
		appellantCorrespondenceFolder?: FolderInfo | null;
		lpaApplicationFolder?: FolderInfo | null;
		lpaWithdrawalFolder?: FolderInfo | null;
		lpaCorrespondenceFolder?: FolderInfo | null;
		decisionFolder?: FolderInfo | null;
		appellantDecisionFolder?: FolderInfo | null;
		lpaDecisionFolder?: FolderInfo | null;
	};
	supportingDocuments?: FolderInfo | null;
	inquiryEventDocuments?: FolderInfo | null;
	costsDecision?: CostsDecision;
	decision: {
		folderId: number;
		outcome?: string | null;
		invalidReason?: string | null;
		documentId?: string | null;
		documentName?: string | null;
		letterDate?: string | null;
		virusCheckStatus?: string | null;
	};
	internalCorrespondence: {
		crossTeam?: FolderInfo | null;
		inspector?: FolderInfo | null;
		mainParty?: FolderInfo | null;
		enforcementNoticeWithdrawal?: FolderInfo | null;
	};
	documentationSummary: DocumentationSummary;
	healthAndSafety: {
		appellantCase: {
			details?: string | null;
			hasIssues: boolean;
		};
		lpaQuestionnaire: {
			details?: string | null;
			hasIssues: boolean;
		};
	};
	inspector?: string | null;
	inspectorAccess: {
		appellantCase: {
			details?: string | null;
			isRequired: boolean;
		};
		lpaQuestionnaire: {
			details?: string | null;
			isRequired: boolean;
		};
	};
	padsInspector?: string | null;
	isParentAppeal?: boolean | null;
	isChildAppeal?: boolean | null;
	awaitingLinkedAppeal?: boolean | null;
	linkedAppeals: LinkedAppeal[];
	otherAppeals: RelatedAppeal[];
	localPlanningDepartment: string;
	lpaEmailAddress?: string;
	lpaQuestionnaireId?: number | null;
	neighbouringSites: NeighbouringSite[];
	planningApplicationReference: string;
	procedureType?: string | null;
	siteVisit?: {
		siteVisitId: number;
		visitDate: string;
		visitStartTime: string;
		visitEndTime?: string | null;
		visitType: string;
	} | null;
	createdAt: string;
	startedAt?: string | null;
	validAt?: string | null;
	withdrawal: {
		withdrawalFolder?: FolderInfo | null;
		withdrawalRequestDate: Date | null;
	};
	eiaScreeningRequired?: boolean | null;
	hearingEstimate?: HearingEstimate | null;
	hearing?: Hearing | null;
	inquiry?: Inquiry | null;
	inquiryEstimate?: InquiryEstimate | null;
	inquiryDocumentsFolder?: FolderInfo | null;
	hearingDocuments?: FolderInfo | null;
	numberOfResidencesNetChange?: number | null;
	enforcementNotice?: {
		appealOutcome?: EnforcementNoticeAppealOutcome;
		appellantCase: EnforcementNoticeAppellantCase;
	};
	cancellation?: {
		cancellationFolder?: FolderInfo | null;
	};
}

interface UpdateAppealRequest {
	caseExtensionDate?: string;
	caseStartedDate?: string;
	caseValidDate?: string;
	applicationReference?: string;
	caseOfficer?: number | null;
	inspector?: number | null;
	padsInspector?: string | null;
	agent?: number | null;
	appellant?: number | null;
	procedureTypeId?: number | null;
	hearingStartTime?: string;
	hearingEstimatedDays?: number;
	suppressNotifications?: boolean | null;
	caseSubType?: string;
	environmentalPermitSubtypes?: string | null;
}

interface SingleAppellantCaseResponse {
	appealId: number;
	appealReference: string;
	appealSite: AppealSite;
	appealType: string;
	appellantCaseId: number;
	applicant: {
		firstName: string | null;
		surname: string | null;
	};
	applicationDate: string;
	applicationDecisionDate: string | null;
	caseSubmissionDueDate: string | null;
	caseSubmittedDate: string | null;
	isAppellantNamedOnApplication: boolean | null;
	planningApplicationReference: string;
	hasAdvertisedAppeal: boolean | null;
	healthAndSafety: {
		details: string | null;
		hasIssues: boolean | null;
	};
	localPlanningDepartment: string;
	procedureType?: string;
	enforcementNotice?: {
		isReceived: boolean | null;
		isListedBuilding: boolean | null;
		issueDate: string | null;
		effectiveDate: string | null;
		contactPlanningInspectorateDate: string | null;
		reference: string | null;
		contactAddress: Address | null;
		interestInLand: string | null;
		writtenOrVerbalPermission: string | null;
		retrospectiveApplication: boolean | null;
		descriptionOfAllegedBreach: string | null;
		applicationDevelopmentAllOrPart: string | null;
		appealDecisionDate: string | null;
		enforcementNoticeInvalid: string | null;
		groundAFeeDueDate: string | null;
	};
	isEnforcementChild?: boolean | null;
	isEnforcementParent?: boolean | null;
	siteAccessRequired?: {
		details: string | null;
		isRequired: boolean | null;
	};
	siteOwnership: {
		areAllOwnersKnown: string | null;
		knowsOtherLandowners: string | null;
		ownersInformed: boolean | null;
		ownsAllLand: boolean | null;
		ownsSomeLand: boolean | null;
	};
	floorSpaceSquareMetres: decimal | null;
	siteAreaSquareMetres: decimal | null;
	developmentDescription?: {
		details: string | null;
		isChanged: boolean | null;
	};
	applicationDecisionDate: string | null;
	applicationDate: string | null;
	applicationDecision: string | null;
	appellantCostsAppliedFor: boolean | null;
	appellantProcedurePreference: string | null;
	appellantProcedurePreferenceDetails: string | null;
	appellantProcedurePreferenceDuration: number | null;
	appellantProcedurePreferenceWitnessCount: number | null;
	documents: {
		appellantCaseCorrespondence?: FolderInfo | null;
		appellantCaseWithdrawalLetter?: FolderInfo | null;
		appellantStatement?: FolderInfo | null;
		applicationDecisionLetter?: FolderInfo | null;
		changedDescription?: FolderInfo | null;
		originalApplicationForm?: FolderInfo | null;
		designAccessStatement?: FolderInfo | null;
		plansDrawings?: FolderInfo | null;
		newPlansDrawings?: FolderInfo | null;
		planningObligation?: FolderInfo | null;
		ownershipCertificate?: FolderInfo | null;
		otherNewDocuments?: FolderInfo | null;
		statementCommonGround?: FolderInfo | null;
		priorCorrespondenceWithPINS?: FolderInfo | null;
		enforcementNotice?: FolderInfo | null;
		enforcementNoticePlan?: FolderInfo | null;
		groundAFeeReceipt?: FolderInfo | null;
		eiaEnvironmentalStatementAppellant?: FolderInfo | null;
	};
	validation: ValidationOutcomeResponse | null;
	isGreenBelt?: boolean | null;
	planningObligation?: {
		hasObligation: boolean | null;
		status: string | null;
	};
	agriculturalHolding: {
		isPartOfAgriculturalHolding: boolean | null;
		isTenant: boolean | null;
		hasOtherTenants: boolean | null;
	};
	appellantProcedurePreference?: string | null;
	appellantProcedurePreferenceDetails?: string | null;
	appellantProcedurePreferenceDuration?: number | null;
	appellantProcedurePreferenceWitnessCount?: number | null;
	developmentType?: string | null;
	typeOfPlanningApplication?: string | null;
	numberOfResidencesNetChange?: number | null;
	highwayLand?: boolean | null;
	advertInPosition?: boolean | null;
	landownerPermission?: boolean | null;
	siteGridReferenceEasting?: string | null;
	siteGridReferenceNorthing?: string | null;
	reasonForAppealAppellant?: string | null;
	anySignificantChanges?: string | null;
	anySignificantChanges_otherSignificantChanges?: string | null;
	anySignificantChanges_localPlanSignificantChanges?: string | null;
	anySignificantChanges_nationalPolicySignificantChanges?: string | null;
	anySignificantChanges_courtJudgementSignificantChanges?: string | null;
	screeningOpinionIndicatesEiaRequired?: boolean | null;
	ownershipCertificate?: boolean | null;
	appealGrounds?: AppealGround[] | null;
	siteUseAtTimeOfApplication?: string | null;
	applicationMadeUnderActSection?: string | null;
}

interface UpdateAppellantCaseRequest {
	appellantCaseValidationOutcomeId?: number;
	applicantFirstName?: string;
	applicantSurname?: string;
	areAllOwnersKnown?: boolean;
	knowsOtherOwners?: string | null;
	hasAdvertisedAppeal?: boolean;
	siteAccessDetails?: string;
	hasAttemptedToIdentifyOwners?: boolean;
	siteSafetyDetails?: string;
	ownsAllLand?: boolean;
	ownsSomeLand?: boolean;
	siteAreaSquareMetres?: string;
	applicationDate?: string;
	applicationDecisionDate?: string;
	isGreenBelt?: boolean;
	applicationDecision?: string;
	changedDevelopmentDescription?: boolean;
	originalDevelopmentDescription?: string;
	doesSiteRequireInspectorAccess?: boolean;
	inspectorAccessDetails?: string;
	hasHealthAndSafetyIssues?: boolean;
	healthAndSafetyIssues?: string;
	isSiteFullyOwned?: boolean;
	isSitePartiallyOwned?: boolean;
	isSiteVisibleFromPublicRoad?: boolean;
	visibilityRestrictions?: string;
	planningObligation?: boolean | null;
	statusPlanningObligation?: string | null;
	agriculturalHolding?: boolean | null;
	tenantAgriculturalHolding?: boolean | null;
	otherTenantsAgriculturalHolding?: boolean | null;
	highwayLand?: boolean | null;
	advertInPosition?: boolean | null;
	landownerPermission?: boolean | null;
	siteGridReferenceEasting?: string | null;
	siteGridReferenceNorthing?: string | null;
}

interface UpdateAppellantCaseValidationOutcome {
	appellantCaseId: number;
	validationOutcomeId: number;
	incompleteReasons?: IncompleteInvalidReasons;
	invalidReasons?: IncompleteInvalidReasons;
	appealId?: number;
	validAt?: Date;
	appealDueDate?: Date;
	groundABarred?: boolean;
	otherInformation?: string;
	enforcementNoticeInvalid?: string;
	otherLiveAppeals?: string;
	enforcementInvalidReasons?: IncompleteInvalidReasons;
	enforcementMissingDocuments?: IncompleteInvalidReasons;
	enforcementGroundsMismatchFacts?: IncompleteInvalidReasons;
	groundAFeeReceiptDueDate?: Date;
}

interface UpdateAppellantCaseValidationOutcomeParams {
	appeal: {
		appealStatus: AppealStatus[];
		appealType: AppealType;
		appellant: Appellant;
		agent: Agent;
		id: number;
		reference: string;
		applicationReference: string;
		parentAppeals: AppealRelationship[] | undefined;
		childAppeals: AppealRelationship[] | undefined;
	};
	appellantCaseId: number;
	azureAdUserId: string;
	data: {
		appealDueDate: Date;
		incompleteReasons: IncompleteInvalidReasons;
		invalidReasons: IncompleteInvalidReasons;
		groundABarred?: boolean;
		otherInformation?: string;
		enforcementNoticeInvalid?: string;
		otherLiveAppeals?: string;
		enforcementInvalidReasons?: IncompleteInvalidReasons;
		enforcementMissingDocuments?: IncompleteInvalidReasons;
		enforcementGroundsMismatchFacts?: IncompleteInvalidReasons;
		feeReceiptDueDate?: Date;
	};
	validationOutcome: ValidationOutcome;
	validAt: Date;
	siteAddress: string;
}

interface SingleLPAQuestionnaireResponse {
	lpaQuestionnaireId: number;
	appealId: number;
	appealReference: string;
	appealSite: AppealSite;
	localPlanningDepartment?: string;
	procedureType?: string;
	designatedSiteNames?:
		| {
				id: number;
				key?: string;
				name: string;
		  }[]
		| null;
	documents: {
		whoNotified?: FolderInfo | null;
		whoNotifiedSiteNotice?: FolderInfo | null;
		whoNotifiedLetterToNeighbours?: FolderInfo | null;
		whoNotifiedPressAdvert?: FolderInfo | null;
		conservationMap?: FolderInfo | null;
		lpaCaseCorrespondence?: FolderInfo | null;
		otherPartyRepresentations?: FolderInfo | null;
		planningOfficerReport?: FolderInfo | null;
		plansDrawings?: FolderInfo | null;
		additionalDocumentsLPA?: FolderInfo | null;
		designAccessStatementLPA?: FolderInfo | null;
		plansDrawingsLPA?: FolderInfo | null;
		developmentPlanPolicies?: FolderInfo | null;
		treePreservationPlan?: FolderInfo | null;
		definitiveMapStatement?: FolderInfo | null;
		communityInfrastructureLevy?: FolderInfo | null;
		supplementaryPlanning?: FolderInfo | null;
		emergingPlan?: FolderInfo | null;
		consultationResponses?: FolderInfo | null;
		eiaEnvironmentalStatement?: FolderInfo | null;
		eiaScreeningOpinion?: FolderInfo | null;
		eiaScopingOpinion?: FolderInfo | null;
		eiaScreeningDirection?: FolderInfo | null;
		otherRelevantPolicies?: FolderInfo | null;
		appealNotification?: FolderInfo | null;
		historicEnglandConsultation?: FolderInfo | null;
		relatedApplications?: FolderInfo | null;
		otherRelevantMatters?: FolderInfo | null;
		// Enforcement
		enforcementList?: FolderInfo | null;
		stopNotice?: FolderInfo | null;
		article4Direction?: FolderInfo | null;
		localDevelopmentOrder?: FolderInfo | null;
		planningPermission?: FolderInfo | null;
		lpaEnforcementNotice?: FolderInfo | null;
		lpaEnforcementNoticePlan?: FolderInfo | null;
		planningContraventionNotice?: FolderInfo | null;
	};
	validation?: ValidationOutcomeResponse | null;
	lpaNotificationMethods?: LPANotificationMethodDetails[] | null;
	listedBuildingDetails?: ListedBuildingDetailsResponse[] | null;
	healthAndSafety?: {
		appellantCase?: {
			details?: string | null;
			hasIssues: boolean;
		};
		lpaQuestionnaire?: {
			details?: string | null;
			hasIssues: boolean;
		};
		details?: string | null;
		hasIssues?: boolean;
	} | null;
	siteAccessRequired?: {
		isRequired: boolean;
		details: string | null;
	} | null;
	doesSiteHaveHealthAndSafetyIssues?: boolean | null;
	inspectorAccessDetails?: string | null;
	doesSiteRequireInspectorAccess?: boolean | null;
	isConservationArea?: boolean | null;
	isGreenBelt?: boolean | null;
	isCorrectAppealType?: boolean | null;
	submittedAt?: string | null;
	receivedAt?: string | null;
	costsAppliedFor?: boolean | null;
	lpaStatement?: string | null;
	extraConditions?: string | null;
	hasExtraConditions?: boolean | null;
	eiaColumnTwoThreshold?: boolean | null;
	eiaRequiresEnvironmentalStatement?: boolean | null;
	eiaEnvironmentalImpactSchedule?: string | null;
	eiaDevelopmentDescription?: string | null;
	affectsScheduledMonument?: boolean | null;
	hasProtectedSpecies?: boolean | null;
	isAonbNationalLandscape?: boolean | null;
	isGypsyOrTravellerSite?: boolean | null;
	hasInfrastructureLevy?: boolean | null;
	isInfrastructureLevyFormallyAdopted?: boolean | null;
	infrastructureLevyAdoptedDate?: string | null;
	infrastructureLevyExpectedDate?: string | null;
	lpaProcedurePreference?: string | null;
	lpaProcedurePreferenceDetails?: string | null;
	lpaProcedurePreferenceDuration?: number | null;
	eiaSensitiveAreaDetails?: string | null;
	consultedBodiesDetails?: string | null;
	reasonForNeighbourVisits?: string | null;
	preserveGrantLoan?: boolean;
	isSiteInAreaOfSpecialControlAdverts?: boolean;
	wasApplicationRefusedDueToHighwayOrTraffic?: boolean;
	didAppellantSubmitCompletePhotosAndPlans?: boolean;
	noticeRelatesToBuildingEngineeringMiningOther?: boolean | null;
	changeOfUseRefuseOrWaste?: boolean | null;
	changeOfUseMineralExtraction?: boolean | null;
	changeOfUseMineralStorage?: boolean | null;
	relatesToErectionOfBuildingOrBuildings?: boolean | null;
	relatesToBuildingWithAgriculturalPurpose?: boolean | null;
	relatesToBuildingSingleDwellingHouse?: boolean | null;
	affectedTrunkRoadName?: string | null;
	isSiteOnCrownLand?: boolean | null;
	article4AffectedDevelopmentRights?: string | null;
	siteAreaSquareMetres?: number | null;
	areaOfAllegedBreachInSquareMetres?: number | null;
	floorSpaceCreatedByBreachInSquareMetres?: number | null;
	appealUnderActSection?: string | null;
	lpaConsiderAppealInvalid?: boolean;
	lpaAppealInvalidReasons?: string | null;
	listOfDocumentsBeforeDecision?: string | null;
	anySignificantChangesLpa?: string | null;
	anySignificantChangesLpa_otherSignificantChanges?: string | null;
	anySignificantChangesLpa_localPlanSignificantChanges?: string | null;
	anySignificantChangesLpa_nationalPolicySignificantChanges?: string | null;
	anySignificantChangesLpa_courtJudgementSignificantChanges?: string | null;
	agent?: ServiceUserResponse;
	anySignificantChanges?: any;
	anySignificantChanges_courtJudgementSignificantChanges?: any;
	anySignificantChanges_localPlanSignificantChanges?: any;
	anySignificantChanges_nationalPolicySignificantChanges?: any;
	anySignificantChanges_otherSignificantChanges?: any;
	/** @example "assign_case_officer" */
	appealStatus?: string;
	/** @example "Householder" */
	appealType?: string;
	appellant?: ServiceUserResponse;
	/** @example 1 */
	appellantCaseId?: number;
	appellantCostsAppliedFor?: any;
	applicant?: {
		/** @example "Lee" */
		firstName?: string;
		/** @example "Thornton" */
		surname?: string;
	};
	/** @example "2022-03-18T00:00:00.000Z" */
	applicationDate?: string;
	/** @example "refused" */
	applicationDecision?: string;
	/** @example "2022-03-18T00:00:00.000Z" */
	applicationDecisionDate?: string;
	/** @example false */
	awaitingLinkedAppeal?: boolean;
	/** @example "a8973f33-4d2e-486b-87b0-d068343ad9eb" */
	caseOfficer?: string;
	/** @example [] */
	completedStateList?: any[];
	/** @example false */
	costsAppliedFor?: boolean;
	costsDecision?: {
		/** @example false */
		awaitingAppellantCostsDecision?: boolean;
		/** @example false */
		awaitingLpaCostsDecision?: boolean;
	};
	/** @example "2024-03-25T23:59:59.999Z" */
	createdAt?: string;
	documentationSummary: {
		appellantCase?: {
			/** @example "2024-03-25T23:59:59.999Z" */
			receivedAt?: string;
			/** @example "received" */
			status?: string;
		};
		lpaQuestionnaire?: {
			/** @example "2024-06-24T00:00:00.000Z" */
			receivedAt?: string;
			/** @example "Complete" */
			status?: string;
		};
		appellantFinalComments?: DocumentationSummaryEntry;
		appellantProofOfEvidence?: DocumentationSummaryEntry;
		appellantStatement?: DocumentationSummaryEntry;
		lpaFinalComments?: DocumentationSummaryEntry;
		lpaProofOfEvidence?: DocumentationSummaryEntry;
		lpaStatement?: DocumentationSummaryEntry;
		ipComments?: DocumentationSummaryEntry;
		rule6PartyStatements?: Record<string, DocumentationSummaryEntry>;
		rule6PartyProofs?: Record<string, DocumentationSummaryEntry>;
	};
	floorSpaceSquareMetres?: any;
	/** @example true */
	hasAdvertisedAppeal?: boolean;
	hearing?: {
		address?: {
			/** @example "96 The Avenue" */
			addressLine1?: string;
			/** @example "Leftfield" */
			addressLine2?: string;
			/** @example "Kent" */
			county?: string;
			/** @example "MD21 5XY" */
			postcode?: string;
			/** @example "Maidstone" */
			town?: string;
		};
		/** @example 1 */
		addressId?: number;
		/** @example 1 */
		estimatedDays?: number;
		/** @example "2022-03-31T03:00:00.000Z" */
		hearingEndTime?: string;
		/** @example 1 */
		hearingId?: number;
		/** @example "2022-03-31T01:00:00.000Z" */
		hearingStartTime?: string;
	};
	inquiry?: {
		address?: {
			/** @example "96 The Avenue" */
			addressLine1?: string;
			/** @example "Leftfield" */
			addressLine2?: string;
			/** @example "Kent" */
			county?: string;
			/** @example "MD21 5XY" */
			postcode?: string;
			/** @example "Maidstone" */
			town?: string;
		};
		/** @example 1 */
		addressId?: number;
		/** @example 6 */
		estimatedDays?: number;
		/** @example "2022-03-31T03:00:00.000Z" */
		inquiryEndTime?: string;
		/** @example 1 */
		inquiryId?: number;
		/** @example "2022-03-31T01:00:00.000Z" */
		inquiryStartTime?: string;
	};
	/** @example "e8f89175-d02c-4a60-870e-dc954d5b530a" */
	inspector?: string;
	/** @example false */
	isAppellantNamedOnApplication?: boolean;
	/** @example false */
	isChildAppeal?: boolean;
	/** @example false */
	isParentAppeal?: boolean;
	/** @example false */
	isS78Expedited?: boolean;
	/** @example [] */
	linkedAppeals: LinkedAppeal[];
	otherAppeals: RelatedAppeal[];
	/** @example [] */
	neighbouringSites?: any[];
	/** @example 5 */
	numberOfResidencesNetChange?: number;
	ownershipCertificate?: any;
	padsInspector?: any;
	/** @example "48269/APP/2021/1482" */
	planningApplicationReference?: string;
	reasonForAppealAppellant?: any;
	/** @example "2024-06-24T00:00:00.000Z" */
	receivedAt?: string;
	screeningOpinionIndicatesEiaRequired?: any;
	siteAccessRequired?: {
		/** @example "There is a tall hedge around the site which obstructs the view of the site" */
		details?: string;
		/** @example true */
		isRequired?: boolean;
	};
	siteOwnership?: {
		areAllOwnersKnown?: any;
		knowsOtherLandowners?: any;
		/** @example true */
		ownersInformed?: boolean;
		/** @example true */
		ownsAllLand?: boolean;
		/** @example true */
		ownsSomeLand?: boolean;
	};
	siteVisit?: {
		/** @example 1 */
		siteVisitId?: number;
		/** @example "2022-03-31T01:00:00.000Z" */
		visitDate?: string;
		/** @example "2022-03-31T03:00:00.000Z" */
		visitEndTime?: string;
		/** @example "2022-03-31T01:00:00.000Z" */
		visitStartTime?: string;
		/** @example "Access required" */
		visitType?: string;
	};
	stateList?: {
		/** @example false */
		completed?: boolean;
		/** @example "complete" */
		key?: string;
	}[];
	/** @example "2024-06-24T00:00:00.000Z" */
	submittedAt?: string;
	/** @example "householder-planning" */
	typeOfPlanningApplication?: string;
	appealTimetable?: (AppealTimetable & { completeDate?: string | null }) | null;
	startedAt?: string | null;
	assignedTeam?: { name: string | null; email: string | null } | null;
	validAt?: string | null;
	supportingDocuments?: FolderInfo | null;
	hearingDocuments?: FolderInfo | null;
	inquiryDocuments?: FolderInfo | null;
	inquiryEventDocuments?: FolderInfo | null;
	internalCorrespondence?: Record<string, FolderInfo | null> | null;
	hearingEstimate?: HearingEstimate | null;
	inquiryEstimate?: InquiryEstimate | null;
	transferStatus?: { transferredAppealType: string; transferredAppealReference: string } | null;
	lpaEmailAddress?: string | null;
	allocationDetails?: AppealAllocation | null;
	decision?: SingleAppealDetailsResponse['decision'] | null;
	costs?: SingleAppealDetailsResponse['costs'] | null;
	appealRule6Parties?:
		| {
				id: number;
				serviceUserId: number;
				serviceUser: ServiceUserResponse;
		  }[]
		| null;
	eiaScreeningRequired?: boolean | null;
	environmentalAssessment?: FolderInfo | null;
	withdrawal?: {
		withdrawalFolder?: FolderInfo | null;
		withdrawalRequestDate?: string | null;
	} | null;
	cancellation?: {
		cancellationFolder?: FolderInfo | null;
	} | null;
}

interface UpdateLPAQuestionnaireRequest {
	appealId?: number;
	lpaStatement?: string;
	siteAccessDetails?: string;
	siteSafetyDetails?: string;
	isGreenBelt?: boolean;
	extraConditions?: string;
	lpaCostsAppliedFor?: boolean;
	isConservationArea?: boolean;
	isCorrectAppealType?: boolean;
	incompleteReasons?: IncompleteInvalidReasons;
	validationOutcomeId?: number;
	lpaNotificationMethods?: LPANotificationMethodsSelectedUncheckedUpdateManyWithoutLpaQuestionnaireNestedInput;
	eiaColumnTwoThreshold?: boolean;
	eiaRequiresEnvironmentalStatement?: boolean;
	eiaEnvironmentalImpactSchedule?: string | null;
	eiaDevelopmentDescription?: string;
	affectsScheduledMonument?: boolean;
	hasProtectedSpecies?: boolean;
	isAonbNationalLandscape?: boolean;
	isGypsyOrTravellerSite?: boolean;
	hasInfrastructureLevy?: boolean;
	isInfrastructureLevyFormallyAdopted?: boolean;
	infrastructureLevyAdoptedDate?: string;
	infrastructureLevyExpectedDate?: string;
	lpaProcedurePreference: string;
	lpaProcedurePreferenceDetails: string;
	lpaProcedurePreferenceDuration: number;
	eiaSensitiveAreaDetails: string | null;
	consultedBodiesDetails: string | null;
	reasonForNeighbourVisits: string | null;
	preserveGrantLoan?: boolean;
	isSiteInAreaOfSpecialControlAdverts?: boolean;
	wasApplicationRefusedDueToHighwayOrTraffic?: boolean;
	didAppellantSubmitCompletePhotosAndPlans?: boolean;
	appealUnderActSection?: string | null;
	lpaConsiderAppealInvalid?: boolean;
	lpaAppealInvalidReasons?: string | null;

	// Enforcement
	noticeRelatesToBuildingEngineeringMiningOther?: boolean | null;
	siteAreaSquareMetres?: number | null;
	areaOfAllegedBreachInSquareMetres?: number | null;
	floorSpaceCreatedByBreachInSquareMetres?: number | null;
	changeOfUseRefuseOrWaste?: boolean | null;
	changeOfUseMineralExtraction?: boolean | null;
	changeOfUseMineralStorage?: boolean | null;
	relatesToErectionOfBuildingOrBuildings?: boolean | null;
	relatesToBuildingWithAgriculturalPurpose?: boolean | null;
	relatesToBuildingSingleDwellingHouse?: boolean | null;
	affectedTrunkRoadName?: string | null;
	isSiteOnCrownLand?: boolean | null;
	article4AffectedDevelopmentRights?: string | null;
}

interface UpdateLPAQuestionnaireValidationOutcomeParams {
	appeal: Appeal;
	azureAdUserId: string;
	data: {
		lpaQuestionnaireDueDate: Date;
		incompleteReasons: IncompleteInvalidReasons;
	};
	lpaQuestionnaireId: number;
	validationOutcome: ValidationOutcome;
}

interface TimetableDeadlineDate {
	[key: string]: Date;
}

interface RelatedAppeal {
	externalId: string | null;
	appealReference: string;
	linkingDate: Date;
	appealType?: string | null;
	caseSubType?: string | null;
	environmentalPermitSubtypes?: string | null;
	relationshipId: number;
	externalSource: boolean;
	externalAppealType?: string | null;
	appealId: number | null;
}

interface LinkedAppeal {
	appealId: number | null;
	appealReference: string;
	isParentAppeal: boolean;
	linkingDate: Date;
	address: AppealSite;
	appellant: ServiceUser;
	agent: ServiceUser | null;
	appealType?: string | null;
	caseSubType?: string | null;
	environmentalPermitSubtypes?: string | null;
	relationshipId: number;
	externalSource: boolean;
	externalAppealType?: string | null;
	externalId?: string | null;
	inspectorDecision?: string | null;
}

interface LinkableAppealSummary {
	appealId: string | undefined;
	appealReference: string | undefined;
	appealType: string | undefined;
	appealStatus: string;
	siteAddress: AppealSite;
	localPlanningDepartment: string;
	appellantName: string | undefined;
	agentName?: string | undefined | null;
	submissionDate: string;
	source: 'horizon' | 'back-office';
	childAppeals?: AppealRelationship[];
	parentAppeals?: AppealRelationship[];
}

export interface AppealAllocation {
	level: string;
	band: number;
	specialisms: string[];
}

interface AppealSite {
	addressId?: number | null;
	addressLine1: string;
	addressLine2?: string | null;
	town?: string;
	county?: string | null;
	postCode: string;
}

interface NeighbouringSite {
	siteId: number;
	source: string;
	address: AppealSite;
}

interface HearingEstimate {
	preparationTime?: number;
	sittingTime?: number;
	reportingTime?: number;
}

interface Hearing {
	hearingId: number;
	hearingStartTime: string | null;
	hearingEndTime?: string | null;
	estimatedDays?: number;
	addressId?: number;
	address: Schema.Address;
}

interface Inquiry {
	inquiryId: number;
	inquiryStartTime: string;
	inquiryEndTime?: string;
	address: Schema.Address;
	addressId?: number;
	estimatedDays?: number;
}

interface InquiryEstimate {
	preparationTime?: number;
	sittingTime?: number;
	reportingTime?: number;
}

interface UpdateTimetableRequest {
	finalCommentReviewDate?: Date;
	issueDeterminationDate?: Date;
	lpaQuestionnaireDueDate?: Date;
	statementReviewDate?: Date;
}

interface BankHolidayFeedEvent {
	title: string;
	date: string;
	notes: string;
}

interface BankHolidayFeedEvents extends Array<BankHolidayFeedEvent> {}

interface ValidationOutcomeResponse {
	outcome: string | null;
	incompleteReasons?: IncompleteInvalidReasonsResponse[];
	invalidReasons?: IncompleteInvalidReasonsResponse[];
}

export interface AppealListResponse {
	appealId: number;
	appealReference: string;
	appealSite: AppealSite;
	appealStatus: string;
	appealType?: string;
	procedureType?: string;
	createdAt: Date;
	localPlanningDepartment: string;
	dueDate: Date | undefined | null;
	lpaQuestionnaireId?: number | null;
	appealTimetable?: AppealTimetable;
	documentationSummary: DocumentationSummary;
	isParentAppeal: boolean | null;
	isChildAppeal: boolean | null;
	planningApplicationReference: string | null;
	isHearingSetup: boolean | null;
	hasHearingAddress: boolean | null;
	awaitingLinkedAppeal: boolean | null;
	costsDecision?: CostsDecision;
	numberOfResidencesNetChange: number | null;
	highwayLand?: boolean | null;
	advertInPosition?: boolean | null;
	landownerPermission?: boolean | null;
	siteGridReferenceEasting?: string | null;
	siteGridReferenceNorthing?: string | null;
	isInquirySetup: boolean | null;
	hasInquiryAddress: boolean | null;
	enforcementReference?: string | null;
	enforcementNoticeInvalid?: string | null;
	isS78Expedited?: boolean;
}

export interface PersonalListResponse {
	appealId: number;
	appealReference: string;
	appealStatus: string;
	completedStateList: string[];
	appealType?: string;
	procedureType?: string;
	lpaQuestionnaireId?: number | null;
	documentationSummary: DocumentationSummary;
	dueDate: Date | undefined | null;
	appealTimetable?: AppealTimetable;
	isParentAppeal: boolean | null;
	isChildAppeal: boolean | null;
	isHearingSetup: boolean | null;
	hasHearingAddress: boolean | null;
	awaitingLinkedAppeal: boolean | null;
	costsDecision?: CostsDecision;
	numberOfResidencesNetChange: number | null;
	isInquirySetup: boolean | null;
	hasInquiryAddress: boolean | null;
	enforcementNoticeInvalid?: string | null;
	isS78Expedited?: boolean;
}

interface DocumentationSummary {
	appellantCase?: DocumentationSummaryEntry;
	lpaQuestionnaire?: DocumentationSummaryEntry;
	ipComments?: DocumentationSummaryEntry;
	lpaStatement?: DocumentationSummaryEntry;
	rule6PartyStatements?: { [serviceUserId: string]: DocumentationSummaryEntry };
	lpaFinalComments?: DocumentationSummaryEntry;
	appellantFinalComments?: DocumentationSummaryEntry;
	lpaProofOfEvidence?: DocumentationSummaryEntry;
	appellantProofOfEvidence?: DocumentationSummaryEntry;
	rule6PartyProofs?: { [serviceUserId: string]: DocumentationSummaryEntry };
	appellantStatement?: DocumentationSummaryEntry;
	inquiryDocuments?: DocumentationSummaryEntry;
}

interface DocumentationSummaryEntry {
	status: string;
	dueDate?: string | undefined | null;
	receivedAt?: string | undefined | null;
	representationStatus?: string | undefined | null;
	counts?: Record<string, number>;
	isRedacted?: boolean;
	organisationName?: string;
	rule6PartyId?: number;
	documentCount?: number | null;
	folderId?: number | null;
}

interface FolderInfo {
	folderId: number;
	caseId: string;
	path: string;
	documentCount?: number;
	documents: DocumentInfo[];
}

export interface DocumentInfo {
	id: string;
	caseId: number;
	folderId: number;
	name: string;
	createdAt: string;
	isDeleted?: boolean | null;
	latestDocumentVersion: DocumentVersionInfo;
	allVersions: DocumentVersionInfo[];
	versionAudit: Schema.DocumentVersionAudit[];
}

interface DocumentVersionInfo {
	documentId: string;
	version: number;
	originalFilename: string;
	fileName: string;
	blobStorageContainer: string;
	blobStoragePath: string;
	documentURI: string;
	dateReceived: string;
	published: boolean;
	redactionStatus: string;
	virusCheckStatus: string;
	size: string;
	mime: string;
	isLateEntry?: boolean | null;
	isDeleted?: boolean | null;
	stage: string;
	documentType: string;
}

interface PagedFolderInfo {
	folderId: number;
	caseId: string;
	path: string;
	totalFolderSize: number;
	pageCount: number;
	documents: PagedDocumentInfo[];
}

interface PagedDocumentInfo {
	id: string;
	name: string;
	createdAt: string;
	isDeleted?: boolean | null;
	latestDocumentVersion: PagedDocumentVersionInfo;
}

interface PagedDocumentVersionInfo {
	documentId: string;
	version: number;
	published: boolean;
	virusCheckStatus: string;
	size: string;
	redactionStatus: string;
	dateReceived: string;
	isLateEntry?: boolean | null;
	isDeleted?: boolean | null;
	documentType: string;
	stage: string;
}

interface SingleSiteVisitDetailsResponse {
	appealId: number;
	visitDate: Date | null;
	siteVisitId: number;
	visitEndTime: Date | null;
	visitStartTime: Date | null;
	visitType: string;
}

interface SingleAppellantResponse {
	appellantId: number;
	name: string;
}

interface UpdateAppellantRequest {
	name?: string;
}

interface SingleAddressResponse {
	addressId: number;
	addressLine1: string | null;
	addressLine2: string | null;
	country: string | null;
	county: string | null;
	postcode: string | null;
	town: string | null;
}

interface UpdateAddressRequest {
	addressLine1?: string;
	addressLine2?: string;
	addressCountry?: string;
	addressCounty?: string;
	postcode?: string;
	addressTown?: string;
}

interface UpdateAppellantCaseValidationOutcome {
	appellantCaseId: number;
	validationOutcomeId: number;
	incompleteReasons?: IncompleteInvalidReasons;
	invalidReasons?: IncompleteInvalidReasons;
	appealId?: number;
	validAt?: Date;
}

interface UpdateLPAQuestionnaireRequest {
	appealId?: number;
	designatedSites?: number[];
	doesAffectAListedBuilding?: boolean;
	doesAffectAScheduledMonument?: boolean;
	doesSiteRequireInspectorAccess?: boolean;
	doesSiteHaveHealthAndSafetyIssues?: boolean;
	hasCompletedAnEnvironmentalStatement?: boolean;
	hasProtectedSpecies?: boolean;
	healthAndSafetyDetails?: string;
	includesScreeningOption?: boolean;
	incompleteReasons?: IncompleteInvalidReasons;
	isConservationArea?: boolean;
	isCorrectAppealType?: boolean;
	isEnvironmentalStatementRequired?: boolean;
	isGypsyOrTravellerSite?: boolean;
	isListedBuilding?: boolean;
	isPublicRightOfWay?: boolean;
	isSensitiveArea?: boolean;
	isTheSiteWithinAnAONB?: boolean;
	inspectorAccessDetails?: string;
	lpaQuestionnaireValidationOutcomeId?: number;
	meetsOrExceedsThresholdOrCriteriaInColumn2?: boolean;
	scheduleTypeId?: number;
	sensitiveAreaDetails?: string;
	timetable?: TimetableDeadlineDate;
	validationOutcomeId?: number;
}

interface UpdateLPAQuestionnaireValidationOutcomeParams {
	appeal: {
		id: number;
		appealStatus: AppealStatus[];
		appealType?: AppealType | null;
		reference: string;
		lpa?: LPA | null;
	};
	azureAdUserId: string;
	data: {
		lpaQuestionnaireDueDate: string;
		incompleteReasons: IncompleteInvalidReasons;
	};
	lpaQuestionnaireId: number;
	validationOutcome: ValidationOutcome;
	siteAddress: string;
}

interface UpdateAppellantCaseValidationOutcomeParams {
	appeal: {
		appealStatus: AppealStatus[];
		appealType: AppealType;
		appellant: Appellant;
		agent: Agent;
		id: number;
		reference: string;
	};
	appellantCaseId: number;
	azureAdUserId: string;
	data: {
		appealDueDate: string;
		incompleteReasons: IncompleteInvalidReasons;
		invalidReasons: IncompleteInvalidReasons;
	};
	validationOutcome: ValidationOutcome;
	validAt: Date;
	siteAddress: string;
}

interface UpdateTimetableRequest {
	finalCommentReviewDate?: Date;
	issueDeterminationDate?: Date;
	lpaQuestionnaireDueDate?: Date;
	statementReviewDate?: Date;
}

interface UpdateAppealRequest {
	dueDate?: string;
	startedAt?: string;
	validAt?: string;
	planningApplicationReference?: string;
	caseOfficer?: number | null;
	inspector?: number | null;
	agent?: any;
	appellant?: any;
	caseSubType?: string;
	environmentalPermitSubtypes?: string | null;
}

interface UpdateAsssignedTeamRequest {
	teamId: string;
}

interface UpdateAsssignedTeamResponse {
	teamId: number;
}

interface SetAppealDecisionRequest {
	documentDate: Date;
	documentGuid?: string;
	version: number;
	outcome: string;
	invalidDecisionReason?: string | null;
}

interface SetInvalidAppealDecisionRequest {
	outcome: string;
	invalidDecisionReason: string;
}

interface AppealRelationshipRequest {
	parentRef: string;
	parentId?: number | null;
	childRef: string;
	childId: number | null;
}

interface UsersToAssign {
	caseOfficer?: string | null;
	inspector?: string | null;
}

interface UserNamesToAssign {
	caseOfficerId?: string | null;
	caseOfficerName?: string | null;
	inspectorId?: string | null;
	inspectorName?: string | null;
	prevUserName?: string | null;
}

interface ReasonOption {
	id: number;
	name: string;
	hasText: boolean;
}

interface IncompleteInvalidReasonsResponse {
	name: ReasonOption;
	text?: string[];
}

interface CreateAuditTrail {
	appealId: number;
	azureAdUserId?: string;
	details: string;
	representationId?: number;
}

interface CreateAuditTrailRequest {
	appealId: number;
	details: string;
	loggedAt: Date;
	userId: number;
	representationId?: number;
}

interface EnforcementNoticeAppellantCase {
	contactAddress?: ContactAddress | null;
	interestInLand?: string | null;
	isListedBuilding?: boolean | null;
	isRecieved?: boolean | null;
	reference?: string | null;
	writtenOrVerbalPermission?: string | null;
	appellantDecisionDate?: string | null;
}

interface EnforcementNoticeAppealOutcome {
	appealId: number;
	enforcementNoticeInvalid: string;
	groundABarred?: string;
	groundAFeeReceiptDueDate?: string;
	otherInformation?: string;
	otherLiveAppeals?: string;
}

export interface CreateCaseNote {
	caseId: number;
	comment: string;
	userId: number;
	createdAt: Date;
	archived?: boolean;
}

type GetCaseNotesResponse = {
	id: number;
	comment: string;
	createdAt: string;
	azureAdUserId: string;
}[];

type GetCaseNoteResponse = {
	id: number;
	comment: string;
	createdAt: string;
	azureAdUserId: string;
};

export interface CreateSiteVisitData {
	appealId: number;
	appealTypeKey: string;
	visitDate?: Date;
	visitEndTime?: Date;
	visitStartTime?: Date;
	visitType?: any;
	appellantEmail: string;
	lpaEmail: string;
	appealReferenceNumber: string;
	lpaReference: string;
	siteAddress: string;
	inspectorName?: string;
	enforcementReference?: string;
}

export interface UpdateSiteVisitData {
	siteVisitId: number;
	appealId: number;
	visitDate?: Date;
	visitEndTime?: Date;
	visitStartTime?: Date;
	visitType?: any;
	previousVisitType: string;
	appellantEmail: string;
	lpaEmail: string;
	appealReferenceNumber: string;
	lpaReference: string;
	siteAddress: string;
	inspectorName?: string;
	siteVisitChangeType: string;
	enforcementReference?: string;
}

export interface RepresentationRejectionReason {
	/** @example 1 */
	id: number;
	/** @example "Illegible or Incomplete Documentation" */
	name: string;
	/** @example true */
	hasText: boolean;
}

type GetAuditTrailsResponse = {
	azureAdUserId: string;
	details: string;
	loggedDate: string;
	representationId?: number | null;
	representation?: SingleRepresentationResponse | undefined;
	doc?:
		| {
				documentGuid: string;
				documentType: string;
				stage: string;
				name: string;
				folderId: number;
		  }
		| undefined;
}[];

type UpdateDocumentRequest = {
	document: {
		id?: string;
		fileName?: string;
		isShared?: boolean;
	};
	inviteResponses?: boolean;
	sharingDocumentType?: string;
};

type UpdateDocumentsRequest = {
	id: string;
	receivedDate: string;
	redactionStatus: number;
	latestVersion: number;
	published: boolean;
	draft: boolean;
	fileName: string | null;
	isShared?: boolean;
	latestDocumentVersion: DocumentVersionInfo;
}[];

type UpdateDocumentAvCheckRequest = {
	id: string;
	virusCheckStatus: string;
	version: number;
};

type CreateHearing = {
	appealId: number;
	hearingStartTime: Date | string | null;
	hearingEndTime: Date | string | undefined | null;
	estimatedDays: string | undefined;
	address: Omit<Schema.Address, 'id'> | undefined;
};

type CreateInquiry = {
	appealId: number;
	inquiryStartTime: Date | string;
	inquiryEndTime: Date | string | undefined;
	address: Omit<Schema.Address, 'id'> | undefined;
	startDate: Date | string;
	estimatedDays: string | Date | undefined;
	lpaQuestionnaireDueDate: Date | string;
	statementDueDate: Date | string;
	ipCommentsDueDate: Date | string;
	statementOfCommonGroundDueDate: Date | string;
	proofOfEvidenceAndWitnessesDueDate: Date | string;
	caseManagementConferenceDueDate: Date | string;
	planningObligationDueDate: Date | string | undefined;
	finalCommentsDueDate: Date | string | undefined;
	isStartCase: boolean;
};

type UpdateInquiry = {
	appealId: number;
	inquiryId: number;
	inquiryStartTime: Date | string;
	inquiryEndTime: Date | string | undefined;
	address: Omit<Schema.Address, 'id'> | null | undefined;
	estimatedDays: number | undefined;
	addressId?: number;
};

type UpdateHearing = {
	hearingStartTime: Date | string | null;
	hearingEndTime: Date | string | undefined | null;
	estimatedDays: number | undefined;
	address?: Omit<Schema.Address, 'id'> | null;
};

type CancelHearing = {
	appealId?: number;
	hearingId: number;
};

type HearingResponse = {
	appealId: number;
	hearingId: number;
	hearingStartTime: Date | null;
	hearingEndTime: Date | null;
	address: Schema.Address | null;
	addressId: number | null;
	estimatedDays: number | undefined | null;
};

type InquiryResponse = {
	appealId: number;
	inquiryId: number;
	inquiryStartTime: Date;
	inquiryEndTime: Date | null;
	address: Schema.Address | null;
	addressId: number | null;
	estimatedDays: number | null;
};

type CancelInquiry = {
	appealId?: number;
	inquiryId: number;
};

type ListedBuildingDetailsResponse = {
	id: number;
	listEntry: string;
	affectsListedBuilding: boolean;
};

type LookupTables =
	| AppellantCaseIncompleteReason
	| AppellantCaseInvalidReason
	| AppellantCaseEnforcementInvalidReason
	| ValidationOutcome;

type IncompleteInvalidReasons = {
	id: number;
	text?: string[];
}[];

type ServiceUserResponse = {
	serviceUserId: number;
	firstName: string;
	lastName: string;
	email?: string | null;
	organisationName?: string | null;
	phoneNumber?: string | null;
};

type AssignedUser = 'caseOfficer' | 'inspector';

type BankHolidayFeedDivisions =
	'england-and-wales' | 'northern-ireland' | 'scotland' | 'united-kingdom';

export {
	AppealRelationshipRequest,
	AppealSite,
	AppealTimetable,
	AssignedUser,
	BankHolidayFeedDivisions,
	BankHolidayFeedEvents,
	CancelHearing,
	CancelInquiry,
	CreateAuditTrail,
	CreateAuditTrailRequest,
	CreateHearing,
	CreateInquiry,
	DocumentationSummary,
	DocumentInfo,
	DocumentVersionInfo,
	FolderInfo,
	GetAuditTrailsResponse,
	GetCaseNoteResponse,
	GetCaseNotesResponse,
	HearingResponse,
	IncompleteInvalidReasons,
	IncompleteInvalidReasonsResponse,
	InquiryResponse,
	LinkableAppealSummary,
	LinkedAppeal,
	ListedBuildingDetailsResponse,
	LookupTables,
	NeighbouringSite,
	NotifyClient,
	NotifyTemplate,
	PagedDocumentInfo,
	PagedDocumentVersionInfo,
	PagedFolderInfo,
	ReasonOption,
	RelatedAppeal,
	ServiceUserResponse,
	SetAppealDecisionRequest,
	SetInvalidAppealDecisionRequest,
	SingleAddressResponse,
	SingleAppealDetailsResponse,
	SingleAppellantCaseResponse,
	SingleAppellantResponse,
	SingleLPAQuestionnaireResponse,
	SingleSiteVisitDetailsResponse,
	StateStub,
	TimetableDeadlineDate,
	UpdateAddressRequest,
	UpdateAppealRequest,
	UpdateAppellantCaseRequest,
	UpdateAppellantCaseValidationOutcome,
	UpdateAppellantCaseValidationOutcomeParams,
	UpdateAppellantRequest,
	UpdateAsssignedTeamRequest,
	UpdateAsssignedTeamResponse,
	UpdateDocumentAvCheckRequest,
	UpdateDocumentRequest,
	UpdateDocumentsRequest,
	UpdateHearing,
	UpdateInquiry,
	UpdateLPAQuestionnaireRequest,
	UpdateLPAQuestionnaireValidationOutcomeParams,
	UpdateTimetableRequest,
	UserNamesToAssign,
	UsersToAssign,
	ValidationOutcomeResponse
};
