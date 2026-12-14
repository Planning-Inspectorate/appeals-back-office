export interface LinkedAppealRequest {
	/** @example 25 */
	linkedAppealId?: number;
	/** @example true */
	isCurrentAppealParent?: boolean;
}

export interface LinkedAppealLegacyRequest {
	/** @example "51243165" */
	linkedAppealReference?: string;
	/** @example false */
	isCurrentAppealParent?: boolean;
}

export interface RelatedAppealRequest {
	/** @example 25 */
	linkedAppealId?: number;
}

export interface RelatedAppealLegacyRequest {
	/** @example "51243165" */
	linkedAppealReference?: string;
}

export interface UnlinkAppealRequest {
	/** @example 1002 */
	relationshipId?: number;
}

export interface UpdateLinkedAppealsRequest {
	/** @example "51243165" */
	appealRefToReplaceLead?: string;
	/** @example "unlink" */
	operation?: string;
}

export interface RepUpdateRequest {
	/** @example "valid" */
	status?: string;
	/** @example "Some notes" */
	notes?: string;
	/** @example true */
	allowResubmit?: boolean;
	/** @example "Some redacted text" */
	redactedRepresentation?: string;
	/** @example true */
	siteVisitRequested?: boolean;
}

export interface CreateRepRequest {
	ipDetails?: {
		/** @example "Kevin" */
		firstName?: string;
		/** @example "Fowler" */
		lastName?: string;
		/** @example "kevin.fowler@email.com" */
		email?: string;
	};
	ipAddress?: {
		/** @example "Example line 1" */
		addressLine1?: string;
		/** @example "London" */
		town?: string;
		/** @example "AB1 2CD" */
		postCode?: string;
	};
	/** @example ["1a14cb3a-35ef-4f93-a597-61010e6b0ad8"] */
	attachments?: string[];
	/** @example "unredacted" */
	redactionStatus?: string;
	/** @example 1 */
	representedId?: number;
}

export interface RepResponse {
	/** @example 261 */
	id?: number;
	/** @example "citizen" */
	origin?: string;
	/** @example "Kevin Fowler" */
	author?: string;
	/** @example "awaiting_review" */
	status?: string;
	/** @example "Some autogen text 9" */
	originalRepresentation?: string;
	/** @example "" */
	redactedRepresentation?: string;
	/** @example "2024-08-15T13:30:44.434Z" */
	created?: string;
	/** @example "2024-08-15T13:30:44.434Z" */
	lastUpdated?: string;
	/** @example "" */
	notes?: string;
	/** @example [] */
	attachments?: any[];
	/** @example "comment" */
	representationType?: string;
	/** @example false */
	siteVisitRequested?: boolean;
	/** @example "citizen" */
	source?: string;
	represented?: {
		/** @example 1 */
		id?: number;
		/** @example "Joe Bloggs" */
		name?: string;
		/** @example "joe.bloggs@email.com" */
		email?: string;
		address?: {
			/** @example 1 */
			id?: number;
			/** @example "96 The Avenue" */
			addressLine1?: string;
			/** @example "Leftfield" */
			addressLine2?: string;
			/** @example "United Kingdom" */
			addressCountry?: string;
			/** @example "Kent" */
			addressCounty?: string;
			/** @example "MD21 5XY" */
			postcode?: string;
			/** @example "Maidstone" */
			addressTown?: string;
		};
	};
	rejectionReasons?: {
		/** @example 7 */
		id?: number;
		/** @example "Other" */
		name?: string;
		/** @example true */
		hasText?: boolean;
		/** @example ["Illegible or Incomplete Documentation","Previously Decided or Duplicate Appeal"] */
		text?: string[];
	}[];
}

export interface ValidateDate {
	/** @example "2024-11-10T00:00:00.000Z" */
	inputDate?: string;
}

export interface AddBusinessDays {
	/** @example "2024-08-17" */
	inputDate?: string;
	/** @example 7 */
	numDays?: number;
}

export interface AppellantCaseData {
	casedata?: {
		/** @example "14960baa-3d0f-4db9-9e84-0c75be891560" */
		submissionId?: string;
		/** @example true */
		advertisedAppeal?: boolean;
		/** @example false */
		appellantCostsAppliedFor?: boolean;
		/** @example "2024-01-01T00:00:00.000Z" */
		applicationDate?: string;
		/** @example "refused" */
		applicationDecision?: string;
		/** @example "2024-01-01T00:00:00.000Z" */
		applicationDecisionDate?: string;
		/** @example "123" */
		applicationReference?: string;
		/** @example "written" */
		caseProcedure?: string;
		/** @example "2024-03-25T23:59:59.999Z" */
		caseSubmissionDueDate?: string;
		/** @example "2024-03-25T23:59:59.999Z" */
		caseSubmittedDate?: string;
		/** @example "D" */
		caseType?: string;
		/** @example false */
		changedDevelopmentDescription?: boolean;
		/** @example false */
		enforcementNotice?: boolean;
		/** @example 22 */
		floorSpaceSquareMetres?: number;
		/** @example "Some" */
		knowsAllOwners?: string;
		/** @example "Some" */
		knowsOtherOwners?: string;
		/** @example "Q9999" */
		lpaCode?: string;
		/** @example false */
		isGreenBelt?: boolean;
		/** @example ["1000000"] */
		nearbyCaseReferences?: string[];
		/** @example [] */
		neighbouringSiteAddresses?: any[];
		/** @example "A test description" */
		originalDevelopmentDescription?: string;
		/** @example true */
		ownersInformed?: boolean;
		/** @example true */
		ownsAllLand?: boolean;
		/** @example true */
		ownsSomeLand?: boolean;
		/** @example ["Come and see"] */
		siteAccessDetails?: string[];
		/** @example "Somewhere" */
		siteAddressCounty?: string;
		/** @example "Somewhere" */
		siteAddressLine1?: string;
		/** @example "Somewhere St" */
		siteAddressLine2?: string;
		/** @example "SOM3 W3R" */
		siteAddressPostcode?: string;
		/** @example "Somewhereville" */
		siteAddressTown?: string;
		/** @example 22 */
		siteAreaSquareMetres?: number;
		/** @example ["It's dangerous"] */
		siteSafetyDetails?: string[];
	};
	documents?: {
		/** @example "2024-03-01T13:48:35.847Z" */
		dateCreated?: string;
		/** @example "001" */
		documentId?: string;
		/** @example "appellantCostsApplication" */
		documentType?: string;
		/** @example "https://pinsstdocsdevukw001.blob.core.windows.net/uploads/055c2c5a-a540-4cd6-a51a-5cfd2ddc16bf/788b8a15-d392-4986-ac23-57be2f824f9c/--12345678---chrishprofilepic.jpeg" */
		documentURI?: string;
		/** @example "img1.jpg" */
		filename?: string;
		/** @example "image/jpeg" */
		mime?: string;
		/** @example "oimg.jpg" */
		originalFilename?: string;
		/** @example 10293 */
		size?: number;
	}[];
	users?: {
		/** @example "test@test.com" */
		emailAddress?: string;
		/** @example "Testy" */
		firstName?: string;
		/** @example "McTest" */
		lastName?: string;
		/** @example "Mr" */
		salutation?: string;
		/** @example "Appellant" */
		serviceUserType?: string;
		/** @example "A company" */
		organisation?: string;
		/** @example "0123456789" */
		telephoneNumber?: string;
	}[];
}

export interface QuestionnaireData {
	casedata?: {
		/** @example "6000000" */
		caseReference?: string;
		/** @example ["1000000"] */
		nearbyCaseReferences?: string[];
		/** @example "2024-05-31T23:00:00.000Z" */
		lpaQuestionnaireSubmittedDate?: string;
		/** @example ["Here it is"] */
		siteAccessDetails?: string[];
		/** @example ["Fine"] */
		siteSafetyDetails?: string[];
		neighbouringSiteAddresses?: {
			/** @example "deserunt in irure do" */
			neighbouringSiteAddressLine1?: string;
			neighbouringSiteAddressLine2?: any;
			/** @example "laboris ut enim et laborum" */
			neighbouringSiteAddressTown?: string;
			/** @example "reprehenderit eu mollit Excepteur sit" */
			neighbouringSiteAddressCounty?: string;
			/** @example "aliqua in qui ipsum" */
			neighbouringSiteAddressPostcode?: string;
			neighbouringSiteAccessDetails?: any;
			/** @example "magna proident incididunt in non" */
			neighbouringSiteSafetyDetails?: string;
		}[];
		reasonForNeighbourVisits?: undefined;
		/** @example "D" */
		caseType?: string;
		/** @example "cupidatat ipsum eu culpa" */
		lpaStatement?: string;
		/** @example true */
		isCorrectAppealType?: boolean;
		/** @example false */
		isGreenBelt?: boolean;
		/** @example true */
		inConservationArea?: boolean;
		/** @example "cupidatat" */
		newConditionDetails?: string;
		/** @example ["notice","letter"] */
		notificationMethod?: string[];
		/** @example ["10001","10002"] */
		affectedListedBuildingNumbers?: string[];
		/** @example false */
		lpaCostsAppliedFor?: boolean;
	};
	documents?: {
		/** @example "2024-03-01T13:48:35.847Z" */
		dateCreated?: string;
		/** @example "001" */
		documentId?: string;
		/** @example "lpaCostsApplication" */
		documentType?: string;
		/** @example "https://pinsstdocsdevukw001.blob.core.windows.net/uploads/055c2c5a-a540-4cd6-a51a-5cfd2ddc16bf/788b8a15-d392-4986-ac23-57be2f824f9c/--12345678---chrishprofilepic.jpeg" */
		documentURI?: string;
		/** @example "img3.jpg" */
		filename?: string;
		/** @example "image/jpeg" */
		mime?: string;
		/** @example "oimg.jpg" */
		originalFilename?: string;
		/** @example 10293 */
		size?: number;
	}[];
}

export interface RepresentationData {
	/** @example "6004741" */
	caseReference?: string;
	/** @example "Hello, not about cheese but still a rep of some kind (IP comment)" */
	representation?: string;
	/** @example "comment" */
	representationType?: string;
	/** @example "2025-01-22T13:48:35.847Z" */
	representationSubmittedDate?: string;
	newUser?: {
		/** @example "test@test.com" */
		emailAddress?: string;
		/** @example "Testy" */
		firstName?: string;
		/** @example "McTest" */
		lastName?: string;
		/** @example "Mr" */
		salutation?: string;
		/** @example "InterestedParty" */
		serviceUserType?: string;
		/** @example "A company" */
		organisation?: string;
		/** @example "0123456789" */
		telephoneNumber?: string;
	};
	documents?: {
		/** @example "2024-03-01T13:48:35.847Z" */
		dateCreated?: string;
		/** @example "001" */
		documentId?: string;
		/** @example "interestedPartyComment" */
		documentType?: string;
		/** @example "https://pinsstdocsdevukw001.blob.core.windows.net/uploads/055c2c5a-a540-4cd6-a51a-5cfd2ddc16bf/788b8a15-d392-4986-ac23-57be2f824f9c/--12345678---chrishprofilepic.jpeg" */
		documentURI?: string;
		/** @example "img3.jpg" */
		filename?: string;
		/** @example "image/jpeg" */
		mime?: string;
		/** @example "oimg.jpg" */
		originalFilename?: string;
		/** @example 10293 */
		size?: number;
	}[];
}

export interface DecisionInfo {
	decisions?: {
		/** @example "inspector-decision" */
		decisionType?: string;
		/** @example "allowed" */
		outcome?: string;
		/** @example "c957e9d0-1a02-4650-acdc-f9fdd689c210" */
		documentGuid?: string;
		/** @example "2024-08-17" */
		documentDate?: string;
	}[];
}

export interface CaseDecisionOutcomeDateChangeRequest {
	/** @example "2024-11-10T00:00:00.000Z" */
	caseDecisionOutcomeDate?: string;
}

export interface OldDecisionInfo {
	/** @example "allowed" */
	outcome?: string;
	/** @example "c957e9d0-1a02-4650-acdc-f9fdd689c210" */
	documentGuid?: string;
	/** @example "2024-08-17" */
	documentDate?: string;
}

export interface InvalidDecisionInfo {
	/** @example "Invalid Decision Reason" */
	invalidDecisionReason?: string;
}

export interface AddDocumentsRequest {
	/** @example "host" */
	blobStorageHost?: string;
	/** @example "document-service-uploads" */
	blobStorageContainer?: string;
	/** @example 2 */
	appellantCaseId?: number;
	documents?: {
		/** @example 1 */
		caseId?: number;
		/** @example "mydoc.pdf" */
		documentName?: string;
		/** @example "application/pdf" */
		documentType?: string;
		/** @example 14699 */
		documentSize?: number;
		/** @example "file_row_1685470289030_16995" */
		fileRowId?: string;
		/** @example 23 */
		folderId?: number;
	}[];
}

export interface AddDocumentVersionRequest {
	/** @example "host" */
	blobStorageHost?: string;
	/** @example "document-service-uploads" */
	blobStorageContainer?: string;
	document?: {
		/** @example 1 */
		caseId?: number;
		/** @example "mydoc.pdf" */
		documentName?: string;
		/** @example "application/pdf" */
		documentType?: string;
		/** @example 14699 */
		documentSize?: number;
		/** @example "file_row_1685470289030_16995" */
		fileRowId?: string;
		/** @example 23 */
		folderId?: number;
	};
}

export interface AddDocumentsResponse {
	documents?: {
		/** @example "appeal" */
		caseType?: string;
		/** @example "1345264" */
		caseReference?: string;
		/** @example "27d0fda4-8a9a-4f5a-a158-68eaea676158" */
		GUID?: string;
		/** @example "mydoc.pdf" */
		documentName?: string;
		/** @example 1 */
		versionId?: number;
		/** @example "appeal/1345264/27d0fda4-8a9a-4f5a-a158-68eaea676158/v1/mydoc.pdf" */
		blobStoreUrl?: string;
	}[];
}

export interface Folder {
	caseId: number;
	folderId: number;
	path: string;
	documents:
		| {
				/** @format uuid */
				id: string;
				caseId?: number;
				folderId?: number;
				name: string;
				/** @format date-time */
				createdAt?: string;
				latestDocumentVersion?: {
					/** @format uuid */
					id: string;
					version: number;
					fileName?: string;
					originalFileName?: string;
					size?: number;
					mime?: string;
					/** @format date-time */
					createdAt?: string;
					/** @format date-time */
					dateReceived?: string;
					redactionStatus: 'no_redaction_required' | 'not_redacted' | 'redacted';
					virusCheckStatus: 'affected' | 'not_scanned' | 'scanned';
					documentType?:
						| 'additionalDocumentsLPA'
						| 'appealNotification'
						| 'appellantCase'
						| 'appellantCaseCorrespondence'
						| 'appellantCaseWithdrawalLetter'
						| 'appellantCostsApplication'
						| 'appellantCostsCorrespondence'
						| 'appellantCostsDecisionLetter'
						| 'appellantCostsWithdrawal'
						| 'appellantFinalComment'
						| 'appellantProofOfEvidence'
						| 'appellantStatement'
						| 'appellantWitnessesEvidence'
						| 'applicationDecisionLetter'
						| 'article4Direction'
						| 'caseDecisionLetter'
						| 'changedDescription'
						| 'communityInfrastructureLevy'
						| 'conservationDocuments'
						| 'conservationMap'
						| 'consultationResponses'
						| 'crossTeamCorrespondence'
						| 'definitiveMapAndStatementExtract'
						| 'definitiveMapStatement'
						| 'delegatedReport'
						| 'designAccessStatement'
						| 'designAccessStatementLPA'
						| 'developmentPlanPolicies'
						| 'discontinuanceNotice'
						| 'eiaEnvironmentalStatement'
						| 'eiaEnvironmentalStatementAppellant'
						| 'eiaScopingOpinion'
						| 'eiaScreeningDirection'
						| 'eiaScreeningOpinion'
						| 'emergingPlan'
						| 'enforcementList'
						| 'enforcementNotice'
						| 'enforcementNoticePlan'
						| 'environmentalAssessment'
						| 'generalSupporting'
						| 'groundAFeeReceipt'
						| 'groundASupporting'
						| 'groundBSupporting'
						| 'groundCSupporting'
						| 'groundDSupporting'
						| 'groundESupporting'
						| 'groundFSupporting'
						| 'groundGSupporting'
						| 'groundHSupporting'
						| 'groundISupporting'
						| 'groundJSupporting'
						| 'groundKSupporting'
						| 'hearingProcess'
						| 'historicEnglandConsultation'
						| 'inquiryCore'
						| 'inquiryPostEvent'
						| 'inspectorCorrespondence'
						| 'interestedPartyComment'
						| 'localDevelopmentOrder'
						| 'lpaCaseCorrespondence'
						| 'lpaCostsApplication'
						| 'lpaCostsCorrespondence'
						| 'lpaCostsDecisionLetter'
						| 'lpaCostsWithdrawal'
						| 'lpaEnforcementNotice'
						| 'lpaEnforcementNoticePlan'
						| 'lpaEnforcementNoticeWithdrawal'
						| 'lpaFinalComment'
						| 'lpaProofOfEvidence'
						| 'lpaQuestionnaire'
						| 'lpaStatement'
						| 'lpaWitnessesEvidence'
						| 'mainPartyCorrespondence'
						| 'newPlansDrawings'
						| 'noticeWithdrawal'
						| 'originalApplicationForm'
						| 'otherNewDocuments'
						| 'otherPartyRepresentations'
						| 'otherRelevantMatters'
						| 'otherRelevantPolicies'
						| 'ownershipCertificate'
						| 'planShowingExtentOfOrder'
						| 'planningContraventionNotice'
						| 'planningObligation'
						| 'planningOfficerReport'
						| 'planningPermission'
						| 'plansDrawings'
						| 'plansDrawingsLPA'
						| 'priorCorrespondenceWithPINS'
						| 'relatedApplications'
						| 'rule6ProofOfEvidence'
						| 'rule6Statement'
						| 'rule6WitnessesEvidence'
						| 'statementCommonGround'
						| 'stopNotice'
						| 'supplementaryPlanning'
						| 'treePreservationPlan'
						| 'uncategorised'
						| 'whoNotified'
						| 'whoNotifiedLetterToNeighbours'
						| 'whoNotifiedPressAdvert'
						| 'whoNotifiedSiteNotice';
					stage?:
						| 'appeal-decision'
						| 'appellant-case'
						| 'cancellation'
						| 'costs'
						| 'evidence'
						| 'final-comments'
						| 'internal'
						| 'lpa-questionnaire'
						| 'statements'
						| 'third-party-comments'
						| 'witnesses';
					documentURI: string;
					isLateEntry?: boolean;
					isDeleted?: boolean;
					versionAudit?:
						| {
								/** @format date-time */
								loggedAt: string;
								/** @format uuid */
								user: string;
								action: string;
								details: string;
						  }[]
						| null;
				} | null;
				allVersions?:
					| {
							/** @format uuid */
							id: string;
							version: number;
							fileName?: string;
							originalFileName?: string;
							size?: number;
							mime?: string;
							/** @format date-time */
							createdAt?: string;
							/** @format date-time */
							dateReceived?: string;
							redactionStatus: 'no_redaction_required' | 'not_redacted' | 'redacted';
							virusCheckStatus: 'affected' | 'not_scanned' | 'scanned';
							documentType?:
								| 'additionalDocumentsLPA'
								| 'appealNotification'
								| 'appellantCase'
								| 'appellantCaseCorrespondence'
								| 'appellantCaseWithdrawalLetter'
								| 'appellantCostsApplication'
								| 'appellantCostsCorrespondence'
								| 'appellantCostsDecisionLetter'
								| 'appellantCostsWithdrawal'
								| 'appellantFinalComment'
								| 'appellantProofOfEvidence'
								| 'appellantStatement'
								| 'appellantWitnessesEvidence'
								| 'applicationDecisionLetter'
								| 'article4Direction'
								| 'caseDecisionLetter'
								| 'changedDescription'
								| 'communityInfrastructureLevy'
								| 'conservationDocuments'
								| 'conservationMap'
								| 'consultationResponses'
								| 'crossTeamCorrespondence'
								| 'definitiveMapAndStatementExtract'
								| 'definitiveMapStatement'
								| 'delegatedReport'
								| 'designAccessStatement'
								| 'designAccessStatementLPA'
								| 'developmentPlanPolicies'
								| 'discontinuanceNotice'
								| 'eiaEnvironmentalStatement'
								| 'eiaEnvironmentalStatementAppellant'
								| 'eiaScopingOpinion'
								| 'eiaScreeningDirection'
								| 'eiaScreeningOpinion'
								| 'emergingPlan'
								| 'enforcementList'
								| 'enforcementNotice'
								| 'enforcementNoticePlan'
								| 'environmentalAssessment'
								| 'generalSupporting'
								| 'groundAFeeReceipt'
								| 'groundASupporting'
								| 'groundBSupporting'
								| 'groundCSupporting'
								| 'groundDSupporting'
								| 'groundESupporting'
								| 'groundFSupporting'
								| 'groundGSupporting'
								| 'groundHSupporting'
								| 'groundISupporting'
								| 'groundJSupporting'
								| 'groundKSupporting'
								| 'hearingProcess'
								| 'historicEnglandConsultation'
								| 'inquiryCore'
								| 'inquiryPostEvent'
								| 'inspectorCorrespondence'
								| 'interestedPartyComment'
								| 'localDevelopmentOrder'
								| 'lpaCaseCorrespondence'
								| 'lpaCostsApplication'
								| 'lpaCostsCorrespondence'
								| 'lpaCostsDecisionLetter'
								| 'lpaCostsWithdrawal'
								| 'lpaEnforcementNotice'
								| 'lpaEnforcementNoticePlan'
								| 'lpaEnforcementNoticeWithdrawal'
								| 'lpaFinalComment'
								| 'lpaProofOfEvidence'
								| 'lpaQuestionnaire'
								| 'lpaStatement'
								| 'lpaWitnessesEvidence'
								| 'mainPartyCorrespondence'
								| 'newPlansDrawings'
								| 'noticeWithdrawal'
								| 'originalApplicationForm'
								| 'otherNewDocuments'
								| 'otherPartyRepresentations'
								| 'otherRelevantMatters'
								| 'otherRelevantPolicies'
								| 'ownershipCertificate'
								| 'planShowingExtentOfOrder'
								| 'planningContraventionNotice'
								| 'planningObligation'
								| 'planningOfficerReport'
								| 'planningPermission'
								| 'plansDrawings'
								| 'plansDrawingsLPA'
								| 'priorCorrespondenceWithPINS'
								| 'relatedApplications'
								| 'rule6ProofOfEvidence'
								| 'rule6Statement'
								| 'rule6WitnessesEvidence'
								| 'statementCommonGround'
								| 'stopNotice'
								| 'supplementaryPlanning'
								| 'treePreservationPlan'
								| 'uncategorised'
								| 'whoNotified'
								| 'whoNotifiedLetterToNeighbours'
								| 'whoNotifiedPressAdvert'
								| 'whoNotifiedSiteNotice';
							stage?:
								| 'appeal-decision'
								| 'appellant-case'
								| 'cancellation'
								| 'costs'
								| 'evidence'
								| 'final-comments'
								| 'internal'
								| 'lpa-questionnaire'
								| 'statements'
								| 'third-party-comments'
								| 'witnesses';
							documentURI: string;
							isLateEntry?: boolean;
							isDeleted?: boolean;
							versionAudit?:
								| {
										/** @format date-time */
										loggedAt: string;
										/** @format uuid */
										user: string;
										action: string;
										details: string;
								  }[]
								| null;
					  }[]
					| null;
		  }[]
		| null;
}

export interface DocumentVersionDetails {
	/** @example "27d0fda4-8a9a-4f5a-a158-68eaea676158" */
	documentGuid?: string;
	/** @example 1 */
	version?: number;
	lastModified?: any;
	/** @example "applicationForm" */
	documentType?: string;
	/** @example false */
	published?: boolean;
	/** @example "back-office-appeals" */
	sourceSystem?: string;
	origin?: any;
	/** @example "mydoc.pdf" */
	originalFilename?: string;
	/** @example "mydoc.pdf" */
	fileName?: string;
	representative?: any;
	description?: any;
	owner?: any;
	author?: any;
	securityClassification?: any;
	/** @example "application/pdf" */
	mime?: string;
	horizonDataID?: any;
	fileMD5?: any;
	path?: any;
	virusCheckStatus?: any;
	/** @example 146995 */
	size?: number;
	/** @example "appellant_case" */
	stage?: string;
	filter1?: any;
	/** @example "document-service-uploads" */
	blobStorageContainer?: string;
	/** @example "appeal/1345264/27d0fda4-8a9a-4f5a-a158-68eaea676158/v1/mydoc.pdf" */
	blobStoragePath?: string;
	/** @example "2024-08-17T15:22:20.827Z" */
	dateCreated?: string;
	datePublished?: any;
	/** @example false */
	isDeleted?: boolean;
	/** @example false */
	isLateEntry?: boolean;
	examinationRefNo?: any;
	filter2?: any;
	/** @example "awaiting_upload" */
	publishedStatus?: string;
	publishedStatusPrev?: any;
	redactionStatusId?: any;
	/** @example false */
	redacted?: boolean;
	/** @example "https://127.0.0.1:10000/devstoreaccount1/document-service-uploads/document-service-uploads/appeal/1345264/27d0fda4-8a9a-4f5a-a158-68eaea676158/v1/mydoc.pdf" */
	documentURI?: string;
	dateReceived?: any;
}

export interface DocumentDetails {
	/** @example "27d0fda4-8a9a-4f5a-a158-68eaea676158" */
	guid?: string;
	/** @example "mydoc.pdf" */
	name?: string;
	/** @example 3779 */
	folderId?: number;
	/** @example "2024-08-17T15:22:20.827Z" */
	createdAt?: string;
	/** @example false */
	isDeleted?: boolean;
	/** @example 492 */
	caseId?: number;
	latestDocumentVersion?: {
		/** @example "27d0fda4-8a9a-4f5a-a158-68eaea676158" */
		documentId?: string;
		/** @example 1 */
		version?: number;
		/** @example "mydoc.pdf" */
		fileName?: string;
		/** @example "mydoc.pdf" */
		originalFilename?: string;
		/** @example "2024-06-11T19:42:22.713Z" */
		dateReceived?: string;
		/** @example "Unredacted" */
		redactionStatus?: string;
		/** @example "scanned" */
		virusCheckStatus?: string;
		/** @example 4688 */
		size?: number;
		/** @example "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet" */
		mime?: string;
		/** @example false */
		isLateEntry?: boolean;
		/** @example false */
		isDeleted?: boolean;
		/** @example "decision" */
		documentType?: string;
		/** @example "document-service-uploads" */
		blobStorageContainer?: string;
		/** @example "appeal/6000210/d9720f12-daf9-4f47-a842-00b9313491b8/v1/preview_renamed.xlsx" */
		blobStoragePath?: string;
	}[];
	/** @example [] */
	versionAudit?: any[];
}

export interface AuditTrailUserInfo {
	/** @example 1 */
	id?: number;
	/** @example "6f930ec9-7f6f-448c-bb50-b3b898035959" */
	azureAdUserId?: string;
	/** @example "" */
	sapId?: string;
}

export interface DocumentVersionAuditEntry {
	/** @example 1 */
	id?: number;
	/** @example "27d0fda4-8a9a-4f5a-a158-68eaea676158" */
	documentGuid?: string;
	/** @example 1 */
	version?: number;
	/** @example 1 */
	auditTrailId?: number;
	/** @example "Create" */
	action?: string;
	auditTrail?: {
		/** @example 1 */
		id?: number;
		/** @example 1 */
		appealId?: number;
		/** @example 1 */
		userId?: number;
		/** @example "2024-11-10" */
		loggedAt?: string;
		/** @example "" */
		details?: string;
		user?: {
			/** @example 1 */
			id?: number;
			/** @example "6f930ec9-7f6f-448c-bb50-b3b898035959" */
			azureAdUserId?: string;
			/** @example "" */
			sapId?: string;
		};
	};
}

export interface AppealTypeChangeRequest {
	/** @example 32 */
	newAppealTypeId?: number;
	/** @example "2024-02-02" */
	newAppealTypeFinalDate?: string;
}

export interface AppealTypeResubmitMarkInvalidRequest {
	/** @example 32 */
	newAppealTypeId?: number;
	/** @example "2024-02-02" */
	newAppealTypeFinalDate?: string;
	/** @example 12 */
	appellantCaseId?: number;
}

export interface AppealTypeTransferRequest {
	/** @example 32 */
	newAppealTypeId?: number;
}

export interface AppealTypeTransferConfirmationRequest {
	/** @example "76215416" */
	newAppealReference?: string;
}

export interface AppealTypeUpdateRequest {
	/** @example 32 */
	newAppealTypeId?: number;
}

export type AppealTypes = {
	/** @example "Appeal type name" */
	type?: string;
	/** @example "A" */
	code?: string;
	/** @example false */
	enabled?: boolean;
	/** @example "HAS" */
	shorthand?: string;
	/** @example 1 */
	id?: number;
	/** @example false */
	suppressNotifications?: boolean;
}[];

export interface CaseTeam {
	/** @example 1 */
	id?: number;
	/** @example "Ops Test" */
	name?: string;
	/** @example "opstest@email.com" */
	email?: string;
}

export type CaseTeams = {
	/** @example 1 */
	id?: number;
	/** @example "Ops Test" */
	name?: string;
	/** @example "opstest@email.com" */
	email?: string;
}[];

export interface AllAppeals {
	/** @example 57 */
	itemCount?: number;
	items?: {
		/** @example 1 */
		appealId?: number;
		/** @example "APP/Q9999/D/21/235348" */
		appealReference?: string;
		appealSite?: {
			/** @example "19 Beauchamp Road" */
			addressLine1?: string;
			/** @example "Bristol" */
			town?: string;
			/** @example "Bristol" */
			county?: string;
			/** @example "BS7 8LQ" */
			postCode?: string;
		};
		/** @example "awaiting_lpa_questionnaire" */
		appealStatus?: string;
		/** @example "household" */
		appealType?: string;
		/** @example "2024-02-16T11:43:27.096Z" */
		createdAt?: string;
		/** @example "Wiltshire Council" */
		localPlanningDepartment?: string;
		/** @example "Incomplete" */
		appellantCaseStatus?: string;
		/** @example "Incomplete" */
		lpaQuestionnaireStatus?: string;
		/** @example "2024-06-18T00:00:00.000Z" */
		dueDate?: string;
	}[];
	/** @example ["lpa_questionnaire"] */
	statuses?: string[];
	lpas?: {
		/** @example "Bristol City Council" */
		name?: string;
		/** @example "BRIS" */
		lpaCode?: string;
	}[];
	inspectors?: {
		/** @example "927c9ef9-071d-46f2-bc9e-f9071d26f26b" */
		azureAdUserId?: string;
		/** @example 22 */
		inspectorId?: number;
	}[];
	caseOfficers?: {
		/** @example "db7481a7-f77f-40e8-b481-a7f77fc0e805" */
		name?: string;
		/** @example 18 */
		inspectorId?: number;
	}[];
	/** @example 1 */
	page?: number;
	/** @example 27 */
	pageCount?: number;
	/** @example 30 */
	pageSize?: number;
}

export interface PersonalList {
	/** @example 57 */
	itemCount?: number;
	items?: {
		/** @example 1 */
		appealId?: number;
		/** @example "APP/Q9999/D/21/235348" */
		appealReference?: string;
		/** @example "awaiting_lpa_questionnaire" */
		appealStatus?: string;
		/** @example ["awaiting_event"] */
		completedStateList?: string[];
		/** @example "household" */
		appealType?: string;
		/** @example "Written" */
		procedureType?: string;
		/** @example 1 */
		lpaQuestionnaireId?: number;
		documentationSummary?: {
			appellantCase?: {
				/** @example "received" */
				status?: string;
				dueDate?: any;
				/** @example "2024-06-26T11:57:39.953Z" */
				receivedAt?: string;
			};
			lpaQuestionnaire?: {
				/** @example "not_received" */
				status?: string;
			};
		};
		appealTimetable?: {
			/** @example 1 */
			appealTimetableId?: number;
			/** @example "2024-06-18T00:00:00.000Z" */
			caseResubmissionDueDate?: string;
			/** @example "2024-06-18T00:00:00.000Z" */
			lpaQuestionnaireDueDate?: string;
			/** @example "2024-06-18T00:00:00.000Z" */
			ipCommentsDueDate?: string;
			/** @example "2024-06-18T00:00:00.000Z" */
			lpaStatementDueDate?: string;
			/** @example "2024-06-18T00:00:00.000Z" */
			finalCommentsDueDate?: string;
			/** @example "2024-06-18T00:00:00.000Z" */
			s106ObligationDueDate?: string;
			/** @example "2024-06-18T00:00:00.000Z" */
			issueDeterminationDate?: string;
			/** @example "2024-06-18T00:00:00.000Z" */
			statementOfCommonGroundDueDate?: string;
			/** @example "2024-06-18T00:00:00.000Z" */
			planningObligationDueDate?: string;
			/** @example "2024-06-18T00:00:00.000Z" */
			proofOfEvidenceAndWitnessesDueDate?: string;
			/** @example "2024-06-18T00:00:00.000Z" */
			caseManagementConferenceDueDate?: string;
		};
		/** @example "2024-06-18T00:00:00.000Z" */
		dueDate?: string;
		/** @example false */
		isParentAppeal?: boolean;
		/** @example false */
		isChildAppeal?: boolean;
		/** @example false */
		isHearingSetup?: boolean;
		/** @example false */
		hasHearingAddress?: boolean;
		/** @example false */
		awaitingLinkedAppeal?: boolean;
		costsDecision?: {
			/** @example false */
			awaitingAppellantCostsDecision?: boolean;
			/** @example false */
			awaitingLpaCostsDecision?: boolean;
		};
		/** @example 2 */
		numberOfResidencesNetChange?: number;
		/** @example false */
		isInquirySetup?: boolean;
		/** @example false */
		hasInquiryAddress?: boolean;
		/** @example "invalid reason" */
		enforcementNoticeInvalid?: string;
		/** @example false */
		isS78Expedited?: boolean;
	}[];
	/** @example ["lpa_questionnaire"] */
	statuses?: string[];
	/** @example 1 */
	page?: number;
	/** @example 27 */
	pageCount?: number;
	/** @example 30 */
	pageSize?: number;
}

export interface ManyAppeals {
	/** @example 57 */
	itemCount?: number;
	items?: {
		/** @example 1 */
		appealId?: number;
		/** @example "APP/Q9999/D/21/235348" */
		appealReference?: string;
		appealSite?: {
			/** @example "19 Beauchamp Road" */
			addressLine1?: string;
			/** @example "Bristol" */
			town?: string;
			/** @example "Bristol" */
			county?: string;
			/** @example "BS7 8LQ" */
			postCode?: string;
		};
		/** @example "awaiting_lpa_questionnaire" */
		appealStatus?: string;
		/** @example "household" */
		appealType?: string;
		/** @example "2024-02-16T11:43:27.096Z" */
		createdAt?: string;
		/** @example "Wiltshire Council" */
		localPlanningDepartment?: string;
		/** @example "Incomplete" */
		appellantCaseStatus?: string;
		/** @example "Incomplete" */
		lpaQuestionnaireStatus?: string;
		/** @example "2024-06-18T00:00:00.000Z" */
		dueDate?: string;
	}[];
}

export interface SingleAppealResponse {
	agent?: {
		/** @example 199 */
		serviceUserId?: number;
		/** @example "Some" */
		firstName?: string;
		/** @example "User" */
		lastName?: string;
		/** @example "Some Company" */
		organisationName?: string;
		/** @example "an email address" */
		email?: string;
		phoneNumber?: any;
	};
	appellant?: {
		/** @example 200 */
		serviceUserId?: number;
		/** @example "Another" */
		firstName?: string;
		/** @example "User" */
		lastName?: string;
		organisationName?: any;
		phoneNumber?: any;
	};
	allocationDetails?: any;
	/** @example 118 */
	appealId?: number;
	/** @example "6000118" */
	appealReference?: string;
	appealSite?: {
		/** @example 122 */
		addressId?: number;
		/** @example "FOR TRAINERS ONLY" */
		addressLine1?: string;
		/** @example "44 Rivervale" */
		addressLine2?: string;
		/** @example "Bridport" */
		town?: string;
		/** @example "DT6 5RN" */
		postCode?: string;
	};
	costs?: {
		appellantApplicationFolder?: {
			/** @example "118" */
			caseId?: string;
			/** @example [] */
			documents?: any[];
			/** @example 2200 */
			folderId?: number;
			/** @example "costs/appellantApplication" */
			path?: string;
		};
		appellantWithdrawalFolder?: {
			/** @example "118" */
			caseId?: string;
			/** @example [] */
			documents?: any[];
			/** @example 2201 */
			folderId?: number;
			/** @example "costs/appellantWithdrawal" */
			path?: string;
		};
		appellantCorrespondenceFolder?: {
			/** @example "118" */
			caseId?: string;
			/** @example [] */
			documents?: any[];
			/** @example 2202 */
			folderId?: number;
			/** @example "costs/appellantCorrespondence" */
			path?: string;
		};
		lpaApplicationFolder?: {
			/** @example "118" */
			caseId?: string;
			/** @example [] */
			documents?: any[];
			/** @example 2300 */
			folderId?: number;
			/** @example "costs/lpaApplication" */
			path?: string;
		};
		lpaWithdrawalFolder?: {
			/** @example "118" */
			caseId?: string;
			/** @example [] */
			documents?: any[];
			/** @example 2301 */
			folderId?: number;
			/** @example "costs/lpaWithdrawal" */
			path?: string;
		};
		lpaCorrespondenceFolder?: {
			/** @example "118" */
			caseId?: string;
			/** @example [] */
			documents?: any[];
			/** @example 2302 */
			folderId?: number;
			/** @example "costs/lpaCorrespondence" */
			path?: string;
		};
		appellantDecisionFolder?: {
			/** @example "118" */
			caseId?: string;
			/** @example [] */
			documents?: any[];
			/** @example 2401 */
			folderId?: number;
			/** @example "costs/appellantDecision" */
			path?: string;
		};
		lpaDecisionFolder?: {
			/** @example "118" */
			caseId?: string;
			/** @example [] */
			documents?: any[];
			/** @example 2402 */
			folderId?: number;
			/** @example "costs/lpaDecision" */
			path?: string;
		};
	};
	internalCorrespondence?: {
		crossTeam?: {
			/** @example "118" */
			caseId?: string;
			/** @example [] */
			documents?: any[];
			/** @example 2121 */
			folderId?: number;
			/** @example "internal/crossTeamCorrespondence" */
			path?: string;
		};
		inspector?: {
			/** @example "118" */
			caseId?: string;
			/** @example [] */
			documents?: any[];
			/** @example 2122 */
			folderId?: number;
			/** @example "internal/inspectorCorrespondence" */
			path?: string;
		};
		mainParty?: {
			/** @example "118" */
			caseId?: string;
			/** @example [] */
			documents?: any[];
			/** @example 2123 */
			folderId?: number;
			/** @example "internal/mainPartyCorrespondence" */
			path?: string;
		};
	};
	/** @example [] */
	neighbouringSites?: any[];
	/** @example "ready_to_start" */
	appealStatus?: string;
	appealTimetable?: any;
	/** @example "Householder" */
	appealType?: string;
	/** @example 118 */
	appellantCaseId?: number;
	/** @example "00000000-0000-0000-0000-000000000000" */
	caseOfficer?: string;
	decision?: {
		/** @example 2124 */
		folderId?: number;
	};
	healthAndSafety?: {
		appellantCase?: {
			details?: any;
			/** @example false */
			hasIssues?: boolean;
		};
		lpaQuestionnaire?: {
			/** @example true */
			hasIssues?: boolean;
		};
	};
	inspector?: any;
	inspectorAccess?: {
		appellantCase?: {
			details?: any;
			/** @example false */
			isRequired?: boolean;
		};
		lpaQuestionnaire?: {
			/** @example true */
			isRequired?: boolean;
		};
	};
	/** @example [] */
	otherAppeals?: any[];
	linkedAppeals?: {
		/** @example 120 */
		appealId?: number;
		/** @example "6000120" */
		appealReference?: string;
		/** @example true */
		isParentAppeal?: boolean;
		/** @example "2024-06-26T11:57:40.270Z" */
		linkingDate?: string;
		/** @example "(D) Householder" */
		appealType?: string;
		/** @example 24 */
		relationshipId?: number;
		/** @example false */
		externalSource?: boolean;
	}[];
	/** @example true */
	awaitingLinkedAppeal?: boolean;
	costsDecision?: {
		/** @example false */
		awaitingAppellantCostsDecision?: boolean;
		/** @example false */
		awaitingLpaCostsDecision?: boolean;
	};
	/** @example false */
	isParentAppeal?: boolean;
	/** @example true */
	isChildAppeal?: boolean;
	/** @example "Some Borough Council" */
	localPlanningDepartment?: string;
	/** @example "lpa@example.com" */
	lpaEmailAddress?: string;
	lpaQuestionnaireId?: any;
	/** @example "52279/APP/1/151419" */
	planningApplicationReference?: string;
	/** @example "Written" */
	procedureType?: string;
	/** @example "2024-06-26T11:57:39.953Z" */
	createdAt?: string;
	startedAt?: any;
	/** @example "2024-06-12T22:57:37.724Z" */
	validAt?: string;
	documentationSummary?: {
		appellantCase?: {
			/** @example "received" */
			status?: string;
			dueDate?: any;
			/** @example "2024-06-26T11:57:39.953Z" */
			receivedAt?: string;
		};
		lpaQuestionnaire?: {
			/** @example "not_received" */
			status?: string;
		};
	};
	/** @example [] */
	stateList?: any[];
	/** @example ["awaiting_event"] */
	completedStateList?: string[];
	cancellation?: {
		cancellationFolder?: {
			/** @example 2125 */
			folderId?: number;
			/** @example [] */
			documents?: any[];
		};
	};
}

export interface AppealExistsResponse {
	/** @example 118 */
	id?: number;
	/** @example 118 */
	appealId?: number;
	/** @example "6000118" */
	appealReference?: string;
}

export interface SingleAppellantCaseResponse {
	agriculturalHolding?: {
		/** @example true */
		isPartOfAgriculturalHolding?: boolean;
		/** @example true */
		isTenant?: boolean;
		/** @example true */
		hasOtherTenants?: boolean;
	};
	/** @example 1 */
	appealId?: number;
	/** @example "APP/Q9999/D/21/965625" */
	appealReference?: string;
	appealSite?: {
		/** @example 1 */
		addressId?: number;
		/** @example "21 The Pavement" */
		addressLine1?: string;
		/** @example "Wandsworth" */
		county?: string;
		/** @example "SW4 0HY" */
		postCode?: string;
	};
	/** @example 1 */
	appellantCaseId?: number;
	appellant?: {
		/** @example 1 */
		appellantId?: number;
		/** @example "Roger Simmons Ltd" */
		company?: string;
		/** @example "Roger Simmons" */
		name?: string;
	};
	applicant?: {
		/** @example "Fiona" */
		firstName?: string;
		/** @example "Burgess" */
		surname?: string;
	};
	developmentDescription?: {
		/** @example "A new extension has been added at the back" */
		details?: string;
		/** @example false */
		isChanged?: boolean;
	};
	/** @example true */
	isGreenBelt?: boolean;
	documents?: {
		appealStatement?: {
			/** @example 4562 */
			folderId?: number;
			/** @example [] */
			documents?: any[];
		};
		applicationForm?: {
			/** @example 4563 */
			folderId?: number;
			/** @example [] */
			documents?: any[];
		};
		decisionLetter?: {
			/** @example 4564 */
			folderId?: number;
			/** @example [] */
			documents?: any[];
		};
		newSupportingDocuments?: {
			/** @example 4569 */
			folderId?: number;
			/** @example [] */
			documents?: any[];
		};
		plansDrawings?: {
			/** @example 4570 */
			folderId?: number;
			/** @example [] */
			documents?: any[];
		};
		planningObligation?: {
			/** @example 4571 */
			folderId?: number;
			/** @example [] */
			documents?: any[];
		};
		designAccessStatement?: {
			/** @example 4572 */
			folderId?: number;
			/** @example [] */
			documents?: any[];
		};
		ownershipCertificate?: {
			/** @example 4573 */
			folderId?: number;
			/** @example [] */
			documents?: any[];
		};
		newPlansDrawings?: {
			/** @example 4574 */
			folderId?: number;
			/** @example [] */
			documents?: any[];
		};
		otherNewDocuments?: {
			/** @example 4575 */
			folderId?: number;
			/** @example [] */
			documents?: any[];
		};
		statementCommonGround?: {
			/** @example 4576 */
			folderId?: number;
			/** @example [] */
			documents?: any[];
		};
		eiaEnvironmentalStatementAppellant?: {
			/** @example 4577 */
			folderId?: number;
			/** @example [] */
			documents?: any[];
		};
	};
	/** @example "Hearing" */
	appellantProcedurePreference?: string;
	/** @example "Reason for preference" */
	appellantProcedurePreferenceDetails?: string;
	/** @example 0 */
	appellantProcedurePreferenceDuration?: number;
	/** @example 0 */
	appellantProcedurePreferenceWitnessCount?: number;
	/** @example true */
	hasAdvertisedAppeal?: boolean;
	/** @example true */
	hasDesignAndAccessStatement?: boolean;
	/** @example true */
	hasNewPlansOrDrawings?: boolean;
	/** @example true */
	hasNewSupportingDocuments?: boolean;
	/** @example true */
	hasSeparateOwnershipCertificate?: boolean;
	healthAndSafety?: {
		/** @example "There is no mobile reception at the site" */
		details?: string;
		/** @example true */
		hasIssues?: boolean;
	};
	/** @example false */
	isAppellantNamedOnApplication?: boolean;
	/** @example "Wiltshire Council" */
	localPlanningDepartment?: string;
	planningObligation?: {
		/** @example true */
		hasObligation?: boolean;
		/** @example "Finalised" */
		status?: string;
	};
	/** @example "written" */
	procedureType?: string;
	siteOwnership?: {
		/** @example true */
		areAllOwnersKnown?: boolean;
		/** @example true */
		hasAttemptedToIdentifyOwners?: boolean;
		/** @example true */
		hasToldOwners?: boolean;
		/** @example false */
		ownsAllLand?: boolean;
		/** @example true */
		ownsSomeLand?: boolean;
		/** @example "Some" */
		knowsOtherLandowners?: string;
	};
	validation?: {
		/** @example "Incomplete" */
		outcome?: string;
		/** @example ["Appellant name is not the same on the application form and appeal form","Attachments and/or appendices have not been included to the full statement of case","Other"] */
		incompleteReasons?: string[];
	};
	visibility?: {
		/** @example "The site is behind a tall hedge" */
		details?: string;
		/** @example false */
		isVisible?: boolean;
	};
	/** @example 0 */
	numberOfResidencesNetChange?: number;
	/** @example false */
	highwayLand?: boolean;
	/** @example true */
	advertInPosition?: boolean;
	/** @example true */
	landownerPermission?: boolean;
	/** @example "123456" */
	siteGridReferenceEasting?: string;
	/** @example "654321" */
	siteGridReferenceNorthing?: string;
	/** @example "My reason for appeal" */
	reasonForAppealAppellant?: string;
	/** @example "Yes" */
	anySignificantChanges?: string;
	/** @example "Other changes" */
	anySignificantChanges_otherSignificantChanges?: string;
	/** @example "Local plan changes" */
	anySignificantChanges_localPlanSignificantChanges?: string;
	/** @example "National policy changes" */
	anySignificantChanges_nationalPolicySignificantChanges?: string;
	/** @example "Court judgment changes" */
	anySignificantChanges_courtJudgementSignificantChanges?: string;
	/** @example true */
	screeningOpinionIndicatesEiaRequired?: boolean;
	/** @example true */
	ownershipCertificate?: boolean;
}

export interface UpdateCaseTeamRequest {
	/** @example "13de469c-8de6-4908-97cd-330ea73df618" */
	caseOfficerId?: string;
	/** @example "John Smith" */
	caseOfficerName?: string;
	/** @example "f7ea429b-65d8-4c44-8fc2-7f1a34069855" */
	inspectorId?: string;
	/** @example "John Smith" */
	inspectorName?: string;
	/** @example "123456" */
	padsInspectorId?: string;
	/** @example "John Smith Jr" */
	prevUserName?: string;
}

export interface UpdateCaseTeamResponse {
	/** @example "13de469c-8de6-4908-97cd-330ea73df618" */
	caseOfficerId?: string;
	/** @example "f7ea429b-65d8-4c44-8fc2-7f1a34069855" */
	inspectorId?: string;
	/** @example "123456" */
	padsInspectorId?: string;
}

export interface StartCaseRequest {
	/** @example "2024-05-09" */
	startDate?: string;
	/** @example "written" */
	procedureType?: string;
	/** @example "2024-05-09T12:00:00.000Z" */
	hearingStartTime?: string;
	inquiry?: {
		/** @example "2024-05-09T12:00:00.000Z" */
		inquiryStartTime?: string;
		/** @example "123 my home, London" */
		inquiryAddress?: string;
		/** @example "5" */
		inquiryEstimationDays?: string;
		timetable?: {
			/** @example "2024-05-09T00:00:00.000Z" */
			lpaQuestionnaireDueDate?: string;
			/** @example "2024-05-10T00:00:00.000Z" */
			statementDueDate?: string;
			/** @example "2024-05-11T00:00:00.000Z" */
			ipCommentsDueDate?: string;
			/** @example "2024-05-12T00:00:00.000Z" */
			statementOfCommonGroundDueDate?: string;
			/** @example "2024-05-13T00:00:00.000Z" */
			proofOfEvidenceAndWitnessesDueDate?: string;
			/** @example "2024-05-15T00:00:00.000Z" */
			caseManagementConferenceDueDate?: string;
			/** @example "2024-05-14T00:00:00.000Z" */
			planningObligationDueDate?: string;
		};
	};
}

export interface StartCaseResponse {
	/** @example "2024-08-09" */
	finalCommentReviewDate?: string;
	/** @example "2024-08-10" */
	issueDeterminationDate?: string;
	/** @example "2024-08-11" */
	lpaQuestionnaireDueDate?: string;
	/** @example "2024-08-12" */
	statementReviewDate?: string;
}

export interface StartCaseNotifyPreviewResponse {
	appellant?: {
		/** @example "Rendered HTML for appellant preview" */
		renderedHtml?: string;
	};
	lpa?: {
		/** @example "Rendered HTML for LPA preview" */
		renderedHtml?: string;
	};
}

export interface CancelEnforcementNoticeWithdrawalResponse {
	appellant?: {
		/** @example "Rendered HTML for appellant preview" */
		renderedHtml?: string;
	};
	lpa?: {
		/** @example "Rendered HTML for LPA preview" */
		renderedHtml?: string;
	};
}

export interface SingleLPAQuestionnaireResponse {
	affectsListedBuildingDetails?: {
		/** @example "654321" */
		listEntry?: string;
	}[];
	/** @example 1 */
	appealId?: number;
	/** @example "APP/Q9999/D/21/526184" */
	appealReference?: string;
	appealSite?: {
		/** @example "92 Huntsmoor Road" */
		addressLine1?: string;
		/** @example "Tadley" */
		county?: string;
		/** @example "RG26 4BX" */
		postCode?: string;
	};
	/** @example "2024-05-09T01:00:00.000Z" */
	communityInfrastructureLevyAdoptionDate?: string;
	designatedSites?: {
		/** @example "cSAC" */
		name?: string;
		/** @example "candidate special area of conservation" */
		description?: string;
	}[];
	/** @example "" */
	developmentDescription?: string;
	documents?: {
		communityInfrastructureLevy?: {
			/** @example 1 */
			folderId?: number;
			/** @example "path/to/document/folder" */
			path?: string;
			documents?: {
				/** @example "fdadc281-f686-40ee-97cf-9bafdd02b1cb" */
				id?: string;
				/** @example "an appeal related document.pdf" */
				name?: string;
				/** @example 1 */
				folderId?: number;
				/** @example 2 */
				caseId?: number;
			}[];
		};
		conservationAreaMapAndGuidance?: {
			/** @example 1 */
			folderId?: number;
			/** @example "path/to/document/folder" */
			path?: string;
			documents?: {
				/** @example "fdadc281-f686-40ee-97cf-9bafdd02b1cb" */
				id?: string;
				/** @example "an appeal related document.pdf" */
				name?: string;
				/** @example 1 */
				folderId?: number;
				/** @example 2 */
				caseId?: number;
			}[];
		};
		consultationResponses?: {
			/** @example 1 */
			folderId?: number;
			/** @example "path/to/document/folder" */
			path?: string;
			documents?: {
				/** @example "fdadc281-f686-40ee-97cf-9bafdd02b1cb" */
				id?: string;
				/** @example "an appeal related document.pdf" */
				name?: string;
				/** @example 1 */
				folderId?: number;
				/** @example 2 */
				caseId?: number;
			}[];
		};
		definitiveMapAndStatement?: {
			/** @example 1 */
			folderId?: number;
			/** @example "path/to/document/folder" */
			path?: string;
			documents?: {
				/** @example "fdadc281-f686-40ee-97cf-9bafdd02b1cb" */
				id?: string;
				/** @example "an appeal related document.pdf" */
				name?: string;
				/** @example 1 */
				folderId?: number;
				/** @example 2 */
				caseId?: number;
			}[];
		};
		emergingPlans?: {
			/** @example 1 */
			folderId?: number;
			/** @example "path/to/document/folder" */
			path?: string;
			documents?: {
				/** @example "fdadc281-f686-40ee-97cf-9bafdd02b1cb" */
				id?: string;
				/** @example "an appeal related document.pdf" */
				name?: string;
				/** @example 1 */
				folderId?: number;
				/** @example 2 */
				caseId?: number;
			}[];
		};
		environmentalStatementResponses?: {
			/** @example 1 */
			folderId?: number;
			/** @example "path/to/document/folder" */
			path?: string;
			documents?: {
				/** @example "fdadc281-f686-40ee-97cf-9bafdd02b1cb" */
				id?: string;
				/** @example "an appeal related document.pdf" */
				name?: string;
				/** @example 1 */
				folderId?: number;
				/** @example 2 */
				caseId?: number;
			}[];
		};
		issuedScreeningOption?: {
			/** @example 1 */
			folderId?: number;
			/** @example "path/to/document/folder" */
			path?: string;
			documents?: {
				/** @example "fdadc281-f686-40ee-97cf-9bafdd02b1cb" */
				id?: string;
				/** @example "an appeal related document.pdf" */
				name?: string;
				/** @example 1 */
				folderId?: number;
				/** @example 2 */
				caseId?: number;
			}[];
		};
		lettersToNeighbours?: {
			/** @example 1 */
			folderId?: number;
			/** @example "path/to/document/folder" */
			path?: string;
			documents?: {
				/** @example "fdadc281-f686-40ee-97cf-9bafdd02b1cb" */
				id?: string;
				/** @example "an appeal related document.pdf" */
				name?: string;
				/** @example 1 */
				folderId?: number;
				/** @example 2 */
				caseId?: number;
			}[];
		};
		otherRelevantPolicies?: {
			/** @example 1 */
			folderId?: number;
			/** @example "path/to/document/folder" */
			path?: string;
			documents?: {
				/** @example "fdadc281-f686-40ee-97cf-9bafdd02b1cb" */
				id?: string;
				/** @example "an appeal related document.pdf" */
				name?: string;
				/** @example 1 */
				folderId?: number;
				/** @example 2 */
				caseId?: number;
			}[];
		};
		planningOfficersReport?: {
			/** @example 1 */
			folderId?: number;
			/** @example "path/to/document/folder" */
			path?: string;
			documents?: {
				/** @example "fdadc281-f686-40ee-97cf-9bafdd02b1cb" */
				id?: string;
				/** @example "an appeal related document.pdf" */
				name?: string;
				/** @example 1 */
				folderId?: number;
				/** @example 2 */
				caseId?: number;
			}[];
		};
		policiesFromStatutoryDevelopment?: {
			/** @example 1 */
			folderId?: number;
			/** @example "path/to/document/folder" */
			path?: string;
			documents?: {
				/** @example "fdadc281-f686-40ee-97cf-9bafdd02b1cb" */
				id?: string;
				/** @example "an appeal related document.pdf" */
				name?: string;
				/** @example 1 */
				folderId?: number;
				/** @example 2 */
				caseId?: number;
			}[];
		};
		pressAdvert?: {
			/** @example 1 */
			folderId?: number;
			/** @example "path/to/document/folder" */
			path?: string;
			documents?: {
				/** @example "fdadc281-f686-40ee-97cf-9bafdd02b1cb" */
				id?: string;
				/** @example "an appeal related document.pdf" */
				name?: string;
				/** @example 1 */
				folderId?: number;
				/** @example 2 */
				caseId?: number;
			}[];
		};
		relevantPartiesNotification?: {
			/** @example 1 */
			folderId?: number;
			/** @example "path/to/document/folder" */
			path?: string;
			documents?: {
				/** @example "fdadc281-f686-40ee-97cf-9bafdd02b1cb" */
				id?: string;
				/** @example "an appeal related document.pdf" */
				name?: string;
				/** @example 1 */
				folderId?: number;
				/** @example 2 */
				caseId?: number;
			}[];
		};
		representationsFromOtherParties?: {
			/** @example 1 */
			folderId?: number;
			/** @example "path/to/document/folder" */
			path?: string;
			documents?: {
				/** @example "fdadc281-f686-40ee-97cf-9bafdd02b1cb" */
				id?: string;
				/** @example "an appeal related document.pdf" */
				name?: string;
				/** @example 1 */
				folderId?: number;
				/** @example 2 */
				caseId?: number;
			}[];
		};
		responsesOrAdvice?: {
			/** @example 1 */
			folderId?: number;
			/** @example "path/to/document/folder" */
			path?: string;
			documents?: {
				/** @example "fdadc281-f686-40ee-97cf-9bafdd02b1cb" */
				id?: string;
				/** @example "an appeal related document.pdf" */
				name?: string;
				/** @example 1 */
				folderId?: number;
				/** @example 2 */
				caseId?: number;
			}[];
		};
		screeningDirection?: {
			/** @example 1 */
			folderId?: number;
			/** @example "path/to/document/folder" */
			path?: string;
			documents?: {
				/** @example "fdadc281-f686-40ee-97cf-9bafdd02b1cb" */
				id?: string;
				/** @example "an appeal related document.pdf" */
				name?: string;
				/** @example 1 */
				folderId?: number;
				/** @example 2 */
				caseId?: number;
			}[];
		};
		scopingOpinion?: {
			/** @example 1 */
			folderId?: number;
			/** @example "path/to/document/folder" */
			path?: string;
			documents?: {
				/** @example "fdadc281-f686-40ee-97cf-9bafdd02b1cb" */
				id?: string;
				/** @example "an appeal related document.pdf" */
				name?: string;
				/** @example 1 */
				folderId?: number;
				/** @example 2 */
				caseId?: number;
			}[];
		};
		siteNotice?: {
			/** @example 1 */
			folderId?: number;
			/** @example "path/to/document/folder" */
			path?: string;
			documents?: {
				/** @example "fdadc281-f686-40ee-97cf-9bafdd02b1cb" */
				id?: string;
				/** @example "an appeal related document.pdf" */
				name?: string;
				/** @example 1 */
				folderId?: number;
				/** @example 2 */
				caseId?: number;
			}[];
		};
		supplementaryPlanningtestDocuments?: {
			/** @example 1 */
			folderId?: number;
			/** @example "path/to/document/folder" */
			path?: string;
			documents?: {
				/** @example "fdadc281-f686-40ee-97cf-9bafdd02b1cb" */
				id?: string;
				/** @example "an appeal related document.pdf" */
				name?: string;
				/** @example 1 */
				folderId?: number;
				/** @example 2 */
				caseId?: number;
			}[];
		};
		treePreservationOrder?: {
			/** @example 1 */
			folderId?: number;
			/** @example "path/to/document/folder" */
			path?: string;
			documents?: {
				/** @example "fdadc281-f686-40ee-97cf-9bafdd02b1cb" */
				id?: string;
				/** @example "an appeal related document.pdf" */
				name?: string;
				/** @example 1 */
				folderId?: number;
				/** @example 2 */
				caseId?: number;
			}[];
		};
		historicEnglandConsultation?: {
			/** @example 1 */
			folderId?: number;
			/** @example "path/to/document/folder" */
			path?: string;
			documents?: {
				/** @example "fdadc281-f686-40ee-97cf-9bafdd02b1cb" */
				id?: string;
				/** @example "an appeal related document.pdf" */
				name?: string;
				/** @example 1 */
				folderId?: number;
				/** @example 2 */
				caseId?: number;
			}[];
		};
		localDevelopmentOrder?: {
			/** @example 1 */
			folderId?: number;
			/** @example "path/to/document/folder" */
			path?: string;
			documents?: {
				/** @example "fdadc281-f686-40ee-97cf-9bafdd02b1cb" */
				id?: string;
				/** @example "an appeal related document.pdf" */
				name?: string;
				/** @example 1 */
				folderId?: number;
				/** @example 2 */
				caseId?: number;
			}[];
		};
		planningContraventionNotice?: {
			/** @example 1 */
			folderId?: number;
			/** @example "path/to/document/folder" */
			path?: string;
			documents?: {
				/** @example "fdadc281-f686-40ee-97cf-9bafdd02b1cb" */
				id?: string;
				/** @example "an appeal related document.pdf" */
				name?: string;
				/** @example 1 */
				folderId?: number;
				/** @example 2 */
				caseId?: number;
			}[];
		};
		enforcementNoticePlan?: {
			/** @example 1 */
			folderId?: number;
			/** @example "path/to/document/folder" */
			path?: string;
			documents?: {
				/** @example "fdadc281-f686-40ee-97cf-9bafdd02b1cb" */
				id?: string;
				/** @example "an appeal related document.pdf" */
				name?: string;
				/** @example 1 */
				folderId?: number;
				/** @example 2 */
				caseId?: number;
			}[];
		};
		enforcementNotice?: {
			/** @example 1 */
			folderId?: number;
			/** @example "path/to/document/folder" */
			path?: string;
			documents?: {
				/** @example "fdadc281-f686-40ee-97cf-9bafdd02b1cb" */
				id?: string;
				/** @example "an appeal related document.pdf" */
				name?: string;
				/** @example 1 */
				folderId?: number;
				/** @example 2 */
				caseId?: number;
			}[];
		};
		planningPermission?: {
			/** @example 1 */
			folderId?: number;
			/** @example "path/to/document/folder" */
			path?: string;
			documents?: {
				/** @example "fdadc281-f686-40ee-97cf-9bafdd02b1cb" */
				id?: string;
				/** @example "an appeal related document.pdf" */
				name?: string;
				/** @example 1 */
				folderId?: number;
				/** @example 2 */
				caseId?: number;
			}[];
		};
		additionalDocumentsLPA?: {
			/** @example 1 */
			folderId?: number;
			/** @example "path/to/document/folder" */
			path?: string;
			documents?: {
				/** @example "fdadc281-f686-40ee-97cf-9bafdd02b1cb" */
				id?: string;
				/** @example "an appeal related document.pdf" */
				name?: string;
				/** @example 1 */
				folderId?: number;
				/** @example 2 */
				caseId?: number;
			}[];
		};
		designAccessStatementLPA?: {
			/** @example 1 */
			folderId?: number;
			/** @example "path/to/document/folder" */
			path?: string;
			documents?: {
				/** @example "fdadc281-f686-40ee-97cf-9bafdd02b1cb" */
				id?: string;
				/** @example "an appeal related document.pdf" */
				name?: string;
				/** @example 1 */
				folderId?: number;
				/** @example 2 */
				caseId?: number;
			}[];
		};
		plansDrawingsLPA?: {
			/** @example 1 */
			folderId?: number;
			/** @example "path/to/document/folder" */
			path?: string;
			documents?: {
				/** @example "fdadc281-f686-40ee-97cf-9bafdd02b1cb" */
				id?: string;
				/** @example "an appeal related document.pdf" */
				name?: string;
				/** @example 1 */
				folderId?: number;
				/** @example 2 */
				caseId?: number;
			}[];
		};
	};
	/** @example true */
	doesAffectAListedBuilding?: boolean;
	/** @example true */
	doesAffectAScheduledMonument?: boolean;
	/** @example true */
	doesSiteHaveHealthAndSafetyIssues?: boolean;
	/** @example true */
	doesSiteRequireInspectorAccess?: boolean;
	/** @example "Some extra conditions" */
	extraConditions?: string;
	/** @example true */
	hasCommunityInfrastructureLevy?: boolean;
	/** @example true */
	hasCompletedAnEnvironmentalStatement?: boolean;
	/** @example true */
	hasExtraConditions?: boolean;
	/** @example true */
	hasProtectedSpecies?: boolean;
	/** @example true */
	hasRepresentationsFromOtherParties?: boolean;
	/** @example true */
	hasResponsesOrStandingAdviceToUpload?: boolean;
	/** @example true */
	hasStatementOfCase?: boolean;
	/** @example true */
	hasStatutoryConsultees?: boolean;
	/** @example true */
	hasSupplementaryPlanningDocuments?: boolean;
	/** @example "There is no mobile signal at the property" */
	healthAndSafetyDetails?: string;
	/** @example true */
	inCAOrrelatesToCA?: boolean;
	/** @example true */
	includesScreeningOption?: boolean;
	/** @example 2 */
	inquiryDays?: number;
	/** @example "The entrance is at the back of the property" */
	inspectorAccessDetails?: string;
	/** @example true */
	isCommunityInfrastructureLevyFormallyAdopted?: boolean;
	/** @example true */
	isConservationArea?: boolean;
	/** @example true */
	isCorrectAppealType?: boolean;
	/** @example true */
	isEnvironmentalStatementRequired?: boolean;
	/** @example true */
	isGypsyOrTravellerSite?: boolean;
	/** @example true */
	isListedBuilding?: boolean;
	/** @example true */
	isPublicRightOfWay?: boolean;
	/** @example true */
	isSensitiveArea?: boolean;
	/** @example true */
	isSiteVisible?: boolean;
	/** @example true */
	isTheSiteWithinAnAONB?: boolean;
	/** @example true */
	noticeRelatesToBuildingEngineeringMiningOther?: boolean;
	/** @example 25 */
	siteAreaSquareMetres?: number;
	/** @example 30 */
	areaOfAllegedBreachInSquareMetres?: number;
	/** @example 24 */
	floorSpaceCreatedByBreachInSquareMetres?: number;
	/** @example true */
	changeOfUseRefuseOrWaste?: boolean;
	/** @example true */
	changeOfUseMineralExtraction?: boolean;
	/** @example true */
	changeOfUseMineralStorage?: boolean;
	/** @example true */
	relatesToErectionOfBuildingOrBuildings?: boolean;
	/** @example true */
	relatesToBuildingWithAgriculturalPurpose?: boolean;
	/** @example true */
	relatesToBuildingSingleDwellingHouse?: boolean;
	/** @example "123 Main Street" */
	affectedTrunkRoadName?: string;
	/** @example true */
	isSiteOnCrownLand?: boolean;
	/** @example "the right to develop" */
	article4AffectedDevelopmentRights?: string;
	listedBuildingDetails?: {
		/** @example "123456" */
		listEntry?: string;
	}[];
	/** @example "Wiltshire Council" */
	localPlanningDepartment?: string;
	lpaNotificationMethods?: {
		/** @example "A site notice" */
		name?: string;
	}[];
	/** @example 1 */
	lpaQuestionnaireId?: number;
	/** @example true */
	meetsOrExceedsThresholdOrCriteriaInColumn2?: boolean;
	otherAppeals?: {
		/** @example 1 */
		appealId?: number;
		/** @example "APP/Q9999/D/21/725284" */
		appealReference?: string;
	}[];
	/** @example "Written" */
	procedureType?: string;
	/** @example "Schedule 1" */
	scheduleType?: string;
	/** @example "The area is prone to flooding" */
	sensitiveAreaDetails?: string;
	/** @example true */
	isGreenBelt?: boolean;
	/** @example "Some other people need to be consulted" */
	statutoryConsulteesDetails?: string;
	validation?: {
		/** @example "Incomplete" */
		outcome?: string;
		/** @example ["Documents or information are missing","Policies are missing","Other"] */
		incompleteReasons?: string[];
	};
	/** @example "The inspector needs to access the neighbouring site" */
	reasonForNeighbourVisits?: string;
	/** @example true */
	preserveGrantLoan?: boolean;
	/** @example true */
	isSiteInAreaOfSpecialControlAdverts?: boolean;
	/** @example true */
	wasApplicationRefusedDueToHighwayOrTraffic?: boolean;
	/** @example true */
	didAppellantSubmitCompletePhotosAndPlans?: boolean;
	/** @example "List of documents before decision" */
	listOfDocumentsBeforeDecision?: string;
	/** @example "Yes" */
	anySignificantChangesLpa?: string;
	/** @example "Other significant changes" */
	anySignificantChangesLpa_otherSignificantChanges?: string;
	/** @example "Local plan significant changes" */
	anySignificantChangesLpa_localPlanSignificantChanges?: string;
	/** @example "National policy significant changes" */
	anySignificantChangesLpa_nationalPolicySignificantChanges?: string;
	/** @example "Court judgement significant changes" */
	anySignificantChangesLpa_courtJudgementSignificantChanges?: string;
	agent?: {
		/** @example "test@136s7.com" */
		email?: string;
		/** @example "John" */
		firstName?: string;
		/** @example "Smith" */
		lastName?: string;
		/** @example "Smith Inc." */
		organisationName?: string;
		/** @example "09876 543 210" */
		phoneNumber?: string;
		/** @example 1 */
		serviceUserId?: number;
	};
	anySignificantChanges?: any;
	anySignificantChanges_courtJudgementSignificantChanges?: any;
	anySignificantChanges_localPlanSignificantChanges?: any;
	anySignificantChanges_nationalPolicySignificantChanges?: any;
	anySignificantChanges_otherSignificantChanges?: any;
	appealRule6Parties?: object;
	/** @example "assign_case_officer" */
	appealStatus?: string;
	/** @example "Householder" */
	appealType?: string;
	appellant?: {
		/** @example "test@1367.com" */
		email?: string;
		/** @example "Lee" */
		firstName?: string;
		/** @example "Thornton" */
		lastName?: string;
		/** @example "Thornton LTD" */
		organisationName?: string;
		/** @example "01234 567 890" */
		phoneNumber?: string;
		/** @example 1 */
		serviceUserId?: number;
	};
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
	documentationSummary?: {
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
	};
	floorSpaceSquareMetres?: any;
	/** @example true */
	hasAdvertisedAppeal?: boolean;
	healthAndSafety?: {
		/** @example "There may be no mobile reception at the site" */
		details?: string;
		/** @example true */
		hasIssues?: boolean;
	};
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
	linkedAppeals?: any[];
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
}

export interface UpdateAppellantCaseRequest {
	/** @example "2024-12-13" */
	appealDueDate?: string;
	/** @example "Fiona" */
	applicantFirstName?: string;
	/** @example "Burgess" */
	applicantSurname?: string;
	/** @example true */
	areAllOwnersKnown?: boolean;
	/** @example true */
	hasAdvertisedAppeal?: boolean;
	/** @example true */
	hasAttemptedToIdentifyOwners?: boolean;
	/** @example true */
	hasHealthAndSafetyIssues?: boolean;
	/** @example "There is no mobile reception at the site" */
	healthAndSafetyIssues?: string;
	incompleteReasons?: {
		/** @example 1 */
		id?: number;
		/** @example ["Incomplete reason 1","Incomplete reason 2","Incomplete reason 3"] */
		text?: string[];
	}[];
	invalidReasons?: {
		/** @example 1 */
		id?: number;
		/** @example ["Invalid reason 1","Invalid reason 2","Invalid reason 3"] */
		text?: string[];
	}[];
	/** @example false */
	isSiteFullyOwned?: boolean;
	/** @example true */
	isSitePartiallyOwned?: boolean;
	/** @example false */
	isSiteVisibleFromPublicRoad?: boolean;
	/** @example "valid" */
	validationOutcome?: string;
	/** @example "The site is behind a tall hedge" */
	visibilityRestrictions?: string;
	/** @example true */
	isGreenBelt?: boolean;
	/** @example "Hearing" */
	appellantProcedurePreference?: string;
	/** @example "Reason for preference" */
	appellantProcedurePreferenceDetails?: string;
	/** @example 3 */
	appellantProcedurePreferenceDuration?: number;
	/** @example 2 */
	appellantProcedurePreferenceWitnessCount?: number;
	/** @example 0 */
	numberOfResidencesNetChange?: number;
	/** @example false */
	highwayLand?: boolean;
	/** @example true */
	advertInPosition?: boolean;
	/** @example true */
	landownerPermission?: boolean;
	/** @example "123456" */
	siteGridReferenceEasting?: string;
	/** @example "654321" */
	siteGridReferenceNorthing?: string;
	/** @example "Residential" */
	siteUseAtTimeOfApplication?: string;
	/** @example "existing-development" */
	applicationMadeUnderActSection?: string;
	/** @example "My reason for appeal" */
	reasonForAppealAppellant?: string;
	/** @example true */
	screeningOpinionIndicatesEiaRequired?: boolean;
}

export type UpdateAppellantCaseResponse = object;

export interface EnforcementValidNotifyPreviewRequest {
	/** @example true */
	groundABarred?: boolean;
	/** @example "some other information" */
	otherInformation?: string;
}

export interface EnforcementValidNotifyPreviewResponse {
	appellant?: {
		/** @example "Rendered HTML for appellant preview" */
		renderedHtml?: string;
	};
	lpa?: {
		/** @example "Rendered HTML for LPA preview" */
		renderedHtml?: string;
	};
}

export interface UpdateLPAQuestionnaireRequest {
	/** @example [1,2,3] */
	designatedSites?: number[];
	/** @example true */
	doesAffectAListedBuilding?: boolean;
	/** @example true */
	doesAffectAScheduledMonument?: boolean;
	/** @example true */
	hasCompletedAnEnvironmentalStatement?: boolean;
	/** @example true */
	hasProtectedSpecies?: boolean;
	/** @example true */
	includesScreeningOption?: boolean;
	incompleteReasons?: {
		/** @example 1 */
		id?: number;
		/** @example ["Incomplete reason 1","Incomplete reason 2","Incomplete reason 3"] */
		text?: string[];
	}[];
	/** @example true */
	isConservationArea?: boolean;
	/** @example true */
	isEnvironmentalStatementRequired?: boolean;
	/** @example true */
	isGypsyOrTravellerSite?: boolean;
	/** @example true */
	isListedBuilding?: boolean;
	/** @example true */
	isPublicRightOfWay?: boolean;
	/** @example true */
	isSensitiveArea?: boolean;
	/** @example true */
	isTheSiteWithinAnAONB?: boolean;
	/** @example "2024-06-21" */
	lpaQuestionnaireDueDate?: string;
	/** @example true */
	meetsOrExceedsThresholdOrCriteriaInColumn2?: boolean;
	/** @example 1 */
	scheduleType?: number;
	/** @example "The area is liable to flooding" */
	sensitiveAreaDetails?: string;
	/** @example "incomplete" */
	validationOutcome?: string;
	/** @example true */
	isGreenBelt?: boolean;
	/** @example true */
	preserveGrantLoan?: boolean;
	/** @example true */
	noticeRelatesToBuildingEngineeringMiningOther?: boolean;
	/** @example 25 */
	siteAreaSquareMetres?: number;
	/** @example 30 */
	areaOfAllegedBreachInSquareMetres?: number;
	/** @example 24 */
	floorSpaceCreatedByBreachInSquareMetres?: number;
	/** @example true */
	changeOfUseRefuseOrWaste?: boolean;
	/** @example true */
	changeOfUseMineralExtraction?: boolean;
	/** @example true */
	changeOfUseMineralStorage?: boolean;
	/** @example true */
	relatesToErectionOfBuildingOrBuildings?: boolean;
	/** @example true */
	relatesToBuildingWithAgriculturalPurpose?: boolean;
	/** @example true */
	relatesToBuildingSingleDwellingHouse?: boolean;
	/** @example "123 Main Street" */
	affectedTrunkRoadName?: string;
	/** @example true */
	isSiteOnCrownLand?: boolean;
	/** @example "the right to develop" */
	article4AffectedDevelopmentRights?: string;
}

export interface UpdateLPAQuestionnaireResponse {
	validationOutcome?: {
		/** @example 11 */
		id?: number;
		/** @example "Complete" */
		name?: string;
	};
}

export type AllAppellantCaseIncompleteReasonsResponse = {
	/** @example 1 */
	id?: number;
	/** @example "Incomplete reason" */
	name?: string;
	/** @example true */
	hasText?: boolean;
}[];

export type AllAppellantCaseInvalidReasonsResponse = {
	/** @example 1 */
	id?: number;
	/** @example "Invalid reason" */
	name?: string;
	/** @example true */
	hasText?: boolean;
}[];

export type AllLPAQuestionnaireIncompleteReasonsResponse = {
	/** @example 1 */
	id?: number;
	/** @example "Incomplete reason" */
	name?: string;
	/** @example true */
	hasText?: boolean;
}[];

export type AllocationSpecialismsResponse = {
	/** @example 1 */
	id?: number;
	/** @example "Specialism" */
	name?: string;
}[];

export type AllocationLevelsResponse = {
	/** @example "B" */
	level?: string;
	/** @example 3 */
	band?: number;
}[];

export interface AppealAllocation {
	/** @example "A" */
	level?: string;
	/** @example [70,71,72] */
	specialisms?: number[];
}

export type AllDesignatedSitesResponse = {
	/** @example "cSAC" */
	name?: string;
	/** @example "candidate special area of conservation" */
	description?: string;
	/** @example 1 */
	id?: number;
}[];

export type AllKnowledgeOfOtherLandownersResponse = {
	/** @example "Yes" */
	name?: string;
	/** @example 1 */
	id?: number;
}[];

export type AllLPANotificationMethodsResponse = {
	/** @example "A site notice" */
	name?: string;
	/** @example "notice" */
	key?: string;
	/** @example 1 */
	id?: number;
}[];

export type AllLPAQuestionnaireValidationOutcomesResponse = {
	/** @example "Complete" */
	name?: string;
	/** @example 1 */
	id?: number;
}[];

export type AllPlanningObligationStatusesResponse = {
	/** @example "Finalised" */
	name?: string;
	/** @example 1 */
	id?: number;
}[];

export type AllProcedureTypesResponse = {
	/** @example "Hearing" */
	name?: string;
	/** @example 1 */
	id?: number;
}[];

export type AllScheduleTypesResponse = {
	/** @example "Schedule 1" */
	name?: string;
	/** @example 1 */
	id?: number;
}[];

export type AllRepresentationRejectionReasonsResponse = {
	/** @example 1 */
	id?: number;
	/** @example "Rejection reason" */
	name?: string;
	/** @example true */
	hasText?: boolean;
}[];

export type AllSiteVisitTypesResponse = {
	/** @example "Access required" */
	name?: string;
	/** @example 1 */
	id?: number;
}[];

export type AllGroundsResponse = {
	/** @example "Access required" */
	name?: string;
	/** @example 1 */
	id?: number;
}[];

export type AllAppellantCaseValidationOutcomesResponse = {
	/** @example "Valid" */
	name?: string;
	/** @example 1 */
	id?: number;
}[];

export interface SingleAppellantResponse {
	/** @example "Fiona Burgess" */
	agentName?: string;
	/** @example 1 */
	appellantId?: number;
	/** @example "Sophie Skinner Ltd" */
	company?: string;
	/** @example "sophie.skinner@example.com" */
	email?: string;
	/** @example "Sophie Skinner" */
	name?: string;
}

export interface UpdateAppellantRequest {
	/** @example "Eva Sharma" */
	name?: string;
}

export interface UpdateAppellantResponse {
	/** @example "Eva Sharma" */
	name?: string;
}

export interface SingleAddressResponse {
	/** @example 1 */
	addressId?: number;
	/** @example "1 Grove Cottage" */
	addressLine1?: string;
	/** @example "Shotesham Road" */
	addressLine2?: string;
	/** @example "United Kingdom" */
	country?: string;
	/** @example "Devon" */
	county?: string;
	/** @example "NR35 2ND" */
	postcode?: string;
	/** @example "Woodton" */
	town?: string;
}

export interface UpdateAddressRequest {
	/** @example "1 Grove Cottage" */
	addressLine1?: string;
	/** @example "Shotesham Road" */
	addressLine2?: string;
	/** @example "United Kingdom" */
	country?: string;
	/** @example "Devon" */
	county?: string;
	/** @example "NR35 2ND" */
	postcode?: string;
	/** @example "Woodton" */
	town?: string;
}

export interface UpdateAddressResponse {
	/** @example "1 Grove Cottage" */
	addressLine1?: string;
	/** @example "Shotesham Road" */
	addressLine2?: string;
	/** @example "United Kingdom" */
	country?: string;
	/** @example "Devon" */
	county?: string;
	/** @example "NR35 2ND" */
	postcode?: string;
	/** @example "Woodton" */
	town?: string;
}

export interface NeighbouringSiteCreateResponse {
	/** @example 1 */
	siteId?: number;
	address?: {
		/** @example "1 Grove Cottage" */
		addressLine1?: string;
		/** @example "Shotesham Road" */
		addressLine2?: string;
		/** @example "United Kingdom" */
		country?: string;
		/** @example "Devon" */
		county?: string;
		/** @example "NR35 2ND" */
		postcode?: string;
		/** @example "Woodton" */
		town?: string;
	};
}

export interface NeighbouringSiteUpdateRequest {
	/** @example 1 */
	siteId?: number;
	address?: {
		/** @example "1 Grove Cottage" */
		addressLine1?: string;
		/** @example "Shotesham Road" */
		addressLine2?: string;
		/** @example "United Kingdom" */
		country?: string;
		/** @example "Devon" */
		county?: string;
		/** @example "NR35 2ND" */
		postcode?: string;
		/** @example "Woodton" */
		town?: string;
	};
}

export interface NeighbouringSiteUpdateResponse {
	/** @example 1 */
	siteId?: number;
}

export interface NeighbouringSiteDeleteRequest {
	/** @example 1 */
	siteId?: number;
}

export interface UpdateAppealTimetableRequest {
	/** @example "2024-08-09" */
	finalCommentReviewDate?: string;
	/** @example "2024-08-10" */
	issueDeterminationDate?: string;
	/** @example "2024-08-11" */
	lpaQuestionnaireDueDate?: string;
	/** @example "2024-08-12" */
	statementReviewDate?: string;
	/** @example "2024-08-12" */
	statementOfCommonGroundDueDate?: string;
	/** @example "2024-08-13" */
	planningObligationDueDate?: string;
	/** @example "2024-08-14" */
	proofOfEvidenceAndWitnessesDueDate?: string;
	/** @example "2024-08-15" */
	caseManagementConferenceDueDate?: string;
}

export interface UpdateAppealTimetableResponse {
	/** @example "2024-08-09T01:00:00.000Z" */
	finalCommentReviewDate?: string;
	/** @example "2024-08-10T01:00:00.000Z" */
	issueDeterminationDate?: string;
	/** @example "2024-08-11T01:00:00.000Z" */
	lpaQuestionnaireDueDate?: string;
	/** @example "2024-08-12T01:00:00.000Z" */
	statementReviewDate?: string;
	/** @example "2024-08-12T01:00:00.000Z" */
	statementOfCommonGroundDueDate?: string;
	/** @example "2024-08-13T01:00:00.000Z" */
	planningObligationDueDate?: string;
	/** @example "2024-08-14T01:00:00.000Z" */
	proofOfEvidenceAndWitnessesDueDate?: string;
	/** @example "2024-08-15T00:00:00.000Z" */
	caseManagementConferenceDueDate?: string;
}

export interface CalculateAppealTimetableResponse {
	/** @example "2024-08-09T01:00:00.000Z" */
	finalCommentReviewDate?: string;
	/** @example "2024-08-10T01:00:00.000Z" */
	issueDeterminationDate?: string;
	/** @example "2024-08-11T01:00:00.000Z" */
	lpaQuestionnaireDueDate?: string;
	/** @example "2024-08-12T01:00:00.000Z" */
	statementReviewDate?: string;
	/** @example "2024-08-12T01:00:00.000Z" */
	statementOfCommonGroundDueDate?: string;
	/** @example "2024-08-13T01:00:00.000Z" */
	planningObligationDueDate?: string;
	/** @example "2024-08-14T01:00:00.000Z" */
	proofOfEvidenceAndWitnessesDueDate?: string;
	/** @example "2024-08-15T00:00:00.000Z" */
	caseManagementConferenceDueDate?: string;
	/** @example "2024-08-09T01:00:00.000Z" */
	startDate?: string;
}

export interface AllDocumentRedactionStatusesResponse {
	/** @example 1 */
	id?: number;
	/** @example "Document redaction status" */
	name?: string;
}

export interface UpdateDocumentsRequest {
	documents?: {
		/** @example "987e66e0-1db4-404b-8213-8082919159e9" */
		id?: string;
		/** @example "2024-09-23" */
		receivedDate?: string;
		/** @example 1 */
		redactionStatus?: number;
	}[];
}

export interface UpdateDocumentsResponse {
	documents?: {
		/** @example "987e66e0-1db4-404b-8213-8082919159e9" */
		id?: string;
		/** @example "2024-09-23" */
		receivedDate?: string;
		/** @example 1 */
		redactionStatus?: number;
	}[];
}

export interface UpdateDocumentRequest {
	document?: {
		/** @example "987e66e0-1db4-404b-8213-8082919159e9" */
		id?: string;
		/** @example "renamed-document.pdf" */
		fileName?: string;
		/** @example true */
		isShared?: boolean;
	};
	/** @example true */
	inviteResponses?: boolean;
	/** @example "costs-application" */
	sharingDocumentType?: string;
}

export interface UpdateDocumentResponse {
	/** @example "987e66e0-1db4-404b-8213-8082919159e9" */
	id?: string;
	/** @example "renamed-document.pdf" */
	fileName?: string;
}

export interface UpdateDocumentsAvCheckRequest {
	documents?: {
		/** @example "987e66e0-1db4-404b-8213-8082919159e9" */
		id?: string;
		/** @example 1 */
		version?: number;
		/** @example "scanned" */
		virusCheckStatus?: string;
	}[];
}

export interface UpdateDocumentsAvCheckResponse {
	documents?: {
		/** @example "987e66e0-1db4-404b-8213-8082919159e9" */
		id?: string;
		/** @example 1 */
		version?: number;
		/** @example "scanned" */
		virusCheckStatus?: string;
	}[];
}

export type GetAuditTrailsResponse = {
	/** @example "f7ea429b-65d8-4c44-8fc2-7f1a34069855" */
	azureAdUserId?: string;
	/** @example "The case officer 13de469c-8de6-4908-97cd-330ea73df618 was added to the team" */
	details?: string;
	/** @example "2024-09-26T16:22:20.688Z" */
	loggedDate?: string;
}[];

export interface RepRejectionReasonsUpdateRequest {
	rejectionReasons?: {
		/** @example 7 */
		id?: number;
		/** @example ["Illegible or Incomplete Documentation","Previously Decided or Duplicate Appeal"] */
		text?: string[];
	}[];
}

export type LPAs = {
	/** @example 1 */
	id?: number;
	/** @example "Bristol City Council" */
	name?: string;
	/** @example "BRIS" */
	lpaCode?: string;
	/** @example "bris@lpa-email.gov.uk" */
	email?: string;
}[];

export type PADSUsers = {
	/** @example "12345678" */
	sapId?: string;
	/** @example "John Smith" */
	name?: string;
}[];

export interface PADSUser {
	/** @example "12345678" */
	sapId?: string;
	/** @example "John Smith" */
	name?: string;
}

export interface LPAChangeRequest {
	/** @example 2 */
	newLpaId?: number;
}

export interface UpdateAsssignedTeamResponse {
	/** @example 1 */
	teamId?: number;
}

export interface TeamEmailResponse {
	/** @example "email@email.com" */
	teamEmail?: string;
}

export interface CaseFilePackage {
	id: string;
	status: 'queued' | 'processing' | 'ready' | 'failed';
	/** @format date-time */
	requestedAt: string;
	/** @format date-time */
	completedAt: string | null;
	sizeBytes: number | null;
}

export type CaseFilePackageStatus =
	| CaseFilePackage
	| {
			status: 'not_requested';
	  };

export interface CaseFilePackageDownloadUrl {
	/** @format uri */
	url: string;
}

export interface CompleteCaseFilePackageRequest {
	/** Must equal case-file-packages/{packageId}.zip */
	blobPath: string;
	/**
	 * @min 1
	 * @max 9007199254740991
	 */
	sizeBytes: number;
}

export interface FailCaseFilePackageRequest {
	/** Stored error is truncated to 500 characters */
	error?: string;
}

export interface SingleLinkableAppealSummaryResponse {
	/**
	 * ID in back-office or horizon
	 * @example "12345"
	 */
	appealId?: string;
	/**
	 * Horizon or Back Office appeal reference
	 * @example "3000359"
	 */
	appealReference?: string;
	/**
	 * Type of appeal
	 * @example "Planning Appeal (W)"
	 */
	appealType?: string;
	/**
	 * Status of appeal
	 * @example "Decision Issued"
	 */
	appealStatus?: string;
	siteAddress?: {
		/**
		 * First line of site address
		 * @example "123 Main Street"
		 */
		siteAddressLine1?: string;
		/**
		 * Second line of site address
		 * @example "Brentry"
		 */
		siteAddressLine2?: string;
		/**
		 * Site town
		 * @example "Bristol"
		 */
		siteAddressTown?: string;
		/**
		 * Site county
		 * @example "Bristol, city of"
		 */
		siteAddressCounty?: string;
		/**
		 * Site postcode
		 * @example "BS1 1AA"
		 */
		siteAddressPostcode?: string;
	};
	/**
	 * Name of Local Planning Department
	 * @example "Bristol City Council"
	 */
	localPlanningDepartment?: string;
	/**
	 * Full name of the appellant
	 * @example "Mr John Wick"
	 */
	appellantName?: string;
	/**
	 * Name of the agent
	 * @example "Mr John Smith (Smith Planning Agency)"
	 */
	agentName?: string;
	/**
	 * Date string of the submission: YYYY-MM-DDTHH:MM:SS+HH:MM
	 * @example "2014-11-14T00:00:00+00:00"
	 */
	submissionDate?: string;
	/**
	 * Information origin (back-office or horizon)
	 * @example "horizon"
	 */
	source?: string;
}

export interface ExistsOnHorizonResponse {
	/**
	 * Case found status in Horizon
	 * @example true
	 */
	caseFound?: boolean;
}

export interface SiteVisitCreateRequest {
	/**
	 * @format date-time
	 * @example "2024-08-24T00:00:00Z"
	 */
	visitDate: string;
	/**
	 * @format date-time
	 * @example "2024-08-24T10:30:00Z"
	 */
	visitStartTime?: string;
	/**
	 * @format date-time
	 * @example "2024-08-24T11:30:00Z"
	 */
	visitEndTime?: string;
	visitType: 'Unaccompanied' | 'Access required' | 'Accompanied';
}

export type SiteVisitUpdateRequest = SiteVisitCreateRequest & {
	previousVisitType?: 'Unaccompanied' | 'Access required' | 'Accompanied';
	siteVisitChangeType?: 'unchanged' | 'date-time' | 'visit-type' | 'all';
};

export type SiteVisitSingleResponse = SiteVisitCreateRequest & {
	appealId: number;
	siteVisitId: number;
};

export interface MissedSiteVisitRequest {
	whoMissedSiteVisit: string;
}

export interface UpdateServiceUserRequest {
	serviceUser?: {
		/**
		 * ID in back-office
		 * @example 12345
		 */
		serviceUserId: number;
		/**
		 * Type of user
		 * @example "agent"
		 */
		userType: string;
		/**
		 * User's organisation (optional)
		 * @example "Planning Support LTD"
		 */
		organisationName?: string;
		/**
		 * User's first name
		 * @example "Harry"
		 */
		firstName: string;
		/**
		 * User's middle name (optional)
		 * @example "James"
		 */
		middleName?: string;
		/**
		 * User's last name
		 * @example "Potter"
		 */
		lastName: string;
		/**
		 * User's email address (optional)
		 * @example "harry.potter@magic.com"
		 */
		email?: string;
		/**
		 * User's phone number (optional)
		 * @example "01179123456"
		 */
		phoneNumber?: string;
		/**
		 * User's addressId in back-office (optional)
		 * @example 13
		 */
		addressId?: number;
	};
}

export interface UpdateServiceUserResponse {
	/** @example 1 */
	serviceUserId?: number;
}

export interface DeleteServiceUserRequest {
	/** @example "agent" */
	userType?: string;
}

export interface DeleteServiceUserResponse {
	/** @example 1 */
	serviceUserId?: number;
}

export interface WithdrawalRequestRequest {
	/** @example "2024-10-11" */
	withdrawalRequestDate?: string;
}

export interface EiaScreeningRequiredRequest {
	/** @example true */
	eiaScreeningRequired?: boolean;
}

export interface CreateHearingRequest {
	/**
	 * Date string of the hearing start time: YYYY-MM-DDTHH:MM:SS+HH:MM
	 * @example "2026-11-10T00:00:00.000Z"
	 */
	hearingStartTime?: string;
	/**
	 * Date string of the hearing end time: YYYY-MM-DDTHH:MM:SS+HH:MM
	 * @example "2026-11-10T00:00:00.000Z"
	 */
	hearingEndTime?: string;
	/** @example 1 */
	addressId?: number;
	address?: {
		/** @example "1 Grove Cottage" */
		addressLine1?: string;
		/** @example "Shotesham Road" */
		addressLine2?: string;
		/** @example "United Kingdom" */
		country?: string;
		/** @example "Devon" */
		county?: string;
		/** @example "NR35 2ND" */
		postcode?: string;
		/** @example "Woodton" */
		town?: string;
	};
}

export interface CreateHearing {
	/** @example 428 */
	appealId?: number;
	/** @example "2026-11-10T09:00:00.000Z" */
	hearingStartTime?: string;
	/** @example "2026-11-10T10:00:00.000Z" */
	hearingEndTime?: string;
}

export interface UpdateHearingRequest {
	/**
	 * Date string of the hearing start time: YYYY-MM-DDTHH:MM:SS+HH:MM
	 * @example "2026-11-10T00:00:00.000Z"
	 */
	hearingStartTime?: string;
	/**
	 * Date string of the hearing end time: YYYY-MM-DDTHH:MM:SS+HH:MM
	 * @example "2026-11-10T00:00:00.000Z"
	 */
	hearingEndTime?: string;
	/** @example 1 */
	addressId?: number;
	address?: {
		/** @example "1 Grove Cottage" */
		addressLine1?: string;
		/** @example "Shotesham Road" */
		addressLine2?: string;
		/** @example "United Kingdom" */
		country?: string;
		/** @example "Devon" */
		county?: string;
		/** @example "NR35 2ND" */
		postcode?: string;
		/** @example "Woodton" */
		town?: string;
	};
}

export interface HearingResponse {
	/** @example 1 */
	appealId?: number;
	/** @example 1 */
	hearingId?: number;
	/**
	 * Date string of the hearing start time: YYYY-MM-DDTHH:MM:SS+HH:MM
	 * @example "2014-11-14T00:00:00+00:00"
	 */
	hearingStartTime?: string;
	/**
	 * Date string of the hearing end time: YYYY-MM-DDTHH:MM:SS+HH:MM
	 * @example "2014-11-14T00:00:00+00:00"
	 */
	hearingEndTime?: string;
	/**
	 * Estimated number of days
	 * @example 5
	 */
	estimatedDays?: number;
	/** @example 1 */
	addressId?: number;
	address?: {
		/** @example "1 Grove Cottage" */
		addressLine1?: string;
		/** @example "Shotesham Road" */
		addressLine2?: string;
		/** @example "United Kingdom" */
		country?: string;
		/** @example "Devon" */
		county?: string;
		/** @example "NR35 2ND" */
		postcode?: string;
		/** @example "Woodton" */
		town?: string;
	};
}

export interface HearingEstimate {
	/** @example 1.5 */
	preparationTime?: number;
	/** @example 0.5 */
	sittingTime?: number;
	/** @example 2 */
	reportingTime?: number;
}

export interface HearingEstimateCreateRequest {
	/** @example 1.5 */
	preparationTime?: number;
	/** @example 0.5 */
	sittingTime?: number;
	/** @example 2 */
	reportingTime?: number;
}

export interface HearingEstimateUpdateRequest {
	/** @example 1.5 */
	preparationTime?: number;
	/** @example 0.5 */
	sittingTime?: number;
	/** @example 2 */
	reportingTime?: number;
}

export interface HearingEstimateResponse {
	/** @example 1 */
	hearingEstimateId?: number;
}

export interface CancelHearing {
	/** @example 1 */
	appealId?: number;
	/** @example 1 */
	hearingId?: number;
}

export interface ChangeProcedureTypeRequest {
	/**
	 * Appeal procedure type
	 * @example "hearing"
	 */
	appealProcedure?: string;
	/**
	 * Indicates whether this is a change to Part 2
	 * @example true
	 */
	isChangeToPart2?: boolean;
	/**
	 * Existing appeal procedure type
	 * @example "hearing"
	 */
	existingAppealProcedure?: string;
	/**
	 * Date string of the event date and time: YYYY-MM-DDTHH:MM:SS+HH:MM
	 * @example "2026-11-10T00:00:00.000Z"
	 */
	eventDate?: string;
	/**
	 * Estimated number of days
	 * @example 5
	 */
	estimationDays?: string;
	/**
	 * Date string of the lpaQuestionnaireDueDate: YYYY-MM-DDTHH:MM:SS+HH:MM
	 * @example "2026-11-10T00:00:00.000Z"
	 */
	lpaQuestionnaireDueDate?: string;
	/**
	 * Date string of the lpaStatementDueDate: YYYY-MM-DDTHH:MM:SS+HH:MM
	 * @example "2026-11-10T00:00:00.000Z"
	 */
	lpaStatementDueDate?: string;
	/**
	 * Date string of the ipCommentsDueDate: YYYY-MM-DDTHH:MM:SS+HH:MM
	 * @example "2026-11-10T00:00:00.000Z"
	 */
	ipCommentsDueDate?: string;
	/**
	 * Date string of the finalCommentsDueDate: YYYY-MM-DDTHH:MM:SS+HH:MM
	 * @example "2026-11-10T00:00:00.000Z"
	 */
	finalCommentsDueDate?: string;
	/**
	 * Date string of the statementOfCommonGroundDueDate: YYYY-MM-DDTHH:MM:SS+HH:MM
	 * @example "2026-11-10T00:00:00.000Z"
	 */
	statementOfCommonGroundDueDate?: string;
	/**
	 * Date string of the proofOfEvidenceAndWitnessesDueDate: YYYY-MM-DDTHH:MM:SS+HH:MM
	 * @example "2026-11-10T00:00:00.000Z"
	 */
	proofOfEvidenceAndWitnessesDueDate?: string;
	/**
	 * Date string of the caseManagementConferenceDueDate: YYYY-MM-DDTHH:MM:SS+HH:MM
	 * @example "2026-11-10T00:00:00.000Z"
	 */
	caseManagementConferenceDueDate?: string;
	/**
	 * Date string of the planningObligationDueDate: YYYY-MM-DDTHH:MM:SS+HH:MM
	 * @example "2026-11-10T00:00:00.000Z"
	 */
	planningObligationDueDate?: string;
	address?: {
		/** @example "1 Grove Cottage" */
		addressLine1?: string;
		/** @example "Shotesham Road" */
		addressLine2?: string;
		/** @example "United Kingdom" */
		country?: string;
		/** @example "Devon" */
		county?: string;
		/** @example "NR35 2ND" */
		postcode?: string;
		/** @example "Woodton" */
		town?: string;
	};
}

export interface AppealProcedureChangeToPart2Request {
	/**
	 * The proposed appeal procedure type
	 * @example "writtenPart2"
	 */
	appealProcedure: 'hearing' | 'inquiry' | 'writtenPart2';
	/**
	 * The proposed due date in UTC
	 * @format date-time
	 * @example "2026-12-15T17:00:00.000Z"
	 */
	appealDueDate: string;
}

export interface CreateInquiryRequest {
	/**
	 * Date string of the inquiry start time: YYYY-MM-DDTHH:MM:SS+HH:MM
	 * @example "2026-11-10T00:00:00.000Z"
	 */
	inquiryStartTime?: string;
	/**
	 * Date string of the inquiry end time: YYYY-MM-DDTHH:MM:SS+HH:MM
	 * @example "2026-11-10T00:00:00.000Z"
	 */
	inquiryEndTime?: string;
	/**
	 * Date string of the timetable: YYYY-MM-DDTHH:MM:SS+HH:MM
	 * @example "2026-11-10T00:00:00.000Z"
	 */
	startDate?: string;
	/**
	 * Estimated number of days
	 * @example "5"
	 */
	estimatedDays?: string;
	/**
	 * Date string of the inquiry end time: YYYY-MM-DDTHH:MM:SS+HH:MM
	 * @example "2026-11-10T00:00:00.000Z"
	 */
	lpaQuestionnaireDueDate?: string;
	/**
	 * Date string of the inquiry end time: YYYY-MM-DDTHH:MM:SS+HH:MM
	 * @example "2026-11-10T00:00:00.000Z"
	 */
	statementDueDate?: string;
	/**
	 * Date string of the inquiry end time: YYYY-MM-DDTHH:MM:SS+HH:MM
	 * @example "2026-11-10T00:00:00.000Z"
	 */
	ipCommentsDueDate?: string;
	/**
	 * Date string of the inquiry end time: YYYY-MM-DDTHH:MM:SS+HH:MM
	 * @example "2026-11-10T00:00:00.000Z"
	 */
	statementOfCommonGroundDueDate?: string;
	/**
	 * Date string of the inquiry end time: YYYY-MM-DDTHH:MM:SS+HH:MM
	 * @example "2026-11-10T00:00:00.000Z"
	 */
	proofOfEvidenceAndWitnessesDueDate?: string;
	/**
	 * Date string of the caseManagementConferenceDueDate: YYYY-MM-DDTHH:MM:SS+HH:MM
	 * @example "2026-11-10T00:00:00.000Z"
	 */
	caseManagementConferenceDueDate?: string;
	/**
	 * Date string of the inquiry end time: YYYY-MM-DDTHH:MM:SS+HH:MM
	 * @example "2026-11-10T00:00:00.000Z"
	 */
	planningObligationDueDate?: string;
	/**
	 * Whether case is being started or inquiry is being set up
	 * @example true
	 */
	isStartCase?: boolean;
	address?: {
		/** @example "1 Grove Cottage" */
		addressLine1?: string;
		/** @example "Shotesham Road" */
		addressLine2?: string;
		/** @example "United Kingdom" */
		country?: string;
		/** @example "Devon" */
		county?: string;
		/** @example "NR35 2ND" */
		postcode?: string;
		/** @example "Woodton" */
		town?: string;
	};
}

export interface UpdateInquiryRequest {
	/**
	 * Date string of the inquiry start time: YYYY-MM-DDTHH:MM:SS+HH:MM
	 * @example "2026-11-10T00:00:00.000Z"
	 */
	inquiryStartTime?: string;
	/**
	 * Date string of the inquiry end time: YYYY-MM-DDTHH:MM:SS+HH:MM
	 * @example "2026-11-10T00:00:00.000Z"
	 */
	inquiryEndTime?: string;
	/**
	 * Address ID of the inquiry
	 * @example 1
	 */
	addressId?: number;
	address?: {
		/** @example "1 Grove Cottage" */
		addressLine1?: string;
		/** @example "Shotesham Road" */
		addressLine2?: string;
		/** @example "United Kingdom" */
		country?: string;
		/** @example "Devon" */
		county?: string;
		/** @example "NR35 2ND" */
		postcode?: string;
		/** @example "Woodton" */
		town?: string;
	};
	/**
	 * Number of estimated days for the inquiry
	 * @example 1
	 */
	estimatedDays?: number;
}

export interface CancelInquiry {
	/** @example 1 */
	appealId?: number;
	/** @example 1 */
	inquiryId?: number;
}

export interface InquiryResponse {
	/** @example 1 */
	appealId?: number;
	/** @example 1 */
	inquiryId?: number;
	/**
	 * Date string of the inquiry start time: YYYY-MM-DDTHH:MM:SS+HH:MM
	 * @example "2014-11-14T00:00:00+00:00"
	 */
	inquiryStartTime?: string;
	/**
	 * Date string of the inquiry end time: YYYY-MM-DDTHH:MM:SS+HH:MM
	 * @example "2014-11-14T00:00:00+00:00"
	 */
	inquiryEndTime?: string;
	/**
	 * Estimated number of days
	 * @example 5
	 */
	estimatedDays?: number;
	/** @example 1 */
	addressId?: number;
	address?: {
		/** @example "1 Grove Cottage" */
		addressLine1?: string;
		/** @example "Shotesham Road" */
		addressLine2?: string;
		/** @example "United Kingdom" */
		country?: string;
		/** @example "Devon" */
		county?: string;
		/** @example "NR35 2ND" */
		postcode?: string;
		/** @example "Woodton" */
		town?: string;
	};
}

export interface InquiryEstimate {
	/** @example 1.5 */
	preparationTime?: number;
	/** @example 0.5 */
	sittingTime?: number;
	/** @example 2 */
	reportingTime?: number;
}

export interface InquiryEstimateCreateRequest {
	/** @example 1.5 */
	preparationTime?: number;
	/** @example 0.5 */
	sittingTime?: number;
	/** @example 2 */
	reportingTime?: number;
}

export interface InquiryEstimateUpdateRequest {
	/** @example 1.5 */
	preparationTime?: number;
	/** @example 0.5 */
	sittingTime?: number;
	/** @example 2 */
	reportingTime?: number;
}

export interface InquiryEstimateResponse {
	/** @example 1 */
	inquiryEstimateId?: number;
}

export interface AppealStatusRollBackRequest {
	/** @example "event" */
	status?: string;
}

export interface UpdateAsssignedTeamRequest {
	/** @example "1" */
	teamId?: string;
}

export interface DeleteAppealsRequest {
	appealIds?: number[];
}

export interface CreateRule6PartyRequest {
	serviceUser?: {
		/** @example "Conserned Locals Consortium" */
		organisationName?: string;
		/** @example "concernedlocals@gmail.com" */
		email?: string;
	};
}

export interface Rule6PartyResponse {
	/** @example 1 */
	id?: number;
	/** @example 1 */
	appealId?: number;
	/** @example 1 */
	serviceUserId?: number;
	serviceUser?: {
		serviceUserId?: number;
		firstName?: string;
		lastName?: string;
		organisationName?: string | null;
		email?: string | null;
		phoneNumber?: string | null;
	};
}

export interface SimulateLinkedAppealRequest {
	/** @example "6000118" */
	childAppealReference?: string;
}

export interface SimulateStartAppealRequest {
	/** @example "hearing" */
	procedureType?: string;
}

export interface Address {
	addressId?: number;
	addressLine1: string;
	addressLine2?: string | null;
	addressTown?: string | null;
	addressCounty?: string | null;
	postCode: string;
}

export interface Allocation {
	level: string;
	band: number;
	specialisms: string[];
}

export interface NeighbouringSite {
	siteId: number;
	source: string;
	address: {
		addressId?: number;
		addressLine1: string;
		addressLine2?: string | null;
		addressTown?: string | null;
		addressCounty?: string | null;
		postCode: string;
	};
}

export interface Timetable {
	appealTimetableId: number | null;
	/** @format date-time */
	lpaQuestionnaireDueDate?: string | null;
	/** @format date-time */
	caseResubmissionDueDate?: string | null;
	/** @format date-time */
	ipCommentsDueDate?: string | null;
	/** @format date-time */
	lpaStatementDueDate?: string | null;
	/** @format date-time */
	finalCommentsDueDate?: string | null;
	/** @format date-time */
	s106ObligationDueDate?: string | null;
	/** @format date-time */
	statementOfCommonGroundDueDate?: string | null;
	/** @format date-time */
	planningObligationDueDate?: string | null;
}

export interface TransferStatus {
	transferredAppealType: string;
	transferredAppealReference: string;
}

export interface AssignedTeam {
	id?: number | null;
	name?: string | null;
	/** @format email */
	email?: string | null;
}

export interface Team {
	/** @format uuid */
	caseOfficer?: string | null;
	/** @format uuid */
	inspector?: string | null;
	padsInspector?: string | null;
}

export interface AppealSummary {
	appealId: number;
	appealReference: string;
	appealSite?: {
		addressId?: number;
		addressLine1: string;
		addressLine2?: string | null;
		addressTown?: string | null;
		addressCounty?: string | null;
		postCode: string;
	};
	appealType?: string;
	caseSubType?: string | null;
	environmentalPermitSubtypes?: string | null;
	/** @format date-time */
	createdAt: string;
	/** @format date-time */
	validAt?: string | null;
	/** @format date-time */
	startedAt?: string | null;
	planningApplicationReference?: string | null;
	localPlanningDepartment?: string;
	procedureType?: string | null;
	appellant?: {
		serviceUserId: number;
		firstName: string;
		lastName: string;
		organisationName?: string | null;
		email: string | null;
		phoneNumber?: string | null;
	};
	agent?: {
		serviceUserId: number;
		firstName: string;
		lastName: string;
		organisationName?: string | null;
		email: string | null;
		phoneNumber?: string | null;
	} | null;
	isS78Expedited?: boolean;
}

export interface DocumentationSummary {
	appellantCase?: {
		status?: string;
		/** @format date-time */
		dueDate?: string | null;
		/** @format date-time */
		receivedAt?: string | null;
		representationStatus?: string | null;
		counts?: object | null;
		isRedacted?: boolean | null;
		documentCount?: number | null;
		folderId?: number | null;
	};
	lpaQuestionnaire?: {
		status?: string;
		/** @format date-time */
		dueDate?: string | null;
		/** @format date-time */
		receivedAt?: string | null;
		representationStatus?: string | null;
		counts?: object | null;
		isRedacted?: boolean | null;
		documentCount?: number | null;
		folderId?: number | null;
	};
	ipComments?: {
		status?: string;
		/** @format date-time */
		dueDate?: string | null;
		/** @format date-time */
		receivedAt?: string | null;
		representationStatus?: string | null;
		counts?: object | null;
		isRedacted?: boolean | null;
		documentCount?: number | null;
		folderId?: number | null;
	};
	lpaStatement?: {
		status?: string;
		/** @format date-time */
		dueDate?: string | null;
		/** @format date-time */
		receivedAt?: string | null;
		representationStatus?: string | null;
		counts?: object | null;
		isRedacted?: boolean | null;
		documentCount?: number | null;
		folderId?: number | null;
	};
	rule6PartyStatements?: Record<
		string,
		{
			status?: string;
			/** @format date-time */
			dueDate?: string | null;
			/** @format date-time */
			receivedAt?: string | null;
			representationStatus?: string | null;
			counts?: object | null;
			isRedacted?: boolean | null;
			documentCount?: number | null;
			folderId?: number | null;
		}
	>;
	lpaFinalComments?: {
		status?: string;
		/** @format date-time */
		dueDate?: string | null;
		/** @format date-time */
		receivedAt?: string | null;
		representationStatus?: string | null;
		counts?: object | null;
		isRedacted?: boolean | null;
		documentCount?: number | null;
		folderId?: number | null;
	};
	appellantFinalComments?: {
		status?: string;
		/** @format date-time */
		dueDate?: string | null;
		/** @format date-time */
		receivedAt?: string | null;
		representationStatus?: string | null;
		counts?: object | null;
		isRedacted?: boolean | null;
		documentCount?: number | null;
		folderId?: number | null;
	};
	appellantProofOfEvidence?: {
		status?: string;
		/** @format date-time */
		dueDate?: string | null;
		/** @format date-time */
		receivedAt?: string | null;
		representationStatus?: string | null;
		counts?: object | null;
		isRedacted?: boolean | null;
		documentCount?: number | null;
		folderId?: number | null;
	};
	lpaProofOfEvidence?: {
		status?: string;
		/** @format date-time */
		dueDate?: string | null;
		/** @format date-time */
		receivedAt?: string | null;
		representationStatus?: string | null;
		counts?: object | null;
		isRedacted?: boolean | null;
		documentCount?: number | null;
		folderId?: number | null;
	};
	appellantStatement?: {
		status?: string;
		/** @format date-time */
		dueDate?: string | null;
		/** @format date-time */
		receivedAt?: string | null;
		representationStatus?: string | null;
		counts?: object | null;
		isRedacted?: boolean | null;
		documentCount?: number | null;
		folderId?: number | null;
	};
	rule6PartyProofs?: Record<
		string,
		{
			status?: string;
			/** @format date-time */
			dueDate?: string | null;
			/** @format date-time */
			receivedAt?: string | null;
			representationStatus?: string | null;
			counts?: object | null;
			isRedacted?: boolean | null;
			documentCount?: number | null;
			folderId?: number | null;
		}
	>;
}

export type StateList = {
	key?: string;
	order?: number;
}[];

export interface AppealDecision {
	caseId?: number;
	folderId?: number;
	path?: string;
	documents?:
		| {
				/** @format uuid */
				id: string;
				caseId?: number;
				folderId?: number;
				name: string;
				/** @format date-time */
				createdAt?: string;
				latestDocumentVersion?: {
					/** @format uuid */
					id: string;
					version: number;
					fileName?: string;
					originalFileName?: string;
					size?: number;
					mime?: string;
					/** @format date-time */
					createdAt?: string;
					/** @format date-time */
					dateReceived?: string;
					redactionStatus: 'no_redaction_required' | 'not_redacted' | 'redacted';
					virusCheckStatus: 'affected' | 'not_scanned' | 'scanned';
					documentType?:
						| 'additionalDocumentsLPA'
						| 'appealNotification'
						| 'appellantCase'
						| 'appellantCaseCorrespondence'
						| 'appellantCaseWithdrawalLetter'
						| 'appellantCostsApplication'
						| 'appellantCostsCorrespondence'
						| 'appellantCostsDecisionLetter'
						| 'appellantCostsWithdrawal'
						| 'appellantFinalComment'
						| 'appellantProofOfEvidence'
						| 'appellantStatement'
						| 'appellantWitnessesEvidence'
						| 'applicationDecisionLetter'
						| 'article4Direction'
						| 'caseDecisionLetter'
						| 'changedDescription'
						| 'communityInfrastructureLevy'
						| 'conservationDocuments'
						| 'conservationMap'
						| 'consultationResponses'
						| 'crossTeamCorrespondence'
						| 'definitiveMapAndStatementExtract'
						| 'definitiveMapStatement'
						| 'delegatedReport'
						| 'designAccessStatement'
						| 'designAccessStatementLPA'
						| 'developmentPlanPolicies'
						| 'discontinuanceNotice'
						| 'eiaEnvironmentalStatement'
						| 'eiaEnvironmentalStatementAppellant'
						| 'eiaScopingOpinion'
						| 'eiaScreeningDirection'
						| 'eiaScreeningOpinion'
						| 'emergingPlan'
						| 'enforcementList'
						| 'enforcementNotice'
						| 'enforcementNoticePlan'
						| 'environmentalAssessment'
						| 'generalSupporting'
						| 'groundAFeeReceipt'
						| 'groundASupporting'
						| 'groundBSupporting'
						| 'groundCSupporting'
						| 'groundDSupporting'
						| 'groundESupporting'
						| 'groundFSupporting'
						| 'groundGSupporting'
						| 'groundHSupporting'
						| 'groundISupporting'
						| 'groundJSupporting'
						| 'groundKSupporting'
						| 'hearingProcess'
						| 'historicEnglandConsultation'
						| 'inquiryCore'
						| 'inquiryPostEvent'
						| 'inspectorCorrespondence'
						| 'interestedPartyComment'
						| 'localDevelopmentOrder'
						| 'lpaCaseCorrespondence'
						| 'lpaCostsApplication'
						| 'lpaCostsCorrespondence'
						| 'lpaCostsDecisionLetter'
						| 'lpaCostsWithdrawal'
						| 'lpaEnforcementNotice'
						| 'lpaEnforcementNoticePlan'
						| 'lpaEnforcementNoticeWithdrawal'
						| 'lpaFinalComment'
						| 'lpaProofOfEvidence'
						| 'lpaQuestionnaire'
						| 'lpaStatement'
						| 'lpaWitnessesEvidence'
						| 'mainPartyCorrespondence'
						| 'newPlansDrawings'
						| 'noticeWithdrawal'
						| 'originalApplicationForm'
						| 'otherNewDocuments'
						| 'otherPartyRepresentations'
						| 'otherRelevantMatters'
						| 'otherRelevantPolicies'
						| 'ownershipCertificate'
						| 'planShowingExtentOfOrder'
						| 'planningContraventionNotice'
						| 'planningObligation'
						| 'planningOfficerReport'
						| 'planningPermission'
						| 'plansDrawings'
						| 'plansDrawingsLPA'
						| 'priorCorrespondenceWithPINS'
						| 'relatedApplications'
						| 'rule6ProofOfEvidence'
						| 'rule6Statement'
						| 'rule6WitnessesEvidence'
						| 'statementCommonGround'
						| 'stopNotice'
						| 'supplementaryPlanning'
						| 'treePreservationPlan'
						| 'uncategorised'
						| 'whoNotified'
						| 'whoNotifiedLetterToNeighbours'
						| 'whoNotifiedPressAdvert'
						| 'whoNotifiedSiteNotice';
					stage?:
						| 'appeal-decision'
						| 'appellant-case'
						| 'cancellation'
						| 'costs'
						| 'evidence'
						| 'final-comments'
						| 'internal'
						| 'lpa-questionnaire'
						| 'statements'
						| 'third-party-comments'
						| 'witnesses';
					documentURI: string;
					isLateEntry?: boolean;
					isDeleted?: boolean;
					versionAudit?:
						| {
								/** @format date-time */
								loggedAt: string;
								/** @format uuid */
								user: string;
								action: string;
								details: string;
						  }[]
						| null;
				} | null;
				allVersions?:
					| {
							/** @format uuid */
							id: string;
							version: number;
							fileName?: string;
							originalFileName?: string;
							size?: number;
							mime?: string;
							/** @format date-time */
							createdAt?: string;
							/** @format date-time */
							dateReceived?: string;
							redactionStatus: 'no_redaction_required' | 'not_redacted' | 'redacted';
							virusCheckStatus: 'affected' | 'not_scanned' | 'scanned';
							documentType?:
								| 'additionalDocumentsLPA'
								| 'appealNotification'
								| 'appellantCase'
								| 'appellantCaseCorrespondence'
								| 'appellantCaseWithdrawalLetter'
								| 'appellantCostsApplication'
								| 'appellantCostsCorrespondence'
								| 'appellantCostsDecisionLetter'
								| 'appellantCostsWithdrawal'
								| 'appellantFinalComment'
								| 'appellantProofOfEvidence'
								| 'appellantStatement'
								| 'appellantWitnessesEvidence'
								| 'applicationDecisionLetter'
								| 'article4Direction'
								| 'caseDecisionLetter'
								| 'changedDescription'
								| 'communityInfrastructureLevy'
								| 'conservationDocuments'
								| 'conservationMap'
								| 'consultationResponses'
								| 'crossTeamCorrespondence'
								| 'definitiveMapAndStatementExtract'
								| 'definitiveMapStatement'
								| 'delegatedReport'
								| 'designAccessStatement'
								| 'designAccessStatementLPA'
								| 'developmentPlanPolicies'
								| 'discontinuanceNotice'
								| 'eiaEnvironmentalStatement'
								| 'eiaEnvironmentalStatementAppellant'
								| 'eiaScopingOpinion'
								| 'eiaScreeningDirection'
								| 'eiaScreeningOpinion'
								| 'emergingPlan'
								| 'enforcementList'
								| 'enforcementNotice'
								| 'enforcementNoticePlan'
								| 'environmentalAssessment'
								| 'generalSupporting'
								| 'groundAFeeReceipt'
								| 'groundASupporting'
								| 'groundBSupporting'
								| 'groundCSupporting'
								| 'groundDSupporting'
								| 'groundESupporting'
								| 'groundFSupporting'
								| 'groundGSupporting'
								| 'groundHSupporting'
								| 'groundISupporting'
								| 'groundJSupporting'
								| 'groundKSupporting'
								| 'hearingProcess'
								| 'historicEnglandConsultation'
								| 'inquiryCore'
								| 'inquiryPostEvent'
								| 'inspectorCorrespondence'
								| 'interestedPartyComment'
								| 'localDevelopmentOrder'
								| 'lpaCaseCorrespondence'
								| 'lpaCostsApplication'
								| 'lpaCostsCorrespondence'
								| 'lpaCostsDecisionLetter'
								| 'lpaCostsWithdrawal'
								| 'lpaEnforcementNotice'
								| 'lpaEnforcementNoticePlan'
								| 'lpaEnforcementNoticeWithdrawal'
								| 'lpaFinalComment'
								| 'lpaProofOfEvidence'
								| 'lpaQuestionnaire'
								| 'lpaStatement'
								| 'lpaWitnessesEvidence'
								| 'mainPartyCorrespondence'
								| 'newPlansDrawings'
								| 'noticeWithdrawal'
								| 'originalApplicationForm'
								| 'otherNewDocuments'
								| 'otherPartyRepresentations'
								| 'otherRelevantMatters'
								| 'otherRelevantPolicies'
								| 'ownershipCertificate'
								| 'planShowingExtentOfOrder'
								| 'planningContraventionNotice'
								| 'planningObligation'
								| 'planningOfficerReport'
								| 'planningPermission'
								| 'plansDrawings'
								| 'plansDrawingsLPA'
								| 'priorCorrespondenceWithPINS'
								| 'relatedApplications'
								| 'rule6ProofOfEvidence'
								| 'rule6Statement'
								| 'rule6WitnessesEvidence'
								| 'statementCommonGround'
								| 'stopNotice'
								| 'supplementaryPlanning'
								| 'treePreservationPlan'
								| 'uncategorised'
								| 'whoNotified'
								| 'whoNotifiedLetterToNeighbours'
								| 'whoNotifiedPressAdvert'
								| 'whoNotifiedSiteNotice';
							stage?:
								| 'appeal-decision'
								| 'appellant-case'
								| 'cancellation'
								| 'costs'
								| 'evidence'
								| 'final-comments'
								| 'internal'
								| 'lpa-questionnaire'
								| 'statements'
								| 'third-party-comments'
								| 'witnesses';
							documentURI: string;
							isLateEntry?: boolean;
							isDeleted?: boolean;
							versionAudit?:
								| {
										/** @format date-time */
										loggedAt: string;
										/** @format uuid */
										user: string;
										action: string;
										details: string;
								  }[]
								| null;
					  }[]
					| null;
		  }[]
		| null;
	/** @format uuid */
	documentId?: string | null;
	documentName?: string | null;
	/** @format date-time */
	letterDate?: string | null;
	invalidReason?: string | null;
	virusCheckStatus?: 'affected' | 'not_scanned' | 'scanned';
	outcome?:
		| 'allowed'
		| 'dismissed'
		| 'invalid'
		| 'notice_quashed'
		| 'notice_upheld'
		| 'notice_varied_and_upheld'
		| 'planning_permission_granted'
		| 'quashed_on_legal_grounds'
		| 'split_decision';
}

export interface AppealWithdrawal {
	withdrawalFolder?: {
		caseId: number;
		folderId: number;
		path: string;
		documents:
			| {
					/** @format uuid */
					id: string;
					caseId?: number;
					folderId?: number;
					name: string;
					/** @format date-time */
					createdAt?: string;
					latestDocumentVersion?: {
						/** @format uuid */
						id: string;
						version: number;
						fileName?: string;
						originalFileName?: string;
						size?: number;
						mime?: string;
						/** @format date-time */
						createdAt?: string;
						/** @format date-time */
						dateReceived?: string;
						redactionStatus: 'no_redaction_required' | 'not_redacted' | 'redacted';
						virusCheckStatus: 'affected' | 'not_scanned' | 'scanned';
						documentType?:
							| 'additionalDocumentsLPA'
							| 'appealNotification'
							| 'appellantCase'
							| 'appellantCaseCorrespondence'
							| 'appellantCaseWithdrawalLetter'
							| 'appellantCostsApplication'
							| 'appellantCostsCorrespondence'
							| 'appellantCostsDecisionLetter'
							| 'appellantCostsWithdrawal'
							| 'appellantFinalComment'
							| 'appellantProofOfEvidence'
							| 'appellantStatement'
							| 'appellantWitnessesEvidence'
							| 'applicationDecisionLetter'
							| 'article4Direction'
							| 'caseDecisionLetter'
							| 'changedDescription'
							| 'communityInfrastructureLevy'
							| 'conservationDocuments'
							| 'conservationMap'
							| 'consultationResponses'
							| 'crossTeamCorrespondence'
							| 'definitiveMapAndStatementExtract'
							| 'definitiveMapStatement'
							| 'delegatedReport'
							| 'designAccessStatement'
							| 'designAccessStatementLPA'
							| 'developmentPlanPolicies'
							| 'discontinuanceNotice'
							| 'eiaEnvironmentalStatement'
							| 'eiaEnvironmentalStatementAppellant'
							| 'eiaScopingOpinion'
							| 'eiaScreeningDirection'
							| 'eiaScreeningOpinion'
							| 'emergingPlan'
							| 'enforcementList'
							| 'enforcementNotice'
							| 'enforcementNoticePlan'
							| 'environmentalAssessment'
							| 'generalSupporting'
							| 'groundAFeeReceipt'
							| 'groundASupporting'
							| 'groundBSupporting'
							| 'groundCSupporting'
							| 'groundDSupporting'
							| 'groundESupporting'
							| 'groundFSupporting'
							| 'groundGSupporting'
							| 'groundHSupporting'
							| 'groundISupporting'
							| 'groundJSupporting'
							| 'groundKSupporting'
							| 'hearingProcess'
							| 'historicEnglandConsultation'
							| 'inquiryCore'
							| 'inquiryPostEvent'
							| 'inspectorCorrespondence'
							| 'interestedPartyComment'
							| 'localDevelopmentOrder'
							| 'lpaCaseCorrespondence'
							| 'lpaCostsApplication'
							| 'lpaCostsCorrespondence'
							| 'lpaCostsDecisionLetter'
							| 'lpaCostsWithdrawal'
							| 'lpaEnforcementNotice'
							| 'lpaEnforcementNoticePlan'
							| 'lpaEnforcementNoticeWithdrawal'
							| 'lpaFinalComment'
							| 'lpaProofOfEvidence'
							| 'lpaQuestionnaire'
							| 'lpaStatement'
							| 'lpaWitnessesEvidence'
							| 'mainPartyCorrespondence'
							| 'newPlansDrawings'
							| 'noticeWithdrawal'
							| 'originalApplicationForm'
							| 'otherNewDocuments'
							| 'otherPartyRepresentations'
							| 'otherRelevantMatters'
							| 'otherRelevantPolicies'
							| 'ownershipCertificate'
							| 'planShowingExtentOfOrder'
							| 'planningContraventionNotice'
							| 'planningObligation'
							| 'planningOfficerReport'
							| 'planningPermission'
							| 'plansDrawings'
							| 'plansDrawingsLPA'
							| 'priorCorrespondenceWithPINS'
							| 'relatedApplications'
							| 'rule6ProofOfEvidence'
							| 'rule6Statement'
							| 'rule6WitnessesEvidence'
							| 'statementCommonGround'
							| 'stopNotice'
							| 'supplementaryPlanning'
							| 'treePreservationPlan'
							| 'uncategorised'
							| 'whoNotified'
							| 'whoNotifiedLetterToNeighbours'
							| 'whoNotifiedPressAdvert'
							| 'whoNotifiedSiteNotice';
						stage?:
							| 'appeal-decision'
							| 'appellant-case'
							| 'cancellation'
							| 'costs'
							| 'evidence'
							| 'final-comments'
							| 'internal'
							| 'lpa-questionnaire'
							| 'statements'
							| 'third-party-comments'
							| 'witnesses';
						documentURI: string;
						isLateEntry?: boolean;
						isDeleted?: boolean;
						versionAudit?:
							| {
									/** @format date-time */
									loggedAt: string;
									/** @format uuid */
									user: string;
									action: string;
									details: string;
							  }[]
							| null;
					} | null;
					allVersions?:
						| {
								/** @format uuid */
								id: string;
								version: number;
								fileName?: string;
								originalFileName?: string;
								size?: number;
								mime?: string;
								/** @format date-time */
								createdAt?: string;
								/** @format date-time */
								dateReceived?: string;
								redactionStatus: 'no_redaction_required' | 'not_redacted' | 'redacted';
								virusCheckStatus: 'affected' | 'not_scanned' | 'scanned';
								documentType?:
									| 'additionalDocumentsLPA'
									| 'appealNotification'
									| 'appellantCase'
									| 'appellantCaseCorrespondence'
									| 'appellantCaseWithdrawalLetter'
									| 'appellantCostsApplication'
									| 'appellantCostsCorrespondence'
									| 'appellantCostsDecisionLetter'
									| 'appellantCostsWithdrawal'
									| 'appellantFinalComment'
									| 'appellantProofOfEvidence'
									| 'appellantStatement'
									| 'appellantWitnessesEvidence'
									| 'applicationDecisionLetter'
									| 'article4Direction'
									| 'caseDecisionLetter'
									| 'changedDescription'
									| 'communityInfrastructureLevy'
									| 'conservationDocuments'
									| 'conservationMap'
									| 'consultationResponses'
									| 'crossTeamCorrespondence'
									| 'definitiveMapAndStatementExtract'
									| 'definitiveMapStatement'
									| 'delegatedReport'
									| 'designAccessStatement'
									| 'designAccessStatementLPA'
									| 'developmentPlanPolicies'
									| 'discontinuanceNotice'
									| 'eiaEnvironmentalStatement'
									| 'eiaEnvironmentalStatementAppellant'
									| 'eiaScopingOpinion'
									| 'eiaScreeningDirection'
									| 'eiaScreeningOpinion'
									| 'emergingPlan'
									| 'enforcementList'
									| 'enforcementNotice'
									| 'enforcementNoticePlan'
									| 'environmentalAssessment'
									| 'generalSupporting'
									| 'groundAFeeReceipt'
									| 'groundASupporting'
									| 'groundBSupporting'
									| 'groundCSupporting'
									| 'groundDSupporting'
									| 'groundESupporting'
									| 'groundFSupporting'
									| 'groundGSupporting'
									| 'groundHSupporting'
									| 'groundISupporting'
									| 'groundJSupporting'
									| 'groundKSupporting'
									| 'hearingProcess'
									| 'historicEnglandConsultation'
									| 'inquiryCore'
									| 'inquiryPostEvent'
									| 'inspectorCorrespondence'
									| 'interestedPartyComment'
									| 'localDevelopmentOrder'
									| 'lpaCaseCorrespondence'
									| 'lpaCostsApplication'
									| 'lpaCostsCorrespondence'
									| 'lpaCostsDecisionLetter'
									| 'lpaCostsWithdrawal'
									| 'lpaEnforcementNotice'
									| 'lpaEnforcementNoticePlan'
									| 'lpaEnforcementNoticeWithdrawal'
									| 'lpaFinalComment'
									| 'lpaProofOfEvidence'
									| 'lpaQuestionnaire'
									| 'lpaStatement'
									| 'lpaWitnessesEvidence'
									| 'mainPartyCorrespondence'
									| 'newPlansDrawings'
									| 'noticeWithdrawal'
									| 'originalApplicationForm'
									| 'otherNewDocuments'
									| 'otherPartyRepresentations'
									| 'otherRelevantMatters'
									| 'otherRelevantPolicies'
									| 'ownershipCertificate'
									| 'planShowingExtentOfOrder'
									| 'planningContraventionNotice'
									| 'planningObligation'
									| 'planningOfficerReport'
									| 'planningPermission'
									| 'plansDrawings'
									| 'plansDrawingsLPA'
									| 'priorCorrespondenceWithPINS'
									| 'relatedApplications'
									| 'rule6ProofOfEvidence'
									| 'rule6Statement'
									| 'rule6WitnessesEvidence'
									| 'statementCommonGround'
									| 'stopNotice'
									| 'supplementaryPlanning'
									| 'treePreservationPlan'
									| 'uncategorised'
									| 'whoNotified'
									| 'whoNotifiedLetterToNeighbours'
									| 'whoNotifiedPressAdvert'
									| 'whoNotifiedSiteNotice';
								stage?:
									| 'appeal-decision'
									| 'appellant-case'
									| 'cancellation'
									| 'costs'
									| 'evidence'
									| 'final-comments'
									| 'internal'
									| 'lpa-questionnaire'
									| 'statements'
									| 'third-party-comments'
									| 'witnesses';
								documentURI: string;
								isLateEntry?: boolean;
								isDeleted?: boolean;
								versionAudit?:
									| {
											/** @format date-time */
											loggedAt: string;
											/** @format uuid */
											user: string;
											action: string;
											details: string;
									  }[]
									| null;
						  }[]
						| null;
			  }[]
			| null;
	};
	/** @format date-time */
	withdrawalRequestDate?: string | null;
}

export interface AppealCancellation {
	cancellationFolder?: {
		caseId: number;
		folderId: number;
		path: string;
		documents:
			| {
					/** @format uuid */
					id: string;
					caseId?: number;
					folderId?: number;
					name: string;
					/** @format date-time */
					createdAt?: string;
					latestDocumentVersion?: {
						/** @format uuid */
						id: string;
						version: number;
						fileName?: string;
						originalFileName?: string;
						size?: number;
						mime?: string;
						/** @format date-time */
						createdAt?: string;
						/** @format date-time */
						dateReceived?: string;
						redactionStatus: 'no_redaction_required' | 'not_redacted' | 'redacted';
						virusCheckStatus: 'affected' | 'not_scanned' | 'scanned';
						documentType?:
							| 'additionalDocumentsLPA'
							| 'appealNotification'
							| 'appellantCase'
							| 'appellantCaseCorrespondence'
							| 'appellantCaseWithdrawalLetter'
							| 'appellantCostsApplication'
							| 'appellantCostsCorrespondence'
							| 'appellantCostsDecisionLetter'
							| 'appellantCostsWithdrawal'
							| 'appellantFinalComment'
							| 'appellantProofOfEvidence'
							| 'appellantStatement'
							| 'appellantWitnessesEvidence'
							| 'applicationDecisionLetter'
							| 'article4Direction'
							| 'caseDecisionLetter'
							| 'changedDescription'
							| 'communityInfrastructureLevy'
							| 'conservationDocuments'
							| 'conservationMap'
							| 'consultationResponses'
							| 'crossTeamCorrespondence'
							| 'definitiveMapAndStatementExtract'
							| 'definitiveMapStatement'
							| 'delegatedReport'
							| 'designAccessStatement'
							| 'designAccessStatementLPA'
							| 'developmentPlanPolicies'
							| 'discontinuanceNotice'
							| 'eiaEnvironmentalStatement'
							| 'eiaEnvironmentalStatementAppellant'
							| 'eiaScopingOpinion'
							| 'eiaScreeningDirection'
							| 'eiaScreeningOpinion'
							| 'emergingPlan'
							| 'enforcementList'
							| 'enforcementNotice'
							| 'enforcementNoticePlan'
							| 'environmentalAssessment'
							| 'generalSupporting'
							| 'groundAFeeReceipt'
							| 'groundASupporting'
							| 'groundBSupporting'
							| 'groundCSupporting'
							| 'groundDSupporting'
							| 'groundESupporting'
							| 'groundFSupporting'
							| 'groundGSupporting'
							| 'groundHSupporting'
							| 'groundISupporting'
							| 'groundJSupporting'
							| 'groundKSupporting'
							| 'hearingProcess'
							| 'historicEnglandConsultation'
							| 'inquiryCore'
							| 'inquiryPostEvent'
							| 'inspectorCorrespondence'
							| 'interestedPartyComment'
							| 'localDevelopmentOrder'
							| 'lpaCaseCorrespondence'
							| 'lpaCostsApplication'
							| 'lpaCostsCorrespondence'
							| 'lpaCostsDecisionLetter'
							| 'lpaCostsWithdrawal'
							| 'lpaEnforcementNotice'
							| 'lpaEnforcementNoticePlan'
							| 'lpaEnforcementNoticeWithdrawal'
							| 'lpaFinalComment'
							| 'lpaProofOfEvidence'
							| 'lpaQuestionnaire'
							| 'lpaStatement'
							| 'lpaWitnessesEvidence'
							| 'mainPartyCorrespondence'
							| 'newPlansDrawings'
							| 'noticeWithdrawal'
							| 'originalApplicationForm'
							| 'otherNewDocuments'
							| 'otherPartyRepresentations'
							| 'otherRelevantMatters'
							| 'otherRelevantPolicies'
							| 'ownershipCertificate'
							| 'planShowingExtentOfOrder'
							| 'planningContraventionNotice'
							| 'planningObligation'
							| 'planningOfficerReport'
							| 'planningPermission'
							| 'plansDrawings'
							| 'plansDrawingsLPA'
							| 'priorCorrespondenceWithPINS'
							| 'relatedApplications'
							| 'rule6ProofOfEvidence'
							| 'rule6Statement'
							| 'rule6WitnessesEvidence'
							| 'statementCommonGround'
							| 'stopNotice'
							| 'supplementaryPlanning'
							| 'treePreservationPlan'
							| 'uncategorised'
							| 'whoNotified'
							| 'whoNotifiedLetterToNeighbours'
							| 'whoNotifiedPressAdvert'
							| 'whoNotifiedSiteNotice';
						stage?:
							| 'appeal-decision'
							| 'appellant-case'
							| 'cancellation'
							| 'costs'
							| 'evidence'
							| 'final-comments'
							| 'internal'
							| 'lpa-questionnaire'
							| 'statements'
							| 'third-party-comments'
							| 'witnesses';
						documentURI: string;
						isLateEntry?: boolean;
						isDeleted?: boolean;
						versionAudit?:
							| {
									/** @format date-time */
									loggedAt: string;
									/** @format uuid */
									user: string;
									action: string;
									details: string;
							  }[]
							| null;
					} | null;
					allVersions?:
						| {
								/** @format uuid */
								id: string;
								version: number;
								fileName?: string;
								originalFileName?: string;
								size?: number;
								mime?: string;
								/** @format date-time */
								createdAt?: string;
								/** @format date-time */
								dateReceived?: string;
								redactionStatus: 'no_redaction_required' | 'not_redacted' | 'redacted';
								virusCheckStatus: 'affected' | 'not_scanned' | 'scanned';
								documentType?:
									| 'additionalDocumentsLPA'
									| 'appealNotification'
									| 'appellantCase'
									| 'appellantCaseCorrespondence'
									| 'appellantCaseWithdrawalLetter'
									| 'appellantCostsApplication'
									| 'appellantCostsCorrespondence'
									| 'appellantCostsDecisionLetter'
									| 'appellantCostsWithdrawal'
									| 'appellantFinalComment'
									| 'appellantProofOfEvidence'
									| 'appellantStatement'
									| 'appellantWitnessesEvidence'
									| 'applicationDecisionLetter'
									| 'article4Direction'
									| 'caseDecisionLetter'
									| 'changedDescription'
									| 'communityInfrastructureLevy'
									| 'conservationDocuments'
									| 'conservationMap'
									| 'consultationResponses'
									| 'crossTeamCorrespondence'
									| 'definitiveMapAndStatementExtract'
									| 'definitiveMapStatement'
									| 'delegatedReport'
									| 'designAccessStatement'
									| 'designAccessStatementLPA'
									| 'developmentPlanPolicies'
									| 'discontinuanceNotice'
									| 'eiaEnvironmentalStatement'
									| 'eiaEnvironmentalStatementAppellant'
									| 'eiaScopingOpinion'
									| 'eiaScreeningDirection'
									| 'eiaScreeningOpinion'
									| 'emergingPlan'
									| 'enforcementList'
									| 'enforcementNotice'
									| 'enforcementNoticePlan'
									| 'environmentalAssessment'
									| 'generalSupporting'
									| 'groundAFeeReceipt'
									| 'groundASupporting'
									| 'groundBSupporting'
									| 'groundCSupporting'
									| 'groundDSupporting'
									| 'groundESupporting'
									| 'groundFSupporting'
									| 'groundGSupporting'
									| 'groundHSupporting'
									| 'groundISupporting'
									| 'groundJSupporting'
									| 'groundKSupporting'
									| 'hearingProcess'
									| 'historicEnglandConsultation'
									| 'inquiryCore'
									| 'inquiryPostEvent'
									| 'inspectorCorrespondence'
									| 'interestedPartyComment'
									| 'localDevelopmentOrder'
									| 'lpaCaseCorrespondence'
									| 'lpaCostsApplication'
									| 'lpaCostsCorrespondence'
									| 'lpaCostsDecisionLetter'
									| 'lpaCostsWithdrawal'
									| 'lpaEnforcementNotice'
									| 'lpaEnforcementNoticePlan'
									| 'lpaEnforcementNoticeWithdrawal'
									| 'lpaFinalComment'
									| 'lpaProofOfEvidence'
									| 'lpaQuestionnaire'
									| 'lpaStatement'
									| 'lpaWitnessesEvidence'
									| 'mainPartyCorrespondence'
									| 'newPlansDrawings'
									| 'noticeWithdrawal'
									| 'originalApplicationForm'
									| 'otherNewDocuments'
									| 'otherPartyRepresentations'
									| 'otherRelevantMatters'
									| 'otherRelevantPolicies'
									| 'ownershipCertificate'
									| 'planShowingExtentOfOrder'
									| 'planningContraventionNotice'
									| 'planningObligation'
									| 'planningOfficerReport'
									| 'planningPermission'
									| 'plansDrawings'
									| 'plansDrawingsLPA'
									| 'priorCorrespondenceWithPINS'
									| 'relatedApplications'
									| 'rule6ProofOfEvidence'
									| 'rule6Statement'
									| 'rule6WitnessesEvidence'
									| 'statementCommonGround'
									| 'stopNotice'
									| 'supplementaryPlanning'
									| 'treePreservationPlan'
									| 'uncategorised'
									| 'whoNotified'
									| 'whoNotifiedLetterToNeighbours'
									| 'whoNotifiedPressAdvert'
									| 'whoNotifiedSiteNotice';
								stage?:
									| 'appeal-decision'
									| 'appellant-case'
									| 'cancellation'
									| 'costs'
									| 'evidence'
									| 'final-comments'
									| 'internal'
									| 'lpa-questionnaire'
									| 'statements'
									| 'third-party-comments'
									| 'witnesses';
								documentURI: string;
								isLateEntry?: boolean;
								isDeleted?: boolean;
								versionAudit?:
									| {
											/** @format date-time */
											loggedAt: string;
											/** @format uuid */
											user: string;
											action: string;
											details: string;
									  }[]
									| null;
						  }[]
						| null;
			  }[]
			| null;
	};
}

export interface AppealRelationship {
	relationshipId: number;
	appealId: number | null;
	appealReference: string;
	appealType?: string | null;
	isParentAppeal: boolean | null;
	/** @format date-time */
	linkingDate: string;
	externalSource?: boolean | null;
	externalId?: string | null;
	externalAppealType?: string | null;
}

export interface PagedFolder {
	caseId: number;
	folderId: number;
	path: string;
	documents:
		| {
				/** @format uuid */
				id: string;
				caseId?: number;
				folderId?: number;
				name: string;
				/** @format date-time */
				createdAt?: string;
				latestDocumentVersion?: {
					/** @format uuid */
					id: string;
					version: number;
					fileName?: string;
					originalFileName?: string;
					size?: number;
					mime?: string;
					/** @format date-time */
					createdAt?: string;
					/** @format date-time */
					dateReceived?: string;
					redactionStatus: 'no_redaction_required' | 'not_redacted' | 'redacted';
					virusCheckStatus: 'affected' | 'not_scanned' | 'scanned';
					documentType?:
						| 'additionalDocumentsLPA'
						| 'appealNotification'
						| 'appellantCase'
						| 'appellantCaseCorrespondence'
						| 'appellantCaseWithdrawalLetter'
						| 'appellantCostsApplication'
						| 'appellantCostsCorrespondence'
						| 'appellantCostsDecisionLetter'
						| 'appellantCostsWithdrawal'
						| 'appellantFinalComment'
						| 'appellantProofOfEvidence'
						| 'appellantStatement'
						| 'appellantWitnessesEvidence'
						| 'applicationDecisionLetter'
						| 'article4Direction'
						| 'caseDecisionLetter'
						| 'changedDescription'
						| 'communityInfrastructureLevy'
						| 'conservationDocuments'
						| 'conservationMap'
						| 'consultationResponses'
						| 'crossTeamCorrespondence'
						| 'definitiveMapAndStatementExtract'
						| 'definitiveMapStatement'
						| 'delegatedReport'
						| 'designAccessStatement'
						| 'designAccessStatementLPA'
						| 'developmentPlanPolicies'
						| 'discontinuanceNotice'
						| 'eiaEnvironmentalStatement'
						| 'eiaEnvironmentalStatementAppellant'
						| 'eiaScopingOpinion'
						| 'eiaScreeningDirection'
						| 'eiaScreeningOpinion'
						| 'emergingPlan'
						| 'enforcementList'
						| 'enforcementNotice'
						| 'enforcementNoticePlan'
						| 'environmentalAssessment'
						| 'generalSupporting'
						| 'groundAFeeReceipt'
						| 'groundASupporting'
						| 'groundBSupporting'
						| 'groundCSupporting'
						| 'groundDSupporting'
						| 'groundESupporting'
						| 'groundFSupporting'
						| 'groundGSupporting'
						| 'groundHSupporting'
						| 'groundISupporting'
						| 'groundJSupporting'
						| 'groundKSupporting'
						| 'hearingProcess'
						| 'historicEnglandConsultation'
						| 'inquiryCore'
						| 'inquiryPostEvent'
						| 'inspectorCorrespondence'
						| 'interestedPartyComment'
						| 'localDevelopmentOrder'
						| 'lpaCaseCorrespondence'
						| 'lpaCostsApplication'
						| 'lpaCostsCorrespondence'
						| 'lpaCostsDecisionLetter'
						| 'lpaCostsWithdrawal'
						| 'lpaEnforcementNotice'
						| 'lpaEnforcementNoticePlan'
						| 'lpaEnforcementNoticeWithdrawal'
						| 'lpaFinalComment'
						| 'lpaProofOfEvidence'
						| 'lpaQuestionnaire'
						| 'lpaStatement'
						| 'lpaWitnessesEvidence'
						| 'mainPartyCorrespondence'
						| 'newPlansDrawings'
						| 'noticeWithdrawal'
						| 'originalApplicationForm'
						| 'otherNewDocuments'
						| 'otherPartyRepresentations'
						| 'otherRelevantMatters'
						| 'otherRelevantPolicies'
						| 'ownershipCertificate'
						| 'planShowingExtentOfOrder'
						| 'planningContraventionNotice'
						| 'planningObligation'
						| 'planningOfficerReport'
						| 'planningPermission'
						| 'plansDrawings'
						| 'plansDrawingsLPA'
						| 'priorCorrespondenceWithPINS'
						| 'relatedApplications'
						| 'rule6ProofOfEvidence'
						| 'rule6Statement'
						| 'rule6WitnessesEvidence'
						| 'statementCommonGround'
						| 'stopNotice'
						| 'supplementaryPlanning'
						| 'treePreservationPlan'
						| 'uncategorised'
						| 'whoNotified'
						| 'whoNotifiedLetterToNeighbours'
						| 'whoNotifiedPressAdvert'
						| 'whoNotifiedSiteNotice';
					stage?:
						| 'appeal-decision'
						| 'appellant-case'
						| 'cancellation'
						| 'costs'
						| 'evidence'
						| 'final-comments'
						| 'internal'
						| 'lpa-questionnaire'
						| 'statements'
						| 'third-party-comments'
						| 'witnesses';
					documentURI: string;
					isLateEntry?: boolean;
					isDeleted?: boolean;
					versionAudit?:
						| {
								/** @format date-time */
								loggedAt: string;
								/** @format uuid */
								user: string;
								action: string;
								details: string;
						  }[]
						| null;
				} | null;
				allVersions?:
					| {
							/** @format uuid */
							id: string;
							version: number;
							fileName?: string;
							originalFileName?: string;
							size?: number;
							mime?: string;
							/** @format date-time */
							createdAt?: string;
							/** @format date-time */
							dateReceived?: string;
							redactionStatus: 'no_redaction_required' | 'not_redacted' | 'redacted';
							virusCheckStatus: 'affected' | 'not_scanned' | 'scanned';
							documentType?:
								| 'additionalDocumentsLPA'
								| 'appealNotification'
								| 'appellantCase'
								| 'appellantCaseCorrespondence'
								| 'appellantCaseWithdrawalLetter'
								| 'appellantCostsApplication'
								| 'appellantCostsCorrespondence'
								| 'appellantCostsDecisionLetter'
								| 'appellantCostsWithdrawal'
								| 'appellantFinalComment'
								| 'appellantProofOfEvidence'
								| 'appellantStatement'
								| 'appellantWitnessesEvidence'
								| 'applicationDecisionLetter'
								| 'article4Direction'
								| 'caseDecisionLetter'
								| 'changedDescription'
								| 'communityInfrastructureLevy'
								| 'conservationDocuments'
								| 'conservationMap'
								| 'consultationResponses'
								| 'crossTeamCorrespondence'
								| 'definitiveMapAndStatementExtract'
								| 'definitiveMapStatement'
								| 'delegatedReport'
								| 'designAccessStatement'
								| 'designAccessStatementLPA'
								| 'developmentPlanPolicies'
								| 'discontinuanceNotice'
								| 'eiaEnvironmentalStatement'
								| 'eiaEnvironmentalStatementAppellant'
								| 'eiaScopingOpinion'
								| 'eiaScreeningDirection'
								| 'eiaScreeningOpinion'
								| 'emergingPlan'
								| 'enforcementList'
								| 'enforcementNotice'
								| 'enforcementNoticePlan'
								| 'environmentalAssessment'
								| 'generalSupporting'
								| 'groundAFeeReceipt'
								| 'groundASupporting'
								| 'groundBSupporting'
								| 'groundCSupporting'
								| 'groundDSupporting'
								| 'groundESupporting'
								| 'groundFSupporting'
								| 'groundGSupporting'
								| 'groundHSupporting'
								| 'groundISupporting'
								| 'groundJSupporting'
								| 'groundKSupporting'
								| 'hearingProcess'
								| 'historicEnglandConsultation'
								| 'inquiryCore'
								| 'inquiryPostEvent'
								| 'inspectorCorrespondence'
								| 'interestedPartyComment'
								| 'localDevelopmentOrder'
								| 'lpaCaseCorrespondence'
								| 'lpaCostsApplication'
								| 'lpaCostsCorrespondence'
								| 'lpaCostsDecisionLetter'
								| 'lpaCostsWithdrawal'
								| 'lpaEnforcementNotice'
								| 'lpaEnforcementNoticePlan'
								| 'lpaEnforcementNoticeWithdrawal'
								| 'lpaFinalComment'
								| 'lpaProofOfEvidence'
								| 'lpaQuestionnaire'
								| 'lpaStatement'
								| 'lpaWitnessesEvidence'
								| 'mainPartyCorrespondence'
								| 'newPlansDrawings'
								| 'noticeWithdrawal'
								| 'originalApplicationForm'
								| 'otherNewDocuments'
								| 'otherPartyRepresentations'
								| 'otherRelevantMatters'
								| 'otherRelevantPolicies'
								| 'ownershipCertificate'
								| 'planShowingExtentOfOrder'
								| 'planningContraventionNotice'
								| 'planningObligation'
								| 'planningOfficerReport'
								| 'planningPermission'
								| 'plansDrawings'
								| 'plansDrawingsLPA'
								| 'priorCorrespondenceWithPINS'
								| 'relatedApplications'
								| 'rule6ProofOfEvidence'
								| 'rule6Statement'
								| 'rule6WitnessesEvidence'
								| 'statementCommonGround'
								| 'stopNotice'
								| 'supplementaryPlanning'
								| 'treePreservationPlan'
								| 'uncategorised'
								| 'whoNotified'
								| 'whoNotifiedLetterToNeighbours'
								| 'whoNotifiedPressAdvert'
								| 'whoNotifiedSiteNotice';
							stage?:
								| 'appeal-decision'
								| 'appellant-case'
								| 'cancellation'
								| 'costs'
								| 'evidence'
								| 'final-comments'
								| 'internal'
								| 'lpa-questionnaire'
								| 'statements'
								| 'third-party-comments'
								| 'witnesses';
							documentURI: string;
							isLateEntry?: boolean;
							isDeleted?: boolean;
							versionAudit?:
								| {
										/** @format date-time */
										loggedAt: string;
										/** @format uuid */
										user: string;
										action: string;
										details: string;
								  }[]
								| null;
					  }[]
					| null;
		  }[]
		| null;
	pageCount: number;
	totalFolderSize: number;
}

export interface Document {
	/** @format uuid */
	id: string;
	caseId?: number;
	folderId?: number;
	name: string;
	/** @format date-time */
	createdAt?: string;
	latestDocumentVersion?: {
		/** @format uuid */
		id: string;
		version: number;
		fileName?: string;
		originalFileName?: string;
		size?: number;
		mime?: string;
		/** @format date-time */
		createdAt?: string;
		/** @format date-time */
		dateReceived?: string;
		redactionStatus: 'no_redaction_required' | 'not_redacted' | 'redacted';
		virusCheckStatus: 'affected' | 'not_scanned' | 'scanned';
		documentType?:
			| 'additionalDocumentsLPA'
			| 'appealNotification'
			| 'appellantCase'
			| 'appellantCaseCorrespondence'
			| 'appellantCaseWithdrawalLetter'
			| 'appellantCostsApplication'
			| 'appellantCostsCorrespondence'
			| 'appellantCostsDecisionLetter'
			| 'appellantCostsWithdrawal'
			| 'appellantFinalComment'
			| 'appellantProofOfEvidence'
			| 'appellantStatement'
			| 'appellantWitnessesEvidence'
			| 'applicationDecisionLetter'
			| 'article4Direction'
			| 'caseDecisionLetter'
			| 'changedDescription'
			| 'communityInfrastructureLevy'
			| 'conservationDocuments'
			| 'conservationMap'
			| 'consultationResponses'
			| 'crossTeamCorrespondence'
			| 'definitiveMapAndStatementExtract'
			| 'definitiveMapStatement'
			| 'delegatedReport'
			| 'designAccessStatement'
			| 'designAccessStatementLPA'
			| 'developmentPlanPolicies'
			| 'discontinuanceNotice'
			| 'eiaEnvironmentalStatement'
			| 'eiaEnvironmentalStatementAppellant'
			| 'eiaScopingOpinion'
			| 'eiaScreeningDirection'
			| 'eiaScreeningOpinion'
			| 'emergingPlan'
			| 'enforcementList'
			| 'enforcementNotice'
			| 'enforcementNoticePlan'
			| 'environmentalAssessment'
			| 'generalSupporting'
			| 'groundAFeeReceipt'
			| 'groundASupporting'
			| 'groundBSupporting'
			| 'groundCSupporting'
			| 'groundDSupporting'
			| 'groundESupporting'
			| 'groundFSupporting'
			| 'groundGSupporting'
			| 'groundHSupporting'
			| 'groundISupporting'
			| 'groundJSupporting'
			| 'groundKSupporting'
			| 'hearingProcess'
			| 'historicEnglandConsultation'
			| 'inquiryCore'
			| 'inquiryPostEvent'
			| 'inspectorCorrespondence'
			| 'interestedPartyComment'
			| 'localDevelopmentOrder'
			| 'lpaCaseCorrespondence'
			| 'lpaCostsApplication'
			| 'lpaCostsCorrespondence'
			| 'lpaCostsDecisionLetter'
			| 'lpaCostsWithdrawal'
			| 'lpaEnforcementNotice'
			| 'lpaEnforcementNoticePlan'
			| 'lpaEnforcementNoticeWithdrawal'
			| 'lpaFinalComment'
			| 'lpaProofOfEvidence'
			| 'lpaQuestionnaire'
			| 'lpaStatement'
			| 'lpaWitnessesEvidence'
			| 'mainPartyCorrespondence'
			| 'newPlansDrawings'
			| 'noticeWithdrawal'
			| 'originalApplicationForm'
			| 'otherNewDocuments'
			| 'otherPartyRepresentations'
			| 'otherRelevantMatters'
			| 'otherRelevantPolicies'
			| 'ownershipCertificate'
			| 'planShowingExtentOfOrder'
			| 'planningContraventionNotice'
			| 'planningObligation'
			| 'planningOfficerReport'
			| 'planningPermission'
			| 'plansDrawings'
			| 'plansDrawingsLPA'
			| 'priorCorrespondenceWithPINS'
			| 'relatedApplications'
			| 'rule6ProofOfEvidence'
			| 'rule6Statement'
			| 'rule6WitnessesEvidence'
			| 'statementCommonGround'
			| 'stopNotice'
			| 'supplementaryPlanning'
			| 'treePreservationPlan'
			| 'uncategorised'
			| 'whoNotified'
			| 'whoNotifiedLetterToNeighbours'
			| 'whoNotifiedPressAdvert'
			| 'whoNotifiedSiteNotice';
		stage?:
			| 'appeal-decision'
			| 'appellant-case'
			| 'cancellation'
			| 'costs'
			| 'evidence'
			| 'final-comments'
			| 'internal'
			| 'lpa-questionnaire'
			| 'statements'
			| 'third-party-comments'
			| 'witnesses';
		documentURI: string;
		isLateEntry?: boolean;
		isDeleted?: boolean;
		versionAudit?:
			| {
					/** @format date-time */
					loggedAt: string;
					/** @format uuid */
					user: string;
					action: string;
					details: string;
			  }[]
			| null;
	} | null;
	allVersions?:
		| {
				/** @format uuid */
				id: string;
				version: number;
				fileName?: string;
				originalFileName?: string;
				size?: number;
				mime?: string;
				/** @format date-time */
				createdAt?: string;
				/** @format date-time */
				dateReceived?: string;
				redactionStatus: 'no_redaction_required' | 'not_redacted' | 'redacted';
				virusCheckStatus: 'affected' | 'not_scanned' | 'scanned';
				documentType?:
					| 'additionalDocumentsLPA'
					| 'appealNotification'
					| 'appellantCase'
					| 'appellantCaseCorrespondence'
					| 'appellantCaseWithdrawalLetter'
					| 'appellantCostsApplication'
					| 'appellantCostsCorrespondence'
					| 'appellantCostsDecisionLetter'
					| 'appellantCostsWithdrawal'
					| 'appellantFinalComment'
					| 'appellantProofOfEvidence'
					| 'appellantStatement'
					| 'appellantWitnessesEvidence'
					| 'applicationDecisionLetter'
					| 'article4Direction'
					| 'caseDecisionLetter'
					| 'changedDescription'
					| 'communityInfrastructureLevy'
					| 'conservationDocuments'
					| 'conservationMap'
					| 'consultationResponses'
					| 'crossTeamCorrespondence'
					| 'definitiveMapAndStatementExtract'
					| 'definitiveMapStatement'
					| 'delegatedReport'
					| 'designAccessStatement'
					| 'designAccessStatementLPA'
					| 'developmentPlanPolicies'
					| 'discontinuanceNotice'
					| 'eiaEnvironmentalStatement'
					| 'eiaEnvironmentalStatementAppellant'
					| 'eiaScopingOpinion'
					| 'eiaScreeningDirection'
					| 'eiaScreeningOpinion'
					| 'emergingPlan'
					| 'enforcementList'
					| 'enforcementNotice'
					| 'enforcementNoticePlan'
					| 'environmentalAssessment'
					| 'generalSupporting'
					| 'groundAFeeReceipt'
					| 'groundASupporting'
					| 'groundBSupporting'
					| 'groundCSupporting'
					| 'groundDSupporting'
					| 'groundESupporting'
					| 'groundFSupporting'
					| 'groundGSupporting'
					| 'groundHSupporting'
					| 'groundISupporting'
					| 'groundJSupporting'
					| 'groundKSupporting'
					| 'hearingProcess'
					| 'historicEnglandConsultation'
					| 'inquiryCore'
					| 'inquiryPostEvent'
					| 'inspectorCorrespondence'
					| 'interestedPartyComment'
					| 'localDevelopmentOrder'
					| 'lpaCaseCorrespondence'
					| 'lpaCostsApplication'
					| 'lpaCostsCorrespondence'
					| 'lpaCostsDecisionLetter'
					| 'lpaCostsWithdrawal'
					| 'lpaEnforcementNotice'
					| 'lpaEnforcementNoticePlan'
					| 'lpaEnforcementNoticeWithdrawal'
					| 'lpaFinalComment'
					| 'lpaProofOfEvidence'
					| 'lpaQuestionnaire'
					| 'lpaStatement'
					| 'lpaWitnessesEvidence'
					| 'mainPartyCorrespondence'
					| 'newPlansDrawings'
					| 'noticeWithdrawal'
					| 'originalApplicationForm'
					| 'otherNewDocuments'
					| 'otherPartyRepresentations'
					| 'otherRelevantMatters'
					| 'otherRelevantPolicies'
					| 'ownershipCertificate'
					| 'planShowingExtentOfOrder'
					| 'planningContraventionNotice'
					| 'planningObligation'
					| 'planningOfficerReport'
					| 'planningPermission'
					| 'plansDrawings'
					| 'plansDrawingsLPA'
					| 'priorCorrespondenceWithPINS'
					| 'relatedApplications'
					| 'rule6ProofOfEvidence'
					| 'rule6Statement'
					| 'rule6WitnessesEvidence'
					| 'statementCommonGround'
					| 'stopNotice'
					| 'supplementaryPlanning'
					| 'treePreservationPlan'
					| 'uncategorised'
					| 'whoNotified'
					| 'whoNotifiedLetterToNeighbours'
					| 'whoNotifiedPressAdvert'
					| 'whoNotifiedSiteNotice';
				stage?:
					| 'appeal-decision'
					| 'appellant-case'
					| 'cancellation'
					| 'costs'
					| 'evidence'
					| 'final-comments'
					| 'internal'
					| 'lpa-questionnaire'
					| 'statements'
					| 'third-party-comments'
					| 'witnesses';
				documentURI: string;
				isLateEntry?: boolean;
				isDeleted?: boolean;
				versionAudit?:
					| {
							/** @format date-time */
							loggedAt: string;
							/** @format uuid */
							user: string;
							action: string;
							details: string;
					  }[]
					| null;
		  }[]
		| null;
}

export interface DocumentVersion {
	/** @format uuid */
	id: string;
	version: number;
	fileName?: string;
	originalFileName?: string;
	size?: number;
	mime?: string;
	/** @format date-time */
	createdAt?: string;
	/** @format date-time */
	dateReceived?: string;
	redactionStatus: 'no_redaction_required' | 'not_redacted' | 'redacted';
	virusCheckStatus: 'affected' | 'not_scanned' | 'scanned';
	documentType?:
		| 'additionalDocumentsLPA'
		| 'appealNotification'
		| 'appellantCase'
		| 'appellantCaseCorrespondence'
		| 'appellantCaseWithdrawalLetter'
		| 'appellantCostsApplication'
		| 'appellantCostsCorrespondence'
		| 'appellantCostsDecisionLetter'
		| 'appellantCostsWithdrawal'
		| 'appellantFinalComment'
		| 'appellantProofOfEvidence'
		| 'appellantStatement'
		| 'appellantWitnessesEvidence'
		| 'applicationDecisionLetter'
		| 'article4Direction'
		| 'caseDecisionLetter'
		| 'changedDescription'
		| 'communityInfrastructureLevy'
		| 'conservationDocuments'
		| 'conservationMap'
		| 'consultationResponses'
		| 'crossTeamCorrespondence'
		| 'definitiveMapAndStatementExtract'
		| 'definitiveMapStatement'
		| 'delegatedReport'
		| 'designAccessStatement'
		| 'designAccessStatementLPA'
		| 'developmentPlanPolicies'
		| 'discontinuanceNotice'
		| 'eiaEnvironmentalStatement'
		| 'eiaEnvironmentalStatementAppellant'
		| 'eiaScopingOpinion'
		| 'eiaScreeningDirection'
		| 'eiaScreeningOpinion'
		| 'emergingPlan'
		| 'enforcementList'
		| 'enforcementNotice'
		| 'enforcementNoticePlan'
		| 'environmentalAssessment'
		| 'generalSupporting'
		| 'groundAFeeReceipt'
		| 'groundASupporting'
		| 'groundBSupporting'
		| 'groundCSupporting'
		| 'groundDSupporting'
		| 'groundESupporting'
		| 'groundFSupporting'
		| 'groundGSupporting'
		| 'groundHSupporting'
		| 'groundISupporting'
		| 'groundJSupporting'
		| 'groundKSupporting'
		| 'hearingProcess'
		| 'historicEnglandConsultation'
		| 'inquiryCore'
		| 'inquiryPostEvent'
		| 'inspectorCorrespondence'
		| 'interestedPartyComment'
		| 'localDevelopmentOrder'
		| 'lpaCaseCorrespondence'
		| 'lpaCostsApplication'
		| 'lpaCostsCorrespondence'
		| 'lpaCostsDecisionLetter'
		| 'lpaCostsWithdrawal'
		| 'lpaEnforcementNotice'
		| 'lpaEnforcementNoticePlan'
		| 'lpaEnforcementNoticeWithdrawal'
		| 'lpaFinalComment'
		| 'lpaProofOfEvidence'
		| 'lpaQuestionnaire'
		| 'lpaStatement'
		| 'lpaWitnessesEvidence'
		| 'mainPartyCorrespondence'
		| 'newPlansDrawings'
		| 'noticeWithdrawal'
		| 'originalApplicationForm'
		| 'otherNewDocuments'
		| 'otherPartyRepresentations'
		| 'otherRelevantMatters'
		| 'otherRelevantPolicies'
		| 'ownershipCertificate'
		| 'planShowingExtentOfOrder'
		| 'planningContraventionNotice'
		| 'planningObligation'
		| 'planningOfficerReport'
		| 'planningPermission'
		| 'plansDrawings'
		| 'plansDrawingsLPA'
		| 'priorCorrespondenceWithPINS'
		| 'relatedApplications'
		| 'rule6ProofOfEvidence'
		| 'rule6Statement'
		| 'rule6WitnessesEvidence'
		| 'statementCommonGround'
		| 'stopNotice'
		| 'supplementaryPlanning'
		| 'treePreservationPlan'
		| 'uncategorised'
		| 'whoNotified'
		| 'whoNotifiedLetterToNeighbours'
		| 'whoNotifiedPressAdvert'
		| 'whoNotifiedSiteNotice';
	stage?:
		| 'appeal-decision'
		| 'appellant-case'
		| 'cancellation'
		| 'costs'
		| 'evidence'
		| 'final-comments'
		| 'internal'
		| 'lpa-questionnaire'
		| 'statements'
		| 'third-party-comments'
		| 'witnesses';
	documentURI: string;
	isLateEntry?: boolean;
	isDeleted?: boolean;
	versionAudit?:
		| {
				/** @format date-time */
				loggedAt: string;
				/** @format uuid */
				user: string;
				action: string;
				details: string;
		  }[]
		| null;
}

export interface DocumentLog {
	/** @format date-time */
	loggedAt: string;
	/** @format uuid */
	user: string;
	action: string;
	details: string;
}

export type SiteVisit = {
	siteVisitId?: number;
	/** @format date-time */
	visitDate: string | null;
	/** @format date-time */
	visitStartTime: string | null;
	/** @format date-time */
	visitEndTime?: string | null;
	visitType: 'Unaccompanied' | 'Access required' | 'Accompanied';
} | null;

export interface SiteSafety {
	details?: string | null;
	hasIssues?: boolean;
}

export interface SiteAccess {
	details?: string | null;
	isRequired?: boolean;
}

export type AppellantCase = {
	appellantCaseId?: number;
	numberOfResidencesNetChange?: number | null;
	appealId?: number;
	appealReference?: string;
	appealSite?: {
		addressId?: number;
		addressLine1: string;
		addressLine2?: string | null;
		addressTown?: string | null;
		addressCounty?: string | null;
		postCode: string;
	};
	appealType?: string;
	caseSubType?: string | null;
	environmentalPermitSubtypes?: string | null;
	/** @format date-time */
	createdAt?: string;
	/** @format date-time */
	validAt?: string | null;
	/** @format date-time */
	startedAt?: string | null;
	planningApplicationReference?: string | null;
	localPlanningDepartment?: string;
	procedureType?: string | null;
	appellant?: {
		serviceUserId: number;
		firstName: string;
		lastName: string;
		organisationName?: string | null;
		email: string | null;
		phoneNumber?: string | null;
	};
	agent?: {
		serviceUserId: number;
		firstName: string;
		lastName: string;
		organisationName?: string | null;
		email: string | null;
		phoneNumber?: string | null;
	} | null;
	isS78Expedited?: boolean;
	/** @format date-time */
	applicationDate?: string | null;
	/** @format date-time */
	applicationDecisionDate?: string | null;
	applicationDecision?: string | null;
	appellantCostsAppliedFor?: boolean | null;
	hasAdvertisedAppeal?: boolean | null;
	ownsAllLand?: boolean | null;
	ownsSomeLand?: boolean | null;
	siteAreaSquareMetres?: number | null;
	floorSpaceSquareMetres?: number | null;
	enforcementNotice?: {
		isReceived?: boolean | null;
		isListedBuilding?: boolean | null;
		/** @format date-time */
		issueDate?: string | null;
		/** @format date-time */
		effectiveDate?: string | null;
		/** @format date-time */
		contactPlanningInspectorateDate?: string | null;
		/** @format date-time */
		appealDecisionDate?: string | null;
		reference?: string | null;
		interestInLand?: string | null;
		writtenOrVerbalPermission?: string | null;
		descriptionOfAllegedBreach?: string | null;
		applicationMadeAndFeePaid?: boolean | null;
		retrospectiveApplication?: boolean | null;
		groundAFeePaid?: boolean | null;
		applicationDevelopmentAllOrPart?: string | null;
		contactAddress?: {
			addressId?: number;
			addressLine1: string;
			addressLine2?: string | null;
			addressTown?: string | null;
			addressCounty?: string | null;
			postCode: string;
		};
		applicationDecisionAppealed?: boolean | null;
	};
	enforcementNoticeListedBuilding?: boolean | null;
	enforcementReference?: string | null;
	/** @format date-time */
	enforcementIssueDate?: string | null;
	/** @format date-time */
	enforcementEffectiveDate?: string | null;
	/** @format date-time */
	contactPlanningInspectorateDate?: string | null;
	/** @format date-time */
	appealDecisionDate?: string | null;
	interestInLand?: string | null;
	writtenOrVerbalPermission?: string | null;
	descriptionOfAllegedBreach?: string | null;
	applicationMadeAndFeePaid?: boolean | null;
	retrospectiveApplication?: boolean | null;
	groundAFeePaid?: boolean | null;
	applicationDevelopmentAllOrPart?: string | null;
	contactAddress?: {
		addressId?: number;
		addressLine1: string;
		addressLine2?: string | null;
		addressTown?: string | null;
		addressCounty?: string | null;
		postCode: string;
	};
	applicationDecisionAppealed?: boolean | null;
	isGreenBelt?: boolean | null;
	planningObligation?: any;
	statusPlanningObligation?: string | null;
	agriculturalHolding?: any;
	tenantAgriculturalHolding?: boolean | null;
	otherTenantsAgriculturalHolding?: boolean | null;
	appellantProcedurePreference?: string | null;
	appellantProcedurePreferenceDetails?: string | null;
	appellantProcedurePreferenceDuration?: number | null;
	appellantProcedurePreferenceWitnessCount?: number | null;
	reasonForAppealAppellant?: string | null;
	anySignificantChanges?: string | null;
	anySignificantChanges_otherSignificantChanges?: string | null;
	anySignificantChanges_localPlanSignificantChanges?: string | null;
	anySignificantChanges_nationalPolicySignificantChanges?: string | null;
	anySignificantChanges_courtJudgementSignificantChanges?: string | null;
	developmentDescription?: {
		details?: string | null;
		isChanged?: boolean;
	};
	developmentType?:
		| 'change-of-use'
		| 'householder'
		| 'major-dwellings'
		| 'major-industry-storage'
		| 'major-offices'
		| 'major-retail-services'
		| 'major-traveller-caravan'
		| 'mineral-workings'
		| 'minor-dwellings'
		| 'minor-industry-storage'
		| 'minor-offices'
		| 'minor-retail-services'
		| 'minor-traveller-caravan'
		| 'other-major'
		| 'other-minor'
		| null;
	typeOfPlanningApplication?:
		| 'advertisement'
		| 'community-infrastructure-levy'
		| 'discontinuance-notice'
		| 'environmental'
		| 'full-appeal'
		| 'hedgerows-appeal'
		| 'high-hedge-appeal'
		| 'householder-planning'
		| 'lawful-development-certificate'
		| 'listed-building'
		| 'minor-commercial-development'
		| 'outline-planning'
		| 'permission-in-principle'
		| 'planning-obligation'
		| 'prior-approval'
		| 'removal-or-variation-of-conditions'
		| 'reserved-matters'
		| 'tree-preservation-order'
		| 'tree-replacement-notice'
		| null;
	highwayLand?: boolean | null;
	advertInPosition?: boolean | null;
	landownerPermission?: boolean | null;
	siteGridReferenceEasting?: string | null;
	siteGridReferenceNorthing?: string | null;
	siteUseAtTimeOfApplication?: string | null;
	applicationMadeUnderActSection?:
		| 'existing-development'
		| 'proposed-changes-to-a-listed-building'
		| 'proposed-use-of-a-development'
		| null;
	screeningOpinionIndicatesEiaRequired?: boolean | null;
	ownershipCertificate?: boolean | null;
	validation?: {
		outcome?: string | null;
		incompleteReasons?:
			| {
					name?: {
						id?: number | null;
						name?: string;
						hasText?: boolean;
					};
					text?: string[] | null;
			  }[]
			| null;
		invalidReasons?:
			| {
					name?: {
						id?: number | null;
						name?: string;
						hasText?: boolean;
					};
					text?: string[] | null;
			  }[]
			| null;
	} | null;
	applicant?: {
		firstName?: string;
		surname?: string;
	};
	isAppellantNamedOnApplication?: boolean;
	siteOwnership?: {
		areAllOwnersKnown?: string | null;
		knowsOtherLandowners?: string | null;
		ownersInformed?: boolean | null;
		ownsAllLand?: boolean | null;
		ownsSomeLand?: boolean | null;
	};
	siteAccessRequired?: {
		details?: string | null;
		isRequired?: boolean;
	};
	healthAndSafety?: {
		details?: string | null;
		hasIssues?: boolean;
	};
	documents?: {
		appellantStatement?: {
			caseId: number;
			folderId: number;
			path: string;
			documents:
				| {
						/** @format uuid */
						id: string;
						caseId?: number;
						folderId?: number;
						name: string;
						/** @format date-time */
						createdAt?: string;
						latestDocumentVersion?: {
							/** @format uuid */
							id: string;
							version: number;
							fileName?: string;
							originalFileName?: string;
							size?: number;
							mime?: string;
							/** @format date-time */
							createdAt?: string;
							/** @format date-time */
							dateReceived?: string;
							redactionStatus: 'no_redaction_required' | 'not_redacted' | 'redacted';
							virusCheckStatus: 'affected' | 'not_scanned' | 'scanned';
							documentType?:
								| 'additionalDocumentsLPA'
								| 'appealNotification'
								| 'appellantCase'
								| 'appellantCaseCorrespondence'
								| 'appellantCaseWithdrawalLetter'
								| 'appellantCostsApplication'
								| 'appellantCostsCorrespondence'
								| 'appellantCostsDecisionLetter'
								| 'appellantCostsWithdrawal'
								| 'appellantFinalComment'
								| 'appellantProofOfEvidence'
								| 'appellantStatement'
								| 'appellantWitnessesEvidence'
								| 'applicationDecisionLetter'
								| 'article4Direction'
								| 'caseDecisionLetter'
								| 'changedDescription'
								| 'communityInfrastructureLevy'
								| 'conservationDocuments'
								| 'conservationMap'
								| 'consultationResponses'
								| 'crossTeamCorrespondence'
								| 'definitiveMapAndStatementExtract'
								| 'definitiveMapStatement'
								| 'delegatedReport'
								| 'designAccessStatement'
								| 'designAccessStatementLPA'
								| 'developmentPlanPolicies'
								| 'discontinuanceNotice'
								| 'eiaEnvironmentalStatement'
								| 'eiaEnvironmentalStatementAppellant'
								| 'eiaScopingOpinion'
								| 'eiaScreeningDirection'
								| 'eiaScreeningOpinion'
								| 'emergingPlan'
								| 'enforcementList'
								| 'enforcementNotice'
								| 'enforcementNoticePlan'
								| 'environmentalAssessment'
								| 'generalSupporting'
								| 'groundAFeeReceipt'
								| 'groundASupporting'
								| 'groundBSupporting'
								| 'groundCSupporting'
								| 'groundDSupporting'
								| 'groundESupporting'
								| 'groundFSupporting'
								| 'groundGSupporting'
								| 'groundHSupporting'
								| 'groundISupporting'
								| 'groundJSupporting'
								| 'groundKSupporting'
								| 'hearingProcess'
								| 'historicEnglandConsultation'
								| 'inquiryCore'
								| 'inquiryPostEvent'
								| 'inspectorCorrespondence'
								| 'interestedPartyComment'
								| 'localDevelopmentOrder'
								| 'lpaCaseCorrespondence'
								| 'lpaCostsApplication'
								| 'lpaCostsCorrespondence'
								| 'lpaCostsDecisionLetter'
								| 'lpaCostsWithdrawal'
								| 'lpaEnforcementNotice'
								| 'lpaEnforcementNoticePlan'
								| 'lpaEnforcementNoticeWithdrawal'
								| 'lpaFinalComment'
								| 'lpaProofOfEvidence'
								| 'lpaQuestionnaire'
								| 'lpaStatement'
								| 'lpaWitnessesEvidence'
								| 'mainPartyCorrespondence'
								| 'newPlansDrawings'
								| 'noticeWithdrawal'
								| 'originalApplicationForm'
								| 'otherNewDocuments'
								| 'otherPartyRepresentations'
								| 'otherRelevantMatters'
								| 'otherRelevantPolicies'
								| 'ownershipCertificate'
								| 'planShowingExtentOfOrder'
								| 'planningContraventionNotice'
								| 'planningObligation'
								| 'planningOfficerReport'
								| 'planningPermission'
								| 'plansDrawings'
								| 'plansDrawingsLPA'
								| 'priorCorrespondenceWithPINS'
								| 'relatedApplications'
								| 'rule6ProofOfEvidence'
								| 'rule6Statement'
								| 'rule6WitnessesEvidence'
								| 'statementCommonGround'
								| 'stopNotice'
								| 'supplementaryPlanning'
								| 'treePreservationPlan'
								| 'uncategorised'
								| 'whoNotified'
								| 'whoNotifiedLetterToNeighbours'
								| 'whoNotifiedPressAdvert'
								| 'whoNotifiedSiteNotice';
							stage?:
								| 'appeal-decision'
								| 'appellant-case'
								| 'cancellation'
								| 'costs'
								| 'evidence'
								| 'final-comments'
								| 'internal'
								| 'lpa-questionnaire'
								| 'statements'
								| 'third-party-comments'
								| 'witnesses';
							documentURI: string;
							isLateEntry?: boolean;
							isDeleted?: boolean;
							versionAudit?:
								| {
										/** @format date-time */
										loggedAt: string;
										/** @format uuid */
										user: string;
										action: string;
										details: string;
								  }[]
								| null;
						} | null;
						allVersions?:
							| {
									/** @format uuid */
									id: string;
									version: number;
									fileName?: string;
									originalFileName?: string;
									size?: number;
									mime?: string;
									/** @format date-time */
									createdAt?: string;
									/** @format date-time */
									dateReceived?: string;
									redactionStatus: 'no_redaction_required' | 'not_redacted' | 'redacted';
									virusCheckStatus: 'affected' | 'not_scanned' | 'scanned';
									documentType?:
										| 'additionalDocumentsLPA'
										| 'appealNotification'
										| 'appellantCase'
										| 'appellantCaseCorrespondence'
										| 'appellantCaseWithdrawalLetter'
										| 'appellantCostsApplication'
										| 'appellantCostsCorrespondence'
										| 'appellantCostsDecisionLetter'
										| 'appellantCostsWithdrawal'
										| 'appellantFinalComment'
										| 'appellantProofOfEvidence'
										| 'appellantStatement'
										| 'appellantWitnessesEvidence'
										| 'applicationDecisionLetter'
										| 'article4Direction'
										| 'caseDecisionLetter'
										| 'changedDescription'
										| 'communityInfrastructureLevy'
										| 'conservationDocuments'
										| 'conservationMap'
										| 'consultationResponses'
										| 'crossTeamCorrespondence'
										| 'definitiveMapAndStatementExtract'
										| 'definitiveMapStatement'
										| 'delegatedReport'
										| 'designAccessStatement'
										| 'designAccessStatementLPA'
										| 'developmentPlanPolicies'
										| 'discontinuanceNotice'
										| 'eiaEnvironmentalStatement'
										| 'eiaEnvironmentalStatementAppellant'
										| 'eiaScopingOpinion'
										| 'eiaScreeningDirection'
										| 'eiaScreeningOpinion'
										| 'emergingPlan'
										| 'enforcementList'
										| 'enforcementNotice'
										| 'enforcementNoticePlan'
										| 'environmentalAssessment'
										| 'generalSupporting'
										| 'groundAFeeReceipt'
										| 'groundASupporting'
										| 'groundBSupporting'
										| 'groundCSupporting'
										| 'groundDSupporting'
										| 'groundESupporting'
										| 'groundFSupporting'
										| 'groundGSupporting'
										| 'groundHSupporting'
										| 'groundISupporting'
										| 'groundJSupporting'
										| 'groundKSupporting'
										| 'hearingProcess'
										| 'historicEnglandConsultation'
										| 'inquiryCore'
										| 'inquiryPostEvent'
										| 'inspectorCorrespondence'
										| 'interestedPartyComment'
										| 'localDevelopmentOrder'
										| 'lpaCaseCorrespondence'
										| 'lpaCostsApplication'
										| 'lpaCostsCorrespondence'
										| 'lpaCostsDecisionLetter'
										| 'lpaCostsWithdrawal'
										| 'lpaEnforcementNotice'
										| 'lpaEnforcementNoticePlan'
										| 'lpaEnforcementNoticeWithdrawal'
										| 'lpaFinalComment'
										| 'lpaProofOfEvidence'
										| 'lpaQuestionnaire'
										| 'lpaStatement'
										| 'lpaWitnessesEvidence'
										| 'mainPartyCorrespondence'
										| 'newPlansDrawings'
										| 'noticeWithdrawal'
										| 'originalApplicationForm'
										| 'otherNewDocuments'
										| 'otherPartyRepresentations'
										| 'otherRelevantMatters'
										| 'otherRelevantPolicies'
										| 'ownershipCertificate'
										| 'planShowingExtentOfOrder'
										| 'planningContraventionNotice'
										| 'planningObligation'
										| 'planningOfficerReport'
										| 'planningPermission'
										| 'plansDrawings'
										| 'plansDrawingsLPA'
										| 'priorCorrespondenceWithPINS'
										| 'relatedApplications'
										| 'rule6ProofOfEvidence'
										| 'rule6Statement'
										| 'rule6WitnessesEvidence'
										| 'statementCommonGround'
										| 'stopNotice'
										| 'supplementaryPlanning'
										| 'treePreservationPlan'
										| 'uncategorised'
										| 'whoNotified'
										| 'whoNotifiedLetterToNeighbours'
										| 'whoNotifiedPressAdvert'
										| 'whoNotifiedSiteNotice';
									stage?:
										| 'appeal-decision'
										| 'appellant-case'
										| 'cancellation'
										| 'costs'
										| 'evidence'
										| 'final-comments'
										| 'internal'
										| 'lpa-questionnaire'
										| 'statements'
										| 'third-party-comments'
										| 'witnesses';
									documentURI: string;
									isLateEntry?: boolean;
									isDeleted?: boolean;
									versionAudit?:
										| {
												/** @format date-time */
												loggedAt: string;
												/** @format uuid */
												user: string;
												action: string;
												details: string;
										  }[]
										| null;
							  }[]
							| null;
				  }[]
				| null;
		};
		originalApplicationForm?: {
			caseId: number;
			folderId: number;
			path: string;
			documents:
				| {
						/** @format uuid */
						id: string;
						caseId?: number;
						folderId?: number;
						name: string;
						/** @format date-time */
						createdAt?: string;
						latestDocumentVersion?: {
							/** @format uuid */
							id: string;
							version: number;
							fileName?: string;
							originalFileName?: string;
							size?: number;
							mime?: string;
							/** @format date-time */
							createdAt?: string;
							/** @format date-time */
							dateReceived?: string;
							redactionStatus: 'no_redaction_required' | 'not_redacted' | 'redacted';
							virusCheckStatus: 'affected' | 'not_scanned' | 'scanned';
							documentType?:
								| 'additionalDocumentsLPA'
								| 'appealNotification'
								| 'appellantCase'
								| 'appellantCaseCorrespondence'
								| 'appellantCaseWithdrawalLetter'
								| 'appellantCostsApplication'
								| 'appellantCostsCorrespondence'
								| 'appellantCostsDecisionLetter'
								| 'appellantCostsWithdrawal'
								| 'appellantFinalComment'
								| 'appellantProofOfEvidence'
								| 'appellantStatement'
								| 'appellantWitnessesEvidence'
								| 'applicationDecisionLetter'
								| 'article4Direction'
								| 'caseDecisionLetter'
								| 'changedDescription'
								| 'communityInfrastructureLevy'
								| 'conservationDocuments'
								| 'conservationMap'
								| 'consultationResponses'
								| 'crossTeamCorrespondence'
								| 'definitiveMapAndStatementExtract'
								| 'definitiveMapStatement'
								| 'delegatedReport'
								| 'designAccessStatement'
								| 'designAccessStatementLPA'
								| 'developmentPlanPolicies'
								| 'discontinuanceNotice'
								| 'eiaEnvironmentalStatement'
								| 'eiaEnvironmentalStatementAppellant'
								| 'eiaScopingOpinion'
								| 'eiaScreeningDirection'
								| 'eiaScreeningOpinion'
								| 'emergingPlan'
								| 'enforcementList'
								| 'enforcementNotice'
								| 'enforcementNoticePlan'
								| 'environmentalAssessment'
								| 'generalSupporting'
								| 'groundAFeeReceipt'
								| 'groundASupporting'
								| 'groundBSupporting'
								| 'groundCSupporting'
								| 'groundDSupporting'
								| 'groundESupporting'
								| 'groundFSupporting'
								| 'groundGSupporting'
								| 'groundHSupporting'
								| 'groundISupporting'
								| 'groundJSupporting'
								| 'groundKSupporting'
								| 'hearingProcess'
								| 'historicEnglandConsultation'
								| 'inquiryCore'
								| 'inquiryPostEvent'
								| 'inspectorCorrespondence'
								| 'interestedPartyComment'
								| 'localDevelopmentOrder'
								| 'lpaCaseCorrespondence'
								| 'lpaCostsApplication'
								| 'lpaCostsCorrespondence'
								| 'lpaCostsDecisionLetter'
								| 'lpaCostsWithdrawal'
								| 'lpaEnforcementNotice'
								| 'lpaEnforcementNoticePlan'
								| 'lpaEnforcementNoticeWithdrawal'
								| 'lpaFinalComment'
								| 'lpaProofOfEvidence'
								| 'lpaQuestionnaire'
								| 'lpaStatement'
								| 'lpaWitnessesEvidence'
								| 'mainPartyCorrespondence'
								| 'newPlansDrawings'
								| 'noticeWithdrawal'
								| 'originalApplicationForm'
								| 'otherNewDocuments'
								| 'otherPartyRepresentations'
								| 'otherRelevantMatters'
								| 'otherRelevantPolicies'
								| 'ownershipCertificate'
								| 'planShowingExtentOfOrder'
								| 'planningContraventionNotice'
								| 'planningObligation'
								| 'planningOfficerReport'
								| 'planningPermission'
								| 'plansDrawings'
								| 'plansDrawingsLPA'
								| 'priorCorrespondenceWithPINS'
								| 'relatedApplications'
								| 'rule6ProofOfEvidence'
								| 'rule6Statement'
								| 'rule6WitnessesEvidence'
								| 'statementCommonGround'
								| 'stopNotice'
								| 'supplementaryPlanning'
								| 'treePreservationPlan'
								| 'uncategorised'
								| 'whoNotified'
								| 'whoNotifiedLetterToNeighbours'
								| 'whoNotifiedPressAdvert'
								| 'whoNotifiedSiteNotice';
							stage?:
								| 'appeal-decision'
								| 'appellant-case'
								| 'cancellation'
								| 'costs'
								| 'evidence'
								| 'final-comments'
								| 'internal'
								| 'lpa-questionnaire'
								| 'statements'
								| 'third-party-comments'
								| 'witnesses';
							documentURI: string;
							isLateEntry?: boolean;
							isDeleted?: boolean;
							versionAudit?:
								| {
										/** @format date-time */
										loggedAt: string;
										/** @format uuid */
										user: string;
										action: string;
										details: string;
								  }[]
								| null;
						} | null;
						allVersions?:
							| {
									/** @format uuid */
									id: string;
									version: number;
									fileName?: string;
									originalFileName?: string;
									size?: number;
									mime?: string;
									/** @format date-time */
									createdAt?: string;
									/** @format date-time */
									dateReceived?: string;
									redactionStatus: 'no_redaction_required' | 'not_redacted' | 'redacted';
									virusCheckStatus: 'affected' | 'not_scanned' | 'scanned';
									documentType?:
										| 'additionalDocumentsLPA'
										| 'appealNotification'
										| 'appellantCase'
										| 'appellantCaseCorrespondence'
										| 'appellantCaseWithdrawalLetter'
										| 'appellantCostsApplication'
										| 'appellantCostsCorrespondence'
										| 'appellantCostsDecisionLetter'
										| 'appellantCostsWithdrawal'
										| 'appellantFinalComment'
										| 'appellantProofOfEvidence'
										| 'appellantStatement'
										| 'appellantWitnessesEvidence'
										| 'applicationDecisionLetter'
										| 'article4Direction'
										| 'caseDecisionLetter'
										| 'changedDescription'
										| 'communityInfrastructureLevy'
										| 'conservationDocuments'
										| 'conservationMap'
										| 'consultationResponses'
										| 'crossTeamCorrespondence'
										| 'definitiveMapAndStatementExtract'
										| 'definitiveMapStatement'
										| 'delegatedReport'
										| 'designAccessStatement'
										| 'designAccessStatementLPA'
										| 'developmentPlanPolicies'
										| 'discontinuanceNotice'
										| 'eiaEnvironmentalStatement'
										| 'eiaEnvironmentalStatementAppellant'
										| 'eiaScopingOpinion'
										| 'eiaScreeningDirection'
										| 'eiaScreeningOpinion'
										| 'emergingPlan'
										| 'enforcementList'
										| 'enforcementNotice'
										| 'enforcementNoticePlan'
										| 'environmentalAssessment'
										| 'generalSupporting'
										| 'groundAFeeReceipt'
										| 'groundASupporting'
										| 'groundBSupporting'
										| 'groundCSupporting'
										| 'groundDSupporting'
										| 'groundESupporting'
										| 'groundFSupporting'
										| 'groundGSupporting'
										| 'groundHSupporting'
										| 'groundISupporting'
										| 'groundJSupporting'
										| 'groundKSupporting'
										| 'hearingProcess'
										| 'historicEnglandConsultation'
										| 'inquiryCore'
										| 'inquiryPostEvent'
										| 'inspectorCorrespondence'
										| 'interestedPartyComment'
										| 'localDevelopmentOrder'
										| 'lpaCaseCorrespondence'
										| 'lpaCostsApplication'
										| 'lpaCostsCorrespondence'
										| 'lpaCostsDecisionLetter'
										| 'lpaCostsWithdrawal'
										| 'lpaEnforcementNotice'
										| 'lpaEnforcementNoticePlan'
										| 'lpaEnforcementNoticeWithdrawal'
										| 'lpaFinalComment'
										| 'lpaProofOfEvidence'
										| 'lpaQuestionnaire'
										| 'lpaStatement'
										| 'lpaWitnessesEvidence'
										| 'mainPartyCorrespondence'
										| 'newPlansDrawings'
										| 'noticeWithdrawal'
										| 'originalApplicationForm'
										| 'otherNewDocuments'
										| 'otherPartyRepresentations'
										| 'otherRelevantMatters'
										| 'otherRelevantPolicies'
										| 'ownershipCertificate'
										| 'planShowingExtentOfOrder'
										| 'planningContraventionNotice'
										| 'planningObligation'
										| 'planningOfficerReport'
										| 'planningPermission'
										| 'plansDrawings'
										| 'plansDrawingsLPA'
										| 'priorCorrespondenceWithPINS'
										| 'relatedApplications'
										| 'rule6ProofOfEvidence'
										| 'rule6Statement'
										| 'rule6WitnessesEvidence'
										| 'statementCommonGround'
										| 'stopNotice'
										| 'supplementaryPlanning'
										| 'treePreservationPlan'
										| 'uncategorised'
										| 'whoNotified'
										| 'whoNotifiedLetterToNeighbours'
										| 'whoNotifiedPressAdvert'
										| 'whoNotifiedSiteNotice';
									stage?:
										| 'appeal-decision'
										| 'appellant-case'
										| 'cancellation'
										| 'costs'
										| 'evidence'
										| 'final-comments'
										| 'internal'
										| 'lpa-questionnaire'
										| 'statements'
										| 'third-party-comments'
										| 'witnesses';
									documentURI: string;
									isLateEntry?: boolean;
									isDeleted?: boolean;
									versionAudit?:
										| {
												/** @format date-time */
												loggedAt: string;
												/** @format uuid */
												user: string;
												action: string;
												details: string;
										  }[]
										| null;
							  }[]
							| null;
				  }[]
				| null;
		};
		applicationDecisionLetter?: {
			caseId: number;
			folderId: number;
			path: string;
			documents:
				| {
						/** @format uuid */
						id: string;
						caseId?: number;
						folderId?: number;
						name: string;
						/** @format date-time */
						createdAt?: string;
						latestDocumentVersion?: {
							/** @format uuid */
							id: string;
							version: number;
							fileName?: string;
							originalFileName?: string;
							size?: number;
							mime?: string;
							/** @format date-time */
							createdAt?: string;
							/** @format date-time */
							dateReceived?: string;
							redactionStatus: 'no_redaction_required' | 'not_redacted' | 'redacted';
							virusCheckStatus: 'affected' | 'not_scanned' | 'scanned';
							documentType?:
								| 'additionalDocumentsLPA'
								| 'appealNotification'
								| 'appellantCase'
								| 'appellantCaseCorrespondence'
								| 'appellantCaseWithdrawalLetter'
								| 'appellantCostsApplication'
								| 'appellantCostsCorrespondence'
								| 'appellantCostsDecisionLetter'
								| 'appellantCostsWithdrawal'
								| 'appellantFinalComment'
								| 'appellantProofOfEvidence'
								| 'appellantStatement'
								| 'appellantWitnessesEvidence'
								| 'applicationDecisionLetter'
								| 'article4Direction'
								| 'caseDecisionLetter'
								| 'changedDescription'
								| 'communityInfrastructureLevy'
								| 'conservationDocuments'
								| 'conservationMap'
								| 'consultationResponses'
								| 'crossTeamCorrespondence'
								| 'definitiveMapAndStatementExtract'
								| 'definitiveMapStatement'
								| 'delegatedReport'
								| 'designAccessStatement'
								| 'designAccessStatementLPA'
								| 'developmentPlanPolicies'
								| 'discontinuanceNotice'
								| 'eiaEnvironmentalStatement'
								| 'eiaEnvironmentalStatementAppellant'
								| 'eiaScopingOpinion'
								| 'eiaScreeningDirection'
								| 'eiaScreeningOpinion'
								| 'emergingPlan'
								| 'enforcementList'
								| 'enforcementNotice'
								| 'enforcementNoticePlan'
								| 'environmentalAssessment'
								| 'generalSupporting'
								| 'groundAFeeReceipt'
								| 'groundASupporting'
								| 'groundBSupporting'
								| 'groundCSupporting'
								| 'groundDSupporting'
								| 'groundESupporting'
								| 'groundFSupporting'
								| 'groundGSupporting'
								| 'groundHSupporting'
								| 'groundISupporting'
								| 'groundJSupporting'
								| 'groundKSupporting'
								| 'hearingProcess'
								| 'historicEnglandConsultation'
								| 'inquiryCore'
								| 'inquiryPostEvent'
								| 'inspectorCorrespondence'
								| 'interestedPartyComment'
								| 'localDevelopmentOrder'
								| 'lpaCaseCorrespondence'
								| 'lpaCostsApplication'
								| 'lpaCostsCorrespondence'
								| 'lpaCostsDecisionLetter'
								| 'lpaCostsWithdrawal'
								| 'lpaEnforcementNotice'
								| 'lpaEnforcementNoticePlan'
								| 'lpaEnforcementNoticeWithdrawal'
								| 'lpaFinalComment'
								| 'lpaProofOfEvidence'
								| 'lpaQuestionnaire'
								| 'lpaStatement'
								| 'lpaWitnessesEvidence'
								| 'mainPartyCorrespondence'
								| 'newPlansDrawings'
								| 'noticeWithdrawal'
								| 'originalApplicationForm'
								| 'otherNewDocuments'
								| 'otherPartyRepresentations'
								| 'otherRelevantMatters'
								| 'otherRelevantPolicies'
								| 'ownershipCertificate'
								| 'planShowingExtentOfOrder'
								| 'planningContraventionNotice'
								| 'planningObligation'
								| 'planningOfficerReport'
								| 'planningPermission'
								| 'plansDrawings'
								| 'plansDrawingsLPA'
								| 'priorCorrespondenceWithPINS'
								| 'relatedApplications'
								| 'rule6ProofOfEvidence'
								| 'rule6Statement'
								| 'rule6WitnessesEvidence'
								| 'statementCommonGround'
								| 'stopNotice'
								| 'supplementaryPlanning'
								| 'treePreservationPlan'
								| 'uncategorised'
								| 'whoNotified'
								| 'whoNotifiedLetterToNeighbours'
								| 'whoNotifiedPressAdvert'
								| 'whoNotifiedSiteNotice';
							stage?:
								| 'appeal-decision'
								| 'appellant-case'
								| 'cancellation'
								| 'costs'
								| 'evidence'
								| 'final-comments'
								| 'internal'
								| 'lpa-questionnaire'
								| 'statements'
								| 'third-party-comments'
								| 'witnesses';
							documentURI: string;
							isLateEntry?: boolean;
							isDeleted?: boolean;
							versionAudit?:
								| {
										/** @format date-time */
										loggedAt: string;
										/** @format uuid */
										user: string;
										action: string;
										details: string;
								  }[]
								| null;
						} | null;
						allVersions?:
							| {
									/** @format uuid */
									id: string;
									version: number;
									fileName?: string;
									originalFileName?: string;
									size?: number;
									mime?: string;
									/** @format date-time */
									createdAt?: string;
									/** @format date-time */
									dateReceived?: string;
									redactionStatus: 'no_redaction_required' | 'not_redacted' | 'redacted';
									virusCheckStatus: 'affected' | 'not_scanned' | 'scanned';
									documentType?:
										| 'additionalDocumentsLPA'
										| 'appealNotification'
										| 'appellantCase'
										| 'appellantCaseCorrespondence'
										| 'appellantCaseWithdrawalLetter'
										| 'appellantCostsApplication'
										| 'appellantCostsCorrespondence'
										| 'appellantCostsDecisionLetter'
										| 'appellantCostsWithdrawal'
										| 'appellantFinalComment'
										| 'appellantProofOfEvidence'
										| 'appellantStatement'
										| 'appellantWitnessesEvidence'
										| 'applicationDecisionLetter'
										| 'article4Direction'
										| 'caseDecisionLetter'
										| 'changedDescription'
										| 'communityInfrastructureLevy'
										| 'conservationDocuments'
										| 'conservationMap'
										| 'consultationResponses'
										| 'crossTeamCorrespondence'
										| 'definitiveMapAndStatementExtract'
										| 'definitiveMapStatement'
										| 'delegatedReport'
										| 'designAccessStatement'
										| 'designAccessStatementLPA'
										| 'developmentPlanPolicies'
										| 'discontinuanceNotice'
										| 'eiaEnvironmentalStatement'
										| 'eiaEnvironmentalStatementAppellant'
										| 'eiaScopingOpinion'
										| 'eiaScreeningDirection'
										| 'eiaScreeningOpinion'
										| 'emergingPlan'
										| 'enforcementList'
										| 'enforcementNotice'
										| 'enforcementNoticePlan'
										| 'environmentalAssessment'
										| 'generalSupporting'
										| 'groundAFeeReceipt'
										| 'groundASupporting'
										| 'groundBSupporting'
										| 'groundCSupporting'
										| 'groundDSupporting'
										| 'groundESupporting'
										| 'groundFSupporting'
										| 'groundGSupporting'
										| 'groundHSupporting'
										| 'groundISupporting'
										| 'groundJSupporting'
										| 'groundKSupporting'
										| 'hearingProcess'
										| 'historicEnglandConsultation'
										| 'inquiryCore'
										| 'inquiryPostEvent'
										| 'inspectorCorrespondence'
										| 'interestedPartyComment'
										| 'localDevelopmentOrder'
										| 'lpaCaseCorrespondence'
										| 'lpaCostsApplication'
										| 'lpaCostsCorrespondence'
										| 'lpaCostsDecisionLetter'
										| 'lpaCostsWithdrawal'
										| 'lpaEnforcementNotice'
										| 'lpaEnforcementNoticePlan'
										| 'lpaEnforcementNoticeWithdrawal'
										| 'lpaFinalComment'
										| 'lpaProofOfEvidence'
										| 'lpaQuestionnaire'
										| 'lpaStatement'
										| 'lpaWitnessesEvidence'
										| 'mainPartyCorrespondence'
										| 'newPlansDrawings'
										| 'noticeWithdrawal'
										| 'originalApplicationForm'
										| 'otherNewDocuments'
										| 'otherPartyRepresentations'
										| 'otherRelevantMatters'
										| 'otherRelevantPolicies'
										| 'ownershipCertificate'
										| 'planShowingExtentOfOrder'
										| 'planningContraventionNotice'
										| 'planningObligation'
										| 'planningOfficerReport'
										| 'planningPermission'
										| 'plansDrawings'
										| 'plansDrawingsLPA'
										| 'priorCorrespondenceWithPINS'
										| 'relatedApplications'
										| 'rule6ProofOfEvidence'
										| 'rule6Statement'
										| 'rule6WitnessesEvidence'
										| 'statementCommonGround'
										| 'stopNotice'
										| 'supplementaryPlanning'
										| 'treePreservationPlan'
										| 'uncategorised'
										| 'whoNotified'
										| 'whoNotifiedLetterToNeighbours'
										| 'whoNotifiedPressAdvert'
										| 'whoNotifiedSiteNotice';
									stage?:
										| 'appeal-decision'
										| 'appellant-case'
										| 'cancellation'
										| 'costs'
										| 'evidence'
										| 'final-comments'
										| 'internal'
										| 'lpa-questionnaire'
										| 'statements'
										| 'third-party-comments'
										| 'witnesses';
									documentURI: string;
									isLateEntry?: boolean;
									isDeleted?: boolean;
									versionAudit?:
										| {
												/** @format date-time */
												loggedAt: string;
												/** @format uuid */
												user: string;
												action: string;
												details: string;
										  }[]
										| null;
							  }[]
							| null;
				  }[]
				| null;
		};
		changedDescription?: {
			caseId: number;
			folderId: number;
			path: string;
			documents:
				| {
						/** @format uuid */
						id: string;
						caseId?: number;
						folderId?: number;
						name: string;
						/** @format date-time */
						createdAt?: string;
						latestDocumentVersion?: {
							/** @format uuid */
							id: string;
							version: number;
							fileName?: string;
							originalFileName?: string;
							size?: number;
							mime?: string;
							/** @format date-time */
							createdAt?: string;
							/** @format date-time */
							dateReceived?: string;
							redactionStatus: 'no_redaction_required' | 'not_redacted' | 'redacted';
							virusCheckStatus: 'affected' | 'not_scanned' | 'scanned';
							documentType?:
								| 'additionalDocumentsLPA'
								| 'appealNotification'
								| 'appellantCase'
								| 'appellantCaseCorrespondence'
								| 'appellantCaseWithdrawalLetter'
								| 'appellantCostsApplication'
								| 'appellantCostsCorrespondence'
								| 'appellantCostsDecisionLetter'
								| 'appellantCostsWithdrawal'
								| 'appellantFinalComment'
								| 'appellantProofOfEvidence'
								| 'appellantStatement'
								| 'appellantWitnessesEvidence'
								| 'applicationDecisionLetter'
								| 'article4Direction'
								| 'caseDecisionLetter'
								| 'changedDescription'
								| 'communityInfrastructureLevy'
								| 'conservationDocuments'
								| 'conservationMap'
								| 'consultationResponses'
								| 'crossTeamCorrespondence'
								| 'definitiveMapAndStatementExtract'
								| 'definitiveMapStatement'
								| 'delegatedReport'
								| 'designAccessStatement'
								| 'designAccessStatementLPA'
								| 'developmentPlanPolicies'
								| 'discontinuanceNotice'
								| 'eiaEnvironmentalStatement'
								| 'eiaEnvironmentalStatementAppellant'
								| 'eiaScopingOpinion'
								| 'eiaScreeningDirection'
								| 'eiaScreeningOpinion'
								| 'emergingPlan'
								| 'enforcementList'
								| 'enforcementNotice'
								| 'enforcementNoticePlan'
								| 'environmentalAssessment'
								| 'generalSupporting'
								| 'groundAFeeReceipt'
								| 'groundASupporting'
								| 'groundBSupporting'
								| 'groundCSupporting'
								| 'groundDSupporting'
								| 'groundESupporting'
								| 'groundFSupporting'
								| 'groundGSupporting'
								| 'groundHSupporting'
								| 'groundISupporting'
								| 'groundJSupporting'
								| 'groundKSupporting'
								| 'hearingProcess'
								| 'historicEnglandConsultation'
								| 'inquiryCore'
								| 'inquiryPostEvent'
								| 'inspectorCorrespondence'
								| 'interestedPartyComment'
								| 'localDevelopmentOrder'
								| 'lpaCaseCorrespondence'
								| 'lpaCostsApplication'
								| 'lpaCostsCorrespondence'
								| 'lpaCostsDecisionLetter'
								| 'lpaCostsWithdrawal'
								| 'lpaEnforcementNotice'
								| 'lpaEnforcementNoticePlan'
								| 'lpaEnforcementNoticeWithdrawal'
								| 'lpaFinalComment'
								| 'lpaProofOfEvidence'
								| 'lpaQuestionnaire'
								| 'lpaStatement'
								| 'lpaWitnessesEvidence'
								| 'mainPartyCorrespondence'
								| 'newPlansDrawings'
								| 'noticeWithdrawal'
								| 'originalApplicationForm'
								| 'otherNewDocuments'
								| 'otherPartyRepresentations'
								| 'otherRelevantMatters'
								| 'otherRelevantPolicies'
								| 'ownershipCertificate'
								| 'planShowingExtentOfOrder'
								| 'planningContraventionNotice'
								| 'planningObligation'
								| 'planningOfficerReport'
								| 'planningPermission'
								| 'plansDrawings'
								| 'plansDrawingsLPA'
								| 'priorCorrespondenceWithPINS'
								| 'relatedApplications'
								| 'rule6ProofOfEvidence'
								| 'rule6Statement'
								| 'rule6WitnessesEvidence'
								| 'statementCommonGround'
								| 'stopNotice'
								| 'supplementaryPlanning'
								| 'treePreservationPlan'
								| 'uncategorised'
								| 'whoNotified'
								| 'whoNotifiedLetterToNeighbours'
								| 'whoNotifiedPressAdvert'
								| 'whoNotifiedSiteNotice';
							stage?:
								| 'appeal-decision'
								| 'appellant-case'
								| 'cancellation'
								| 'costs'
								| 'evidence'
								| 'final-comments'
								| 'internal'
								| 'lpa-questionnaire'
								| 'statements'
								| 'third-party-comments'
								| 'witnesses';
							documentURI: string;
							isLateEntry?: boolean;
							isDeleted?: boolean;
							versionAudit?:
								| {
										/** @format date-time */
										loggedAt: string;
										/** @format uuid */
										user: string;
										action: string;
										details: string;
								  }[]
								| null;
						} | null;
						allVersions?:
							| {
									/** @format uuid */
									id: string;
									version: number;
									fileName?: string;
									originalFileName?: string;
									size?: number;
									mime?: string;
									/** @format date-time */
									createdAt?: string;
									/** @format date-time */
									dateReceived?: string;
									redactionStatus: 'no_redaction_required' | 'not_redacted' | 'redacted';
									virusCheckStatus: 'affected' | 'not_scanned' | 'scanned';
									documentType?:
										| 'additionalDocumentsLPA'
										| 'appealNotification'
										| 'appellantCase'
										| 'appellantCaseCorrespondence'
										| 'appellantCaseWithdrawalLetter'
										| 'appellantCostsApplication'
										| 'appellantCostsCorrespondence'
										| 'appellantCostsDecisionLetter'
										| 'appellantCostsWithdrawal'
										| 'appellantFinalComment'
										| 'appellantProofOfEvidence'
										| 'appellantStatement'
										| 'appellantWitnessesEvidence'
										| 'applicationDecisionLetter'
										| 'article4Direction'
										| 'caseDecisionLetter'
										| 'changedDescription'
										| 'communityInfrastructureLevy'
										| 'conservationDocuments'
										| 'conservationMap'
										| 'consultationResponses'
										| 'crossTeamCorrespondence'
										| 'definitiveMapAndStatementExtract'
										| 'definitiveMapStatement'
										| 'delegatedReport'
										| 'designAccessStatement'
										| 'designAccessStatementLPA'
										| 'developmentPlanPolicies'
										| 'discontinuanceNotice'
										| 'eiaEnvironmentalStatement'
										| 'eiaEnvironmentalStatementAppellant'
										| 'eiaScopingOpinion'
										| 'eiaScreeningDirection'
										| 'eiaScreeningOpinion'
										| 'emergingPlan'
										| 'enforcementList'
										| 'enforcementNotice'
										| 'enforcementNoticePlan'
										| 'environmentalAssessment'
										| 'generalSupporting'
										| 'groundAFeeReceipt'
										| 'groundASupporting'
										| 'groundBSupporting'
										| 'groundCSupporting'
										| 'groundDSupporting'
										| 'groundESupporting'
										| 'groundFSupporting'
										| 'groundGSupporting'
										| 'groundHSupporting'
										| 'groundISupporting'
										| 'groundJSupporting'
										| 'groundKSupporting'
										| 'hearingProcess'
										| 'historicEnglandConsultation'
										| 'inquiryCore'
										| 'inquiryPostEvent'
										| 'inspectorCorrespondence'
										| 'interestedPartyComment'
										| 'localDevelopmentOrder'
										| 'lpaCaseCorrespondence'
										| 'lpaCostsApplication'
										| 'lpaCostsCorrespondence'
										| 'lpaCostsDecisionLetter'
										| 'lpaCostsWithdrawal'
										| 'lpaEnforcementNotice'
										| 'lpaEnforcementNoticePlan'
										| 'lpaEnforcementNoticeWithdrawal'
										| 'lpaFinalComment'
										| 'lpaProofOfEvidence'
										| 'lpaQuestionnaire'
										| 'lpaStatement'
										| 'lpaWitnessesEvidence'
										| 'mainPartyCorrespondence'
										| 'newPlansDrawings'
										| 'noticeWithdrawal'
										| 'originalApplicationForm'
										| 'otherNewDocuments'
										| 'otherPartyRepresentations'
										| 'otherRelevantMatters'
										| 'otherRelevantPolicies'
										| 'ownershipCertificate'
										| 'planShowingExtentOfOrder'
										| 'planningContraventionNotice'
										| 'planningObligation'
										| 'planningOfficerReport'
										| 'planningPermission'
										| 'plansDrawings'
										| 'plansDrawingsLPA'
										| 'priorCorrespondenceWithPINS'
										| 'relatedApplications'
										| 'rule6ProofOfEvidence'
										| 'rule6Statement'
										| 'rule6WitnessesEvidence'
										| 'statementCommonGround'
										| 'stopNotice'
										| 'supplementaryPlanning'
										| 'treePreservationPlan'
										| 'uncategorised'
										| 'whoNotified'
										| 'whoNotifiedLetterToNeighbours'
										| 'whoNotifiedPressAdvert'
										| 'whoNotifiedSiteNotice';
									stage?:
										| 'appeal-decision'
										| 'appellant-case'
										| 'cancellation'
										| 'costs'
										| 'evidence'
										| 'final-comments'
										| 'internal'
										| 'lpa-questionnaire'
										| 'statements'
										| 'third-party-comments'
										| 'witnesses';
									documentURI: string;
									isLateEntry?: boolean;
									isDeleted?: boolean;
									versionAudit?:
										| {
												/** @format date-time */
												loggedAt: string;
												/** @format uuid */
												user: string;
												action: string;
												details: string;
										  }[]
										| null;
							  }[]
							| null;
				  }[]
				| null;
		};
		appellantCaseWithdrawalLetter?: {
			caseId: number;
			folderId: number;
			path: string;
			documents:
				| {
						/** @format uuid */
						id: string;
						caseId?: number;
						folderId?: number;
						name: string;
						/** @format date-time */
						createdAt?: string;
						latestDocumentVersion?: {
							/** @format uuid */
							id: string;
							version: number;
							fileName?: string;
							originalFileName?: string;
							size?: number;
							mime?: string;
							/** @format date-time */
							createdAt?: string;
							/** @format date-time */
							dateReceived?: string;
							redactionStatus: 'no_redaction_required' | 'not_redacted' | 'redacted';
							virusCheckStatus: 'affected' | 'not_scanned' | 'scanned';
							documentType?:
								| 'additionalDocumentsLPA'
								| 'appealNotification'
								| 'appellantCase'
								| 'appellantCaseCorrespondence'
								| 'appellantCaseWithdrawalLetter'
								| 'appellantCostsApplication'
								| 'appellantCostsCorrespondence'
								| 'appellantCostsDecisionLetter'
								| 'appellantCostsWithdrawal'
								| 'appellantFinalComment'
								| 'appellantProofOfEvidence'
								| 'appellantStatement'
								| 'appellantWitnessesEvidence'
								| 'applicationDecisionLetter'
								| 'article4Direction'
								| 'caseDecisionLetter'
								| 'changedDescription'
								| 'communityInfrastructureLevy'
								| 'conservationDocuments'
								| 'conservationMap'
								| 'consultationResponses'
								| 'crossTeamCorrespondence'
								| 'definitiveMapAndStatementExtract'
								| 'definitiveMapStatement'
								| 'delegatedReport'
								| 'designAccessStatement'
								| 'designAccessStatementLPA'
								| 'developmentPlanPolicies'
								| 'discontinuanceNotice'
								| 'eiaEnvironmentalStatement'
								| 'eiaEnvironmentalStatementAppellant'
								| 'eiaScopingOpinion'
								| 'eiaScreeningDirection'
								| 'eiaScreeningOpinion'
								| 'emergingPlan'
								| 'enforcementList'
								| 'enforcementNotice'
								| 'enforcementNoticePlan'
								| 'environmentalAssessment'
								| 'generalSupporting'
								| 'groundAFeeReceipt'
								| 'groundASupporting'
								| 'groundBSupporting'
								| 'groundCSupporting'
								| 'groundDSupporting'
								| 'groundESupporting'
								| 'groundFSupporting'
								| 'groundGSupporting'
								| 'groundHSupporting'
								| 'groundISupporting'
								| 'groundJSupporting'
								| 'groundKSupporting'
								| 'hearingProcess'
								| 'historicEnglandConsultation'
								| 'inquiryCore'
								| 'inquiryPostEvent'
								| 'inspectorCorrespondence'
								| 'interestedPartyComment'
								| 'localDevelopmentOrder'
								| 'lpaCaseCorrespondence'
								| 'lpaCostsApplication'
								| 'lpaCostsCorrespondence'
								| 'lpaCostsDecisionLetter'
								| 'lpaCostsWithdrawal'
								| 'lpaEnforcementNotice'
								| 'lpaEnforcementNoticePlan'
								| 'lpaEnforcementNoticeWithdrawal'
								| 'lpaFinalComment'
								| 'lpaProofOfEvidence'
								| 'lpaQuestionnaire'
								| 'lpaStatement'
								| 'lpaWitnessesEvidence'
								| 'mainPartyCorrespondence'
								| 'newPlansDrawings'
								| 'noticeWithdrawal'
								| 'originalApplicationForm'
								| 'otherNewDocuments'
								| 'otherPartyRepresentations'
								| 'otherRelevantMatters'
								| 'otherRelevantPolicies'
								| 'ownershipCertificate'
								| 'planShowingExtentOfOrder'
								| 'planningContraventionNotice'
								| 'planningObligation'
								| 'planningOfficerReport'
								| 'planningPermission'
								| 'plansDrawings'
								| 'plansDrawingsLPA'
								| 'priorCorrespondenceWithPINS'
								| 'relatedApplications'
								| 'rule6ProofOfEvidence'
								| 'rule6Statement'
								| 'rule6WitnessesEvidence'
								| 'statementCommonGround'
								| 'stopNotice'
								| 'supplementaryPlanning'
								| 'treePreservationPlan'
								| 'uncategorised'
								| 'whoNotified'
								| 'whoNotifiedLetterToNeighbours'
								| 'whoNotifiedPressAdvert'
								| 'whoNotifiedSiteNotice';
							stage?:
								| 'appeal-decision'
								| 'appellant-case'
								| 'cancellation'
								| 'costs'
								| 'evidence'
								| 'final-comments'
								| 'internal'
								| 'lpa-questionnaire'
								| 'statements'
								| 'third-party-comments'
								| 'witnesses';
							documentURI: string;
							isLateEntry?: boolean;
							isDeleted?: boolean;
							versionAudit?:
								| {
										/** @format date-time */
										loggedAt: string;
										/** @format uuid */
										user: string;
										action: string;
										details: string;
								  }[]
								| null;
						} | null;
						allVersions?:
							| {
									/** @format uuid */
									id: string;
									version: number;
									fileName?: string;
									originalFileName?: string;
									size?: number;
									mime?: string;
									/** @format date-time */
									createdAt?: string;
									/** @format date-time */
									dateReceived?: string;
									redactionStatus: 'no_redaction_required' | 'not_redacted' | 'redacted';
									virusCheckStatus: 'affected' | 'not_scanned' | 'scanned';
									documentType?:
										| 'additionalDocumentsLPA'
										| 'appealNotification'
										| 'appellantCase'
										| 'appellantCaseCorrespondence'
										| 'appellantCaseWithdrawalLetter'
										| 'appellantCostsApplication'
										| 'appellantCostsCorrespondence'
										| 'appellantCostsDecisionLetter'
										| 'appellantCostsWithdrawal'
										| 'appellantFinalComment'
										| 'appellantProofOfEvidence'
										| 'appellantStatement'
										| 'appellantWitnessesEvidence'
										| 'applicationDecisionLetter'
										| 'article4Direction'
										| 'caseDecisionLetter'
										| 'changedDescription'
										| 'communityInfrastructureLevy'
										| 'conservationDocuments'
										| 'conservationMap'
										| 'consultationResponses'
										| 'crossTeamCorrespondence'
										| 'definitiveMapAndStatementExtract'
										| 'definitiveMapStatement'
										| 'delegatedReport'
										| 'designAccessStatement'
										| 'designAccessStatementLPA'
										| 'developmentPlanPolicies'
										| 'discontinuanceNotice'
										| 'eiaEnvironmentalStatement'
										| 'eiaEnvironmentalStatementAppellant'
										| 'eiaScopingOpinion'
										| 'eiaScreeningDirection'
										| 'eiaScreeningOpinion'
										| 'emergingPlan'
										| 'enforcementList'
										| 'enforcementNotice'
										| 'enforcementNoticePlan'
										| 'environmentalAssessment'
										| 'generalSupporting'
										| 'groundAFeeReceipt'
										| 'groundASupporting'
										| 'groundBSupporting'
										| 'groundCSupporting'
										| 'groundDSupporting'
										| 'groundESupporting'
										| 'groundFSupporting'
										| 'groundGSupporting'
										| 'groundHSupporting'
										| 'groundISupporting'
										| 'groundJSupporting'
										| 'groundKSupporting'
										| 'hearingProcess'
										| 'historicEnglandConsultation'
										| 'inquiryCore'
										| 'inquiryPostEvent'
										| 'inspectorCorrespondence'
										| 'interestedPartyComment'
										| 'localDevelopmentOrder'
										| 'lpaCaseCorrespondence'
										| 'lpaCostsApplication'
										| 'lpaCostsCorrespondence'
										| 'lpaCostsDecisionLetter'
										| 'lpaCostsWithdrawal'
										| 'lpaEnforcementNotice'
										| 'lpaEnforcementNoticePlan'
										| 'lpaEnforcementNoticeWithdrawal'
										| 'lpaFinalComment'
										| 'lpaProofOfEvidence'
										| 'lpaQuestionnaire'
										| 'lpaStatement'
										| 'lpaWitnessesEvidence'
										| 'mainPartyCorrespondence'
										| 'newPlansDrawings'
										| 'noticeWithdrawal'
										| 'originalApplicationForm'
										| 'otherNewDocuments'
										| 'otherPartyRepresentations'
										| 'otherRelevantMatters'
										| 'otherRelevantPolicies'
										| 'ownershipCertificate'
										| 'planShowingExtentOfOrder'
										| 'planningContraventionNotice'
										| 'planningObligation'
										| 'planningOfficerReport'
										| 'planningPermission'
										| 'plansDrawings'
										| 'plansDrawingsLPA'
										| 'priorCorrespondenceWithPINS'
										| 'relatedApplications'
										| 'rule6ProofOfEvidence'
										| 'rule6Statement'
										| 'rule6WitnessesEvidence'
										| 'statementCommonGround'
										| 'stopNotice'
										| 'supplementaryPlanning'
										| 'treePreservationPlan'
										| 'uncategorised'
										| 'whoNotified'
										| 'whoNotifiedLetterToNeighbours'
										| 'whoNotifiedPressAdvert'
										| 'whoNotifiedSiteNotice';
									stage?:
										| 'appeal-decision'
										| 'appellant-case'
										| 'cancellation'
										| 'costs'
										| 'evidence'
										| 'final-comments'
										| 'internal'
										| 'lpa-questionnaire'
										| 'statements'
										| 'third-party-comments'
										| 'witnesses';
									documentURI: string;
									isLateEntry?: boolean;
									isDeleted?: boolean;
									versionAudit?:
										| {
												/** @format date-time */
												loggedAt: string;
												/** @format uuid */
												user: string;
												action: string;
												details: string;
										  }[]
										| null;
							  }[]
							| null;
				  }[]
				| null;
		};
		appellantCaseCorrespondence?: {
			caseId: number;
			folderId: number;
			path: string;
			documents:
				| {
						/** @format uuid */
						id: string;
						caseId?: number;
						folderId?: number;
						name: string;
						/** @format date-time */
						createdAt?: string;
						latestDocumentVersion?: {
							/** @format uuid */
							id: string;
							version: number;
							fileName?: string;
							originalFileName?: string;
							size?: number;
							mime?: string;
							/** @format date-time */
							createdAt?: string;
							/** @format date-time */
							dateReceived?: string;
							redactionStatus: 'no_redaction_required' | 'not_redacted' | 'redacted';
							virusCheckStatus: 'affected' | 'not_scanned' | 'scanned';
							documentType?:
								| 'additionalDocumentsLPA'
								| 'appealNotification'
								| 'appellantCase'
								| 'appellantCaseCorrespondence'
								| 'appellantCaseWithdrawalLetter'
								| 'appellantCostsApplication'
								| 'appellantCostsCorrespondence'
								| 'appellantCostsDecisionLetter'
								| 'appellantCostsWithdrawal'
								| 'appellantFinalComment'
								| 'appellantProofOfEvidence'
								| 'appellantStatement'
								| 'appellantWitnessesEvidence'
								| 'applicationDecisionLetter'
								| 'article4Direction'
								| 'caseDecisionLetter'
								| 'changedDescription'
								| 'communityInfrastructureLevy'
								| 'conservationDocuments'
								| 'conservationMap'
								| 'consultationResponses'
								| 'crossTeamCorrespondence'
								| 'definitiveMapAndStatementExtract'
								| 'definitiveMapStatement'
								| 'delegatedReport'
								| 'designAccessStatement'
								| 'designAccessStatementLPA'
								| 'developmentPlanPolicies'
								| 'discontinuanceNotice'
								| 'eiaEnvironmentalStatement'
								| 'eiaEnvironmentalStatementAppellant'
								| 'eiaScopingOpinion'
								| 'eiaScreeningDirection'
								| 'eiaScreeningOpinion'
								| 'emergingPlan'
								| 'enforcementList'
								| 'enforcementNotice'
								| 'enforcementNoticePlan'
								| 'environmentalAssessment'
								| 'generalSupporting'
								| 'groundAFeeReceipt'
								| 'groundASupporting'
								| 'groundBSupporting'
								| 'groundCSupporting'
								| 'groundDSupporting'
								| 'groundESupporting'
								| 'groundFSupporting'
								| 'groundGSupporting'
								| 'groundHSupporting'
								| 'groundISupporting'
								| 'groundJSupporting'
								| 'groundKSupporting'
								| 'hearingProcess'
								| 'historicEnglandConsultation'
								| 'inquiryCore'
								| 'inquiryPostEvent'
								| 'inspectorCorrespondence'
								| 'interestedPartyComment'
								| 'localDevelopmentOrder'
								| 'lpaCaseCorrespondence'
								| 'lpaCostsApplication'
								| 'lpaCostsCorrespondence'
								| 'lpaCostsDecisionLetter'
								| 'lpaCostsWithdrawal'
								| 'lpaEnforcementNotice'
								| 'lpaEnforcementNoticePlan'
								| 'lpaEnforcementNoticeWithdrawal'
								| 'lpaFinalComment'
								| 'lpaProofOfEvidence'
								| 'lpaQuestionnaire'
								| 'lpaStatement'
								| 'lpaWitnessesEvidence'
								| 'mainPartyCorrespondence'
								| 'newPlansDrawings'
								| 'noticeWithdrawal'
								| 'originalApplicationForm'
								| 'otherNewDocuments'
								| 'otherPartyRepresentations'
								| 'otherRelevantMatters'
								| 'otherRelevantPolicies'
								| 'ownershipCertificate'
								| 'planShowingExtentOfOrder'
								| 'planningContraventionNotice'
								| 'planningObligation'
								| 'planningOfficerReport'
								| 'planningPermission'
								| 'plansDrawings'
								| 'plansDrawingsLPA'
								| 'priorCorrespondenceWithPINS'
								| 'relatedApplications'
								| 'rule6ProofOfEvidence'
								| 'rule6Statement'
								| 'rule6WitnessesEvidence'
								| 'statementCommonGround'
								| 'stopNotice'
								| 'supplementaryPlanning'
								| 'treePreservationPlan'
								| 'uncategorised'
								| 'whoNotified'
								| 'whoNotifiedLetterToNeighbours'
								| 'whoNotifiedPressAdvert'
								| 'whoNotifiedSiteNotice';
							stage?:
								| 'appeal-decision'
								| 'appellant-case'
								| 'cancellation'
								| 'costs'
								| 'evidence'
								| 'final-comments'
								| 'internal'
								| 'lpa-questionnaire'
								| 'statements'
								| 'third-party-comments'
								| 'witnesses';
							documentURI: string;
							isLateEntry?: boolean;
							isDeleted?: boolean;
							versionAudit?:
								| {
										/** @format date-time */
										loggedAt: string;
										/** @format uuid */
										user: string;
										action: string;
										details: string;
								  }[]
								| null;
						} | null;
						allVersions?:
							| {
									/** @format uuid */
									id: string;
									version: number;
									fileName?: string;
									originalFileName?: string;
									size?: number;
									mime?: string;
									/** @format date-time */
									createdAt?: string;
									/** @format date-time */
									dateReceived?: string;
									redactionStatus: 'no_redaction_required' | 'not_redacted' | 'redacted';
									virusCheckStatus: 'affected' | 'not_scanned' | 'scanned';
									documentType?:
										| 'additionalDocumentsLPA'
										| 'appealNotification'
										| 'appellantCase'
										| 'appellantCaseCorrespondence'
										| 'appellantCaseWithdrawalLetter'
										| 'appellantCostsApplication'
										| 'appellantCostsCorrespondence'
										| 'appellantCostsDecisionLetter'
										| 'appellantCostsWithdrawal'
										| 'appellantFinalComment'
										| 'appellantProofOfEvidence'
										| 'appellantStatement'
										| 'appellantWitnessesEvidence'
										| 'applicationDecisionLetter'
										| 'article4Direction'
										| 'caseDecisionLetter'
										| 'changedDescription'
										| 'communityInfrastructureLevy'
										| 'conservationDocuments'
										| 'conservationMap'
										| 'consultationResponses'
										| 'crossTeamCorrespondence'
										| 'definitiveMapAndStatementExtract'
										| 'definitiveMapStatement'
										| 'delegatedReport'
										| 'designAccessStatement'
										| 'designAccessStatementLPA'
										| 'developmentPlanPolicies'
										| 'discontinuanceNotice'
										| 'eiaEnvironmentalStatement'
										| 'eiaEnvironmentalStatementAppellant'
										| 'eiaScopingOpinion'
										| 'eiaScreeningDirection'
										| 'eiaScreeningOpinion'
										| 'emergingPlan'
										| 'enforcementList'
										| 'enforcementNotice'
										| 'enforcementNoticePlan'
										| 'environmentalAssessment'
										| 'generalSupporting'
										| 'groundAFeeReceipt'
										| 'groundASupporting'
										| 'groundBSupporting'
										| 'groundCSupporting'
										| 'groundDSupporting'
										| 'groundESupporting'
										| 'groundFSupporting'
										| 'groundGSupporting'
										| 'groundHSupporting'
										| 'groundISupporting'
										| 'groundJSupporting'
										| 'groundKSupporting'
										| 'hearingProcess'
										| 'historicEnglandConsultation'
										| 'inquiryCore'
										| 'inquiryPostEvent'
										| 'inspectorCorrespondence'
										| 'interestedPartyComment'
										| 'localDevelopmentOrder'
										| 'lpaCaseCorrespondence'
										| 'lpaCostsApplication'
										| 'lpaCostsCorrespondence'
										| 'lpaCostsDecisionLetter'
										| 'lpaCostsWithdrawal'
										| 'lpaEnforcementNotice'
										| 'lpaEnforcementNoticePlan'
										| 'lpaEnforcementNoticeWithdrawal'
										| 'lpaFinalComment'
										| 'lpaProofOfEvidence'
										| 'lpaQuestionnaire'
										| 'lpaStatement'
										| 'lpaWitnessesEvidence'
										| 'mainPartyCorrespondence'
										| 'newPlansDrawings'
										| 'noticeWithdrawal'
										| 'originalApplicationForm'
										| 'otherNewDocuments'
										| 'otherPartyRepresentations'
										| 'otherRelevantMatters'
										| 'otherRelevantPolicies'
										| 'ownershipCertificate'
										| 'planShowingExtentOfOrder'
										| 'planningContraventionNotice'
										| 'planningObligation'
										| 'planningOfficerReport'
										| 'planningPermission'
										| 'plansDrawings'
										| 'plansDrawingsLPA'
										| 'priorCorrespondenceWithPINS'
										| 'relatedApplications'
										| 'rule6ProofOfEvidence'
										| 'rule6Statement'
										| 'rule6WitnessesEvidence'
										| 'statementCommonGround'
										| 'stopNotice'
										| 'supplementaryPlanning'
										| 'treePreservationPlan'
										| 'uncategorised'
										| 'whoNotified'
										| 'whoNotifiedLetterToNeighbours'
										| 'whoNotifiedPressAdvert'
										| 'whoNotifiedSiteNotice';
									stage?:
										| 'appeal-decision'
										| 'appellant-case'
										| 'cancellation'
										| 'costs'
										| 'evidence'
										| 'final-comments'
										| 'internal'
										| 'lpa-questionnaire'
										| 'statements'
										| 'third-party-comments'
										| 'witnesses';
									documentURI: string;
									isLateEntry?: boolean;
									isDeleted?: boolean;
									versionAudit?:
										| {
												/** @format date-time */
												loggedAt: string;
												/** @format uuid */
												user: string;
												action: string;
												details: string;
										  }[]
										| null;
							  }[]
							| null;
				  }[]
				| null;
		};
		designAccessStatement?: {
			caseId: number;
			folderId: number;
			path: string;
			documents:
				| {
						/** @format uuid */
						id: string;
						caseId?: number;
						folderId?: number;
						name: string;
						/** @format date-time */
						createdAt?: string;
						latestDocumentVersion?: {
							/** @format uuid */
							id: string;
							version: number;
							fileName?: string;
							originalFileName?: string;
							size?: number;
							mime?: string;
							/** @format date-time */
							createdAt?: string;
							/** @format date-time */
							dateReceived?: string;
							redactionStatus: 'no_redaction_required' | 'not_redacted' | 'redacted';
							virusCheckStatus: 'affected' | 'not_scanned' | 'scanned';
							documentType?:
								| 'additionalDocumentsLPA'
								| 'appealNotification'
								| 'appellantCase'
								| 'appellantCaseCorrespondence'
								| 'appellantCaseWithdrawalLetter'
								| 'appellantCostsApplication'
								| 'appellantCostsCorrespondence'
								| 'appellantCostsDecisionLetter'
								| 'appellantCostsWithdrawal'
								| 'appellantFinalComment'
								| 'appellantProofOfEvidence'
								| 'appellantStatement'
								| 'appellantWitnessesEvidence'
								| 'applicationDecisionLetter'
								| 'article4Direction'
								| 'caseDecisionLetter'
								| 'changedDescription'
								| 'communityInfrastructureLevy'
								| 'conservationDocuments'
								| 'conservationMap'
								| 'consultationResponses'
								| 'crossTeamCorrespondence'
								| 'definitiveMapAndStatementExtract'
								| 'definitiveMapStatement'
								| 'delegatedReport'
								| 'designAccessStatement'
								| 'designAccessStatementLPA'
								| 'developmentPlanPolicies'
								| 'discontinuanceNotice'
								| 'eiaEnvironmentalStatement'
								| 'eiaEnvironmentalStatementAppellant'
								| 'eiaScopingOpinion'
								| 'eiaScreeningDirection'
								| 'eiaScreeningOpinion'
								| 'emergingPlan'
								| 'enforcementList'
								| 'enforcementNotice'
								| 'enforcementNoticePlan'
								| 'environmentalAssessment'
								| 'generalSupporting'
								| 'groundAFeeReceipt'
								| 'groundASupporting'
								| 'groundBSupporting'
								| 'groundCSupporting'
								| 'groundDSupporting'
								| 'groundESupporting'
								| 'groundFSupporting'
								| 'groundGSupporting'
								| 'groundHSupporting'
								| 'groundISupporting'
								| 'groundJSupporting'
								| 'groundKSupporting'
								| 'hearingProcess'
								| 'historicEnglandConsultation'
								| 'inquiryCore'
								| 'inquiryPostEvent'
								| 'inspectorCorrespondence'
								| 'interestedPartyComment'
								| 'localDevelopmentOrder'
								| 'lpaCaseCorrespondence'
								| 'lpaCostsApplication'
								| 'lpaCostsCorrespondence'
								| 'lpaCostsDecisionLetter'
								| 'lpaCostsWithdrawal'
								| 'lpaEnforcementNotice'
								| 'lpaEnforcementNoticePlan'
								| 'lpaEnforcementNoticeWithdrawal'
								| 'lpaFinalComment'
								| 'lpaProofOfEvidence'
								| 'lpaQuestionnaire'
								| 'lpaStatement'
								| 'lpaWitnessesEvidence'
								| 'mainPartyCorrespondence'
								| 'newPlansDrawings'
								| 'noticeWithdrawal'
								| 'originalApplicationForm'
								| 'otherNewDocuments'
								| 'otherPartyRepresentations'
								| 'otherRelevantMatters'
								| 'otherRelevantPolicies'
								| 'ownershipCertificate'
								| 'planShowingExtentOfOrder'
								| 'planningContraventionNotice'
								| 'planningObligation'
								| 'planningOfficerReport'
								| 'planningPermission'
								| 'plansDrawings'
								| 'plansDrawingsLPA'
								| 'priorCorrespondenceWithPINS'
								| 'relatedApplications'
								| 'rule6ProofOfEvidence'
								| 'rule6Statement'
								| 'rule6WitnessesEvidence'
								| 'statementCommonGround'
								| 'stopNotice'
								| 'supplementaryPlanning'
								| 'treePreservationPlan'
								| 'uncategorised'
								| 'whoNotified'
								| 'whoNotifiedLetterToNeighbours'
								| 'whoNotifiedPressAdvert'
								| 'whoNotifiedSiteNotice';
							stage?:
								| 'appeal-decision'
								| 'appellant-case'
								| 'cancellation'
								| 'costs'
								| 'evidence'
								| 'final-comments'
								| 'internal'
								| 'lpa-questionnaire'
								| 'statements'
								| 'third-party-comments'
								| 'witnesses';
							documentURI: string;
							isLateEntry?: boolean;
							isDeleted?: boolean;
							versionAudit?:
								| {
										/** @format date-time */
										loggedAt: string;
										/** @format uuid */
										user: string;
										action: string;
										details: string;
								  }[]
								| null;
						} | null;
						allVersions?:
							| {
									/** @format uuid */
									id: string;
									version: number;
									fileName?: string;
									originalFileName?: string;
									size?: number;
									mime?: string;
									/** @format date-time */
									createdAt?: string;
									/** @format date-time */
									dateReceived?: string;
									redactionStatus: 'no_redaction_required' | 'not_redacted' | 'redacted';
									virusCheckStatus: 'affected' | 'not_scanned' | 'scanned';
									documentType?:
										| 'additionalDocumentsLPA'
										| 'appealNotification'
										| 'appellantCase'
										| 'appellantCaseCorrespondence'
										| 'appellantCaseWithdrawalLetter'
										| 'appellantCostsApplication'
										| 'appellantCostsCorrespondence'
										| 'appellantCostsDecisionLetter'
										| 'appellantCostsWithdrawal'
										| 'appellantFinalComment'
										| 'appellantProofOfEvidence'
										| 'appellantStatement'
										| 'appellantWitnessesEvidence'
										| 'applicationDecisionLetter'
										| 'article4Direction'
										| 'caseDecisionLetter'
										| 'changedDescription'
										| 'communityInfrastructureLevy'
										| 'conservationDocuments'
										| 'conservationMap'
										| 'consultationResponses'
										| 'crossTeamCorrespondence'
										| 'definitiveMapAndStatementExtract'
										| 'definitiveMapStatement'
										| 'delegatedReport'
										| 'designAccessStatement'
										| 'designAccessStatementLPA'
										| 'developmentPlanPolicies'
										| 'discontinuanceNotice'
										| 'eiaEnvironmentalStatement'
										| 'eiaEnvironmentalStatementAppellant'
										| 'eiaScopingOpinion'
										| 'eiaScreeningDirection'
										| 'eiaScreeningOpinion'
										| 'emergingPlan'
										| 'enforcementList'
										| 'enforcementNotice'
										| 'enforcementNoticePlan'
										| 'environmentalAssessment'
										| 'generalSupporting'
										| 'groundAFeeReceipt'
										| 'groundASupporting'
										| 'groundBSupporting'
										| 'groundCSupporting'
										| 'groundDSupporting'
										| 'groundESupporting'
										| 'groundFSupporting'
										| 'groundGSupporting'
										| 'groundHSupporting'
										| 'groundISupporting'
										| 'groundJSupporting'
										| 'groundKSupporting'
										| 'hearingProcess'
										| 'historicEnglandConsultation'
										| 'inquiryCore'
										| 'inquiryPostEvent'
										| 'inspectorCorrespondence'
										| 'interestedPartyComment'
										| 'localDevelopmentOrder'
										| 'lpaCaseCorrespondence'
										| 'lpaCostsApplication'
										| 'lpaCostsCorrespondence'
										| 'lpaCostsDecisionLetter'
										| 'lpaCostsWithdrawal'
										| 'lpaEnforcementNotice'
										| 'lpaEnforcementNoticePlan'
										| 'lpaEnforcementNoticeWithdrawal'
										| 'lpaFinalComment'
										| 'lpaProofOfEvidence'
										| 'lpaQuestionnaire'
										| 'lpaStatement'
										| 'lpaWitnessesEvidence'
										| 'mainPartyCorrespondence'
										| 'newPlansDrawings'
										| 'noticeWithdrawal'
										| 'originalApplicationForm'
										| 'otherNewDocuments'
										| 'otherPartyRepresentations'
										| 'otherRelevantMatters'
										| 'otherRelevantPolicies'
										| 'ownershipCertificate'
										| 'planShowingExtentOfOrder'
										| 'planningContraventionNotice'
										| 'planningObligation'
										| 'planningOfficerReport'
										| 'planningPermission'
										| 'plansDrawings'
										| 'plansDrawingsLPA'
										| 'priorCorrespondenceWithPINS'
										| 'relatedApplications'
										| 'rule6ProofOfEvidence'
										| 'rule6Statement'
										| 'rule6WitnessesEvidence'
										| 'statementCommonGround'
										| 'stopNotice'
										| 'supplementaryPlanning'
										| 'treePreservationPlan'
										| 'uncategorised'
										| 'whoNotified'
										| 'whoNotifiedLetterToNeighbours'
										| 'whoNotifiedPressAdvert'
										| 'whoNotifiedSiteNotice';
									stage?:
										| 'appeal-decision'
										| 'appellant-case'
										| 'cancellation'
										| 'costs'
										| 'evidence'
										| 'final-comments'
										| 'internal'
										| 'lpa-questionnaire'
										| 'statements'
										| 'third-party-comments'
										| 'witnesses';
									documentURI: string;
									isLateEntry?: boolean;
									isDeleted?: boolean;
									versionAudit?:
										| {
												/** @format date-time */
												loggedAt: string;
												/** @format uuid */
												user: string;
												action: string;
												details: string;
										  }[]
										| null;
							  }[]
							| null;
				  }[]
				| null;
		};
		plansDrawings?: {
			caseId: number;
			folderId: number;
			path: string;
			documents:
				| {
						/** @format uuid */
						id: string;
						caseId?: number;
						folderId?: number;
						name: string;
						/** @format date-time */
						createdAt?: string;
						latestDocumentVersion?: {
							/** @format uuid */
							id: string;
							version: number;
							fileName?: string;
							originalFileName?: string;
							size?: number;
							mime?: string;
							/** @format date-time */
							createdAt?: string;
							/** @format date-time */
							dateReceived?: string;
							redactionStatus: 'no_redaction_required' | 'not_redacted' | 'redacted';
							virusCheckStatus: 'affected' | 'not_scanned' | 'scanned';
							documentType?:
								| 'additionalDocumentsLPA'
								| 'appealNotification'
								| 'appellantCase'
								| 'appellantCaseCorrespondence'
								| 'appellantCaseWithdrawalLetter'
								| 'appellantCostsApplication'
								| 'appellantCostsCorrespondence'
								| 'appellantCostsDecisionLetter'
								| 'appellantCostsWithdrawal'
								| 'appellantFinalComment'
								| 'appellantProofOfEvidence'
								| 'appellantStatement'
								| 'appellantWitnessesEvidence'
								| 'applicationDecisionLetter'
								| 'article4Direction'
								| 'caseDecisionLetter'
								| 'changedDescription'
								| 'communityInfrastructureLevy'
								| 'conservationDocuments'
								| 'conservationMap'
								| 'consultationResponses'
								| 'crossTeamCorrespondence'
								| 'definitiveMapAndStatementExtract'
								| 'definitiveMapStatement'
								| 'delegatedReport'
								| 'designAccessStatement'
								| 'designAccessStatementLPA'
								| 'developmentPlanPolicies'
								| 'discontinuanceNotice'
								| 'eiaEnvironmentalStatement'
								| 'eiaEnvironmentalStatementAppellant'
								| 'eiaScopingOpinion'
								| 'eiaScreeningDirection'
								| 'eiaScreeningOpinion'
								| 'emergingPlan'
								| 'enforcementList'
								| 'enforcementNotice'
								| 'enforcementNoticePlan'
								| 'environmentalAssessment'
								| 'generalSupporting'
								| 'groundAFeeReceipt'
								| 'groundASupporting'
								| 'groundBSupporting'
								| 'groundCSupporting'
								| 'groundDSupporting'
								| 'groundESupporting'
								| 'groundFSupporting'
								| 'groundGSupporting'
								| 'groundHSupporting'
								| 'groundISupporting'
								| 'groundJSupporting'
								| 'groundKSupporting'
								| 'hearingProcess'
								| 'historicEnglandConsultation'
								| 'inquiryCore'
								| 'inquiryPostEvent'
								| 'inspectorCorrespondence'
								| 'interestedPartyComment'
								| 'localDevelopmentOrder'
								| 'lpaCaseCorrespondence'
								| 'lpaCostsApplication'
								| 'lpaCostsCorrespondence'
								| 'lpaCostsDecisionLetter'
								| 'lpaCostsWithdrawal'
								| 'lpaEnforcementNotice'
								| 'lpaEnforcementNoticePlan'
								| 'lpaEnforcementNoticeWithdrawal'
								| 'lpaFinalComment'
								| 'lpaProofOfEvidence'
								| 'lpaQuestionnaire'
								| 'lpaStatement'
								| 'lpaWitnessesEvidence'
								| 'mainPartyCorrespondence'
								| 'newPlansDrawings'
								| 'noticeWithdrawal'
								| 'originalApplicationForm'
								| 'otherNewDocuments'
								| 'otherPartyRepresentations'
								| 'otherRelevantMatters'
								| 'otherRelevantPolicies'
								| 'ownershipCertificate'
								| 'planShowingExtentOfOrder'
								| 'planningContraventionNotice'
								| 'planningObligation'
								| 'planningOfficerReport'
								| 'planningPermission'
								| 'plansDrawings'
								| 'plansDrawingsLPA'
								| 'priorCorrespondenceWithPINS'
								| 'relatedApplications'
								| 'rule6ProofOfEvidence'
								| 'rule6Statement'
								| 'rule6WitnessesEvidence'
								| 'statementCommonGround'
								| 'stopNotice'
								| 'supplementaryPlanning'
								| 'treePreservationPlan'
								| 'uncategorised'
								| 'whoNotified'
								| 'whoNotifiedLetterToNeighbours'
								| 'whoNotifiedPressAdvert'
								| 'whoNotifiedSiteNotice';
							stage?:
								| 'appeal-decision'
								| 'appellant-case'
								| 'cancellation'
								| 'costs'
								| 'evidence'
								| 'final-comments'
								| 'internal'
								| 'lpa-questionnaire'
								| 'statements'
								| 'third-party-comments'
								| 'witnesses';
							documentURI: string;
							isLateEntry?: boolean;
							isDeleted?: boolean;
							versionAudit?:
								| {
										/** @format date-time */
										loggedAt: string;
										/** @format uuid */
										user: string;
										action: string;
										details: string;
								  }[]
								| null;
						} | null;
						allVersions?:
							| {
									/** @format uuid */
									id: string;
									version: number;
									fileName?: string;
									originalFileName?: string;
									size?: number;
									mime?: string;
									/** @format date-time */
									createdAt?: string;
									/** @format date-time */
									dateReceived?: string;
									redactionStatus: 'no_redaction_required' | 'not_redacted' | 'redacted';
									virusCheckStatus: 'affected' | 'not_scanned' | 'scanned';
									documentType?:
										| 'additionalDocumentsLPA'
										| 'appealNotification'
										| 'appellantCase'
										| 'appellantCaseCorrespondence'
										| 'appellantCaseWithdrawalLetter'
										| 'appellantCostsApplication'
										| 'appellantCostsCorrespondence'
										| 'appellantCostsDecisionLetter'
										| 'appellantCostsWithdrawal'
										| 'appellantFinalComment'
										| 'appellantProofOfEvidence'
										| 'appellantStatement'
										| 'appellantWitnessesEvidence'
										| 'applicationDecisionLetter'
										| 'article4Direction'
										| 'caseDecisionLetter'
										| 'changedDescription'
										| 'communityInfrastructureLevy'
										| 'conservationDocuments'
										| 'conservationMap'
										| 'consultationResponses'
										| 'crossTeamCorrespondence'
										| 'definitiveMapAndStatementExtract'
										| 'definitiveMapStatement'
										| 'delegatedReport'
										| 'designAccessStatement'
										| 'designAccessStatementLPA'
										| 'developmentPlanPolicies'
										| 'discontinuanceNotice'
										| 'eiaEnvironmentalStatement'
										| 'eiaEnvironmentalStatementAppellant'
										| 'eiaScopingOpinion'
										| 'eiaScreeningDirection'
										| 'eiaScreeningOpinion'
										| 'emergingPlan'
										| 'enforcementList'
										| 'enforcementNotice'
										| 'enforcementNoticePlan'
										| 'environmentalAssessment'
										| 'generalSupporting'
										| 'groundAFeeReceipt'
										| 'groundASupporting'
										| 'groundBSupporting'
										| 'groundCSupporting'
										| 'groundDSupporting'
										| 'groundESupporting'
										| 'groundFSupporting'
										| 'groundGSupporting'
										| 'groundHSupporting'
										| 'groundISupporting'
										| 'groundJSupporting'
										| 'groundKSupporting'
										| 'hearingProcess'
										| 'historicEnglandConsultation'
										| 'inquiryCore'
										| 'inquiryPostEvent'
										| 'inspectorCorrespondence'
										| 'interestedPartyComment'
										| 'localDevelopmentOrder'
										| 'lpaCaseCorrespondence'
										| 'lpaCostsApplication'
										| 'lpaCostsCorrespondence'
										| 'lpaCostsDecisionLetter'
										| 'lpaCostsWithdrawal'
										| 'lpaEnforcementNotice'
										| 'lpaEnforcementNoticePlan'
										| 'lpaEnforcementNoticeWithdrawal'
										| 'lpaFinalComment'
										| 'lpaProofOfEvidence'
										| 'lpaQuestionnaire'
										| 'lpaStatement'
										| 'lpaWitnessesEvidence'
										| 'mainPartyCorrespondence'
										| 'newPlansDrawings'
										| 'noticeWithdrawal'
										| 'originalApplicationForm'
										| 'otherNewDocuments'
										| 'otherPartyRepresentations'
										| 'otherRelevantMatters'
										| 'otherRelevantPolicies'
										| 'ownershipCertificate'
										| 'planShowingExtentOfOrder'
										| 'planningContraventionNotice'
										| 'planningObligation'
										| 'planningOfficerReport'
										| 'planningPermission'
										| 'plansDrawings'
										| 'plansDrawingsLPA'
										| 'priorCorrespondenceWithPINS'
										| 'relatedApplications'
										| 'rule6ProofOfEvidence'
										| 'rule6Statement'
										| 'rule6WitnessesEvidence'
										| 'statementCommonGround'
										| 'stopNotice'
										| 'supplementaryPlanning'
										| 'treePreservationPlan'
										| 'uncategorised'
										| 'whoNotified'
										| 'whoNotifiedLetterToNeighbours'
										| 'whoNotifiedPressAdvert'
										| 'whoNotifiedSiteNotice';
									stage?:
										| 'appeal-decision'
										| 'appellant-case'
										| 'cancellation'
										| 'costs'
										| 'evidence'
										| 'final-comments'
										| 'internal'
										| 'lpa-questionnaire'
										| 'statements'
										| 'third-party-comments'
										| 'witnesses';
									documentURI: string;
									isLateEntry?: boolean;
									isDeleted?: boolean;
									versionAudit?:
										| {
												/** @format date-time */
												loggedAt: string;
												/** @format uuid */
												user: string;
												action: string;
												details: string;
										  }[]
										| null;
							  }[]
							| null;
				  }[]
				| null;
		};
		newPlansDrawings?: {
			caseId: number;
			folderId: number;
			path: string;
			documents:
				| {
						/** @format uuid */
						id: string;
						caseId?: number;
						folderId?: number;
						name: string;
						/** @format date-time */
						createdAt?: string;
						latestDocumentVersion?: {
							/** @format uuid */
							id: string;
							version: number;
							fileName?: string;
							originalFileName?: string;
							size?: number;
							mime?: string;
							/** @format date-time */
							createdAt?: string;
							/** @format date-time */
							dateReceived?: string;
							redactionStatus: 'no_redaction_required' | 'not_redacted' | 'redacted';
							virusCheckStatus: 'affected' | 'not_scanned' | 'scanned';
							documentType?:
								| 'additionalDocumentsLPA'
								| 'appealNotification'
								| 'appellantCase'
								| 'appellantCaseCorrespondence'
								| 'appellantCaseWithdrawalLetter'
								| 'appellantCostsApplication'
								| 'appellantCostsCorrespondence'
								| 'appellantCostsDecisionLetter'
								| 'appellantCostsWithdrawal'
								| 'appellantFinalComment'
								| 'appellantProofOfEvidence'
								| 'appellantStatement'
								| 'appellantWitnessesEvidence'
								| 'applicationDecisionLetter'
								| 'article4Direction'
								| 'caseDecisionLetter'
								| 'changedDescription'
								| 'communityInfrastructureLevy'
								| 'conservationDocuments'
								| 'conservationMap'
								| 'consultationResponses'
								| 'crossTeamCorrespondence'
								| 'definitiveMapAndStatementExtract'
								| 'definitiveMapStatement'
								| 'delegatedReport'
								| 'designAccessStatement'
								| 'designAccessStatementLPA'
								| 'developmentPlanPolicies'
								| 'discontinuanceNotice'
								| 'eiaEnvironmentalStatement'
								| 'eiaEnvironmentalStatementAppellant'
								| 'eiaScopingOpinion'
								| 'eiaScreeningDirection'
								| 'eiaScreeningOpinion'
								| 'emergingPlan'
								| 'enforcementList'
								| 'enforcementNotice'
								| 'enforcementNoticePlan'
								| 'environmentalAssessment'
								| 'generalSupporting'
								| 'groundAFeeReceipt'
								| 'groundASupporting'
								| 'groundBSupporting'
								| 'groundCSupporting'
								| 'groundDSupporting'
								| 'groundESupporting'
								| 'groundFSupporting'
								| 'groundGSupporting'
								| 'groundHSupporting'
								| 'groundISupporting'
								| 'groundJSupporting'
								| 'groundKSupporting'
								| 'hearingProcess'
								| 'historicEnglandConsultation'
								| 'inquiryCore'
								| 'inquiryPostEvent'
								| 'inspectorCorrespondence'
								| 'interestedPartyComment'
								| 'localDevelopmentOrder'
								| 'lpaCaseCorrespondence'
								| 'lpaCostsApplication'
								| 'lpaCostsCorrespondence'
								| 'lpaCostsDecisionLetter'
								| 'lpaCostsWithdrawal'
								| 'lpaEnforcementNotice'
								| 'lpaEnforcementNoticePlan'
								| 'lpaEnforcementNoticeWithdrawal'
								| 'lpaFinalComment'
								| 'lpaProofOfEvidence'
								| 'lpaQuestionnaire'
								| 'lpaStatement'
								| 'lpaWitnessesEvidence'
								| 'mainPartyCorrespondence'
								| 'newPlansDrawings'
								| 'noticeWithdrawal'
								| 'originalApplicationForm'
								| 'otherNewDocuments'
								| 'otherPartyRepresentations'
								| 'otherRelevantMatters'
								| 'otherRelevantPolicies'
								| 'ownershipCertificate'
								| 'planShowingExtentOfOrder'
								| 'planningContraventionNotice'
								| 'planningObligation'
								| 'planningOfficerReport'
								| 'planningPermission'
								| 'plansDrawings'
								| 'plansDrawingsLPA'
								| 'priorCorrespondenceWithPINS'
								| 'relatedApplications'
								| 'rule6ProofOfEvidence'
								| 'rule6Statement'
								| 'rule6WitnessesEvidence'
								| 'statementCommonGround'
								| 'stopNotice'
								| 'supplementaryPlanning'
								| 'treePreservationPlan'
								| 'uncategorised'
								| 'whoNotified'
								| 'whoNotifiedLetterToNeighbours'
								| 'whoNotifiedPressAdvert'
								| 'whoNotifiedSiteNotice';
							stage?:
								| 'appeal-decision'
								| 'appellant-case'
								| 'cancellation'
								| 'costs'
								| 'evidence'
								| 'final-comments'
								| 'internal'
								| 'lpa-questionnaire'
								| 'statements'
								| 'third-party-comments'
								| 'witnesses';
							documentURI: string;
							isLateEntry?: boolean;
							isDeleted?: boolean;
							versionAudit?:
								| {
										/** @format date-time */
										loggedAt: string;
										/** @format uuid */
										user: string;
										action: string;
										details: string;
								  }[]
								| null;
						} | null;
						allVersions?:
							| {
									/** @format uuid */
									id: string;
									version: number;
									fileName?: string;
									originalFileName?: string;
									size?: number;
									mime?: string;
									/** @format date-time */
									createdAt?: string;
									/** @format date-time */
									dateReceived?: string;
									redactionStatus: 'no_redaction_required' | 'not_redacted' | 'redacted';
									virusCheckStatus: 'affected' | 'not_scanned' | 'scanned';
									documentType?:
										| 'additionalDocumentsLPA'
										| 'appealNotification'
										| 'appellantCase'
										| 'appellantCaseCorrespondence'
										| 'appellantCaseWithdrawalLetter'
										| 'appellantCostsApplication'
										| 'appellantCostsCorrespondence'
										| 'appellantCostsDecisionLetter'
										| 'appellantCostsWithdrawal'
										| 'appellantFinalComment'
										| 'appellantProofOfEvidence'
										| 'appellantStatement'
										| 'appellantWitnessesEvidence'
										| 'applicationDecisionLetter'
										| 'article4Direction'
										| 'caseDecisionLetter'
										| 'changedDescription'
										| 'communityInfrastructureLevy'
										| 'conservationDocuments'
										| 'conservationMap'
										| 'consultationResponses'
										| 'crossTeamCorrespondence'
										| 'definitiveMapAndStatementExtract'
										| 'definitiveMapStatement'
										| 'delegatedReport'
										| 'designAccessStatement'
										| 'designAccessStatementLPA'
										| 'developmentPlanPolicies'
										| 'discontinuanceNotice'
										| 'eiaEnvironmentalStatement'
										| 'eiaEnvironmentalStatementAppellant'
										| 'eiaScopingOpinion'
										| 'eiaScreeningDirection'
										| 'eiaScreeningOpinion'
										| 'emergingPlan'
										| 'enforcementList'
										| 'enforcementNotice'
										| 'enforcementNoticePlan'
										| 'environmentalAssessment'
										| 'generalSupporting'
										| 'groundAFeeReceipt'
										| 'groundASupporting'
										| 'groundBSupporting'
										| 'groundCSupporting'
										| 'groundDSupporting'
										| 'groundESupporting'
										| 'groundFSupporting'
										| 'groundGSupporting'
										| 'groundHSupporting'
										| 'groundISupporting'
										| 'groundJSupporting'
										| 'groundKSupporting'
										| 'hearingProcess'
										| 'historicEnglandConsultation'
										| 'inquiryCore'
										| 'inquiryPostEvent'
										| 'inspectorCorrespondence'
										| 'interestedPartyComment'
										| 'localDevelopmentOrder'
										| 'lpaCaseCorrespondence'
										| 'lpaCostsApplication'
										| 'lpaCostsCorrespondence'
										| 'lpaCostsDecisionLetter'
										| 'lpaCostsWithdrawal'
										| 'lpaEnforcementNotice'
										| 'lpaEnforcementNoticePlan'
										| 'lpaEnforcementNoticeWithdrawal'
										| 'lpaFinalComment'
										| 'lpaProofOfEvidence'
										| 'lpaQuestionnaire'
										| 'lpaStatement'
										| 'lpaWitnessesEvidence'
										| 'mainPartyCorrespondence'
										| 'newPlansDrawings'
										| 'noticeWithdrawal'
										| 'originalApplicationForm'
										| 'otherNewDocuments'
										| 'otherPartyRepresentations'
										| 'otherRelevantMatters'
										| 'otherRelevantPolicies'
										| 'ownershipCertificate'
										| 'planShowingExtentOfOrder'
										| 'planningContraventionNotice'
										| 'planningObligation'
										| 'planningOfficerReport'
										| 'planningPermission'
										| 'plansDrawings'
										| 'plansDrawingsLPA'
										| 'priorCorrespondenceWithPINS'
										| 'relatedApplications'
										| 'rule6ProofOfEvidence'
										| 'rule6Statement'
										| 'rule6WitnessesEvidence'
										| 'statementCommonGround'
										| 'stopNotice'
										| 'supplementaryPlanning'
										| 'treePreservationPlan'
										| 'uncategorised'
										| 'whoNotified'
										| 'whoNotifiedLetterToNeighbours'
										| 'whoNotifiedPressAdvert'
										| 'whoNotifiedSiteNotice';
									stage?:
										| 'appeal-decision'
										| 'appellant-case'
										| 'cancellation'
										| 'costs'
										| 'evidence'
										| 'final-comments'
										| 'internal'
										| 'lpa-questionnaire'
										| 'statements'
										| 'third-party-comments'
										| 'witnesses';
									documentURI: string;
									isLateEntry?: boolean;
									isDeleted?: boolean;
									versionAudit?:
										| {
												/** @format date-time */
												loggedAt: string;
												/** @format uuid */
												user: string;
												action: string;
												details: string;
										  }[]
										| null;
							  }[]
							| null;
				  }[]
				| null;
		};
		planningObligation?: {
			caseId: number;
			folderId: number;
			path: string;
			documents:
				| {
						/** @format uuid */
						id: string;
						caseId?: number;
						folderId?: number;
						name: string;
						/** @format date-time */
						createdAt?: string;
						latestDocumentVersion?: {
							/** @format uuid */
							id: string;
							version: number;
							fileName?: string;
							originalFileName?: string;
							size?: number;
							mime?: string;
							/** @format date-time */
							createdAt?: string;
							/** @format date-time */
							dateReceived?: string;
							redactionStatus: 'no_redaction_required' | 'not_redacted' | 'redacted';
							virusCheckStatus: 'affected' | 'not_scanned' | 'scanned';
							documentType?:
								| 'additionalDocumentsLPA'
								| 'appealNotification'
								| 'appellantCase'
								| 'appellantCaseCorrespondence'
								| 'appellantCaseWithdrawalLetter'
								| 'appellantCostsApplication'
								| 'appellantCostsCorrespondence'
								| 'appellantCostsDecisionLetter'
								| 'appellantCostsWithdrawal'
								| 'appellantFinalComment'
								| 'appellantProofOfEvidence'
								| 'appellantStatement'
								| 'appellantWitnessesEvidence'
								| 'applicationDecisionLetter'
								| 'article4Direction'
								| 'caseDecisionLetter'
								| 'changedDescription'
								| 'communityInfrastructureLevy'
								| 'conservationDocuments'
								| 'conservationMap'
								| 'consultationResponses'
								| 'crossTeamCorrespondence'
								| 'definitiveMapAndStatementExtract'
								| 'definitiveMapStatement'
								| 'delegatedReport'
								| 'designAccessStatement'
								| 'designAccessStatementLPA'
								| 'developmentPlanPolicies'
								| 'discontinuanceNotice'
								| 'eiaEnvironmentalStatement'
								| 'eiaEnvironmentalStatementAppellant'
								| 'eiaScopingOpinion'
								| 'eiaScreeningDirection'
								| 'eiaScreeningOpinion'
								| 'emergingPlan'
								| 'enforcementList'
								| 'enforcementNotice'
								| 'enforcementNoticePlan'
								| 'environmentalAssessment'
								| 'generalSupporting'
								| 'groundAFeeReceipt'
								| 'groundASupporting'
								| 'groundBSupporting'
								| 'groundCSupporting'
								| 'groundDSupporting'
								| 'groundESupporting'
								| 'groundFSupporting'
								| 'groundGSupporting'
								| 'groundHSupporting'
								| 'groundISupporting'
								| 'groundJSupporting'
								| 'groundKSupporting'
								| 'hearingProcess'
								| 'historicEnglandConsultation'
								| 'inquiryCore'
								| 'inquiryPostEvent'
								| 'inspectorCorrespondence'
								| 'interestedPartyComment'
								| 'localDevelopmentOrder'
								| 'lpaCaseCorrespondence'
								| 'lpaCostsApplication'
								| 'lpaCostsCorrespondence'
								| 'lpaCostsDecisionLetter'
								| 'lpaCostsWithdrawal'
								| 'lpaEnforcementNotice'
								| 'lpaEnforcementNoticePlan'
								| 'lpaEnforcementNoticeWithdrawal'
								| 'lpaFinalComment'
								| 'lpaProofOfEvidence'
								| 'lpaQuestionnaire'
								| 'lpaStatement'
								| 'lpaWitnessesEvidence'
								| 'mainPartyCorrespondence'
								| 'newPlansDrawings'
								| 'noticeWithdrawal'
								| 'originalApplicationForm'
								| 'otherNewDocuments'
								| 'otherPartyRepresentations'
								| 'otherRelevantMatters'
								| 'otherRelevantPolicies'
								| 'ownershipCertificate'
								| 'planShowingExtentOfOrder'
								| 'planningContraventionNotice'
								| 'planningObligation'
								| 'planningOfficerReport'
								| 'planningPermission'
								| 'plansDrawings'
								| 'plansDrawingsLPA'
								| 'priorCorrespondenceWithPINS'
								| 'relatedApplications'
								| 'rule6ProofOfEvidence'
								| 'rule6Statement'
								| 'rule6WitnessesEvidence'
								| 'statementCommonGround'
								| 'stopNotice'
								| 'supplementaryPlanning'
								| 'treePreservationPlan'
								| 'uncategorised'
								| 'whoNotified'
								| 'whoNotifiedLetterToNeighbours'
								| 'whoNotifiedPressAdvert'
								| 'whoNotifiedSiteNotice';
							stage?:
								| 'appeal-decision'
								| 'appellant-case'
								| 'cancellation'
								| 'costs'
								| 'evidence'
								| 'final-comments'
								| 'internal'
								| 'lpa-questionnaire'
								| 'statements'
								| 'third-party-comments'
								| 'witnesses';
							documentURI: string;
							isLateEntry?: boolean;
							isDeleted?: boolean;
							versionAudit?:
								| {
										/** @format date-time */
										loggedAt: string;
										/** @format uuid */
										user: string;
										action: string;
										details: string;
								  }[]
								| null;
						} | null;
						allVersions?:
							| {
									/** @format uuid */
									id: string;
									version: number;
									fileName?: string;
									originalFileName?: string;
									size?: number;
									mime?: string;
									/** @format date-time */
									createdAt?: string;
									/** @format date-time */
									dateReceived?: string;
									redactionStatus: 'no_redaction_required' | 'not_redacted' | 'redacted';
									virusCheckStatus: 'affected' | 'not_scanned' | 'scanned';
									documentType?:
										| 'additionalDocumentsLPA'
										| 'appealNotification'
										| 'appellantCase'
										| 'appellantCaseCorrespondence'
										| 'appellantCaseWithdrawalLetter'
										| 'appellantCostsApplication'
										| 'appellantCostsCorrespondence'
										| 'appellantCostsDecisionLetter'
										| 'appellantCostsWithdrawal'
										| 'appellantFinalComment'
										| 'appellantProofOfEvidence'
										| 'appellantStatement'
										| 'appellantWitnessesEvidence'
										| 'applicationDecisionLetter'
										| 'article4Direction'
										| 'caseDecisionLetter'
										| 'changedDescription'
										| 'communityInfrastructureLevy'
										| 'conservationDocuments'
										| 'conservationMap'
										| 'consultationResponses'
										| 'crossTeamCorrespondence'
										| 'definitiveMapAndStatementExtract'
										| 'definitiveMapStatement'
										| 'delegatedReport'
										| 'designAccessStatement'
										| 'designAccessStatementLPA'
										| 'developmentPlanPolicies'
										| 'discontinuanceNotice'
										| 'eiaEnvironmentalStatement'
										| 'eiaEnvironmentalStatementAppellant'
										| 'eiaScopingOpinion'
										| 'eiaScreeningDirection'
										| 'eiaScreeningOpinion'
										| 'emergingPlan'
										| 'enforcementList'
										| 'enforcementNotice'
										| 'enforcementNoticePlan'
										| 'environmentalAssessment'
										| 'generalSupporting'
										| 'groundAFeeReceipt'
										| 'groundASupporting'
										| 'groundBSupporting'
										| 'groundCSupporting'
										| 'groundDSupporting'
										| 'groundESupporting'
										| 'groundFSupporting'
										| 'groundGSupporting'
										| 'groundHSupporting'
										| 'groundISupporting'
										| 'groundJSupporting'
										| 'groundKSupporting'
										| 'hearingProcess'
										| 'historicEnglandConsultation'
										| 'inquiryCore'
										| 'inquiryPostEvent'
										| 'inspectorCorrespondence'
										| 'interestedPartyComment'
										| 'localDevelopmentOrder'
										| 'lpaCaseCorrespondence'
										| 'lpaCostsApplication'
										| 'lpaCostsCorrespondence'
										| 'lpaCostsDecisionLetter'
										| 'lpaCostsWithdrawal'
										| 'lpaEnforcementNotice'
										| 'lpaEnforcementNoticePlan'
										| 'lpaEnforcementNoticeWithdrawal'
										| 'lpaFinalComment'
										| 'lpaProofOfEvidence'
										| 'lpaQuestionnaire'
										| 'lpaStatement'
										| 'lpaWitnessesEvidence'
										| 'mainPartyCorrespondence'
										| 'newPlansDrawings'
										| 'noticeWithdrawal'
										| 'originalApplicationForm'
										| 'otherNewDocuments'
										| 'otherPartyRepresentations'
										| 'otherRelevantMatters'
										| 'otherRelevantPolicies'
										| 'ownershipCertificate'
										| 'planShowingExtentOfOrder'
										| 'planningContraventionNotice'
										| 'planningObligation'
										| 'planningOfficerReport'
										| 'planningPermission'
										| 'plansDrawings'
										| 'plansDrawingsLPA'
										| 'priorCorrespondenceWithPINS'
										| 'relatedApplications'
										| 'rule6ProofOfEvidence'
										| 'rule6Statement'
										| 'rule6WitnessesEvidence'
										| 'statementCommonGround'
										| 'stopNotice'
										| 'supplementaryPlanning'
										| 'treePreservationPlan'
										| 'uncategorised'
										| 'whoNotified'
										| 'whoNotifiedLetterToNeighbours'
										| 'whoNotifiedPressAdvert'
										| 'whoNotifiedSiteNotice';
									stage?:
										| 'appeal-decision'
										| 'appellant-case'
										| 'cancellation'
										| 'costs'
										| 'evidence'
										| 'final-comments'
										| 'internal'
										| 'lpa-questionnaire'
										| 'statements'
										| 'third-party-comments'
										| 'witnesses';
									documentURI: string;
									isLateEntry?: boolean;
									isDeleted?: boolean;
									versionAudit?:
										| {
												/** @format date-time */
												loggedAt: string;
												/** @format uuid */
												user: string;
												action: string;
												details: string;
										  }[]
										| null;
							  }[]
							| null;
				  }[]
				| null;
		};
		ownershipCertificate?: {
			caseId: number;
			folderId: number;
			path: string;
			documents:
				| {
						/** @format uuid */
						id: string;
						caseId?: number;
						folderId?: number;
						name: string;
						/** @format date-time */
						createdAt?: string;
						latestDocumentVersion?: {
							/** @format uuid */
							id: string;
							version: number;
							fileName?: string;
							originalFileName?: string;
							size?: number;
							mime?: string;
							/** @format date-time */
							createdAt?: string;
							/** @format date-time */
							dateReceived?: string;
							redactionStatus: 'no_redaction_required' | 'not_redacted' | 'redacted';
							virusCheckStatus: 'affected' | 'not_scanned' | 'scanned';
							documentType?:
								| 'additionalDocumentsLPA'
								| 'appealNotification'
								| 'appellantCase'
								| 'appellantCaseCorrespondence'
								| 'appellantCaseWithdrawalLetter'
								| 'appellantCostsApplication'
								| 'appellantCostsCorrespondence'
								| 'appellantCostsDecisionLetter'
								| 'appellantCostsWithdrawal'
								| 'appellantFinalComment'
								| 'appellantProofOfEvidence'
								| 'appellantStatement'
								| 'appellantWitnessesEvidence'
								| 'applicationDecisionLetter'
								| 'article4Direction'
								| 'caseDecisionLetter'
								| 'changedDescription'
								| 'communityInfrastructureLevy'
								| 'conservationDocuments'
								| 'conservationMap'
								| 'consultationResponses'
								| 'crossTeamCorrespondence'
								| 'definitiveMapAndStatementExtract'
								| 'definitiveMapStatement'
								| 'delegatedReport'
								| 'designAccessStatement'
								| 'designAccessStatementLPA'
								| 'developmentPlanPolicies'
								| 'discontinuanceNotice'
								| 'eiaEnvironmentalStatement'
								| 'eiaEnvironmentalStatementAppellant'
								| 'eiaScopingOpinion'
								| 'eiaScreeningDirection'
								| 'eiaScreeningOpinion'
								| 'emergingPlan'
								| 'enforcementList'
								| 'enforcementNotice'
								| 'enforcementNoticePlan'
								| 'environmentalAssessment'
								| 'generalSupporting'
								| 'groundAFeeReceipt'
								| 'groundASupporting'
								| 'groundBSupporting'
								| 'groundCSupporting'
								| 'groundDSupporting'
								| 'groundESupporting'
								| 'groundFSupporting'
								| 'groundGSupporting'
								| 'groundHSupporting'
								| 'groundISupporting'
								| 'groundJSupporting'
								| 'groundKSupporting'
								| 'hearingProcess'
								| 'historicEnglandConsultation'
								| 'inquiryCore'
								| 'inquiryPostEvent'
								| 'inspectorCorrespondence'
								| 'interestedPartyComment'
								| 'localDevelopmentOrder'
								| 'lpaCaseCorrespondence'
								| 'lpaCostsApplication'
								| 'lpaCostsCorrespondence'
								| 'lpaCostsDecisionLetter'
								| 'lpaCostsWithdrawal'
								| 'lpaEnforcementNotice'
								| 'lpaEnforcementNoticePlan'
								| 'lpaEnforcementNoticeWithdrawal'
								| 'lpaFinalComment'
								| 'lpaProofOfEvidence'
								| 'lpaQuestionnaire'
								| 'lpaStatement'
								| 'lpaWitnessesEvidence'
								| 'mainPartyCorrespondence'
								| 'newPlansDrawings'
								| 'noticeWithdrawal'
								| 'originalApplicationForm'
								| 'otherNewDocuments'
								| 'otherPartyRepresentations'
								| 'otherRelevantMatters'
								| 'otherRelevantPolicies'
								| 'ownershipCertificate'
								| 'planShowingExtentOfOrder'
								| 'planningContraventionNotice'
								| 'planningObligation'
								| 'planningOfficerReport'
								| 'planningPermission'
								| 'plansDrawings'
								| 'plansDrawingsLPA'
								| 'priorCorrespondenceWithPINS'
								| 'relatedApplications'
								| 'rule6ProofOfEvidence'
								| 'rule6Statement'
								| 'rule6WitnessesEvidence'
								| 'statementCommonGround'
								| 'stopNotice'
								| 'supplementaryPlanning'
								| 'treePreservationPlan'
								| 'uncategorised'
								| 'whoNotified'
								| 'whoNotifiedLetterToNeighbours'
								| 'whoNotifiedPressAdvert'
								| 'whoNotifiedSiteNotice';
							stage?:
								| 'appeal-decision'
								| 'appellant-case'
								| 'cancellation'
								| 'costs'
								| 'evidence'
								| 'final-comments'
								| 'internal'
								| 'lpa-questionnaire'
								| 'statements'
								| 'third-party-comments'
								| 'witnesses';
							documentURI: string;
							isLateEntry?: boolean;
							isDeleted?: boolean;
							versionAudit?:
								| {
										/** @format date-time */
										loggedAt: string;
										/** @format uuid */
										user: string;
										action: string;
										details: string;
								  }[]
								| null;
						} | null;
						allVersions?:
							| {
									/** @format uuid */
									id: string;
									version: number;
									fileName?: string;
									originalFileName?: string;
									size?: number;
									mime?: string;
									/** @format date-time */
									createdAt?: string;
									/** @format date-time */
									dateReceived?: string;
									redactionStatus: 'no_redaction_required' | 'not_redacted' | 'redacted';
									virusCheckStatus: 'affected' | 'not_scanned' | 'scanned';
									documentType?:
										| 'additionalDocumentsLPA'
										| 'appealNotification'
										| 'appellantCase'
										| 'appellantCaseCorrespondence'
										| 'appellantCaseWithdrawalLetter'
										| 'appellantCostsApplication'
										| 'appellantCostsCorrespondence'
										| 'appellantCostsDecisionLetter'
										| 'appellantCostsWithdrawal'
										| 'appellantFinalComment'
										| 'appellantProofOfEvidence'
										| 'appellantStatement'
										| 'appellantWitnessesEvidence'
										| 'applicationDecisionLetter'
										| 'article4Direction'
										| 'caseDecisionLetter'
										| 'changedDescription'
										| 'communityInfrastructureLevy'
										| 'conservationDocuments'
										| 'conservationMap'
										| 'consultationResponses'
										| 'crossTeamCorrespondence'
										| 'definitiveMapAndStatementExtract'
										| 'definitiveMapStatement'
										| 'delegatedReport'
										| 'designAccessStatement'
										| 'designAccessStatementLPA'
										| 'developmentPlanPolicies'
										| 'discontinuanceNotice'
										| 'eiaEnvironmentalStatement'
										| 'eiaEnvironmentalStatementAppellant'
										| 'eiaScopingOpinion'
										| 'eiaScreeningDirection'
										| 'eiaScreeningOpinion'
										| 'emergingPlan'
										| 'enforcementList'
										| 'enforcementNotice'
										| 'enforcementNoticePlan'
										| 'environmentalAssessment'
										| 'generalSupporting'
										| 'groundAFeeReceipt'
										| 'groundASupporting'
										| 'groundBSupporting'
										| 'groundCSupporting'
										| 'groundDSupporting'
										| 'groundESupporting'
										| 'groundFSupporting'
										| 'groundGSupporting'
										| 'groundHSupporting'
										| 'groundISupporting'
										| 'groundJSupporting'
										| 'groundKSupporting'
										| 'hearingProcess'
										| 'historicEnglandConsultation'
										| 'inquiryCore'
										| 'inquiryPostEvent'
										| 'inspectorCorrespondence'
										| 'interestedPartyComment'
										| 'localDevelopmentOrder'
										| 'lpaCaseCorrespondence'
										| 'lpaCostsApplication'
										| 'lpaCostsCorrespondence'
										| 'lpaCostsDecisionLetter'
										| 'lpaCostsWithdrawal'
										| 'lpaEnforcementNotice'
										| 'lpaEnforcementNoticePlan'
										| 'lpaEnforcementNoticeWithdrawal'
										| 'lpaFinalComment'
										| 'lpaProofOfEvidence'
										| 'lpaQuestionnaire'
										| 'lpaStatement'
										| 'lpaWitnessesEvidence'
										| 'mainPartyCorrespondence'
										| 'newPlansDrawings'
										| 'noticeWithdrawal'
										| 'originalApplicationForm'
										| 'otherNewDocuments'
										| 'otherPartyRepresentations'
										| 'otherRelevantMatters'
										| 'otherRelevantPolicies'
										| 'ownershipCertificate'
										| 'planShowingExtentOfOrder'
										| 'planningContraventionNotice'
										| 'planningObligation'
										| 'planningOfficerReport'
										| 'planningPermission'
										| 'plansDrawings'
										| 'plansDrawingsLPA'
										| 'priorCorrespondenceWithPINS'
										| 'relatedApplications'
										| 'rule6ProofOfEvidence'
										| 'rule6Statement'
										| 'rule6WitnessesEvidence'
										| 'statementCommonGround'
										| 'stopNotice'
										| 'supplementaryPlanning'
										| 'treePreservationPlan'
										| 'uncategorised'
										| 'whoNotified'
										| 'whoNotifiedLetterToNeighbours'
										| 'whoNotifiedPressAdvert'
										| 'whoNotifiedSiteNotice';
									stage?:
										| 'appeal-decision'
										| 'appellant-case'
										| 'cancellation'
										| 'costs'
										| 'evidence'
										| 'final-comments'
										| 'internal'
										| 'lpa-questionnaire'
										| 'statements'
										| 'third-party-comments'
										| 'witnesses';
									documentURI: string;
									isLateEntry?: boolean;
									isDeleted?: boolean;
									versionAudit?:
										| {
												/** @format date-time */
												loggedAt: string;
												/** @format uuid */
												user: string;
												action: string;
												details: string;
										  }[]
										| null;
							  }[]
							| null;
				  }[]
				| null;
		};
		otherNewDocuments?: {
			caseId: number;
			folderId: number;
			path: string;
			documents:
				| {
						/** @format uuid */
						id: string;
						caseId?: number;
						folderId?: number;
						name: string;
						/** @format date-time */
						createdAt?: string;
						latestDocumentVersion?: {
							/** @format uuid */
							id: string;
							version: number;
							fileName?: string;
							originalFileName?: string;
							size?: number;
							mime?: string;
							/** @format date-time */
							createdAt?: string;
							/** @format date-time */
							dateReceived?: string;
							redactionStatus: 'no_redaction_required' | 'not_redacted' | 'redacted';
							virusCheckStatus: 'affected' | 'not_scanned' | 'scanned';
							documentType?:
								| 'additionalDocumentsLPA'
								| 'appealNotification'
								| 'appellantCase'
								| 'appellantCaseCorrespondence'
								| 'appellantCaseWithdrawalLetter'
								| 'appellantCostsApplication'
								| 'appellantCostsCorrespondence'
								| 'appellantCostsDecisionLetter'
								| 'appellantCostsWithdrawal'
								| 'appellantFinalComment'
								| 'appellantProofOfEvidence'
								| 'appellantStatement'
								| 'appellantWitnessesEvidence'
								| 'applicationDecisionLetter'
								| 'article4Direction'
								| 'caseDecisionLetter'
								| 'changedDescription'
								| 'communityInfrastructureLevy'
								| 'conservationDocuments'
								| 'conservationMap'
								| 'consultationResponses'
								| 'crossTeamCorrespondence'
								| 'definitiveMapAndStatementExtract'
								| 'definitiveMapStatement'
								| 'delegatedReport'
								| 'designAccessStatement'
								| 'designAccessStatementLPA'
								| 'developmentPlanPolicies'
								| 'discontinuanceNotice'
								| 'eiaEnvironmentalStatement'
								| 'eiaEnvironmentalStatementAppellant'
								| 'eiaScopingOpinion'
								| 'eiaScreeningDirection'
								| 'eiaScreeningOpinion'
								| 'emergingPlan'
								| 'enforcementList'
								| 'enforcementNotice'
								| 'enforcementNoticePlan'
								| 'environmentalAssessment'
								| 'generalSupporting'
								| 'groundAFeeReceipt'
								| 'groundASupporting'
								| 'groundBSupporting'
								| 'groundCSupporting'
								| 'groundDSupporting'
								| 'groundESupporting'
								| 'groundFSupporting'
								| 'groundGSupporting'
								| 'groundHSupporting'
								| 'groundISupporting'
								| 'groundJSupporting'
								| 'groundKSupporting'
								| 'hearingProcess'
								| 'historicEnglandConsultation'
								| 'inquiryCore'
								| 'inquiryPostEvent'
								| 'inspectorCorrespondence'
								| 'interestedPartyComment'
								| 'localDevelopmentOrder'
								| 'lpaCaseCorrespondence'
								| 'lpaCostsApplication'
								| 'lpaCostsCorrespondence'
								| 'lpaCostsDecisionLetter'
								| 'lpaCostsWithdrawal'
								| 'lpaEnforcementNotice'
								| 'lpaEnforcementNoticePlan'
								| 'lpaEnforcementNoticeWithdrawal'
								| 'lpaFinalComment'
								| 'lpaProofOfEvidence'
								| 'lpaQuestionnaire'
								| 'lpaStatement'
								| 'lpaWitnessesEvidence'
								| 'mainPartyCorrespondence'
								| 'newPlansDrawings'
								| 'noticeWithdrawal'
								| 'originalApplicationForm'
								| 'otherNewDocuments'
								| 'otherPartyRepresentations'
								| 'otherRelevantMatters'
								| 'otherRelevantPolicies'
								| 'ownershipCertificate'
								| 'planShowingExtentOfOrder'
								| 'planningContraventionNotice'
								| 'planningObligation'
								| 'planningOfficerReport'
								| 'planningPermission'
								| 'plansDrawings'
								| 'plansDrawingsLPA'
								| 'priorCorrespondenceWithPINS'
								| 'relatedApplications'
								| 'rule6ProofOfEvidence'
								| 'rule6Statement'
								| 'rule6WitnessesEvidence'
								| 'statementCommonGround'
								| 'stopNotice'
								| 'supplementaryPlanning'
								| 'treePreservationPlan'
								| 'uncategorised'
								| 'whoNotified'
								| 'whoNotifiedLetterToNeighbours'
								| 'whoNotifiedPressAdvert'
								| 'whoNotifiedSiteNotice';
							stage?:
								| 'appeal-decision'
								| 'appellant-case'
								| 'cancellation'
								| 'costs'
								| 'evidence'
								| 'final-comments'
								| 'internal'
								| 'lpa-questionnaire'
								| 'statements'
								| 'third-party-comments'
								| 'witnesses';
							documentURI: string;
							isLateEntry?: boolean;
							isDeleted?: boolean;
							versionAudit?:
								| {
										/** @format date-time */
										loggedAt: string;
										/** @format uuid */
										user: string;
										action: string;
										details: string;
								  }[]
								| null;
						} | null;
						allVersions?:
							| {
									/** @format uuid */
									id: string;
									version: number;
									fileName?: string;
									originalFileName?: string;
									size?: number;
									mime?: string;
									/** @format date-time */
									createdAt?: string;
									/** @format date-time */
									dateReceived?: string;
									redactionStatus: 'no_redaction_required' | 'not_redacted' | 'redacted';
									virusCheckStatus: 'affected' | 'not_scanned' | 'scanned';
									documentType?:
										| 'additionalDocumentsLPA'
										| 'appealNotification'
										| 'appellantCase'
										| 'appellantCaseCorrespondence'
										| 'appellantCaseWithdrawalLetter'
										| 'appellantCostsApplication'
										| 'appellantCostsCorrespondence'
										| 'appellantCostsDecisionLetter'
										| 'appellantCostsWithdrawal'
										| 'appellantFinalComment'
										| 'appellantProofOfEvidence'
										| 'appellantStatement'
										| 'appellantWitnessesEvidence'
										| 'applicationDecisionLetter'
										| 'article4Direction'
										| 'caseDecisionLetter'
										| 'changedDescription'
										| 'communityInfrastructureLevy'
										| 'conservationDocuments'
										| 'conservationMap'
										| 'consultationResponses'
										| 'crossTeamCorrespondence'
										| 'definitiveMapAndStatementExtract'
										| 'definitiveMapStatement'
										| 'delegatedReport'
										| 'designAccessStatement'
										| 'designAccessStatementLPA'
										| 'developmentPlanPolicies'
										| 'discontinuanceNotice'
										| 'eiaEnvironmentalStatement'
										| 'eiaEnvironmentalStatementAppellant'
										| 'eiaScopingOpinion'
										| 'eiaScreeningDirection'
										| 'eiaScreeningOpinion'
										| 'emergingPlan'
										| 'enforcementList'
										| 'enforcementNotice'
										| 'enforcementNoticePlan'
										| 'environmentalAssessment'
										| 'generalSupporting'
										| 'groundAFeeReceipt'
										| 'groundASupporting'
										| 'groundBSupporting'
										| 'groundCSupporting'
										| 'groundDSupporting'
										| 'groundESupporting'
										| 'groundFSupporting'
										| 'groundGSupporting'
										| 'groundHSupporting'
										| 'groundISupporting'
										| 'groundJSupporting'
										| 'groundKSupporting'
										| 'hearingProcess'
										| 'historicEnglandConsultation'
										| 'inquiryCore'
										| 'inquiryPostEvent'
										| 'inspectorCorrespondence'
										| 'interestedPartyComment'
										| 'localDevelopmentOrder'
										| 'lpaCaseCorrespondence'
										| 'lpaCostsApplication'
										| 'lpaCostsCorrespondence'
										| 'lpaCostsDecisionLetter'
										| 'lpaCostsWithdrawal'
										| 'lpaEnforcementNotice'
										| 'lpaEnforcementNoticePlan'
										| 'lpaEnforcementNoticeWithdrawal'
										| 'lpaFinalComment'
										| 'lpaProofOfEvidence'
										| 'lpaQuestionnaire'
										| 'lpaStatement'
										| 'lpaWitnessesEvidence'
										| 'mainPartyCorrespondence'
										| 'newPlansDrawings'
										| 'noticeWithdrawal'
										| 'originalApplicationForm'
										| 'otherNewDocuments'
										| 'otherPartyRepresentations'
										| 'otherRelevantMatters'
										| 'otherRelevantPolicies'
										| 'ownershipCertificate'
										| 'planShowingExtentOfOrder'
										| 'planningContraventionNotice'
										| 'planningObligation'
										| 'planningOfficerReport'
										| 'planningPermission'
										| 'plansDrawings'
										| 'plansDrawingsLPA'
										| 'priorCorrespondenceWithPINS'
										| 'relatedApplications'
										| 'rule6ProofOfEvidence'
										| 'rule6Statement'
										| 'rule6WitnessesEvidence'
										| 'statementCommonGround'
										| 'stopNotice'
										| 'supplementaryPlanning'
										| 'treePreservationPlan'
										| 'uncategorised'
										| 'whoNotified'
										| 'whoNotifiedLetterToNeighbours'
										| 'whoNotifiedPressAdvert'
										| 'whoNotifiedSiteNotice';
									stage?:
										| 'appeal-decision'
										| 'appellant-case'
										| 'cancellation'
										| 'costs'
										| 'evidence'
										| 'final-comments'
										| 'internal'
										| 'lpa-questionnaire'
										| 'statements'
										| 'third-party-comments'
										| 'witnesses';
									documentURI: string;
									isLateEntry?: boolean;
									isDeleted?: boolean;
									versionAudit?:
										| {
												/** @format date-time */
												loggedAt: string;
												/** @format uuid */
												user: string;
												action: string;
												details: string;
										  }[]
										| null;
							  }[]
							| null;
				  }[]
				| null;
		};
		statementCommonGround?: {
			caseId: number;
			folderId: number;
			path: string;
			documents:
				| {
						/** @format uuid */
						id: string;
						caseId?: number;
						folderId?: number;
						name: string;
						/** @format date-time */
						createdAt?: string;
						latestDocumentVersion?: {
							/** @format uuid */
							id: string;
							version: number;
							fileName?: string;
							originalFileName?: string;
							size?: number;
							mime?: string;
							/** @format date-time */
							createdAt?: string;
							/** @format date-time */
							dateReceived?: string;
							redactionStatus: 'no_redaction_required' | 'not_redacted' | 'redacted';
							virusCheckStatus: 'affected' | 'not_scanned' | 'scanned';
							documentType?:
								| 'additionalDocumentsLPA'
								| 'appealNotification'
								| 'appellantCase'
								| 'appellantCaseCorrespondence'
								| 'appellantCaseWithdrawalLetter'
								| 'appellantCostsApplication'
								| 'appellantCostsCorrespondence'
								| 'appellantCostsDecisionLetter'
								| 'appellantCostsWithdrawal'
								| 'appellantFinalComment'
								| 'appellantProofOfEvidence'
								| 'appellantStatement'
								| 'appellantWitnessesEvidence'
								| 'applicationDecisionLetter'
								| 'article4Direction'
								| 'caseDecisionLetter'
								| 'changedDescription'
								| 'communityInfrastructureLevy'
								| 'conservationDocuments'
								| 'conservationMap'
								| 'consultationResponses'
								| 'crossTeamCorrespondence'
								| 'definitiveMapAndStatementExtract'
								| 'definitiveMapStatement'
								| 'delegatedReport'
								| 'designAccessStatement'
								| 'designAccessStatementLPA'
								| 'developmentPlanPolicies'
								| 'discontinuanceNotice'
								| 'eiaEnvironmentalStatement'
								| 'eiaEnvironmentalStatementAppellant'
								| 'eiaScopingOpinion'
								| 'eiaScreeningDirection'
								| 'eiaScreeningOpinion'
								| 'emergingPlan'
								| 'enforcementList'
								| 'enforcementNotice'
								| 'enforcementNoticePlan'
								| 'environmentalAssessment'
								| 'generalSupporting'
								| 'groundAFeeReceipt'
								| 'groundASupporting'
								| 'groundBSupporting'
								| 'groundCSupporting'
								| 'groundDSupporting'
								| 'groundESupporting'
								| 'groundFSupporting'
								| 'groundGSupporting'
								| 'groundHSupporting'
								| 'groundISupporting'
								| 'groundJSupporting'
								| 'groundKSupporting'
								| 'hearingProcess'
								| 'historicEnglandConsultation'
								| 'inquiryCore'
								| 'inquiryPostEvent'
								| 'inspectorCorrespondence'
								| 'interestedPartyComment'
								| 'localDevelopmentOrder'
								| 'lpaCaseCorrespondence'
								| 'lpaCostsApplication'
								| 'lpaCostsCorrespondence'
								| 'lpaCostsDecisionLetter'
								| 'lpaCostsWithdrawal'
								| 'lpaEnforcementNotice'
								| 'lpaEnforcementNoticePlan'
								| 'lpaEnforcementNoticeWithdrawal'
								| 'lpaFinalComment'
								| 'lpaProofOfEvidence'
								| 'lpaQuestionnaire'
								| 'lpaStatement'
								| 'lpaWitnessesEvidence'
								| 'mainPartyCorrespondence'
								| 'newPlansDrawings'
								| 'noticeWithdrawal'
								| 'originalApplicationForm'
								| 'otherNewDocuments'
								| 'otherPartyRepresentations'
								| 'otherRelevantMatters'
								| 'otherRelevantPolicies'
								| 'ownershipCertificate'
								| 'planShowingExtentOfOrder'
								| 'planningContraventionNotice'
								| 'planningObligation'
								| 'planningOfficerReport'
								| 'planningPermission'
								| 'plansDrawings'
								| 'plansDrawingsLPA'
								| 'priorCorrespondenceWithPINS'
								| 'relatedApplications'
								| 'rule6ProofOfEvidence'
								| 'rule6Statement'
								| 'rule6WitnessesEvidence'
								| 'statementCommonGround'
								| 'stopNotice'
								| 'supplementaryPlanning'
								| 'treePreservationPlan'
								| 'uncategorised'
								| 'whoNotified'
								| 'whoNotifiedLetterToNeighbours'
								| 'whoNotifiedPressAdvert'
								| 'whoNotifiedSiteNotice';
							stage?:
								| 'appeal-decision'
								| 'appellant-case'
								| 'cancellation'
								| 'costs'
								| 'evidence'
								| 'final-comments'
								| 'internal'
								| 'lpa-questionnaire'
								| 'statements'
								| 'third-party-comments'
								| 'witnesses';
							documentURI: string;
							isLateEntry?: boolean;
							isDeleted?: boolean;
							versionAudit?:
								| {
										/** @format date-time */
										loggedAt: string;
										/** @format uuid */
										user: string;
										action: string;
										details: string;
								  }[]
								| null;
						} | null;
						allVersions?:
							| {
									/** @format uuid */
									id: string;
									version: number;
									fileName?: string;
									originalFileName?: string;
									size?: number;
									mime?: string;
									/** @format date-time */
									createdAt?: string;
									/** @format date-time */
									dateReceived?: string;
									redactionStatus: 'no_redaction_required' | 'not_redacted' | 'redacted';
									virusCheckStatus: 'affected' | 'not_scanned' | 'scanned';
									documentType?:
										| 'additionalDocumentsLPA'
										| 'appealNotification'
										| 'appellantCase'
										| 'appellantCaseCorrespondence'
										| 'appellantCaseWithdrawalLetter'
										| 'appellantCostsApplication'
										| 'appellantCostsCorrespondence'
										| 'appellantCostsDecisionLetter'
										| 'appellantCostsWithdrawal'
										| 'appellantFinalComment'
										| 'appellantProofOfEvidence'
										| 'appellantStatement'
										| 'appellantWitnessesEvidence'
										| 'applicationDecisionLetter'
										| 'article4Direction'
										| 'caseDecisionLetter'
										| 'changedDescription'
										| 'communityInfrastructureLevy'
										| 'conservationDocuments'
										| 'conservationMap'
										| 'consultationResponses'
										| 'crossTeamCorrespondence'
										| 'definitiveMapAndStatementExtract'
										| 'definitiveMapStatement'
										| 'delegatedReport'
										| 'designAccessStatement'
										| 'designAccessStatementLPA'
										| 'developmentPlanPolicies'
										| 'discontinuanceNotice'
										| 'eiaEnvironmentalStatement'
										| 'eiaEnvironmentalStatementAppellant'
										| 'eiaScopingOpinion'
										| 'eiaScreeningDirection'
										| 'eiaScreeningOpinion'
										| 'emergingPlan'
										| 'enforcementList'
										| 'enforcementNotice'
										| 'enforcementNoticePlan'
										| 'environmentalAssessment'
										| 'generalSupporting'
										| 'groundAFeeReceipt'
										| 'groundASupporting'
										| 'groundBSupporting'
										| 'groundCSupporting'
										| 'groundDSupporting'
										| 'groundESupporting'
										| 'groundFSupporting'
										| 'groundGSupporting'
										| 'groundHSupporting'
										| 'groundISupporting'
										| 'groundJSupporting'
										| 'groundKSupporting'
										| 'hearingProcess'
										| 'historicEnglandConsultation'
										| 'inquiryCore'
										| 'inquiryPostEvent'
										| 'inspectorCorrespondence'
										| 'interestedPartyComment'
										| 'localDevelopmentOrder'
										| 'lpaCaseCorrespondence'
										| 'lpaCostsApplication'
										| 'lpaCostsCorrespondence'
										| 'lpaCostsDecisionLetter'
										| 'lpaCostsWithdrawal'
										| 'lpaEnforcementNotice'
										| 'lpaEnforcementNoticePlan'
										| 'lpaEnforcementNoticeWithdrawal'
										| 'lpaFinalComment'
										| 'lpaProofOfEvidence'
										| 'lpaQuestionnaire'
										| 'lpaStatement'
										| 'lpaWitnessesEvidence'
										| 'mainPartyCorrespondence'
										| 'newPlansDrawings'
										| 'noticeWithdrawal'
										| 'originalApplicationForm'
										| 'otherNewDocuments'
										| 'otherPartyRepresentations'
										| 'otherRelevantMatters'
										| 'otherRelevantPolicies'
										| 'ownershipCertificate'
										| 'planShowingExtentOfOrder'
										| 'planningContraventionNotice'
										| 'planningObligation'
										| 'planningOfficerReport'
										| 'planningPermission'
										| 'plansDrawings'
										| 'plansDrawingsLPA'
										| 'priorCorrespondenceWithPINS'
										| 'relatedApplications'
										| 'rule6ProofOfEvidence'
										| 'rule6Statement'
										| 'rule6WitnessesEvidence'
										| 'statementCommonGround'
										| 'stopNotice'
										| 'supplementaryPlanning'
										| 'treePreservationPlan'
										| 'uncategorised'
										| 'whoNotified'
										| 'whoNotifiedLetterToNeighbours'
										| 'whoNotifiedPressAdvert'
										| 'whoNotifiedSiteNotice';
									stage?:
										| 'appeal-decision'
										| 'appellant-case'
										| 'cancellation'
										| 'costs'
										| 'evidence'
										| 'final-comments'
										| 'internal'
										| 'lpa-questionnaire'
										| 'statements'
										| 'third-party-comments'
										| 'witnesses';
									documentURI: string;
									isLateEntry?: boolean;
									isDeleted?: boolean;
									versionAudit?:
										| {
												/** @format date-time */
												loggedAt: string;
												/** @format uuid */
												user: string;
												action: string;
												details: string;
										  }[]
										| null;
							  }[]
							| null;
				  }[]
				| null;
		};
		eiaEnvironmentalStatementAppellant?: {
			caseId: number;
			folderId: number;
			path: string;
			documents:
				| {
						/** @format uuid */
						id: string;
						caseId?: number;
						folderId?: number;
						name: string;
						/** @format date-time */
						createdAt?: string;
						latestDocumentVersion?: {
							/** @format uuid */
							id: string;
							version: number;
							fileName?: string;
							originalFileName?: string;
							size?: number;
							mime?: string;
							/** @format date-time */
							createdAt?: string;
							/** @format date-time */
							dateReceived?: string;
							redactionStatus: 'no_redaction_required' | 'not_redacted' | 'redacted';
							virusCheckStatus: 'affected' | 'not_scanned' | 'scanned';
							documentType?:
								| 'additionalDocumentsLPA'
								| 'appealNotification'
								| 'appellantCase'
								| 'appellantCaseCorrespondence'
								| 'appellantCaseWithdrawalLetter'
								| 'appellantCostsApplication'
								| 'appellantCostsCorrespondence'
								| 'appellantCostsDecisionLetter'
								| 'appellantCostsWithdrawal'
								| 'appellantFinalComment'
								| 'appellantProofOfEvidence'
								| 'appellantStatement'
								| 'appellantWitnessesEvidence'
								| 'applicationDecisionLetter'
								| 'article4Direction'
								| 'caseDecisionLetter'
								| 'changedDescription'
								| 'communityInfrastructureLevy'
								| 'conservationDocuments'
								| 'conservationMap'
								| 'consultationResponses'
								| 'crossTeamCorrespondence'
								| 'definitiveMapAndStatementExtract'
								| 'definitiveMapStatement'
								| 'delegatedReport'
								| 'designAccessStatement'
								| 'designAccessStatementLPA'
								| 'developmentPlanPolicies'
								| 'discontinuanceNotice'
								| 'eiaEnvironmentalStatement'
								| 'eiaEnvironmentalStatementAppellant'
								| 'eiaScopingOpinion'
								| 'eiaScreeningDirection'
								| 'eiaScreeningOpinion'
								| 'emergingPlan'
								| 'enforcementList'
								| 'enforcementNotice'
								| 'enforcementNoticePlan'
								| 'environmentalAssessment'
								| 'generalSupporting'
								| 'groundAFeeReceipt'
								| 'groundASupporting'
								| 'groundBSupporting'
								| 'groundCSupporting'
								| 'groundDSupporting'
								| 'groundESupporting'
								| 'groundFSupporting'
								| 'groundGSupporting'
								| 'groundHSupporting'
								| 'groundISupporting'
								| 'groundJSupporting'
								| 'groundKSupporting'
								| 'hearingProcess'
								| 'historicEnglandConsultation'
								| 'inquiryCore'
								| 'inquiryPostEvent'
								| 'inspectorCorrespondence'
								| 'interestedPartyComment'
								| 'localDevelopmentOrder'
								| 'lpaCaseCorrespondence'
								| 'lpaCostsApplication'
								| 'lpaCostsCorrespondence'
								| 'lpaCostsDecisionLetter'
								| 'lpaCostsWithdrawal'
								| 'lpaEnforcementNotice'
								| 'lpaEnforcementNoticePlan'
								| 'lpaEnforcementNoticeWithdrawal'
								| 'lpaFinalComment'
								| 'lpaProofOfEvidence'
								| 'lpaQuestionnaire'
								| 'lpaStatement'
								| 'lpaWitnessesEvidence'
								| 'mainPartyCorrespondence'
								| 'newPlansDrawings'
								| 'noticeWithdrawal'
								| 'originalApplicationForm'
								| 'otherNewDocuments'
								| 'otherPartyRepresentations'
								| 'otherRelevantMatters'
								| 'otherRelevantPolicies'
								| 'ownershipCertificate'
								| 'planShowingExtentOfOrder'
								| 'planningContraventionNotice'
								| 'planningObligation'
								| 'planningOfficerReport'
								| 'planningPermission'
								| 'plansDrawings'
								| 'plansDrawingsLPA'
								| 'priorCorrespondenceWithPINS'
								| 'relatedApplications'
								| 'rule6ProofOfEvidence'
								| 'rule6Statement'
								| 'rule6WitnessesEvidence'
								| 'statementCommonGround'
								| 'stopNotice'
								| 'supplementaryPlanning'
								| 'treePreservationPlan'
								| 'uncategorised'
								| 'whoNotified'
								| 'whoNotifiedLetterToNeighbours'
								| 'whoNotifiedPressAdvert'
								| 'whoNotifiedSiteNotice';
							stage?:
								| 'appeal-decision'
								| 'appellant-case'
								| 'cancellation'
								| 'costs'
								| 'evidence'
								| 'final-comments'
								| 'internal'
								| 'lpa-questionnaire'
								| 'statements'
								| 'third-party-comments'
								| 'witnesses';
							documentURI: string;
							isLateEntry?: boolean;
							isDeleted?: boolean;
							versionAudit?:
								| {
										/** @format date-time */
										loggedAt: string;
										/** @format uuid */
										user: string;
										action: string;
										details: string;
								  }[]
								| null;
						} | null;
						allVersions?:
							| {
									/** @format uuid */
									id: string;
									version: number;
									fileName?: string;
									originalFileName?: string;
									size?: number;
									mime?: string;
									/** @format date-time */
									createdAt?: string;
									/** @format date-time */
									dateReceived?: string;
									redactionStatus: 'no_redaction_required' | 'not_redacted' | 'redacted';
									virusCheckStatus: 'affected' | 'not_scanned' | 'scanned';
									documentType?:
										| 'additionalDocumentsLPA'
										| 'appealNotification'
										| 'appellantCase'
										| 'appellantCaseCorrespondence'
										| 'appellantCaseWithdrawalLetter'
										| 'appellantCostsApplication'
										| 'appellantCostsCorrespondence'
										| 'appellantCostsDecisionLetter'
										| 'appellantCostsWithdrawal'
										| 'appellantFinalComment'
										| 'appellantProofOfEvidence'
										| 'appellantStatement'
										| 'appellantWitnessesEvidence'
										| 'applicationDecisionLetter'
										| 'article4Direction'
										| 'caseDecisionLetter'
										| 'changedDescription'
										| 'communityInfrastructureLevy'
										| 'conservationDocuments'
										| 'conservationMap'
										| 'consultationResponses'
										| 'crossTeamCorrespondence'
										| 'definitiveMapAndStatementExtract'
										| 'definitiveMapStatement'
										| 'delegatedReport'
										| 'designAccessStatement'
										| 'designAccessStatementLPA'
										| 'developmentPlanPolicies'
										| 'discontinuanceNotice'
										| 'eiaEnvironmentalStatement'
										| 'eiaEnvironmentalStatementAppellant'
										| 'eiaScopingOpinion'
										| 'eiaScreeningDirection'
										| 'eiaScreeningOpinion'
										| 'emergingPlan'
										| 'enforcementList'
										| 'enforcementNotice'
										| 'enforcementNoticePlan'
										| 'environmentalAssessment'
										| 'generalSupporting'
										| 'groundAFeeReceipt'
										| 'groundASupporting'
										| 'groundBSupporting'
										| 'groundCSupporting'
										| 'groundDSupporting'
										| 'groundESupporting'
										| 'groundFSupporting'
										| 'groundGSupporting'
										| 'groundHSupporting'
										| 'groundISupporting'
										| 'groundJSupporting'
										| 'groundKSupporting'
										| 'hearingProcess'
										| 'historicEnglandConsultation'
										| 'inquiryCore'
										| 'inquiryPostEvent'
										| 'inspectorCorrespondence'
										| 'interestedPartyComment'
										| 'localDevelopmentOrder'
										| 'lpaCaseCorrespondence'
										| 'lpaCostsApplication'
										| 'lpaCostsCorrespondence'
										| 'lpaCostsDecisionLetter'
										| 'lpaCostsWithdrawal'
										| 'lpaEnforcementNotice'
										| 'lpaEnforcementNoticePlan'
										| 'lpaEnforcementNoticeWithdrawal'
										| 'lpaFinalComment'
										| 'lpaProofOfEvidence'
										| 'lpaQuestionnaire'
										| 'lpaStatement'
										| 'lpaWitnessesEvidence'
										| 'mainPartyCorrespondence'
										| 'newPlansDrawings'
										| 'noticeWithdrawal'
										| 'originalApplicationForm'
										| 'otherNewDocuments'
										| 'otherPartyRepresentations'
										| 'otherRelevantMatters'
										| 'otherRelevantPolicies'
										| 'ownershipCertificate'
										| 'planShowingExtentOfOrder'
										| 'planningContraventionNotice'
										| 'planningObligation'
										| 'planningOfficerReport'
										| 'planningPermission'
										| 'plansDrawings'
										| 'plansDrawingsLPA'
										| 'priorCorrespondenceWithPINS'
										| 'relatedApplications'
										| 'rule6ProofOfEvidence'
										| 'rule6Statement'
										| 'rule6WitnessesEvidence'
										| 'statementCommonGround'
										| 'stopNotice'
										| 'supplementaryPlanning'
										| 'treePreservationPlan'
										| 'uncategorised'
										| 'whoNotified'
										| 'whoNotifiedLetterToNeighbours'
										| 'whoNotifiedPressAdvert'
										| 'whoNotifiedSiteNotice';
									stage?:
										| 'appeal-decision'
										| 'appellant-case'
										| 'cancellation'
										| 'costs'
										| 'evidence'
										| 'final-comments'
										| 'internal'
										| 'lpa-questionnaire'
										| 'statements'
										| 'third-party-comments'
										| 'witnesses';
									documentURI: string;
									isLateEntry?: boolean;
									isDeleted?: boolean;
									versionAudit?:
										| {
												/** @format date-time */
												loggedAt: string;
												/** @format uuid */
												user: string;
												action: string;
												details: string;
										  }[]
										| null;
							  }[]
							| null;
				  }[]
				| null;
		};
	};
} | null;

export type LpaQuestionnaire = {
	lpaQuestionnaireId?: number;
	appealId?: number;
	appealReference?: string;
	appealSite?: {
		addressId?: number;
		addressLine1: string;
		addressLine2?: string | null;
		addressTown?: string | null;
		addressCounty?: string | null;
		postCode: string;
	};
	appealType?: string;
	caseSubType?: string | null;
	environmentalPermitSubtypes?: string | null;
	/** @format date-time */
	createdAt?: string;
	/** @format date-time */
	validAt?: string | null;
	/** @format date-time */
	startedAt?: string | null;
	planningApplicationReference?: string | null;
	localPlanningDepartment?: string;
	procedureType?: string | null;
	appellant?: {
		serviceUserId: number;
		firstName: string;
		lastName: string;
		organisationName?: string | null;
		email: string | null;
		phoneNumber?: string | null;
	};
	agent?: {
		serviceUserId: number;
		firstName: string;
		lastName: string;
		organisationName?: string | null;
		email: string | null;
		phoneNumber?: string | null;
	} | null;
	isS78Expedited?: boolean;
	isCorrectAppealType?: boolean | null;
	isGreenBelt?: boolean | null;
	isConservationArea?: boolean | null;
	lpaProcedurePreference?: string | null;
	lpaProcedurePreferenceDetails?: string | null;
	lpaProcedurePreferenceDuration?: number | null;
	lpaStatement?: string | null;
	extraConditions?: string | null;
	hasExtraConditions?: boolean | null;
	affectsScheduledMonument?: boolean | null;
	hasProtectedSpecies?: boolean | null;
	isAonbNationalLandscape?: boolean | null;
	isGypsyOrTravellerSite?: boolean | null;
	hasInfrastructureLevy?: boolean | null;
	isInfrastructureLevyFormallyAdopted?: boolean | null;
	/** @format date-time */
	infrastructureLevyAdoptedDate?: string | null;
	/** @format date-time */
	infrastructureLevyExpectedDate?: string | null;
	eiaColumnTwoThreshold?: boolean | null;
	eiaRequiresEnvironmentalStatement?: boolean | null;
	eiaEnvironmentalImpactSchedule?: string | null;
	eiaDevelopmentDescription?: string | null;
	eiaSensitiveAreaDetails?: string | null;
	consultedBodiesDetails?: string | null;
	reasonForNeighbourVisits?: string | null;
	preserveGrantLoan?: boolean | null;
	isSiteInAreaOfSpecialControlAdverts?: boolean | null;
	wasApplicationRefusedDueToHighwayOrTraffic?: boolean | null;
	didAppellantSubmitCompletePhotosAndPlans?: boolean | null;
	designatedSiteNames?:
		| {
				id: number;
				key?: string;
				name: string;
		  }[]
		| null;
	appealUnderActSection?:
		| 'existing-development'
		| 'proposed-changes-to-a-listed-building'
		| 'proposed-use-of-a-development'
		| null;
	lpaConsiderAppealInvalid?: boolean | null;
	lpaAppealInvalidReasons?: string | null;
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
	anySignificantChangesLpa?: string | null;
	anySignificantChangesLpa_otherSignificantChanges?: string | null;
	anySignificantChangesLpa_localPlanSignificantChanges?: string | null;
	anySignificantChangesLpa_nationalPolicySignificantChanges?: string | null;
	anySignificantChangesLpa_courtJudgementSignificantChanges?: string | null;
	listOfDocumentsBeforeDecision?: string | null;
	validation?: {
		outcome?: string | null;
		incompleteReasons?:
			| {
					name?: {
						id?: number | null;
						name?: string;
						hasText?: boolean;
					};
					text?: string[] | null;
			  }[]
			| null;
	} | null;
	/** @format date-time */
	submittedAt?: string;
	/** @format date-time */
	receivedAt?: string;
	costsAppliedFor?: boolean | null;
	lpaNotificationMethods?:
		| {
				name?: string;
		  }[]
		| null;
	siteAccessRequired?: {
		details?: string | null;
		isRequired?: boolean;
	};
	healthAndSafety?: {
		details?: string | null;
		hasIssues?: boolean;
	};
	listedBuildingDetails?:
		| {
				id?: number;
				listEntry?: string;
				affectsListedBuilding?: boolean;
				name?: string | null;
				grade?: string | null;
		  }[]
		| null;
	documents?: {
		whoNotified?: {
			caseId: number;
			folderId: number;
			path: string;
			documents:
				| {
						/** @format uuid */
						id: string;
						caseId?: number;
						folderId?: number;
						name: string;
						/** @format date-time */
						createdAt?: string;
						latestDocumentVersion?: {
							/** @format uuid */
							id: string;
							version: number;
							fileName?: string;
							originalFileName?: string;
							size?: number;
							mime?: string;
							/** @format date-time */
							createdAt?: string;
							/** @format date-time */
							dateReceived?: string;
							redactionStatus: 'no_redaction_required' | 'not_redacted' | 'redacted';
							virusCheckStatus: 'affected' | 'not_scanned' | 'scanned';
							documentType?:
								| 'additionalDocumentsLPA'
								| 'appealNotification'
								| 'appellantCase'
								| 'appellantCaseCorrespondence'
								| 'appellantCaseWithdrawalLetter'
								| 'appellantCostsApplication'
								| 'appellantCostsCorrespondence'
								| 'appellantCostsDecisionLetter'
								| 'appellantCostsWithdrawal'
								| 'appellantFinalComment'
								| 'appellantProofOfEvidence'
								| 'appellantStatement'
								| 'appellantWitnessesEvidence'
								| 'applicationDecisionLetter'
								| 'article4Direction'
								| 'caseDecisionLetter'
								| 'changedDescription'
								| 'communityInfrastructureLevy'
								| 'conservationDocuments'
								| 'conservationMap'
								| 'consultationResponses'
								| 'crossTeamCorrespondence'
								| 'definitiveMapAndStatementExtract'
								| 'definitiveMapStatement'
								| 'delegatedReport'
								| 'designAccessStatement'
								| 'designAccessStatementLPA'
								| 'developmentPlanPolicies'
								| 'discontinuanceNotice'
								| 'eiaEnvironmentalStatement'
								| 'eiaEnvironmentalStatementAppellant'
								| 'eiaScopingOpinion'
								| 'eiaScreeningDirection'
								| 'eiaScreeningOpinion'
								| 'emergingPlan'
								| 'enforcementList'
								| 'enforcementNotice'
								| 'enforcementNoticePlan'
								| 'environmentalAssessment'
								| 'generalSupporting'
								| 'groundAFeeReceipt'
								| 'groundASupporting'
								| 'groundBSupporting'
								| 'groundCSupporting'
								| 'groundDSupporting'
								| 'groundESupporting'
								| 'groundFSupporting'
								| 'groundGSupporting'
								| 'groundHSupporting'
								| 'groundISupporting'
								| 'groundJSupporting'
								| 'groundKSupporting'
								| 'hearingProcess'
								| 'historicEnglandConsultation'
								| 'inquiryCore'
								| 'inquiryPostEvent'
								| 'inspectorCorrespondence'
								| 'interestedPartyComment'
								| 'localDevelopmentOrder'
								| 'lpaCaseCorrespondence'
								| 'lpaCostsApplication'
								| 'lpaCostsCorrespondence'
								| 'lpaCostsDecisionLetter'
								| 'lpaCostsWithdrawal'
								| 'lpaEnforcementNotice'
								| 'lpaEnforcementNoticePlan'
								| 'lpaEnforcementNoticeWithdrawal'
								| 'lpaFinalComment'
								| 'lpaProofOfEvidence'
								| 'lpaQuestionnaire'
								| 'lpaStatement'
								| 'lpaWitnessesEvidence'
								| 'mainPartyCorrespondence'
								| 'newPlansDrawings'
								| 'noticeWithdrawal'
								| 'originalApplicationForm'
								| 'otherNewDocuments'
								| 'otherPartyRepresentations'
								| 'otherRelevantMatters'
								| 'otherRelevantPolicies'
								| 'ownershipCertificate'
								| 'planShowingExtentOfOrder'
								| 'planningContraventionNotice'
								| 'planningObligation'
								| 'planningOfficerReport'
								| 'planningPermission'
								| 'plansDrawings'
								| 'plansDrawingsLPA'
								| 'priorCorrespondenceWithPINS'
								| 'relatedApplications'
								| 'rule6ProofOfEvidence'
								| 'rule6Statement'
								| 'rule6WitnessesEvidence'
								| 'statementCommonGround'
								| 'stopNotice'
								| 'supplementaryPlanning'
								| 'treePreservationPlan'
								| 'uncategorised'
								| 'whoNotified'
								| 'whoNotifiedLetterToNeighbours'
								| 'whoNotifiedPressAdvert'
								| 'whoNotifiedSiteNotice';
							stage?:
								| 'appeal-decision'
								| 'appellant-case'
								| 'cancellation'
								| 'costs'
								| 'evidence'
								| 'final-comments'
								| 'internal'
								| 'lpa-questionnaire'
								| 'statements'
								| 'third-party-comments'
								| 'witnesses';
							documentURI: string;
							isLateEntry?: boolean;
							isDeleted?: boolean;
							versionAudit?:
								| {
										/** @format date-time */
										loggedAt: string;
										/** @format uuid */
										user: string;
										action: string;
										details: string;
								  }[]
								| null;
						} | null;
						allVersions?:
							| {
									/** @format uuid */
									id: string;
									version: number;
									fileName?: string;
									originalFileName?: string;
									size?: number;
									mime?: string;
									/** @format date-time */
									createdAt?: string;
									/** @format date-time */
									dateReceived?: string;
									redactionStatus: 'no_redaction_required' | 'not_redacted' | 'redacted';
									virusCheckStatus: 'affected' | 'not_scanned' | 'scanned';
									documentType?:
										| 'additionalDocumentsLPA'
										| 'appealNotification'
										| 'appellantCase'
										| 'appellantCaseCorrespondence'
										| 'appellantCaseWithdrawalLetter'
										| 'appellantCostsApplication'
										| 'appellantCostsCorrespondence'
										| 'appellantCostsDecisionLetter'
										| 'appellantCostsWithdrawal'
										| 'appellantFinalComment'
										| 'appellantProofOfEvidence'
										| 'appellantStatement'
										| 'appellantWitnessesEvidence'
										| 'applicationDecisionLetter'
										| 'article4Direction'
										| 'caseDecisionLetter'
										| 'changedDescription'
										| 'communityInfrastructureLevy'
										| 'conservationDocuments'
										| 'conservationMap'
										| 'consultationResponses'
										| 'crossTeamCorrespondence'
										| 'definitiveMapAndStatementExtract'
										| 'definitiveMapStatement'
										| 'delegatedReport'
										| 'designAccessStatement'
										| 'designAccessStatementLPA'
										| 'developmentPlanPolicies'
										| 'discontinuanceNotice'
										| 'eiaEnvironmentalStatement'
										| 'eiaEnvironmentalStatementAppellant'
										| 'eiaScopingOpinion'
										| 'eiaScreeningDirection'
										| 'eiaScreeningOpinion'
										| 'emergingPlan'
										| 'enforcementList'
										| 'enforcementNotice'
										| 'enforcementNoticePlan'
										| 'environmentalAssessment'
										| 'generalSupporting'
										| 'groundAFeeReceipt'
										| 'groundASupporting'
										| 'groundBSupporting'
										| 'groundCSupporting'
										| 'groundDSupporting'
										| 'groundESupporting'
										| 'groundFSupporting'
										| 'groundGSupporting'
										| 'groundHSupporting'
										| 'groundISupporting'
										| 'groundJSupporting'
										| 'groundKSupporting'
										| 'hearingProcess'
										| 'historicEnglandConsultation'
										| 'inquiryCore'
										| 'inquiryPostEvent'
										| 'inspectorCorrespondence'
										| 'interestedPartyComment'
										| 'localDevelopmentOrder'
										| 'lpaCaseCorrespondence'
										| 'lpaCostsApplication'
										| 'lpaCostsCorrespondence'
										| 'lpaCostsDecisionLetter'
										| 'lpaCostsWithdrawal'
										| 'lpaEnforcementNotice'
										| 'lpaEnforcementNoticePlan'
										| 'lpaEnforcementNoticeWithdrawal'
										| 'lpaFinalComment'
										| 'lpaProofOfEvidence'
										| 'lpaQuestionnaire'
										| 'lpaStatement'
										| 'lpaWitnessesEvidence'
										| 'mainPartyCorrespondence'
										| 'newPlansDrawings'
										| 'noticeWithdrawal'
										| 'originalApplicationForm'
										| 'otherNewDocuments'
										| 'otherPartyRepresentations'
										| 'otherRelevantMatters'
										| 'otherRelevantPolicies'
										| 'ownershipCertificate'
										| 'planShowingExtentOfOrder'
										| 'planningContraventionNotice'
										| 'planningObligation'
										| 'planningOfficerReport'
										| 'planningPermission'
										| 'plansDrawings'
										| 'plansDrawingsLPA'
										| 'priorCorrespondenceWithPINS'
										| 'relatedApplications'
										| 'rule6ProofOfEvidence'
										| 'rule6Statement'
										| 'rule6WitnessesEvidence'
										| 'statementCommonGround'
										| 'stopNotice'
										| 'supplementaryPlanning'
										| 'treePreservationPlan'
										| 'uncategorised'
										| 'whoNotified'
										| 'whoNotifiedLetterToNeighbours'
										| 'whoNotifiedPressAdvert'
										| 'whoNotifiedSiteNotice';
									stage?:
										| 'appeal-decision'
										| 'appellant-case'
										| 'cancellation'
										| 'costs'
										| 'evidence'
										| 'final-comments'
										| 'internal'
										| 'lpa-questionnaire'
										| 'statements'
										| 'third-party-comments'
										| 'witnesses';
									documentURI: string;
									isLateEntry?: boolean;
									isDeleted?: boolean;
									versionAudit?:
										| {
												/** @format date-time */
												loggedAt: string;
												/** @format uuid */
												user: string;
												action: string;
												details: string;
										  }[]
										| null;
							  }[]
							| null;
				  }[]
				| null;
		};
		whoNotifiedSiteNotice?: {
			caseId: number;
			folderId: number;
			path: string;
			documents:
				| {
						/** @format uuid */
						id: string;
						caseId?: number;
						folderId?: number;
						name: string;
						/** @format date-time */
						createdAt?: string;
						latestDocumentVersion?: {
							/** @format uuid */
							id: string;
							version: number;
							fileName?: string;
							originalFileName?: string;
							size?: number;
							mime?: string;
							/** @format date-time */
							createdAt?: string;
							/** @format date-time */
							dateReceived?: string;
							redactionStatus: 'no_redaction_required' | 'not_redacted' | 'redacted';
							virusCheckStatus: 'affected' | 'not_scanned' | 'scanned';
							documentType?:
								| 'additionalDocumentsLPA'
								| 'appealNotification'
								| 'appellantCase'
								| 'appellantCaseCorrespondence'
								| 'appellantCaseWithdrawalLetter'
								| 'appellantCostsApplication'
								| 'appellantCostsCorrespondence'
								| 'appellantCostsDecisionLetter'
								| 'appellantCostsWithdrawal'
								| 'appellantFinalComment'
								| 'appellantProofOfEvidence'
								| 'appellantStatement'
								| 'appellantWitnessesEvidence'
								| 'applicationDecisionLetter'
								| 'article4Direction'
								| 'caseDecisionLetter'
								| 'changedDescription'
								| 'communityInfrastructureLevy'
								| 'conservationDocuments'
								| 'conservationMap'
								| 'consultationResponses'
								| 'crossTeamCorrespondence'
								| 'definitiveMapAndStatementExtract'
								| 'definitiveMapStatement'
								| 'delegatedReport'
								| 'designAccessStatement'
								| 'designAccessStatementLPA'
								| 'developmentPlanPolicies'
								| 'discontinuanceNotice'
								| 'eiaEnvironmentalStatement'
								| 'eiaEnvironmentalStatementAppellant'
								| 'eiaScopingOpinion'
								| 'eiaScreeningDirection'
								| 'eiaScreeningOpinion'
								| 'emergingPlan'
								| 'enforcementList'
								| 'enforcementNotice'
								| 'enforcementNoticePlan'
								| 'environmentalAssessment'
								| 'generalSupporting'
								| 'groundAFeeReceipt'
								| 'groundASupporting'
								| 'groundBSupporting'
								| 'groundCSupporting'
								| 'groundDSupporting'
								| 'groundESupporting'
								| 'groundFSupporting'
								| 'groundGSupporting'
								| 'groundHSupporting'
								| 'groundISupporting'
								| 'groundJSupporting'
								| 'groundKSupporting'
								| 'hearingProcess'
								| 'historicEnglandConsultation'
								| 'inquiryCore'
								| 'inquiryPostEvent'
								| 'inspectorCorrespondence'
								| 'interestedPartyComment'
								| 'localDevelopmentOrder'
								| 'lpaCaseCorrespondence'
								| 'lpaCostsApplication'
								| 'lpaCostsCorrespondence'
								| 'lpaCostsDecisionLetter'
								| 'lpaCostsWithdrawal'
								| 'lpaEnforcementNotice'
								| 'lpaEnforcementNoticePlan'
								| 'lpaEnforcementNoticeWithdrawal'
								| 'lpaFinalComment'
								| 'lpaProofOfEvidence'
								| 'lpaQuestionnaire'
								| 'lpaStatement'
								| 'lpaWitnessesEvidence'
								| 'mainPartyCorrespondence'
								| 'newPlansDrawings'
								| 'noticeWithdrawal'
								| 'originalApplicationForm'
								| 'otherNewDocuments'
								| 'otherPartyRepresentations'
								| 'otherRelevantMatters'
								| 'otherRelevantPolicies'
								| 'ownershipCertificate'
								| 'planShowingExtentOfOrder'
								| 'planningContraventionNotice'
								| 'planningObligation'
								| 'planningOfficerReport'
								| 'planningPermission'
								| 'plansDrawings'
								| 'plansDrawingsLPA'
								| 'priorCorrespondenceWithPINS'
								| 'relatedApplications'
								| 'rule6ProofOfEvidence'
								| 'rule6Statement'
								| 'rule6WitnessesEvidence'
								| 'statementCommonGround'
								| 'stopNotice'
								| 'supplementaryPlanning'
								| 'treePreservationPlan'
								| 'uncategorised'
								| 'whoNotified'
								| 'whoNotifiedLetterToNeighbours'
								| 'whoNotifiedPressAdvert'
								| 'whoNotifiedSiteNotice';
							stage?:
								| 'appeal-decision'
								| 'appellant-case'
								| 'cancellation'
								| 'costs'
								| 'evidence'
								| 'final-comments'
								| 'internal'
								| 'lpa-questionnaire'
								| 'statements'
								| 'third-party-comments'
								| 'witnesses';
							documentURI: string;
							isLateEntry?: boolean;
							isDeleted?: boolean;
							versionAudit?:
								| {
										/** @format date-time */
										loggedAt: string;
										/** @format uuid */
										user: string;
										action: string;
										details: string;
								  }[]
								| null;
						} | null;
						allVersions?:
							| {
									/** @format uuid */
									id: string;
									version: number;
									fileName?: string;
									originalFileName?: string;
									size?: number;
									mime?: string;
									/** @format date-time */
									createdAt?: string;
									/** @format date-time */
									dateReceived?: string;
									redactionStatus: 'no_redaction_required' | 'not_redacted' | 'redacted';
									virusCheckStatus: 'affected' | 'not_scanned' | 'scanned';
									documentType?:
										| 'additionalDocumentsLPA'
										| 'appealNotification'
										| 'appellantCase'
										| 'appellantCaseCorrespondence'
										| 'appellantCaseWithdrawalLetter'
										| 'appellantCostsApplication'
										| 'appellantCostsCorrespondence'
										| 'appellantCostsDecisionLetter'
										| 'appellantCostsWithdrawal'
										| 'appellantFinalComment'
										| 'appellantProofOfEvidence'
										| 'appellantStatement'
										| 'appellantWitnessesEvidence'
										| 'applicationDecisionLetter'
										| 'article4Direction'
										| 'caseDecisionLetter'
										| 'changedDescription'
										| 'communityInfrastructureLevy'
										| 'conservationDocuments'
										| 'conservationMap'
										| 'consultationResponses'
										| 'crossTeamCorrespondence'
										| 'definitiveMapAndStatementExtract'
										| 'definitiveMapStatement'
										| 'delegatedReport'
										| 'designAccessStatement'
										| 'designAccessStatementLPA'
										| 'developmentPlanPolicies'
										| 'discontinuanceNotice'
										| 'eiaEnvironmentalStatement'
										| 'eiaEnvironmentalStatementAppellant'
										| 'eiaScopingOpinion'
										| 'eiaScreeningDirection'
										| 'eiaScreeningOpinion'
										| 'emergingPlan'
										| 'enforcementList'
										| 'enforcementNotice'
										| 'enforcementNoticePlan'
										| 'environmentalAssessment'
										| 'generalSupporting'
										| 'groundAFeeReceipt'
										| 'groundASupporting'
										| 'groundBSupporting'
										| 'groundCSupporting'
										| 'groundDSupporting'
										| 'groundESupporting'
										| 'groundFSupporting'
										| 'groundGSupporting'
										| 'groundHSupporting'
										| 'groundISupporting'
										| 'groundJSupporting'
										| 'groundKSupporting'
										| 'hearingProcess'
										| 'historicEnglandConsultation'
										| 'inquiryCore'
										| 'inquiryPostEvent'
										| 'inspectorCorrespondence'
										| 'interestedPartyComment'
										| 'localDevelopmentOrder'
										| 'lpaCaseCorrespondence'
										| 'lpaCostsApplication'
										| 'lpaCostsCorrespondence'
										| 'lpaCostsDecisionLetter'
										| 'lpaCostsWithdrawal'
										| 'lpaEnforcementNotice'
										| 'lpaEnforcementNoticePlan'
										| 'lpaEnforcementNoticeWithdrawal'
										| 'lpaFinalComment'
										| 'lpaProofOfEvidence'
										| 'lpaQuestionnaire'
										| 'lpaStatement'
										| 'lpaWitnessesEvidence'
										| 'mainPartyCorrespondence'
										| 'newPlansDrawings'
										| 'noticeWithdrawal'
										| 'originalApplicationForm'
										| 'otherNewDocuments'
										| 'otherPartyRepresentations'
										| 'otherRelevantMatters'
										| 'otherRelevantPolicies'
										| 'ownershipCertificate'
										| 'planShowingExtentOfOrder'
										| 'planningContraventionNotice'
										| 'planningObligation'
										| 'planningOfficerReport'
										| 'planningPermission'
										| 'plansDrawings'
										| 'plansDrawingsLPA'
										| 'priorCorrespondenceWithPINS'
										| 'relatedApplications'
										| 'rule6ProofOfEvidence'
										| 'rule6Statement'
										| 'rule6WitnessesEvidence'
										| 'statementCommonGround'
										| 'stopNotice'
										| 'supplementaryPlanning'
										| 'treePreservationPlan'
										| 'uncategorised'
										| 'whoNotified'
										| 'whoNotifiedLetterToNeighbours'
										| 'whoNotifiedPressAdvert'
										| 'whoNotifiedSiteNotice';
									stage?:
										| 'appeal-decision'
										| 'appellant-case'
										| 'cancellation'
										| 'costs'
										| 'evidence'
										| 'final-comments'
										| 'internal'
										| 'lpa-questionnaire'
										| 'statements'
										| 'third-party-comments'
										| 'witnesses';
									documentURI: string;
									isLateEntry?: boolean;
									isDeleted?: boolean;
									versionAudit?:
										| {
												/** @format date-time */
												loggedAt: string;
												/** @format uuid */
												user: string;
												action: string;
												details: string;
										  }[]
										| null;
							  }[]
							| null;
				  }[]
				| null;
		};
		whoNotifiedLetterToNeighbours?: {
			caseId: number;
			folderId: number;
			path: string;
			documents:
				| {
						/** @format uuid */
						id: string;
						caseId?: number;
						folderId?: number;
						name: string;
						/** @format date-time */
						createdAt?: string;
						latestDocumentVersion?: {
							/** @format uuid */
							id: string;
							version: number;
							fileName?: string;
							originalFileName?: string;
							size?: number;
							mime?: string;
							/** @format date-time */
							createdAt?: string;
							/** @format date-time */
							dateReceived?: string;
							redactionStatus: 'no_redaction_required' | 'not_redacted' | 'redacted';
							virusCheckStatus: 'affected' | 'not_scanned' | 'scanned';
							documentType?:
								| 'additionalDocumentsLPA'
								| 'appealNotification'
								| 'appellantCase'
								| 'appellantCaseCorrespondence'
								| 'appellantCaseWithdrawalLetter'
								| 'appellantCostsApplication'
								| 'appellantCostsCorrespondence'
								| 'appellantCostsDecisionLetter'
								| 'appellantCostsWithdrawal'
								| 'appellantFinalComment'
								| 'appellantProofOfEvidence'
								| 'appellantStatement'
								| 'appellantWitnessesEvidence'
								| 'applicationDecisionLetter'
								| 'article4Direction'
								| 'caseDecisionLetter'
								| 'changedDescription'
								| 'communityInfrastructureLevy'
								| 'conservationDocuments'
								| 'conservationMap'
								| 'consultationResponses'
								| 'crossTeamCorrespondence'
								| 'definitiveMapAndStatementExtract'
								| 'definitiveMapStatement'
								| 'delegatedReport'
								| 'designAccessStatement'
								| 'designAccessStatementLPA'
								| 'developmentPlanPolicies'
								| 'discontinuanceNotice'
								| 'eiaEnvironmentalStatement'
								| 'eiaEnvironmentalStatementAppellant'
								| 'eiaScopingOpinion'
								| 'eiaScreeningDirection'
								| 'eiaScreeningOpinion'
								| 'emergingPlan'
								| 'enforcementList'
								| 'enforcementNotice'
								| 'enforcementNoticePlan'
								| 'environmentalAssessment'
								| 'generalSupporting'
								| 'groundAFeeReceipt'
								| 'groundASupporting'
								| 'groundBSupporting'
								| 'groundCSupporting'
								| 'groundDSupporting'
								| 'groundESupporting'
								| 'groundFSupporting'
								| 'groundGSupporting'
								| 'groundHSupporting'
								| 'groundISupporting'
								| 'groundJSupporting'
								| 'groundKSupporting'
								| 'hearingProcess'
								| 'historicEnglandConsultation'
								| 'inquiryCore'
								| 'inquiryPostEvent'
								| 'inspectorCorrespondence'
								| 'interestedPartyComment'
								| 'localDevelopmentOrder'
								| 'lpaCaseCorrespondence'
								| 'lpaCostsApplication'
								| 'lpaCostsCorrespondence'
								| 'lpaCostsDecisionLetter'
								| 'lpaCostsWithdrawal'
								| 'lpaEnforcementNotice'
								| 'lpaEnforcementNoticePlan'
								| 'lpaEnforcementNoticeWithdrawal'
								| 'lpaFinalComment'
								| 'lpaProofOfEvidence'
								| 'lpaQuestionnaire'
								| 'lpaStatement'
								| 'lpaWitnessesEvidence'
								| 'mainPartyCorrespondence'
								| 'newPlansDrawings'
								| 'noticeWithdrawal'
								| 'originalApplicationForm'
								| 'otherNewDocuments'
								| 'otherPartyRepresentations'
								| 'otherRelevantMatters'
								| 'otherRelevantPolicies'
								| 'ownershipCertificate'
								| 'planShowingExtentOfOrder'
								| 'planningContraventionNotice'
								| 'planningObligation'
								| 'planningOfficerReport'
								| 'planningPermission'
								| 'plansDrawings'
								| 'plansDrawingsLPA'
								| 'priorCorrespondenceWithPINS'
								| 'relatedApplications'
								| 'rule6ProofOfEvidence'
								| 'rule6Statement'
								| 'rule6WitnessesEvidence'
								| 'statementCommonGround'
								| 'stopNotice'
								| 'supplementaryPlanning'
								| 'treePreservationPlan'
								| 'uncategorised'
								| 'whoNotified'
								| 'whoNotifiedLetterToNeighbours'
								| 'whoNotifiedPressAdvert'
								| 'whoNotifiedSiteNotice';
							stage?:
								| 'appeal-decision'
								| 'appellant-case'
								| 'cancellation'
								| 'costs'
								| 'evidence'
								| 'final-comments'
								| 'internal'
								| 'lpa-questionnaire'
								| 'statements'
								| 'third-party-comments'
								| 'witnesses';
							documentURI: string;
							isLateEntry?: boolean;
							isDeleted?: boolean;
							versionAudit?:
								| {
										/** @format date-time */
										loggedAt: string;
										/** @format uuid */
										user: string;
										action: string;
										details: string;
								  }[]
								| null;
						} | null;
						allVersions?:
							| {
									/** @format uuid */
									id: string;
									version: number;
									fileName?: string;
									originalFileName?: string;
									size?: number;
									mime?: string;
									/** @format date-time */
									createdAt?: string;
									/** @format date-time */
									dateReceived?: string;
									redactionStatus: 'no_redaction_required' | 'not_redacted' | 'redacted';
									virusCheckStatus: 'affected' | 'not_scanned' | 'scanned';
									documentType?:
										| 'additionalDocumentsLPA'
										| 'appealNotification'
										| 'appellantCase'
										| 'appellantCaseCorrespondence'
										| 'appellantCaseWithdrawalLetter'
										| 'appellantCostsApplication'
										| 'appellantCostsCorrespondence'
										| 'appellantCostsDecisionLetter'
										| 'appellantCostsWithdrawal'
										| 'appellantFinalComment'
										| 'appellantProofOfEvidence'
										| 'appellantStatement'
										| 'appellantWitnessesEvidence'
										| 'applicationDecisionLetter'
										| 'article4Direction'
										| 'caseDecisionLetter'
										| 'changedDescription'
										| 'communityInfrastructureLevy'
										| 'conservationDocuments'
										| 'conservationMap'
										| 'consultationResponses'
										| 'crossTeamCorrespondence'
										| 'definitiveMapAndStatementExtract'
										| 'definitiveMapStatement'
										| 'delegatedReport'
										| 'designAccessStatement'
										| 'designAccessStatementLPA'
										| 'developmentPlanPolicies'
										| 'discontinuanceNotice'
										| 'eiaEnvironmentalStatement'
										| 'eiaEnvironmentalStatementAppellant'
										| 'eiaScopingOpinion'
										| 'eiaScreeningDirection'
										| 'eiaScreeningOpinion'
										| 'emergingPlan'
										| 'enforcementList'
										| 'enforcementNotice'
										| 'enforcementNoticePlan'
										| 'environmentalAssessment'
										| 'generalSupporting'
										| 'groundAFeeReceipt'
										| 'groundASupporting'
										| 'groundBSupporting'
										| 'groundCSupporting'
										| 'groundDSupporting'
										| 'groundESupporting'
										| 'groundFSupporting'
										| 'groundGSupporting'
										| 'groundHSupporting'
										| 'groundISupporting'
										| 'groundJSupporting'
										| 'groundKSupporting'
										| 'hearingProcess'
										| 'historicEnglandConsultation'
										| 'inquiryCore'
										| 'inquiryPostEvent'
										| 'inspectorCorrespondence'
										| 'interestedPartyComment'
										| 'localDevelopmentOrder'
										| 'lpaCaseCorrespondence'
										| 'lpaCostsApplication'
										| 'lpaCostsCorrespondence'
										| 'lpaCostsDecisionLetter'
										| 'lpaCostsWithdrawal'
										| 'lpaEnforcementNotice'
										| 'lpaEnforcementNoticePlan'
										| 'lpaEnforcementNoticeWithdrawal'
										| 'lpaFinalComment'
										| 'lpaProofOfEvidence'
										| 'lpaQuestionnaire'
										| 'lpaStatement'
										| 'lpaWitnessesEvidence'
										| 'mainPartyCorrespondence'
										| 'newPlansDrawings'
										| 'noticeWithdrawal'
										| 'originalApplicationForm'
										| 'otherNewDocuments'
										| 'otherPartyRepresentations'
										| 'otherRelevantMatters'
										| 'otherRelevantPolicies'
										| 'ownershipCertificate'
										| 'planShowingExtentOfOrder'
										| 'planningContraventionNotice'
										| 'planningObligation'
										| 'planningOfficerReport'
										| 'planningPermission'
										| 'plansDrawings'
										| 'plansDrawingsLPA'
										| 'priorCorrespondenceWithPINS'
										| 'relatedApplications'
										| 'rule6ProofOfEvidence'
										| 'rule6Statement'
										| 'rule6WitnessesEvidence'
										| 'statementCommonGround'
										| 'stopNotice'
										| 'supplementaryPlanning'
										| 'treePreservationPlan'
										| 'uncategorised'
										| 'whoNotified'
										| 'whoNotifiedLetterToNeighbours'
										| 'whoNotifiedPressAdvert'
										| 'whoNotifiedSiteNotice';
									stage?:
										| 'appeal-decision'
										| 'appellant-case'
										| 'cancellation'
										| 'costs'
										| 'evidence'
										| 'final-comments'
										| 'internal'
										| 'lpa-questionnaire'
										| 'statements'
										| 'third-party-comments'
										| 'witnesses';
									documentURI: string;
									isLateEntry?: boolean;
									isDeleted?: boolean;
									versionAudit?:
										| {
												/** @format date-time */
												loggedAt: string;
												/** @format uuid */
												user: string;
												action: string;
												details: string;
										  }[]
										| null;
							  }[]
							| null;
				  }[]
				| null;
		};
		whoNotifiedPressAdvert?: {
			caseId: number;
			folderId: number;
			path: string;
			documents:
				| {
						/** @format uuid */
						id: string;
						caseId?: number;
						folderId?: number;
						name: string;
						/** @format date-time */
						createdAt?: string;
						latestDocumentVersion?: {
							/** @format uuid */
							id: string;
							version: number;
							fileName?: string;
							originalFileName?: string;
							size?: number;
							mime?: string;
							/** @format date-time */
							createdAt?: string;
							/** @format date-time */
							dateReceived?: string;
							redactionStatus: 'no_redaction_required' | 'not_redacted' | 'redacted';
							virusCheckStatus: 'affected' | 'not_scanned' | 'scanned';
							documentType?:
								| 'additionalDocumentsLPA'
								| 'appealNotification'
								| 'appellantCase'
								| 'appellantCaseCorrespondence'
								| 'appellantCaseWithdrawalLetter'
								| 'appellantCostsApplication'
								| 'appellantCostsCorrespondence'
								| 'appellantCostsDecisionLetter'
								| 'appellantCostsWithdrawal'
								| 'appellantFinalComment'
								| 'appellantProofOfEvidence'
								| 'appellantStatement'
								| 'appellantWitnessesEvidence'
								| 'applicationDecisionLetter'
								| 'article4Direction'
								| 'caseDecisionLetter'
								| 'changedDescription'
								| 'communityInfrastructureLevy'
								| 'conservationDocuments'
								| 'conservationMap'
								| 'consultationResponses'
								| 'crossTeamCorrespondence'
								| 'definitiveMapAndStatementExtract'
								| 'definitiveMapStatement'
								| 'delegatedReport'
								| 'designAccessStatement'
								| 'designAccessStatementLPA'
								| 'developmentPlanPolicies'
								| 'discontinuanceNotice'
								| 'eiaEnvironmentalStatement'
								| 'eiaEnvironmentalStatementAppellant'
								| 'eiaScopingOpinion'
								| 'eiaScreeningDirection'
								| 'eiaScreeningOpinion'
								| 'emergingPlan'
								| 'enforcementList'
								| 'enforcementNotice'
								| 'enforcementNoticePlan'
								| 'environmentalAssessment'
								| 'generalSupporting'
								| 'groundAFeeReceipt'
								| 'groundASupporting'
								| 'groundBSupporting'
								| 'groundCSupporting'
								| 'groundDSupporting'
								| 'groundESupporting'
								| 'groundFSupporting'
								| 'groundGSupporting'
								| 'groundHSupporting'
								| 'groundISupporting'
								| 'groundJSupporting'
								| 'groundKSupporting'
								| 'hearingProcess'
								| 'historicEnglandConsultation'
								| 'inquiryCore'
								| 'inquiryPostEvent'
								| 'inspectorCorrespondence'
								| 'interestedPartyComment'
								| 'localDevelopmentOrder'
								| 'lpaCaseCorrespondence'
								| 'lpaCostsApplication'
								| 'lpaCostsCorrespondence'
								| 'lpaCostsDecisionLetter'
								| 'lpaCostsWithdrawal'
								| 'lpaEnforcementNotice'
								| 'lpaEnforcementNoticePlan'
								| 'lpaEnforcementNoticeWithdrawal'
								| 'lpaFinalComment'
								| 'lpaProofOfEvidence'
								| 'lpaQuestionnaire'
								| 'lpaStatement'
								| 'lpaWitnessesEvidence'
								| 'mainPartyCorrespondence'
								| 'newPlansDrawings'
								| 'noticeWithdrawal'
								| 'originalApplicationForm'
								| 'otherNewDocuments'
								| 'otherPartyRepresentations'
								| 'otherRelevantMatters'
								| 'otherRelevantPolicies'
								| 'ownershipCertificate'
								| 'planShowingExtentOfOrder'
								| 'planningContraventionNotice'
								| 'planningObligation'
								| 'planningOfficerReport'
								| 'planningPermission'
								| 'plansDrawings'
								| 'plansDrawingsLPA'
								| 'priorCorrespondenceWithPINS'
								| 'relatedApplications'
								| 'rule6ProofOfEvidence'
								| 'rule6Statement'
								| 'rule6WitnessesEvidence'
								| 'statementCommonGround'
								| 'stopNotice'
								| 'supplementaryPlanning'
								| 'treePreservationPlan'
								| 'uncategorised'
								| 'whoNotified'
								| 'whoNotifiedLetterToNeighbours'
								| 'whoNotifiedPressAdvert'
								| 'whoNotifiedSiteNotice';
							stage?:
								| 'appeal-decision'
								| 'appellant-case'
								| 'cancellation'
								| 'costs'
								| 'evidence'
								| 'final-comments'
								| 'internal'
								| 'lpa-questionnaire'
								| 'statements'
								| 'third-party-comments'
								| 'witnesses';
							documentURI: string;
							isLateEntry?: boolean;
							isDeleted?: boolean;
							versionAudit?:
								| {
										/** @format date-time */
										loggedAt: string;
										/** @format uuid */
										user: string;
										action: string;
										details: string;
								  }[]
								| null;
						} | null;
						allVersions?:
							| {
									/** @format uuid */
									id: string;
									version: number;
									fileName?: string;
									originalFileName?: string;
									size?: number;
									mime?: string;
									/** @format date-time */
									createdAt?: string;
									/** @format date-time */
									dateReceived?: string;
									redactionStatus: 'no_redaction_required' | 'not_redacted' | 'redacted';
									virusCheckStatus: 'affected' | 'not_scanned' | 'scanned';
									documentType?:
										| 'additionalDocumentsLPA'
										| 'appealNotification'
										| 'appellantCase'
										| 'appellantCaseCorrespondence'
										| 'appellantCaseWithdrawalLetter'
										| 'appellantCostsApplication'
										| 'appellantCostsCorrespondence'
										| 'appellantCostsDecisionLetter'
										| 'appellantCostsWithdrawal'
										| 'appellantFinalComment'
										| 'appellantProofOfEvidence'
										| 'appellantStatement'
										| 'appellantWitnessesEvidence'
										| 'applicationDecisionLetter'
										| 'article4Direction'
										| 'caseDecisionLetter'
										| 'changedDescription'
										| 'communityInfrastructureLevy'
										| 'conservationDocuments'
										| 'conservationMap'
										| 'consultationResponses'
										| 'crossTeamCorrespondence'
										| 'definitiveMapAndStatementExtract'
										| 'definitiveMapStatement'
										| 'delegatedReport'
										| 'designAccessStatement'
										| 'designAccessStatementLPA'
										| 'developmentPlanPolicies'
										| 'discontinuanceNotice'
										| 'eiaEnvironmentalStatement'
										| 'eiaEnvironmentalStatementAppellant'
										| 'eiaScopingOpinion'
										| 'eiaScreeningDirection'
										| 'eiaScreeningOpinion'
										| 'emergingPlan'
										| 'enforcementList'
										| 'enforcementNotice'
										| 'enforcementNoticePlan'
										| 'environmentalAssessment'
										| 'generalSupporting'
										| 'groundAFeeReceipt'
										| 'groundASupporting'
										| 'groundBSupporting'
										| 'groundCSupporting'
										| 'groundDSupporting'
										| 'groundESupporting'
										| 'groundFSupporting'
										| 'groundGSupporting'
										| 'groundHSupporting'
										| 'groundISupporting'
										| 'groundJSupporting'
										| 'groundKSupporting'
										| 'hearingProcess'
										| 'historicEnglandConsultation'
										| 'inquiryCore'
										| 'inquiryPostEvent'
										| 'inspectorCorrespondence'
										| 'interestedPartyComment'
										| 'localDevelopmentOrder'
										| 'lpaCaseCorrespondence'
										| 'lpaCostsApplication'
										| 'lpaCostsCorrespondence'
										| 'lpaCostsDecisionLetter'
										| 'lpaCostsWithdrawal'
										| 'lpaEnforcementNotice'
										| 'lpaEnforcementNoticePlan'
										| 'lpaEnforcementNoticeWithdrawal'
										| 'lpaFinalComment'
										| 'lpaProofOfEvidence'
										| 'lpaQuestionnaire'
										| 'lpaStatement'
										| 'lpaWitnessesEvidence'
										| 'mainPartyCorrespondence'
										| 'newPlansDrawings'
										| 'noticeWithdrawal'
										| 'originalApplicationForm'
										| 'otherNewDocuments'
										| 'otherPartyRepresentations'
										| 'otherRelevantMatters'
										| 'otherRelevantPolicies'
										| 'ownershipCertificate'
										| 'planShowingExtentOfOrder'
										| 'planningContraventionNotice'
										| 'planningObligation'
										| 'planningOfficerReport'
										| 'planningPermission'
										| 'plansDrawings'
										| 'plansDrawingsLPA'
										| 'priorCorrespondenceWithPINS'
										| 'relatedApplications'
										| 'rule6ProofOfEvidence'
										| 'rule6Statement'
										| 'rule6WitnessesEvidence'
										| 'statementCommonGround'
										| 'stopNotice'
										| 'supplementaryPlanning'
										| 'treePreservationPlan'
										| 'uncategorised'
										| 'whoNotified'
										| 'whoNotifiedLetterToNeighbours'
										| 'whoNotifiedPressAdvert'
										| 'whoNotifiedSiteNotice';
									stage?:
										| 'appeal-decision'
										| 'appellant-case'
										| 'cancellation'
										| 'costs'
										| 'evidence'
										| 'final-comments'
										| 'internal'
										| 'lpa-questionnaire'
										| 'statements'
										| 'third-party-comments'
										| 'witnesses';
									documentURI: string;
									isLateEntry?: boolean;
									isDeleted?: boolean;
									versionAudit?:
										| {
												/** @format date-time */
												loggedAt: string;
												/** @format uuid */
												user: string;
												action: string;
												details: string;
										  }[]
										| null;
							  }[]
							| null;
				  }[]
				| null;
		};
		conservationMap?: {
			caseId: number;
			folderId: number;
			path: string;
			documents:
				| {
						/** @format uuid */
						id: string;
						caseId?: number;
						folderId?: number;
						name: string;
						/** @format date-time */
						createdAt?: string;
						latestDocumentVersion?: {
							/** @format uuid */
							id: string;
							version: number;
							fileName?: string;
							originalFileName?: string;
							size?: number;
							mime?: string;
							/** @format date-time */
							createdAt?: string;
							/** @format date-time */
							dateReceived?: string;
							redactionStatus: 'no_redaction_required' | 'not_redacted' | 'redacted';
							virusCheckStatus: 'affected' | 'not_scanned' | 'scanned';
							documentType?:
								| 'additionalDocumentsLPA'
								| 'appealNotification'
								| 'appellantCase'
								| 'appellantCaseCorrespondence'
								| 'appellantCaseWithdrawalLetter'
								| 'appellantCostsApplication'
								| 'appellantCostsCorrespondence'
								| 'appellantCostsDecisionLetter'
								| 'appellantCostsWithdrawal'
								| 'appellantFinalComment'
								| 'appellantProofOfEvidence'
								| 'appellantStatement'
								| 'appellantWitnessesEvidence'
								| 'applicationDecisionLetter'
								| 'article4Direction'
								| 'caseDecisionLetter'
								| 'changedDescription'
								| 'communityInfrastructureLevy'
								| 'conservationDocuments'
								| 'conservationMap'
								| 'consultationResponses'
								| 'crossTeamCorrespondence'
								| 'definitiveMapAndStatementExtract'
								| 'definitiveMapStatement'
								| 'delegatedReport'
								| 'designAccessStatement'
								| 'designAccessStatementLPA'
								| 'developmentPlanPolicies'
								| 'discontinuanceNotice'
								| 'eiaEnvironmentalStatement'
								| 'eiaEnvironmentalStatementAppellant'
								| 'eiaScopingOpinion'
								| 'eiaScreeningDirection'
								| 'eiaScreeningOpinion'
								| 'emergingPlan'
								| 'enforcementList'
								| 'enforcementNotice'
								| 'enforcementNoticePlan'
								| 'environmentalAssessment'
								| 'generalSupporting'
								| 'groundAFeeReceipt'
								| 'groundASupporting'
								| 'groundBSupporting'
								| 'groundCSupporting'
								| 'groundDSupporting'
								| 'groundESupporting'
								| 'groundFSupporting'
								| 'groundGSupporting'
								| 'groundHSupporting'
								| 'groundISupporting'
								| 'groundJSupporting'
								| 'groundKSupporting'
								| 'hearingProcess'
								| 'historicEnglandConsultation'
								| 'inquiryCore'
								| 'inquiryPostEvent'
								| 'inspectorCorrespondence'
								| 'interestedPartyComment'
								| 'localDevelopmentOrder'
								| 'lpaCaseCorrespondence'
								| 'lpaCostsApplication'
								| 'lpaCostsCorrespondence'
								| 'lpaCostsDecisionLetter'
								| 'lpaCostsWithdrawal'
								| 'lpaEnforcementNotice'
								| 'lpaEnforcementNoticePlan'
								| 'lpaEnforcementNoticeWithdrawal'
								| 'lpaFinalComment'
								| 'lpaProofOfEvidence'
								| 'lpaQuestionnaire'
								| 'lpaStatement'
								| 'lpaWitnessesEvidence'
								| 'mainPartyCorrespondence'
								| 'newPlansDrawings'
								| 'noticeWithdrawal'
								| 'originalApplicationForm'
								| 'otherNewDocuments'
								| 'otherPartyRepresentations'
								| 'otherRelevantMatters'
								| 'otherRelevantPolicies'
								| 'ownershipCertificate'
								| 'planShowingExtentOfOrder'
								| 'planningContraventionNotice'
								| 'planningObligation'
								| 'planningOfficerReport'
								| 'planningPermission'
								| 'plansDrawings'
								| 'plansDrawingsLPA'
								| 'priorCorrespondenceWithPINS'
								| 'relatedApplications'
								| 'rule6ProofOfEvidence'
								| 'rule6Statement'
								| 'rule6WitnessesEvidence'
								| 'statementCommonGround'
								| 'stopNotice'
								| 'supplementaryPlanning'
								| 'treePreservationPlan'
								| 'uncategorised'
								| 'whoNotified'
								| 'whoNotifiedLetterToNeighbours'
								| 'whoNotifiedPressAdvert'
								| 'whoNotifiedSiteNotice';
							stage?:
								| 'appeal-decision'
								| 'appellant-case'
								| 'cancellation'
								| 'costs'
								| 'evidence'
								| 'final-comments'
								| 'internal'
								| 'lpa-questionnaire'
								| 'statements'
								| 'third-party-comments'
								| 'witnesses';
							documentURI: string;
							isLateEntry?: boolean;
							isDeleted?: boolean;
							versionAudit?:
								| {
										/** @format date-time */
										loggedAt: string;
										/** @format uuid */
										user: string;
										action: string;
										details: string;
								  }[]
								| null;
						} | null;
						allVersions?:
							| {
									/** @format uuid */
									id: string;
									version: number;
									fileName?: string;
									originalFileName?: string;
									size?: number;
									mime?: string;
									/** @format date-time */
									createdAt?: string;
									/** @format date-time */
									dateReceived?: string;
									redactionStatus: 'no_redaction_required' | 'not_redacted' | 'redacted';
									virusCheckStatus: 'affected' | 'not_scanned' | 'scanned';
									documentType?:
										| 'additionalDocumentsLPA'
										| 'appealNotification'
										| 'appellantCase'
										| 'appellantCaseCorrespondence'
										| 'appellantCaseWithdrawalLetter'
										| 'appellantCostsApplication'
										| 'appellantCostsCorrespondence'
										| 'appellantCostsDecisionLetter'
										| 'appellantCostsWithdrawal'
										| 'appellantFinalComment'
										| 'appellantProofOfEvidence'
										| 'appellantStatement'
										| 'appellantWitnessesEvidence'
										| 'applicationDecisionLetter'
										| 'article4Direction'
										| 'caseDecisionLetter'
										| 'changedDescription'
										| 'communityInfrastructureLevy'
										| 'conservationDocuments'
										| 'conservationMap'
										| 'consultationResponses'
										| 'crossTeamCorrespondence'
										| 'definitiveMapAndStatementExtract'
										| 'definitiveMapStatement'
										| 'delegatedReport'
										| 'designAccessStatement'
										| 'designAccessStatementLPA'
										| 'developmentPlanPolicies'
										| 'discontinuanceNotice'
										| 'eiaEnvironmentalStatement'
										| 'eiaEnvironmentalStatementAppellant'
										| 'eiaScopingOpinion'
										| 'eiaScreeningDirection'
										| 'eiaScreeningOpinion'
										| 'emergingPlan'
										| 'enforcementList'
										| 'enforcementNotice'
										| 'enforcementNoticePlan'
										| 'environmentalAssessment'
										| 'generalSupporting'
										| 'groundAFeeReceipt'
										| 'groundASupporting'
										| 'groundBSupporting'
										| 'groundCSupporting'
										| 'groundDSupporting'
										| 'groundESupporting'
										| 'groundFSupporting'
										| 'groundGSupporting'
										| 'groundHSupporting'
										| 'groundISupporting'
										| 'groundJSupporting'
										| 'groundKSupporting'
										| 'hearingProcess'
										| 'historicEnglandConsultation'
										| 'inquiryCore'
										| 'inquiryPostEvent'
										| 'inspectorCorrespondence'
										| 'interestedPartyComment'
										| 'localDevelopmentOrder'
										| 'lpaCaseCorrespondence'
										| 'lpaCostsApplication'
										| 'lpaCostsCorrespondence'
										| 'lpaCostsDecisionLetter'
										| 'lpaCostsWithdrawal'
										| 'lpaEnforcementNotice'
										| 'lpaEnforcementNoticePlan'
										| 'lpaEnforcementNoticeWithdrawal'
										| 'lpaFinalComment'
										| 'lpaProofOfEvidence'
										| 'lpaQuestionnaire'
										| 'lpaStatement'
										| 'lpaWitnessesEvidence'
										| 'mainPartyCorrespondence'
										| 'newPlansDrawings'
										| 'noticeWithdrawal'
										| 'originalApplicationForm'
										| 'otherNewDocuments'
										| 'otherPartyRepresentations'
										| 'otherRelevantMatters'
										| 'otherRelevantPolicies'
										| 'ownershipCertificate'
										| 'planShowingExtentOfOrder'
										| 'planningContraventionNotice'
										| 'planningObligation'
										| 'planningOfficerReport'
										| 'planningPermission'
										| 'plansDrawings'
										| 'plansDrawingsLPA'
										| 'priorCorrespondenceWithPINS'
										| 'relatedApplications'
										| 'rule6ProofOfEvidence'
										| 'rule6Statement'
										| 'rule6WitnessesEvidence'
										| 'statementCommonGround'
										| 'stopNotice'
										| 'supplementaryPlanning'
										| 'treePreservationPlan'
										| 'uncategorised'
										| 'whoNotified'
										| 'whoNotifiedLetterToNeighbours'
										| 'whoNotifiedPressAdvert'
										| 'whoNotifiedSiteNotice';
									stage?:
										| 'appeal-decision'
										| 'appellant-case'
										| 'cancellation'
										| 'costs'
										| 'evidence'
										| 'final-comments'
										| 'internal'
										| 'lpa-questionnaire'
										| 'statements'
										| 'third-party-comments'
										| 'witnesses';
									documentURI: string;
									isLateEntry?: boolean;
									isDeleted?: boolean;
									versionAudit?:
										| {
												/** @format date-time */
												loggedAt: string;
												/** @format uuid */
												user: string;
												action: string;
												details: string;
										  }[]
										| null;
							  }[]
							| null;
				  }[]
				| null;
		};
		otherPartyRepresentations?: {
			caseId: number;
			folderId: number;
			path: string;
			documents:
				| {
						/** @format uuid */
						id: string;
						caseId?: number;
						folderId?: number;
						name: string;
						/** @format date-time */
						createdAt?: string;
						latestDocumentVersion?: {
							/** @format uuid */
							id: string;
							version: number;
							fileName?: string;
							originalFileName?: string;
							size?: number;
							mime?: string;
							/** @format date-time */
							createdAt?: string;
							/** @format date-time */
							dateReceived?: string;
							redactionStatus: 'no_redaction_required' | 'not_redacted' | 'redacted';
							virusCheckStatus: 'affected' | 'not_scanned' | 'scanned';
							documentType?:
								| 'additionalDocumentsLPA'
								| 'appealNotification'
								| 'appellantCase'
								| 'appellantCaseCorrespondence'
								| 'appellantCaseWithdrawalLetter'
								| 'appellantCostsApplication'
								| 'appellantCostsCorrespondence'
								| 'appellantCostsDecisionLetter'
								| 'appellantCostsWithdrawal'
								| 'appellantFinalComment'
								| 'appellantProofOfEvidence'
								| 'appellantStatement'
								| 'appellantWitnessesEvidence'
								| 'applicationDecisionLetter'
								| 'article4Direction'
								| 'caseDecisionLetter'
								| 'changedDescription'
								| 'communityInfrastructureLevy'
								| 'conservationDocuments'
								| 'conservationMap'
								| 'consultationResponses'
								| 'crossTeamCorrespondence'
								| 'definitiveMapAndStatementExtract'
								| 'definitiveMapStatement'
								| 'delegatedReport'
								| 'designAccessStatement'
								| 'designAccessStatementLPA'
								| 'developmentPlanPolicies'
								| 'discontinuanceNotice'
								| 'eiaEnvironmentalStatement'
								| 'eiaEnvironmentalStatementAppellant'
								| 'eiaScopingOpinion'
								| 'eiaScreeningDirection'
								| 'eiaScreeningOpinion'
								| 'emergingPlan'
								| 'enforcementList'
								| 'enforcementNotice'
								| 'enforcementNoticePlan'
								| 'environmentalAssessment'
								| 'generalSupporting'
								| 'groundAFeeReceipt'
								| 'groundASupporting'
								| 'groundBSupporting'
								| 'groundCSupporting'
								| 'groundDSupporting'
								| 'groundESupporting'
								| 'groundFSupporting'
								| 'groundGSupporting'
								| 'groundHSupporting'
								| 'groundISupporting'
								| 'groundJSupporting'
								| 'groundKSupporting'
								| 'hearingProcess'
								| 'historicEnglandConsultation'
								| 'inquiryCore'
								| 'inquiryPostEvent'
								| 'inspectorCorrespondence'
								| 'interestedPartyComment'
								| 'localDevelopmentOrder'
								| 'lpaCaseCorrespondence'
								| 'lpaCostsApplication'
								| 'lpaCostsCorrespondence'
								| 'lpaCostsDecisionLetter'
								| 'lpaCostsWithdrawal'
								| 'lpaEnforcementNotice'
								| 'lpaEnforcementNoticePlan'
								| 'lpaEnforcementNoticeWithdrawal'
								| 'lpaFinalComment'
								| 'lpaProofOfEvidence'
								| 'lpaQuestionnaire'
								| 'lpaStatement'
								| 'lpaWitnessesEvidence'
								| 'mainPartyCorrespondence'
								| 'newPlansDrawings'
								| 'noticeWithdrawal'
								| 'originalApplicationForm'
								| 'otherNewDocuments'
								| 'otherPartyRepresentations'
								| 'otherRelevantMatters'
								| 'otherRelevantPolicies'
								| 'ownershipCertificate'
								| 'planShowingExtentOfOrder'
								| 'planningContraventionNotice'
								| 'planningObligation'
								| 'planningOfficerReport'
								| 'planningPermission'
								| 'plansDrawings'
								| 'plansDrawingsLPA'
								| 'priorCorrespondenceWithPINS'
								| 'relatedApplications'
								| 'rule6ProofOfEvidence'
								| 'rule6Statement'
								| 'rule6WitnessesEvidence'
								| 'statementCommonGround'
								| 'stopNotice'
								| 'supplementaryPlanning'
								| 'treePreservationPlan'
								| 'uncategorised'
								| 'whoNotified'
								| 'whoNotifiedLetterToNeighbours'
								| 'whoNotifiedPressAdvert'
								| 'whoNotifiedSiteNotice';
							stage?:
								| 'appeal-decision'
								| 'appellant-case'
								| 'cancellation'
								| 'costs'
								| 'evidence'
								| 'final-comments'
								| 'internal'
								| 'lpa-questionnaire'
								| 'statements'
								| 'third-party-comments'
								| 'witnesses';
							documentURI: string;
							isLateEntry?: boolean;
							isDeleted?: boolean;
							versionAudit?:
								| {
										/** @format date-time */
										loggedAt: string;
										/** @format uuid */
										user: string;
										action: string;
										details: string;
								  }[]
								| null;
						} | null;
						allVersions?:
							| {
									/** @format uuid */
									id: string;
									version: number;
									fileName?: string;
									originalFileName?: string;
									size?: number;
									mime?: string;
									/** @format date-time */
									createdAt?: string;
									/** @format date-time */
									dateReceived?: string;
									redactionStatus: 'no_redaction_required' | 'not_redacted' | 'redacted';
									virusCheckStatus: 'affected' | 'not_scanned' | 'scanned';
									documentType?:
										| 'additionalDocumentsLPA'
										| 'appealNotification'
										| 'appellantCase'
										| 'appellantCaseCorrespondence'
										| 'appellantCaseWithdrawalLetter'
										| 'appellantCostsApplication'
										| 'appellantCostsCorrespondence'
										| 'appellantCostsDecisionLetter'
										| 'appellantCostsWithdrawal'
										| 'appellantFinalComment'
										| 'appellantProofOfEvidence'
										| 'appellantStatement'
										| 'appellantWitnessesEvidence'
										| 'applicationDecisionLetter'
										| 'article4Direction'
										| 'caseDecisionLetter'
										| 'changedDescription'
										| 'communityInfrastructureLevy'
										| 'conservationDocuments'
										| 'conservationMap'
										| 'consultationResponses'
										| 'crossTeamCorrespondence'
										| 'definitiveMapAndStatementExtract'
										| 'definitiveMapStatement'
										| 'delegatedReport'
										| 'designAccessStatement'
										| 'designAccessStatementLPA'
										| 'developmentPlanPolicies'
										| 'discontinuanceNotice'
										| 'eiaEnvironmentalStatement'
										| 'eiaEnvironmentalStatementAppellant'
										| 'eiaScopingOpinion'
										| 'eiaScreeningDirection'
										| 'eiaScreeningOpinion'
										| 'emergingPlan'
										| 'enforcementList'
										| 'enforcementNotice'
										| 'enforcementNoticePlan'
										| 'environmentalAssessment'
										| 'generalSupporting'
										| 'groundAFeeReceipt'
										| 'groundASupporting'
										| 'groundBSupporting'
										| 'groundCSupporting'
										| 'groundDSupporting'
										| 'groundESupporting'
										| 'groundFSupporting'
										| 'groundGSupporting'
										| 'groundHSupporting'
										| 'groundISupporting'
										| 'groundJSupporting'
										| 'groundKSupporting'
										| 'hearingProcess'
										| 'historicEnglandConsultation'
										| 'inquiryCore'
										| 'inquiryPostEvent'
										| 'inspectorCorrespondence'
										| 'interestedPartyComment'
										| 'localDevelopmentOrder'
										| 'lpaCaseCorrespondence'
										| 'lpaCostsApplication'
										| 'lpaCostsCorrespondence'
										| 'lpaCostsDecisionLetter'
										| 'lpaCostsWithdrawal'
										| 'lpaEnforcementNotice'
										| 'lpaEnforcementNoticePlan'
										| 'lpaEnforcementNoticeWithdrawal'
										| 'lpaFinalComment'
										| 'lpaProofOfEvidence'
										| 'lpaQuestionnaire'
										| 'lpaStatement'
										| 'lpaWitnessesEvidence'
										| 'mainPartyCorrespondence'
										| 'newPlansDrawings'
										| 'noticeWithdrawal'
										| 'originalApplicationForm'
										| 'otherNewDocuments'
										| 'otherPartyRepresentations'
										| 'otherRelevantMatters'
										| 'otherRelevantPolicies'
										| 'ownershipCertificate'
										| 'planShowingExtentOfOrder'
										| 'planningContraventionNotice'
										| 'planningObligation'
										| 'planningOfficerReport'
										| 'planningPermission'
										| 'plansDrawings'
										| 'plansDrawingsLPA'
										| 'priorCorrespondenceWithPINS'
										| 'relatedApplications'
										| 'rule6ProofOfEvidence'
										| 'rule6Statement'
										| 'rule6WitnessesEvidence'
										| 'statementCommonGround'
										| 'stopNotice'
										| 'supplementaryPlanning'
										| 'treePreservationPlan'
										| 'uncategorised'
										| 'whoNotified'
										| 'whoNotifiedLetterToNeighbours'
										| 'whoNotifiedPressAdvert'
										| 'whoNotifiedSiteNotice';
									stage?:
										| 'appeal-decision'
										| 'appellant-case'
										| 'cancellation'
										| 'costs'
										| 'evidence'
										| 'final-comments'
										| 'internal'
										| 'lpa-questionnaire'
										| 'statements'
										| 'third-party-comments'
										| 'witnesses';
									documentURI: string;
									isLateEntry?: boolean;
									isDeleted?: boolean;
									versionAudit?:
										| {
												/** @format date-time */
												loggedAt: string;
												/** @format uuid */
												user: string;
												action: string;
												details: string;
										  }[]
										| null;
							  }[]
							| null;
				  }[]
				| null;
		};
		planningOfficerReport?: {
			caseId: number;
			folderId: number;
			path: string;
			documents:
				| {
						/** @format uuid */
						id: string;
						caseId?: number;
						folderId?: number;
						name: string;
						/** @format date-time */
						createdAt?: string;
						latestDocumentVersion?: {
							/** @format uuid */
							id: string;
							version: number;
							fileName?: string;
							originalFileName?: string;
							size?: number;
							mime?: string;
							/** @format date-time */
							createdAt?: string;
							/** @format date-time */
							dateReceived?: string;
							redactionStatus: 'no_redaction_required' | 'not_redacted' | 'redacted';
							virusCheckStatus: 'affected' | 'not_scanned' | 'scanned';
							documentType?:
								| 'additionalDocumentsLPA'
								| 'appealNotification'
								| 'appellantCase'
								| 'appellantCaseCorrespondence'
								| 'appellantCaseWithdrawalLetter'
								| 'appellantCostsApplication'
								| 'appellantCostsCorrespondence'
								| 'appellantCostsDecisionLetter'
								| 'appellantCostsWithdrawal'
								| 'appellantFinalComment'
								| 'appellantProofOfEvidence'
								| 'appellantStatement'
								| 'appellantWitnessesEvidence'
								| 'applicationDecisionLetter'
								| 'article4Direction'
								| 'caseDecisionLetter'
								| 'changedDescription'
								| 'communityInfrastructureLevy'
								| 'conservationDocuments'
								| 'conservationMap'
								| 'consultationResponses'
								| 'crossTeamCorrespondence'
								| 'definitiveMapAndStatementExtract'
								| 'definitiveMapStatement'
								| 'delegatedReport'
								| 'designAccessStatement'
								| 'designAccessStatementLPA'
								| 'developmentPlanPolicies'
								| 'discontinuanceNotice'
								| 'eiaEnvironmentalStatement'
								| 'eiaEnvironmentalStatementAppellant'
								| 'eiaScopingOpinion'
								| 'eiaScreeningDirection'
								| 'eiaScreeningOpinion'
								| 'emergingPlan'
								| 'enforcementList'
								| 'enforcementNotice'
								| 'enforcementNoticePlan'
								| 'environmentalAssessment'
								| 'generalSupporting'
								| 'groundAFeeReceipt'
								| 'groundASupporting'
								| 'groundBSupporting'
								| 'groundCSupporting'
								| 'groundDSupporting'
								| 'groundESupporting'
								| 'groundFSupporting'
								| 'groundGSupporting'
								| 'groundHSupporting'
								| 'groundISupporting'
								| 'groundJSupporting'
								| 'groundKSupporting'
								| 'hearingProcess'
								| 'historicEnglandConsultation'
								| 'inquiryCore'
								| 'inquiryPostEvent'
								| 'inspectorCorrespondence'
								| 'interestedPartyComment'
								| 'localDevelopmentOrder'
								| 'lpaCaseCorrespondence'
								| 'lpaCostsApplication'
								| 'lpaCostsCorrespondence'
								| 'lpaCostsDecisionLetter'
								| 'lpaCostsWithdrawal'
								| 'lpaEnforcementNotice'
								| 'lpaEnforcementNoticePlan'
								| 'lpaEnforcementNoticeWithdrawal'
								| 'lpaFinalComment'
								| 'lpaProofOfEvidence'
								| 'lpaQuestionnaire'
								| 'lpaStatement'
								| 'lpaWitnessesEvidence'
								| 'mainPartyCorrespondence'
								| 'newPlansDrawings'
								| 'noticeWithdrawal'
								| 'originalApplicationForm'
								| 'otherNewDocuments'
								| 'otherPartyRepresentations'
								| 'otherRelevantMatters'
								| 'otherRelevantPolicies'
								| 'ownershipCertificate'
								| 'planShowingExtentOfOrder'
								| 'planningContraventionNotice'
								| 'planningObligation'
								| 'planningOfficerReport'
								| 'planningPermission'
								| 'plansDrawings'
								| 'plansDrawingsLPA'
								| 'priorCorrespondenceWithPINS'
								| 'relatedApplications'
								| 'rule6ProofOfEvidence'
								| 'rule6Statement'
								| 'rule6WitnessesEvidence'
								| 'statementCommonGround'
								| 'stopNotice'
								| 'supplementaryPlanning'
								| 'treePreservationPlan'
								| 'uncategorised'
								| 'whoNotified'
								| 'whoNotifiedLetterToNeighbours'
								| 'whoNotifiedPressAdvert'
								| 'whoNotifiedSiteNotice';
							stage?:
								| 'appeal-decision'
								| 'appellant-case'
								| 'cancellation'
								| 'costs'
								| 'evidence'
								| 'final-comments'
								| 'internal'
								| 'lpa-questionnaire'
								| 'statements'
								| 'third-party-comments'
								| 'witnesses';
							documentURI: string;
							isLateEntry?: boolean;
							isDeleted?: boolean;
							versionAudit?:
								| {
										/** @format date-time */
										loggedAt: string;
										/** @format uuid */
										user: string;
										action: string;
										details: string;
								  }[]
								| null;
						} | null;
						allVersions?:
							| {
									/** @format uuid */
									id: string;
									version: number;
									fileName?: string;
									originalFileName?: string;
									size?: number;
									mime?: string;
									/** @format date-time */
									createdAt?: string;
									/** @format date-time */
									dateReceived?: string;
									redactionStatus: 'no_redaction_required' | 'not_redacted' | 'redacted';
									virusCheckStatus: 'affected' | 'not_scanned' | 'scanned';
									documentType?:
										| 'additionalDocumentsLPA'
										| 'appealNotification'
										| 'appellantCase'
										| 'appellantCaseCorrespondence'
										| 'appellantCaseWithdrawalLetter'
										| 'appellantCostsApplication'
										| 'appellantCostsCorrespondence'
										| 'appellantCostsDecisionLetter'
										| 'appellantCostsWithdrawal'
										| 'appellantFinalComment'
										| 'appellantProofOfEvidence'
										| 'appellantStatement'
										| 'appellantWitnessesEvidence'
										| 'applicationDecisionLetter'
										| 'article4Direction'
										| 'caseDecisionLetter'
										| 'changedDescription'
										| 'communityInfrastructureLevy'
										| 'conservationDocuments'
										| 'conservationMap'
										| 'consultationResponses'
										| 'crossTeamCorrespondence'
										| 'definitiveMapAndStatementExtract'
										| 'definitiveMapStatement'
										| 'delegatedReport'
										| 'designAccessStatement'
										| 'designAccessStatementLPA'
										| 'developmentPlanPolicies'
										| 'discontinuanceNotice'
										| 'eiaEnvironmentalStatement'
										| 'eiaEnvironmentalStatementAppellant'
										| 'eiaScopingOpinion'
										| 'eiaScreeningDirection'
										| 'eiaScreeningOpinion'
										| 'emergingPlan'
										| 'enforcementList'
										| 'enforcementNotice'
										| 'enforcementNoticePlan'
										| 'environmentalAssessment'
										| 'generalSupporting'
										| 'groundAFeeReceipt'
										| 'groundASupporting'
										| 'groundBSupporting'
										| 'groundCSupporting'
										| 'groundDSupporting'
										| 'groundESupporting'
										| 'groundFSupporting'
										| 'groundGSupporting'
										| 'groundHSupporting'
										| 'groundISupporting'
										| 'groundJSupporting'
										| 'groundKSupporting'
										| 'hearingProcess'
										| 'historicEnglandConsultation'
										| 'inquiryCore'
										| 'inquiryPostEvent'
										| 'inspectorCorrespondence'
										| 'interestedPartyComment'
										| 'localDevelopmentOrder'
										| 'lpaCaseCorrespondence'
										| 'lpaCostsApplication'
										| 'lpaCostsCorrespondence'
										| 'lpaCostsDecisionLetter'
										| 'lpaCostsWithdrawal'
										| 'lpaEnforcementNotice'
										| 'lpaEnforcementNoticePlan'
										| 'lpaEnforcementNoticeWithdrawal'
										| 'lpaFinalComment'
										| 'lpaProofOfEvidence'
										| 'lpaQuestionnaire'
										| 'lpaStatement'
										| 'lpaWitnessesEvidence'
										| 'mainPartyCorrespondence'
										| 'newPlansDrawings'
										| 'noticeWithdrawal'
										| 'originalApplicationForm'
										| 'otherNewDocuments'
										| 'otherPartyRepresentations'
										| 'otherRelevantMatters'
										| 'otherRelevantPolicies'
										| 'ownershipCertificate'
										| 'planShowingExtentOfOrder'
										| 'planningContraventionNotice'
										| 'planningObligation'
										| 'planningOfficerReport'
										| 'planningPermission'
										| 'plansDrawings'
										| 'plansDrawingsLPA'
										| 'priorCorrespondenceWithPINS'
										| 'relatedApplications'
										| 'rule6ProofOfEvidence'
										| 'rule6Statement'
										| 'rule6WitnessesEvidence'
										| 'statementCommonGround'
										| 'stopNotice'
										| 'supplementaryPlanning'
										| 'treePreservationPlan'
										| 'uncategorised'
										| 'whoNotified'
										| 'whoNotifiedLetterToNeighbours'
										| 'whoNotifiedPressAdvert'
										| 'whoNotifiedSiteNotice';
									stage?:
										| 'appeal-decision'
										| 'appellant-case'
										| 'cancellation'
										| 'costs'
										| 'evidence'
										| 'final-comments'
										| 'internal'
										| 'lpa-questionnaire'
										| 'statements'
										| 'third-party-comments'
										| 'witnesses';
									documentURI: string;
									isLateEntry?: boolean;
									isDeleted?: boolean;
									versionAudit?:
										| {
												/** @format date-time */
												loggedAt: string;
												/** @format uuid */
												user: string;
												action: string;
												details: string;
										  }[]
										| null;
							  }[]
							| null;
				  }[]
				| null;
		};
		plansDrawings?: {
			caseId: number;
			folderId: number;
			path: string;
			documents:
				| {
						/** @format uuid */
						id: string;
						caseId?: number;
						folderId?: number;
						name: string;
						/** @format date-time */
						createdAt?: string;
						latestDocumentVersion?: {
							/** @format uuid */
							id: string;
							version: number;
							fileName?: string;
							originalFileName?: string;
							size?: number;
							mime?: string;
							/** @format date-time */
							createdAt?: string;
							/** @format date-time */
							dateReceived?: string;
							redactionStatus: 'no_redaction_required' | 'not_redacted' | 'redacted';
							virusCheckStatus: 'affected' | 'not_scanned' | 'scanned';
							documentType?:
								| 'additionalDocumentsLPA'
								| 'appealNotification'
								| 'appellantCase'
								| 'appellantCaseCorrespondence'
								| 'appellantCaseWithdrawalLetter'
								| 'appellantCostsApplication'
								| 'appellantCostsCorrespondence'
								| 'appellantCostsDecisionLetter'
								| 'appellantCostsWithdrawal'
								| 'appellantFinalComment'
								| 'appellantProofOfEvidence'
								| 'appellantStatement'
								| 'appellantWitnessesEvidence'
								| 'applicationDecisionLetter'
								| 'article4Direction'
								| 'caseDecisionLetter'
								| 'changedDescription'
								| 'communityInfrastructureLevy'
								| 'conservationDocuments'
								| 'conservationMap'
								| 'consultationResponses'
								| 'crossTeamCorrespondence'
								| 'definitiveMapAndStatementExtract'
								| 'definitiveMapStatement'
								| 'delegatedReport'
								| 'designAccessStatement'
								| 'designAccessStatementLPA'
								| 'developmentPlanPolicies'
								| 'discontinuanceNotice'
								| 'eiaEnvironmentalStatement'
								| 'eiaEnvironmentalStatementAppellant'
								| 'eiaScopingOpinion'
								| 'eiaScreeningDirection'
								| 'eiaScreeningOpinion'
								| 'emergingPlan'
								| 'enforcementList'
								| 'enforcementNotice'
								| 'enforcementNoticePlan'
								| 'environmentalAssessment'
								| 'generalSupporting'
								| 'groundAFeeReceipt'
								| 'groundASupporting'
								| 'groundBSupporting'
								| 'groundCSupporting'
								| 'groundDSupporting'
								| 'groundESupporting'
								| 'groundFSupporting'
								| 'groundGSupporting'
								| 'groundHSupporting'
								| 'groundISupporting'
								| 'groundJSupporting'
								| 'groundKSupporting'
								| 'hearingProcess'
								| 'historicEnglandConsultation'
								| 'inquiryCore'
								| 'inquiryPostEvent'
								| 'inspectorCorrespondence'
								| 'interestedPartyComment'
								| 'localDevelopmentOrder'
								| 'lpaCaseCorrespondence'
								| 'lpaCostsApplication'
								| 'lpaCostsCorrespondence'
								| 'lpaCostsDecisionLetter'
								| 'lpaCostsWithdrawal'
								| 'lpaEnforcementNotice'
								| 'lpaEnforcementNoticePlan'
								| 'lpaEnforcementNoticeWithdrawal'
								| 'lpaFinalComment'
								| 'lpaProofOfEvidence'
								| 'lpaQuestionnaire'
								| 'lpaStatement'
								| 'lpaWitnessesEvidence'
								| 'mainPartyCorrespondence'
								| 'newPlansDrawings'
								| 'noticeWithdrawal'
								| 'originalApplicationForm'
								| 'otherNewDocuments'
								| 'otherPartyRepresentations'
								| 'otherRelevantMatters'
								| 'otherRelevantPolicies'
								| 'ownershipCertificate'
								| 'planShowingExtentOfOrder'
								| 'planningContraventionNotice'
								| 'planningObligation'
								| 'planningOfficerReport'
								| 'planningPermission'
								| 'plansDrawings'
								| 'plansDrawingsLPA'
								| 'priorCorrespondenceWithPINS'
								| 'relatedApplications'
								| 'rule6ProofOfEvidence'
								| 'rule6Statement'
								| 'rule6WitnessesEvidence'
								| 'statementCommonGround'
								| 'stopNotice'
								| 'supplementaryPlanning'
								| 'treePreservationPlan'
								| 'uncategorised'
								| 'whoNotified'
								| 'whoNotifiedLetterToNeighbours'
								| 'whoNotifiedPressAdvert'
								| 'whoNotifiedSiteNotice';
							stage?:
								| 'appeal-decision'
								| 'appellant-case'
								| 'cancellation'
								| 'costs'
								| 'evidence'
								| 'final-comments'
								| 'internal'
								| 'lpa-questionnaire'
								| 'statements'
								| 'third-party-comments'
								| 'witnesses';
							documentURI: string;
							isLateEntry?: boolean;
							isDeleted?: boolean;
							versionAudit?:
								| {
										/** @format date-time */
										loggedAt: string;
										/** @format uuid */
										user: string;
										action: string;
										details: string;
								  }[]
								| null;
						} | null;
						allVersions?:
							| {
									/** @format uuid */
									id: string;
									version: number;
									fileName?: string;
									originalFileName?: string;
									size?: number;
									mime?: string;
									/** @format date-time */
									createdAt?: string;
									/** @format date-time */
									dateReceived?: string;
									redactionStatus: 'no_redaction_required' | 'not_redacted' | 'redacted';
									virusCheckStatus: 'affected' | 'not_scanned' | 'scanned';
									documentType?:
										| 'additionalDocumentsLPA'
										| 'appealNotification'
										| 'appellantCase'
										| 'appellantCaseCorrespondence'
										| 'appellantCaseWithdrawalLetter'
										| 'appellantCostsApplication'
										| 'appellantCostsCorrespondence'
										| 'appellantCostsDecisionLetter'
										| 'appellantCostsWithdrawal'
										| 'appellantFinalComment'
										| 'appellantProofOfEvidence'
										| 'appellantStatement'
										| 'appellantWitnessesEvidence'
										| 'applicationDecisionLetter'
										| 'article4Direction'
										| 'caseDecisionLetter'
										| 'changedDescription'
										| 'communityInfrastructureLevy'
										| 'conservationDocuments'
										| 'conservationMap'
										| 'consultationResponses'
										| 'crossTeamCorrespondence'
										| 'definitiveMapAndStatementExtract'
										| 'definitiveMapStatement'
										| 'delegatedReport'
										| 'designAccessStatement'
										| 'designAccessStatementLPA'
										| 'developmentPlanPolicies'
										| 'discontinuanceNotice'
										| 'eiaEnvironmentalStatement'
										| 'eiaEnvironmentalStatementAppellant'
										| 'eiaScopingOpinion'
										| 'eiaScreeningDirection'
										| 'eiaScreeningOpinion'
										| 'emergingPlan'
										| 'enforcementList'
										| 'enforcementNotice'
										| 'enforcementNoticePlan'
										| 'environmentalAssessment'
										| 'generalSupporting'
										| 'groundAFeeReceipt'
										| 'groundASupporting'
										| 'groundBSupporting'
										| 'groundCSupporting'
										| 'groundDSupporting'
										| 'groundESupporting'
										| 'groundFSupporting'
										| 'groundGSupporting'
										| 'groundHSupporting'
										| 'groundISupporting'
										| 'groundJSupporting'
										| 'groundKSupporting'
										| 'hearingProcess'
										| 'historicEnglandConsultation'
										| 'inquiryCore'
										| 'inquiryPostEvent'
										| 'inspectorCorrespondence'
										| 'interestedPartyComment'
										| 'localDevelopmentOrder'
										| 'lpaCaseCorrespondence'
										| 'lpaCostsApplication'
										| 'lpaCostsCorrespondence'
										| 'lpaCostsDecisionLetter'
										| 'lpaCostsWithdrawal'
										| 'lpaEnforcementNotice'
										| 'lpaEnforcementNoticePlan'
										| 'lpaEnforcementNoticeWithdrawal'
										| 'lpaFinalComment'
										| 'lpaProofOfEvidence'
										| 'lpaQuestionnaire'
										| 'lpaStatement'
										| 'lpaWitnessesEvidence'
										| 'mainPartyCorrespondence'
										| 'newPlansDrawings'
										| 'noticeWithdrawal'
										| 'originalApplicationForm'
										| 'otherNewDocuments'
										| 'otherPartyRepresentations'
										| 'otherRelevantMatters'
										| 'otherRelevantPolicies'
										| 'ownershipCertificate'
										| 'planShowingExtentOfOrder'
										| 'planningContraventionNotice'
										| 'planningObligation'
										| 'planningOfficerReport'
										| 'planningPermission'
										| 'plansDrawings'
										| 'plansDrawingsLPA'
										| 'priorCorrespondenceWithPINS'
										| 'relatedApplications'
										| 'rule6ProofOfEvidence'
										| 'rule6Statement'
										| 'rule6WitnessesEvidence'
										| 'statementCommonGround'
										| 'stopNotice'
										| 'supplementaryPlanning'
										| 'treePreservationPlan'
										| 'uncategorised'
										| 'whoNotified'
										| 'whoNotifiedLetterToNeighbours'
										| 'whoNotifiedPressAdvert'
										| 'whoNotifiedSiteNotice';
									stage?:
										| 'appeal-decision'
										| 'appellant-case'
										| 'cancellation'
										| 'costs'
										| 'evidence'
										| 'final-comments'
										| 'internal'
										| 'lpa-questionnaire'
										| 'statements'
										| 'third-party-comments'
										| 'witnesses';
									documentURI: string;
									isLateEntry?: boolean;
									isDeleted?: boolean;
									versionAudit?:
										| {
												/** @format date-time */
												loggedAt: string;
												/** @format uuid */
												user: string;
												action: string;
												details: string;
										  }[]
										| null;
							  }[]
							| null;
				  }[]
				| null;
		};
		developmentPlanPolicies?: {
			caseId: number;
			folderId: number;
			path: string;
			documents:
				| {
						/** @format uuid */
						id: string;
						caseId?: number;
						folderId?: number;
						name: string;
						/** @format date-time */
						createdAt?: string;
						latestDocumentVersion?: {
							/** @format uuid */
							id: string;
							version: number;
							fileName?: string;
							originalFileName?: string;
							size?: number;
							mime?: string;
							/** @format date-time */
							createdAt?: string;
							/** @format date-time */
							dateReceived?: string;
							redactionStatus: 'no_redaction_required' | 'not_redacted' | 'redacted';
							virusCheckStatus: 'affected' | 'not_scanned' | 'scanned';
							documentType?:
								| 'additionalDocumentsLPA'
								| 'appealNotification'
								| 'appellantCase'
								| 'appellantCaseCorrespondence'
								| 'appellantCaseWithdrawalLetter'
								| 'appellantCostsApplication'
								| 'appellantCostsCorrespondence'
								| 'appellantCostsDecisionLetter'
								| 'appellantCostsWithdrawal'
								| 'appellantFinalComment'
								| 'appellantProofOfEvidence'
								| 'appellantStatement'
								| 'appellantWitnessesEvidence'
								| 'applicationDecisionLetter'
								| 'article4Direction'
								| 'caseDecisionLetter'
								| 'changedDescription'
								| 'communityInfrastructureLevy'
								| 'conservationDocuments'
								| 'conservationMap'
								| 'consultationResponses'
								| 'crossTeamCorrespondence'
								| 'definitiveMapAndStatementExtract'
								| 'definitiveMapStatement'
								| 'delegatedReport'
								| 'designAccessStatement'
								| 'designAccessStatementLPA'
								| 'developmentPlanPolicies'
								| 'discontinuanceNotice'
								| 'eiaEnvironmentalStatement'
								| 'eiaEnvironmentalStatementAppellant'
								| 'eiaScopingOpinion'
								| 'eiaScreeningDirection'
								| 'eiaScreeningOpinion'
								| 'emergingPlan'
								| 'enforcementList'
								| 'enforcementNotice'
								| 'enforcementNoticePlan'
								| 'environmentalAssessment'
								| 'generalSupporting'
								| 'groundAFeeReceipt'
								| 'groundASupporting'
								| 'groundBSupporting'
								| 'groundCSupporting'
								| 'groundDSupporting'
								| 'groundESupporting'
								| 'groundFSupporting'
								| 'groundGSupporting'
								| 'groundHSupporting'
								| 'groundISupporting'
								| 'groundJSupporting'
								| 'groundKSupporting'
								| 'hearingProcess'
								| 'historicEnglandConsultation'
								| 'inquiryCore'
								| 'inquiryPostEvent'
								| 'inspectorCorrespondence'
								| 'interestedPartyComment'
								| 'localDevelopmentOrder'
								| 'lpaCaseCorrespondence'
								| 'lpaCostsApplication'
								| 'lpaCostsCorrespondence'
								| 'lpaCostsDecisionLetter'
								| 'lpaCostsWithdrawal'
								| 'lpaEnforcementNotice'
								| 'lpaEnforcementNoticePlan'
								| 'lpaEnforcementNoticeWithdrawal'
								| 'lpaFinalComment'
								| 'lpaProofOfEvidence'
								| 'lpaQuestionnaire'
								| 'lpaStatement'
								| 'lpaWitnessesEvidence'
								| 'mainPartyCorrespondence'
								| 'newPlansDrawings'
								| 'noticeWithdrawal'
								| 'originalApplicationForm'
								| 'otherNewDocuments'
								| 'otherPartyRepresentations'
								| 'otherRelevantMatters'
								| 'otherRelevantPolicies'
								| 'ownershipCertificate'
								| 'planShowingExtentOfOrder'
								| 'planningContraventionNotice'
								| 'planningObligation'
								| 'planningOfficerReport'
								| 'planningPermission'
								| 'plansDrawings'
								| 'plansDrawingsLPA'
								| 'priorCorrespondenceWithPINS'
								| 'relatedApplications'
								| 'rule6ProofOfEvidence'
								| 'rule6Statement'
								| 'rule6WitnessesEvidence'
								| 'statementCommonGround'
								| 'stopNotice'
								| 'supplementaryPlanning'
								| 'treePreservationPlan'
								| 'uncategorised'
								| 'whoNotified'
								| 'whoNotifiedLetterToNeighbours'
								| 'whoNotifiedPressAdvert'
								| 'whoNotifiedSiteNotice';
							stage?:
								| 'appeal-decision'
								| 'appellant-case'
								| 'cancellation'
								| 'costs'
								| 'evidence'
								| 'final-comments'
								| 'internal'
								| 'lpa-questionnaire'
								| 'statements'
								| 'third-party-comments'
								| 'witnesses';
							documentURI: string;
							isLateEntry?: boolean;
							isDeleted?: boolean;
							versionAudit?:
								| {
										/** @format date-time */
										loggedAt: string;
										/** @format uuid */
										user: string;
										action: string;
										details: string;
								  }[]
								| null;
						} | null;
						allVersions?:
							| {
									/** @format uuid */
									id: string;
									version: number;
									fileName?: string;
									originalFileName?: string;
									size?: number;
									mime?: string;
									/** @format date-time */
									createdAt?: string;
									/** @format date-time */
									dateReceived?: string;
									redactionStatus: 'no_redaction_required' | 'not_redacted' | 'redacted';
									virusCheckStatus: 'affected' | 'not_scanned' | 'scanned';
									documentType?:
										| 'additionalDocumentsLPA'
										| 'appealNotification'
										| 'appellantCase'
										| 'appellantCaseCorrespondence'
										| 'appellantCaseWithdrawalLetter'
										| 'appellantCostsApplication'
										| 'appellantCostsCorrespondence'
										| 'appellantCostsDecisionLetter'
										| 'appellantCostsWithdrawal'
										| 'appellantFinalComment'
										| 'appellantProofOfEvidence'
										| 'appellantStatement'
										| 'appellantWitnessesEvidence'
										| 'applicationDecisionLetter'
										| 'article4Direction'
										| 'caseDecisionLetter'
										| 'changedDescription'
										| 'communityInfrastructureLevy'
										| 'conservationDocuments'
										| 'conservationMap'
										| 'consultationResponses'
										| 'crossTeamCorrespondence'
										| 'definitiveMapAndStatementExtract'
										| 'definitiveMapStatement'
										| 'delegatedReport'
										| 'designAccessStatement'
										| 'designAccessStatementLPA'
										| 'developmentPlanPolicies'
										| 'discontinuanceNotice'
										| 'eiaEnvironmentalStatement'
										| 'eiaEnvironmentalStatementAppellant'
										| 'eiaScopingOpinion'
										| 'eiaScreeningDirection'
										| 'eiaScreeningOpinion'
										| 'emergingPlan'
										| 'enforcementList'
										| 'enforcementNotice'
										| 'enforcementNoticePlan'
										| 'environmentalAssessment'
										| 'generalSupporting'
										| 'groundAFeeReceipt'
										| 'groundASupporting'
										| 'groundBSupporting'
										| 'groundCSupporting'
										| 'groundDSupporting'
										| 'groundESupporting'
										| 'groundFSupporting'
										| 'groundGSupporting'
										| 'groundHSupporting'
										| 'groundISupporting'
										| 'groundJSupporting'
										| 'groundKSupporting'
										| 'hearingProcess'
										| 'historicEnglandConsultation'
										| 'inquiryCore'
										| 'inquiryPostEvent'
										| 'inspectorCorrespondence'
										| 'interestedPartyComment'
										| 'localDevelopmentOrder'
										| 'lpaCaseCorrespondence'
										| 'lpaCostsApplication'
										| 'lpaCostsCorrespondence'
										| 'lpaCostsDecisionLetter'
										| 'lpaCostsWithdrawal'
										| 'lpaEnforcementNotice'
										| 'lpaEnforcementNoticePlan'
										| 'lpaEnforcementNoticeWithdrawal'
										| 'lpaFinalComment'
										| 'lpaProofOfEvidence'
										| 'lpaQuestionnaire'
										| 'lpaStatement'
										| 'lpaWitnessesEvidence'
										| 'mainPartyCorrespondence'
										| 'newPlansDrawings'
										| 'noticeWithdrawal'
										| 'originalApplicationForm'
										| 'otherNewDocuments'
										| 'otherPartyRepresentations'
										| 'otherRelevantMatters'
										| 'otherRelevantPolicies'
										| 'ownershipCertificate'
										| 'planShowingExtentOfOrder'
										| 'planningContraventionNotice'
										| 'planningObligation'
										| 'planningOfficerReport'
										| 'planningPermission'
										| 'plansDrawings'
										| 'plansDrawingsLPA'
										| 'priorCorrespondenceWithPINS'
										| 'relatedApplications'
										| 'rule6ProofOfEvidence'
										| 'rule6Statement'
										| 'rule6WitnessesEvidence'
										| 'statementCommonGround'
										| 'stopNotice'
										| 'supplementaryPlanning'
										| 'treePreservationPlan'
										| 'uncategorised'
										| 'whoNotified'
										| 'whoNotifiedLetterToNeighbours'
										| 'whoNotifiedPressAdvert'
										| 'whoNotifiedSiteNotice';
									stage?:
										| 'appeal-decision'
										| 'appellant-case'
										| 'cancellation'
										| 'costs'
										| 'evidence'
										| 'final-comments'
										| 'internal'
										| 'lpa-questionnaire'
										| 'statements'
										| 'third-party-comments'
										| 'witnesses';
									documentURI: string;
									isLateEntry?: boolean;
									isDeleted?: boolean;
									versionAudit?:
										| {
												/** @format date-time */
												loggedAt: string;
												/** @format uuid */
												user: string;
												action: string;
												details: string;
										  }[]
										| null;
							  }[]
							| null;
				  }[]
				| null;
		};
		treePreservationPlan?: {
			caseId: number;
			folderId: number;
			path: string;
			documents:
				| {
						/** @format uuid */
						id: string;
						caseId?: number;
						folderId?: number;
						name: string;
						/** @format date-time */
						createdAt?: string;
						latestDocumentVersion?: {
							/** @format uuid */
							id: string;
							version: number;
							fileName?: string;
							originalFileName?: string;
							size?: number;
							mime?: string;
							/** @format date-time */
							createdAt?: string;
							/** @format date-time */
							dateReceived?: string;
							redactionStatus: 'no_redaction_required' | 'not_redacted' | 'redacted';
							virusCheckStatus: 'affected' | 'not_scanned' | 'scanned';
							documentType?:
								| 'additionalDocumentsLPA'
								| 'appealNotification'
								| 'appellantCase'
								| 'appellantCaseCorrespondence'
								| 'appellantCaseWithdrawalLetter'
								| 'appellantCostsApplication'
								| 'appellantCostsCorrespondence'
								| 'appellantCostsDecisionLetter'
								| 'appellantCostsWithdrawal'
								| 'appellantFinalComment'
								| 'appellantProofOfEvidence'
								| 'appellantStatement'
								| 'appellantWitnessesEvidence'
								| 'applicationDecisionLetter'
								| 'article4Direction'
								| 'caseDecisionLetter'
								| 'changedDescription'
								| 'communityInfrastructureLevy'
								| 'conservationDocuments'
								| 'conservationMap'
								| 'consultationResponses'
								| 'crossTeamCorrespondence'
								| 'definitiveMapAndStatementExtract'
								| 'definitiveMapStatement'
								| 'delegatedReport'
								| 'designAccessStatement'
								| 'designAccessStatementLPA'
								| 'developmentPlanPolicies'
								| 'discontinuanceNotice'
								| 'eiaEnvironmentalStatement'
								| 'eiaEnvironmentalStatementAppellant'
								| 'eiaScopingOpinion'
								| 'eiaScreeningDirection'
								| 'eiaScreeningOpinion'
								| 'emergingPlan'
								| 'enforcementList'
								| 'enforcementNotice'
								| 'enforcementNoticePlan'
								| 'environmentalAssessment'
								| 'generalSupporting'
								| 'groundAFeeReceipt'
								| 'groundASupporting'
								| 'groundBSupporting'
								| 'groundCSupporting'
								| 'groundDSupporting'
								| 'groundESupporting'
								| 'groundFSupporting'
								| 'groundGSupporting'
								| 'groundHSupporting'
								| 'groundISupporting'
								| 'groundJSupporting'
								| 'groundKSupporting'
								| 'hearingProcess'
								| 'historicEnglandConsultation'
								| 'inquiryCore'
								| 'inquiryPostEvent'
								| 'inspectorCorrespondence'
								| 'interestedPartyComment'
								| 'localDevelopmentOrder'
								| 'lpaCaseCorrespondence'
								| 'lpaCostsApplication'
								| 'lpaCostsCorrespondence'
								| 'lpaCostsDecisionLetter'
								| 'lpaCostsWithdrawal'
								| 'lpaEnforcementNotice'
								| 'lpaEnforcementNoticePlan'
								| 'lpaEnforcementNoticeWithdrawal'
								| 'lpaFinalComment'
								| 'lpaProofOfEvidence'
								| 'lpaQuestionnaire'
								| 'lpaStatement'
								| 'lpaWitnessesEvidence'
								| 'mainPartyCorrespondence'
								| 'newPlansDrawings'
								| 'noticeWithdrawal'
								| 'originalApplicationForm'
								| 'otherNewDocuments'
								| 'otherPartyRepresentations'
								| 'otherRelevantMatters'
								| 'otherRelevantPolicies'
								| 'ownershipCertificate'
								| 'planShowingExtentOfOrder'
								| 'planningContraventionNotice'
								| 'planningObligation'
								| 'planningOfficerReport'
								| 'planningPermission'
								| 'plansDrawings'
								| 'plansDrawingsLPA'
								| 'priorCorrespondenceWithPINS'
								| 'relatedApplications'
								| 'rule6ProofOfEvidence'
								| 'rule6Statement'
								| 'rule6WitnessesEvidence'
								| 'statementCommonGround'
								| 'stopNotice'
								| 'supplementaryPlanning'
								| 'treePreservationPlan'
								| 'uncategorised'
								| 'whoNotified'
								| 'whoNotifiedLetterToNeighbours'
								| 'whoNotifiedPressAdvert'
								| 'whoNotifiedSiteNotice';
							stage?:
								| 'appeal-decision'
								| 'appellant-case'
								| 'cancellation'
								| 'costs'
								| 'evidence'
								| 'final-comments'
								| 'internal'
								| 'lpa-questionnaire'
								| 'statements'
								| 'third-party-comments'
								| 'witnesses';
							documentURI: string;
							isLateEntry?: boolean;
							isDeleted?: boolean;
							versionAudit?:
								| {
										/** @format date-time */
										loggedAt: string;
										/** @format uuid */
										user: string;
										action: string;
										details: string;
								  }[]
								| null;
						} | null;
						allVersions?:
							| {
									/** @format uuid */
									id: string;
									version: number;
									fileName?: string;
									originalFileName?: string;
									size?: number;
									mime?: string;
									/** @format date-time */
									createdAt?: string;
									/** @format date-time */
									dateReceived?: string;
									redactionStatus: 'no_redaction_required' | 'not_redacted' | 'redacted';
									virusCheckStatus: 'affected' | 'not_scanned' | 'scanned';
									documentType?:
										| 'additionalDocumentsLPA'
										| 'appealNotification'
										| 'appellantCase'
										| 'appellantCaseCorrespondence'
										| 'appellantCaseWithdrawalLetter'
										| 'appellantCostsApplication'
										| 'appellantCostsCorrespondence'
										| 'appellantCostsDecisionLetter'
										| 'appellantCostsWithdrawal'
										| 'appellantFinalComment'
										| 'appellantProofOfEvidence'
										| 'appellantStatement'
										| 'appellantWitnessesEvidence'
										| 'applicationDecisionLetter'
										| 'article4Direction'
										| 'caseDecisionLetter'
										| 'changedDescription'
										| 'communityInfrastructureLevy'
										| 'conservationDocuments'
										| 'conservationMap'
										| 'consultationResponses'
										| 'crossTeamCorrespondence'
										| 'definitiveMapAndStatementExtract'
										| 'definitiveMapStatement'
										| 'delegatedReport'
										| 'designAccessStatement'
										| 'designAccessStatementLPA'
										| 'developmentPlanPolicies'
										| 'discontinuanceNotice'
										| 'eiaEnvironmentalStatement'
										| 'eiaEnvironmentalStatementAppellant'
										| 'eiaScopingOpinion'
										| 'eiaScreeningDirection'
										| 'eiaScreeningOpinion'
										| 'emergingPlan'
										| 'enforcementList'
										| 'enforcementNotice'
										| 'enforcementNoticePlan'
										| 'environmentalAssessment'
										| 'generalSupporting'
										| 'groundAFeeReceipt'
										| 'groundASupporting'
										| 'groundBSupporting'
										| 'groundCSupporting'
										| 'groundDSupporting'
										| 'groundESupporting'
										| 'groundFSupporting'
										| 'groundGSupporting'
										| 'groundHSupporting'
										| 'groundISupporting'
										| 'groundJSupporting'
										| 'groundKSupporting'
										| 'hearingProcess'
										| 'historicEnglandConsultation'
										| 'inquiryCore'
										| 'inquiryPostEvent'
										| 'inspectorCorrespondence'
										| 'interestedPartyComment'
										| 'localDevelopmentOrder'
										| 'lpaCaseCorrespondence'
										| 'lpaCostsApplication'
										| 'lpaCostsCorrespondence'
										| 'lpaCostsDecisionLetter'
										| 'lpaCostsWithdrawal'
										| 'lpaEnforcementNotice'
										| 'lpaEnforcementNoticePlan'
										| 'lpaEnforcementNoticeWithdrawal'
										| 'lpaFinalComment'
										| 'lpaProofOfEvidence'
										| 'lpaQuestionnaire'
										| 'lpaStatement'
										| 'lpaWitnessesEvidence'
										| 'mainPartyCorrespondence'
										| 'newPlansDrawings'
										| 'noticeWithdrawal'
										| 'originalApplicationForm'
										| 'otherNewDocuments'
										| 'otherPartyRepresentations'
										| 'otherRelevantMatters'
										| 'otherRelevantPolicies'
										| 'ownershipCertificate'
										| 'planShowingExtentOfOrder'
										| 'planningContraventionNotice'
										| 'planningObligation'
										| 'planningOfficerReport'
										| 'planningPermission'
										| 'plansDrawings'
										| 'plansDrawingsLPA'
										| 'priorCorrespondenceWithPINS'
										| 'relatedApplications'
										| 'rule6ProofOfEvidence'
										| 'rule6Statement'
										| 'rule6WitnessesEvidence'
										| 'statementCommonGround'
										| 'stopNotice'
										| 'supplementaryPlanning'
										| 'treePreservationPlan'
										| 'uncategorised'
										| 'whoNotified'
										| 'whoNotifiedLetterToNeighbours'
										| 'whoNotifiedPressAdvert'
										| 'whoNotifiedSiteNotice';
									stage?:
										| 'appeal-decision'
										| 'appellant-case'
										| 'cancellation'
										| 'costs'
										| 'evidence'
										| 'final-comments'
										| 'internal'
										| 'lpa-questionnaire'
										| 'statements'
										| 'third-party-comments'
										| 'witnesses';
									documentURI: string;
									isLateEntry?: boolean;
									isDeleted?: boolean;
									versionAudit?:
										| {
												/** @format date-time */
												loggedAt: string;
												/** @format uuid */
												user: string;
												action: string;
												details: string;
										  }[]
										| null;
							  }[]
							| null;
				  }[]
				| null;
		};
		definitiveMapStatement?: {
			caseId: number;
			folderId: number;
			path: string;
			documents:
				| {
						/** @format uuid */
						id: string;
						caseId?: number;
						folderId?: number;
						name: string;
						/** @format date-time */
						createdAt?: string;
						latestDocumentVersion?: {
							/** @format uuid */
							id: string;
							version: number;
							fileName?: string;
							originalFileName?: string;
							size?: number;
							mime?: string;
							/** @format date-time */
							createdAt?: string;
							/** @format date-time */
							dateReceived?: string;
							redactionStatus: 'no_redaction_required' | 'not_redacted' | 'redacted';
							virusCheckStatus: 'affected' | 'not_scanned' | 'scanned';
							documentType?:
								| 'additionalDocumentsLPA'
								| 'appealNotification'
								| 'appellantCase'
								| 'appellantCaseCorrespondence'
								| 'appellantCaseWithdrawalLetter'
								| 'appellantCostsApplication'
								| 'appellantCostsCorrespondence'
								| 'appellantCostsDecisionLetter'
								| 'appellantCostsWithdrawal'
								| 'appellantFinalComment'
								| 'appellantProofOfEvidence'
								| 'appellantStatement'
								| 'appellantWitnessesEvidence'
								| 'applicationDecisionLetter'
								| 'article4Direction'
								| 'caseDecisionLetter'
								| 'changedDescription'
								| 'communityInfrastructureLevy'
								| 'conservationDocuments'
								| 'conservationMap'
								| 'consultationResponses'
								| 'crossTeamCorrespondence'
								| 'definitiveMapAndStatementExtract'
								| 'definitiveMapStatement'
								| 'delegatedReport'
								| 'designAccessStatement'
								| 'designAccessStatementLPA'
								| 'developmentPlanPolicies'
								| 'discontinuanceNotice'
								| 'eiaEnvironmentalStatement'
								| 'eiaEnvironmentalStatementAppellant'
								| 'eiaScopingOpinion'
								| 'eiaScreeningDirection'
								| 'eiaScreeningOpinion'
								| 'emergingPlan'
								| 'enforcementList'
								| 'enforcementNotice'
								| 'enforcementNoticePlan'
								| 'environmentalAssessment'
								| 'generalSupporting'
								| 'groundAFeeReceipt'
								| 'groundASupporting'
								| 'groundBSupporting'
								| 'groundCSupporting'
								| 'groundDSupporting'
								| 'groundESupporting'
								| 'groundFSupporting'
								| 'groundGSupporting'
								| 'groundHSupporting'
								| 'groundISupporting'
								| 'groundJSupporting'
								| 'groundKSupporting'
								| 'hearingProcess'
								| 'historicEnglandConsultation'
								| 'inquiryCore'
								| 'inquiryPostEvent'
								| 'inspectorCorrespondence'
								| 'interestedPartyComment'
								| 'localDevelopmentOrder'
								| 'lpaCaseCorrespondence'
								| 'lpaCostsApplication'
								| 'lpaCostsCorrespondence'
								| 'lpaCostsDecisionLetter'
								| 'lpaCostsWithdrawal'
								| 'lpaEnforcementNotice'
								| 'lpaEnforcementNoticePlan'
								| 'lpaEnforcementNoticeWithdrawal'
								| 'lpaFinalComment'
								| 'lpaProofOfEvidence'
								| 'lpaQuestionnaire'
								| 'lpaStatement'
								| 'lpaWitnessesEvidence'
								| 'mainPartyCorrespondence'
								| 'newPlansDrawings'
								| 'noticeWithdrawal'
								| 'originalApplicationForm'
								| 'otherNewDocuments'
								| 'otherPartyRepresentations'
								| 'otherRelevantMatters'
								| 'otherRelevantPolicies'
								| 'ownershipCertificate'
								| 'planShowingExtentOfOrder'
								| 'planningContraventionNotice'
								| 'planningObligation'
								| 'planningOfficerReport'
								| 'planningPermission'
								| 'plansDrawings'
								| 'plansDrawingsLPA'
								| 'priorCorrespondenceWithPINS'
								| 'relatedApplications'
								| 'rule6ProofOfEvidence'
								| 'rule6Statement'
								| 'rule6WitnessesEvidence'
								| 'statementCommonGround'
								| 'stopNotice'
								| 'supplementaryPlanning'
								| 'treePreservationPlan'
								| 'uncategorised'
								| 'whoNotified'
								| 'whoNotifiedLetterToNeighbours'
								| 'whoNotifiedPressAdvert'
								| 'whoNotifiedSiteNotice';
							stage?:
								| 'appeal-decision'
								| 'appellant-case'
								| 'cancellation'
								| 'costs'
								| 'evidence'
								| 'final-comments'
								| 'internal'
								| 'lpa-questionnaire'
								| 'statements'
								| 'third-party-comments'
								| 'witnesses';
							documentURI: string;
							isLateEntry?: boolean;
							isDeleted?: boolean;
							versionAudit?:
								| {
										/** @format date-time */
										loggedAt: string;
										/** @format uuid */
										user: string;
										action: string;
										details: string;
								  }[]
								| null;
						} | null;
						allVersions?:
							| {
									/** @format uuid */
									id: string;
									version: number;
									fileName?: string;
									originalFileName?: string;
									size?: number;
									mime?: string;
									/** @format date-time */
									createdAt?: string;
									/** @format date-time */
									dateReceived?: string;
									redactionStatus: 'no_redaction_required' | 'not_redacted' | 'redacted';
									virusCheckStatus: 'affected' | 'not_scanned' | 'scanned';
									documentType?:
										| 'additionalDocumentsLPA'
										| 'appealNotification'
										| 'appellantCase'
										| 'appellantCaseCorrespondence'
										| 'appellantCaseWithdrawalLetter'
										| 'appellantCostsApplication'
										| 'appellantCostsCorrespondence'
										| 'appellantCostsDecisionLetter'
										| 'appellantCostsWithdrawal'
										| 'appellantFinalComment'
										| 'appellantProofOfEvidence'
										| 'appellantStatement'
										| 'appellantWitnessesEvidence'
										| 'applicationDecisionLetter'
										| 'article4Direction'
										| 'caseDecisionLetter'
										| 'changedDescription'
										| 'communityInfrastructureLevy'
										| 'conservationDocuments'
										| 'conservationMap'
										| 'consultationResponses'
										| 'crossTeamCorrespondence'
										| 'definitiveMapAndStatementExtract'
										| 'definitiveMapStatement'
										| 'delegatedReport'
										| 'designAccessStatement'
										| 'designAccessStatementLPA'
										| 'developmentPlanPolicies'
										| 'discontinuanceNotice'
										| 'eiaEnvironmentalStatement'
										| 'eiaEnvironmentalStatementAppellant'
										| 'eiaScopingOpinion'
										| 'eiaScreeningDirection'
										| 'eiaScreeningOpinion'
										| 'emergingPlan'
										| 'enforcementList'
										| 'enforcementNotice'
										| 'enforcementNoticePlan'
										| 'environmentalAssessment'
										| 'generalSupporting'
										| 'groundAFeeReceipt'
										| 'groundASupporting'
										| 'groundBSupporting'
										| 'groundCSupporting'
										| 'groundDSupporting'
										| 'groundESupporting'
										| 'groundFSupporting'
										| 'groundGSupporting'
										| 'groundHSupporting'
										| 'groundISupporting'
										| 'groundJSupporting'
										| 'groundKSupporting'
										| 'hearingProcess'
										| 'historicEnglandConsultation'
										| 'inquiryCore'
										| 'inquiryPostEvent'
										| 'inspectorCorrespondence'
										| 'interestedPartyComment'
										| 'localDevelopmentOrder'
										| 'lpaCaseCorrespondence'
										| 'lpaCostsApplication'
										| 'lpaCostsCorrespondence'
										| 'lpaCostsDecisionLetter'
										| 'lpaCostsWithdrawal'
										| 'lpaEnforcementNotice'
										| 'lpaEnforcementNoticePlan'
										| 'lpaEnforcementNoticeWithdrawal'
										| 'lpaFinalComment'
										| 'lpaProofOfEvidence'
										| 'lpaQuestionnaire'
										| 'lpaStatement'
										| 'lpaWitnessesEvidence'
										| 'mainPartyCorrespondence'
										| 'newPlansDrawings'
										| 'noticeWithdrawal'
										| 'originalApplicationForm'
										| 'otherNewDocuments'
										| 'otherPartyRepresentations'
										| 'otherRelevantMatters'
										| 'otherRelevantPolicies'
										| 'ownershipCertificate'
										| 'planShowingExtentOfOrder'
										| 'planningContraventionNotice'
										| 'planningObligation'
										| 'planningOfficerReport'
										| 'planningPermission'
										| 'plansDrawings'
										| 'plansDrawingsLPA'
										| 'priorCorrespondenceWithPINS'
										| 'relatedApplications'
										| 'rule6ProofOfEvidence'
										| 'rule6Statement'
										| 'rule6WitnessesEvidence'
										| 'statementCommonGround'
										| 'stopNotice'
										| 'supplementaryPlanning'
										| 'treePreservationPlan'
										| 'uncategorised'
										| 'whoNotified'
										| 'whoNotifiedLetterToNeighbours'
										| 'whoNotifiedPressAdvert'
										| 'whoNotifiedSiteNotice';
									stage?:
										| 'appeal-decision'
										| 'appellant-case'
										| 'cancellation'
										| 'costs'
										| 'evidence'
										| 'final-comments'
										| 'internal'
										| 'lpa-questionnaire'
										| 'statements'
										| 'third-party-comments'
										| 'witnesses';
									documentURI: string;
									isLateEntry?: boolean;
									isDeleted?: boolean;
									versionAudit?:
										| {
												/** @format date-time */
												loggedAt: string;
												/** @format uuid */
												user: string;
												action: string;
												details: string;
										  }[]
										| null;
							  }[]
							| null;
				  }[]
				| null;
		};
		communityInfrastructureLevy?: {
			caseId: number;
			folderId: number;
			path: string;
			documents:
				| {
						/** @format uuid */
						id: string;
						caseId?: number;
						folderId?: number;
						name: string;
						/** @format date-time */
						createdAt?: string;
						latestDocumentVersion?: {
							/** @format uuid */
							id: string;
							version: number;
							fileName?: string;
							originalFileName?: string;
							size?: number;
							mime?: string;
							/** @format date-time */
							createdAt?: string;
							/** @format date-time */
							dateReceived?: string;
							redactionStatus: 'no_redaction_required' | 'not_redacted' | 'redacted';
							virusCheckStatus: 'affected' | 'not_scanned' | 'scanned';
							documentType?:
								| 'additionalDocumentsLPA'
								| 'appealNotification'
								| 'appellantCase'
								| 'appellantCaseCorrespondence'
								| 'appellantCaseWithdrawalLetter'
								| 'appellantCostsApplication'
								| 'appellantCostsCorrespondence'
								| 'appellantCostsDecisionLetter'
								| 'appellantCostsWithdrawal'
								| 'appellantFinalComment'
								| 'appellantProofOfEvidence'
								| 'appellantStatement'
								| 'appellantWitnessesEvidence'
								| 'applicationDecisionLetter'
								| 'article4Direction'
								| 'caseDecisionLetter'
								| 'changedDescription'
								| 'communityInfrastructureLevy'
								| 'conservationDocuments'
								| 'conservationMap'
								| 'consultationResponses'
								| 'crossTeamCorrespondence'
								| 'definitiveMapAndStatementExtract'
								| 'definitiveMapStatement'
								| 'delegatedReport'
								| 'designAccessStatement'
								| 'designAccessStatementLPA'
								| 'developmentPlanPolicies'
								| 'discontinuanceNotice'
								| 'eiaEnvironmentalStatement'
								| 'eiaEnvironmentalStatementAppellant'
								| 'eiaScopingOpinion'
								| 'eiaScreeningDirection'
								| 'eiaScreeningOpinion'
								| 'emergingPlan'
								| 'enforcementList'
								| 'enforcementNotice'
								| 'enforcementNoticePlan'
								| 'environmentalAssessment'
								| 'generalSupporting'
								| 'groundAFeeReceipt'
								| 'groundASupporting'
								| 'groundBSupporting'
								| 'groundCSupporting'
								| 'groundDSupporting'
								| 'groundESupporting'
								| 'groundFSupporting'
								| 'groundGSupporting'
								| 'groundHSupporting'
								| 'groundISupporting'
								| 'groundJSupporting'
								| 'groundKSupporting'
								| 'hearingProcess'
								| 'historicEnglandConsultation'
								| 'inquiryCore'
								| 'inquiryPostEvent'
								| 'inspectorCorrespondence'
								| 'interestedPartyComment'
								| 'localDevelopmentOrder'
								| 'lpaCaseCorrespondence'
								| 'lpaCostsApplication'
								| 'lpaCostsCorrespondence'
								| 'lpaCostsDecisionLetter'
								| 'lpaCostsWithdrawal'
								| 'lpaEnforcementNotice'
								| 'lpaEnforcementNoticePlan'
								| 'lpaEnforcementNoticeWithdrawal'
								| 'lpaFinalComment'
								| 'lpaProofOfEvidence'
								| 'lpaQuestionnaire'
								| 'lpaStatement'
								| 'lpaWitnessesEvidence'
								| 'mainPartyCorrespondence'
								| 'newPlansDrawings'
								| 'noticeWithdrawal'
								| 'originalApplicationForm'
								| 'otherNewDocuments'
								| 'otherPartyRepresentations'
								| 'otherRelevantMatters'
								| 'otherRelevantPolicies'
								| 'ownershipCertificate'
								| 'planShowingExtentOfOrder'
								| 'planningContraventionNotice'
								| 'planningObligation'
								| 'planningOfficerReport'
								| 'planningPermission'
								| 'plansDrawings'
								| 'plansDrawingsLPA'
								| 'priorCorrespondenceWithPINS'
								| 'relatedApplications'
								| 'rule6ProofOfEvidence'
								| 'rule6Statement'
								| 'rule6WitnessesEvidence'
								| 'statementCommonGround'
								| 'stopNotice'
								| 'supplementaryPlanning'
								| 'treePreservationPlan'
								| 'uncategorised'
								| 'whoNotified'
								| 'whoNotifiedLetterToNeighbours'
								| 'whoNotifiedPressAdvert'
								| 'whoNotifiedSiteNotice';
							stage?:
								| 'appeal-decision'
								| 'appellant-case'
								| 'cancellation'
								| 'costs'
								| 'evidence'
								| 'final-comments'
								| 'internal'
								| 'lpa-questionnaire'
								| 'statements'
								| 'third-party-comments'
								| 'witnesses';
							documentURI: string;
							isLateEntry?: boolean;
							isDeleted?: boolean;
							versionAudit?:
								| {
										/** @format date-time */
										loggedAt: string;
										/** @format uuid */
										user: string;
										action: string;
										details: string;
								  }[]
								| null;
						} | null;
						allVersions?:
							| {
									/** @format uuid */
									id: string;
									version: number;
									fileName?: string;
									originalFileName?: string;
									size?: number;
									mime?: string;
									/** @format date-time */
									createdAt?: string;
									/** @format date-time */
									dateReceived?: string;
									redactionStatus: 'no_redaction_required' | 'not_redacted' | 'redacted';
									virusCheckStatus: 'affected' | 'not_scanned' | 'scanned';
									documentType?:
										| 'additionalDocumentsLPA'
										| 'appealNotification'
										| 'appellantCase'
										| 'appellantCaseCorrespondence'
										| 'appellantCaseWithdrawalLetter'
										| 'appellantCostsApplication'
										| 'appellantCostsCorrespondence'
										| 'appellantCostsDecisionLetter'
										| 'appellantCostsWithdrawal'
										| 'appellantFinalComment'
										| 'appellantProofOfEvidence'
										| 'appellantStatement'
										| 'appellantWitnessesEvidence'
										| 'applicationDecisionLetter'
										| 'article4Direction'
										| 'caseDecisionLetter'
										| 'changedDescription'
										| 'communityInfrastructureLevy'
										| 'conservationDocuments'
										| 'conservationMap'
										| 'consultationResponses'
										| 'crossTeamCorrespondence'
										| 'definitiveMapAndStatementExtract'
										| 'definitiveMapStatement'
										| 'delegatedReport'
										| 'designAccessStatement'
										| 'designAccessStatementLPA'
										| 'developmentPlanPolicies'
										| 'discontinuanceNotice'
										| 'eiaEnvironmentalStatement'
										| 'eiaEnvironmentalStatementAppellant'
										| 'eiaScopingOpinion'
										| 'eiaScreeningDirection'
										| 'eiaScreeningOpinion'
										| 'emergingPlan'
										| 'enforcementList'
										| 'enforcementNotice'
										| 'enforcementNoticePlan'
										| 'environmentalAssessment'
										| 'generalSupporting'
										| 'groundAFeeReceipt'
										| 'groundASupporting'
										| 'groundBSupporting'
										| 'groundCSupporting'
										| 'groundDSupporting'
										| 'groundESupporting'
										| 'groundFSupporting'
										| 'groundGSupporting'
										| 'groundHSupporting'
										| 'groundISupporting'
										| 'groundJSupporting'
										| 'groundKSupporting'
										| 'hearingProcess'
										| 'historicEnglandConsultation'
										| 'inquiryCore'
										| 'inquiryPostEvent'
										| 'inspectorCorrespondence'
										| 'interestedPartyComment'
										| 'localDevelopmentOrder'
										| 'lpaCaseCorrespondence'
										| 'lpaCostsApplication'
										| 'lpaCostsCorrespondence'
										| 'lpaCostsDecisionLetter'
										| 'lpaCostsWithdrawal'
										| 'lpaEnforcementNotice'
										| 'lpaEnforcementNoticePlan'
										| 'lpaEnforcementNoticeWithdrawal'
										| 'lpaFinalComment'
										| 'lpaProofOfEvidence'
										| 'lpaQuestionnaire'
										| 'lpaStatement'
										| 'lpaWitnessesEvidence'
										| 'mainPartyCorrespondence'
										| 'newPlansDrawings'
										| 'noticeWithdrawal'
										| 'originalApplicationForm'
										| 'otherNewDocuments'
										| 'otherPartyRepresentations'
										| 'otherRelevantMatters'
										| 'otherRelevantPolicies'
										| 'ownershipCertificate'
										| 'planShowingExtentOfOrder'
										| 'planningContraventionNotice'
										| 'planningObligation'
										| 'planningOfficerReport'
										| 'planningPermission'
										| 'plansDrawings'
										| 'plansDrawingsLPA'
										| 'priorCorrespondenceWithPINS'
										| 'relatedApplications'
										| 'rule6ProofOfEvidence'
										| 'rule6Statement'
										| 'rule6WitnessesEvidence'
										| 'statementCommonGround'
										| 'stopNotice'
										| 'supplementaryPlanning'
										| 'treePreservationPlan'
										| 'uncategorised'
										| 'whoNotified'
										| 'whoNotifiedLetterToNeighbours'
										| 'whoNotifiedPressAdvert'
										| 'whoNotifiedSiteNotice';
									stage?:
										| 'appeal-decision'
										| 'appellant-case'
										| 'cancellation'
										| 'costs'
										| 'evidence'
										| 'final-comments'
										| 'internal'
										| 'lpa-questionnaire'
										| 'statements'
										| 'third-party-comments'
										| 'witnesses';
									documentURI: string;
									isLateEntry?: boolean;
									isDeleted?: boolean;
									versionAudit?:
										| {
												/** @format date-time */
												loggedAt: string;
												/** @format uuid */
												user: string;
												action: string;
												details: string;
										  }[]
										| null;
							  }[]
							| null;
				  }[]
				| null;
		};
		supplementaryPlanning?: {
			caseId: number;
			folderId: number;
			path: string;
			documents:
				| {
						/** @format uuid */
						id: string;
						caseId?: number;
						folderId?: number;
						name: string;
						/** @format date-time */
						createdAt?: string;
						latestDocumentVersion?: {
							/** @format uuid */
							id: string;
							version: number;
							fileName?: string;
							originalFileName?: string;
							size?: number;
							mime?: string;
							/** @format date-time */
							createdAt?: string;
							/** @format date-time */
							dateReceived?: string;
							redactionStatus: 'no_redaction_required' | 'not_redacted' | 'redacted';
							virusCheckStatus: 'affected' | 'not_scanned' | 'scanned';
							documentType?:
								| 'additionalDocumentsLPA'
								| 'appealNotification'
								| 'appellantCase'
								| 'appellantCaseCorrespondence'
								| 'appellantCaseWithdrawalLetter'
								| 'appellantCostsApplication'
								| 'appellantCostsCorrespondence'
								| 'appellantCostsDecisionLetter'
								| 'appellantCostsWithdrawal'
								| 'appellantFinalComment'
								| 'appellantProofOfEvidence'
								| 'appellantStatement'
								| 'appellantWitnessesEvidence'
								| 'applicationDecisionLetter'
								| 'article4Direction'
								| 'caseDecisionLetter'
								| 'changedDescription'
								| 'communityInfrastructureLevy'
								| 'conservationDocuments'
								| 'conservationMap'
								| 'consultationResponses'
								| 'crossTeamCorrespondence'
								| 'definitiveMapAndStatementExtract'
								| 'definitiveMapStatement'
								| 'delegatedReport'
								| 'designAccessStatement'
								| 'designAccessStatementLPA'
								| 'developmentPlanPolicies'
								| 'discontinuanceNotice'
								| 'eiaEnvironmentalStatement'
								| 'eiaEnvironmentalStatementAppellant'
								| 'eiaScopingOpinion'
								| 'eiaScreeningDirection'
								| 'eiaScreeningOpinion'
								| 'emergingPlan'
								| 'enforcementList'
								| 'enforcementNotice'
								| 'enforcementNoticePlan'
								| 'environmentalAssessment'
								| 'generalSupporting'
								| 'groundAFeeReceipt'
								| 'groundASupporting'
								| 'groundBSupporting'
								| 'groundCSupporting'
								| 'groundDSupporting'
								| 'groundESupporting'
								| 'groundFSupporting'
								| 'groundGSupporting'
								| 'groundHSupporting'
								| 'groundISupporting'
								| 'groundJSupporting'
								| 'groundKSupporting'
								| 'hearingProcess'
								| 'historicEnglandConsultation'
								| 'inquiryCore'
								| 'inquiryPostEvent'
								| 'inspectorCorrespondence'
								| 'interestedPartyComment'
								| 'localDevelopmentOrder'
								| 'lpaCaseCorrespondence'
								| 'lpaCostsApplication'
								| 'lpaCostsCorrespondence'
								| 'lpaCostsDecisionLetter'
								| 'lpaCostsWithdrawal'
								| 'lpaEnforcementNotice'
								| 'lpaEnforcementNoticePlan'
								| 'lpaEnforcementNoticeWithdrawal'
								| 'lpaFinalComment'
								| 'lpaProofOfEvidence'
								| 'lpaQuestionnaire'
								| 'lpaStatement'
								| 'lpaWitnessesEvidence'
								| 'mainPartyCorrespondence'
								| 'newPlansDrawings'
								| 'noticeWithdrawal'
								| 'originalApplicationForm'
								| 'otherNewDocuments'
								| 'otherPartyRepresentations'
								| 'otherRelevantMatters'
								| 'otherRelevantPolicies'
								| 'ownershipCertificate'
								| 'planShowingExtentOfOrder'
								| 'planningContraventionNotice'
								| 'planningObligation'
								| 'planningOfficerReport'
								| 'planningPermission'
								| 'plansDrawings'
								| 'plansDrawingsLPA'
								| 'priorCorrespondenceWithPINS'
								| 'relatedApplications'
								| 'rule6ProofOfEvidence'
								| 'rule6Statement'
								| 'rule6WitnessesEvidence'
								| 'statementCommonGround'
								| 'stopNotice'
								| 'supplementaryPlanning'
								| 'treePreservationPlan'
								| 'uncategorised'
								| 'whoNotified'
								| 'whoNotifiedLetterToNeighbours'
								| 'whoNotifiedPressAdvert'
								| 'whoNotifiedSiteNotice';
							stage?:
								| 'appeal-decision'
								| 'appellant-case'
								| 'cancellation'
								| 'costs'
								| 'evidence'
								| 'final-comments'
								| 'internal'
								| 'lpa-questionnaire'
								| 'statements'
								| 'third-party-comments'
								| 'witnesses';
							documentURI: string;
							isLateEntry?: boolean;
							isDeleted?: boolean;
							versionAudit?:
								| {
										/** @format date-time */
										loggedAt: string;
										/** @format uuid */
										user: string;
										action: string;
										details: string;
								  }[]
								| null;
						} | null;
						allVersions?:
							| {
									/** @format uuid */
									id: string;
									version: number;
									fileName?: string;
									originalFileName?: string;
									size?: number;
									mime?: string;
									/** @format date-time */
									createdAt?: string;
									/** @format date-time */
									dateReceived?: string;
									redactionStatus: 'no_redaction_required' | 'not_redacted' | 'redacted';
									virusCheckStatus: 'affected' | 'not_scanned' | 'scanned';
									documentType?:
										| 'additionalDocumentsLPA'
										| 'appealNotification'
										| 'appellantCase'
										| 'appellantCaseCorrespondence'
										| 'appellantCaseWithdrawalLetter'
										| 'appellantCostsApplication'
										| 'appellantCostsCorrespondence'
										| 'appellantCostsDecisionLetter'
										| 'appellantCostsWithdrawal'
										| 'appellantFinalComment'
										| 'appellantProofOfEvidence'
										| 'appellantStatement'
										| 'appellantWitnessesEvidence'
										| 'applicationDecisionLetter'
										| 'article4Direction'
										| 'caseDecisionLetter'
										| 'changedDescription'
										| 'communityInfrastructureLevy'
										| 'conservationDocuments'
										| 'conservationMap'
										| 'consultationResponses'
										| 'crossTeamCorrespondence'
										| 'definitiveMapAndStatementExtract'
										| 'definitiveMapStatement'
										| 'delegatedReport'
										| 'designAccessStatement'
										| 'designAccessStatementLPA'
										| 'developmentPlanPolicies'
										| 'discontinuanceNotice'
										| 'eiaEnvironmentalStatement'
										| 'eiaEnvironmentalStatementAppellant'
										| 'eiaScopingOpinion'
										| 'eiaScreeningDirection'
										| 'eiaScreeningOpinion'
										| 'emergingPlan'
										| 'enforcementList'
										| 'enforcementNotice'
										| 'enforcementNoticePlan'
										| 'environmentalAssessment'
										| 'generalSupporting'
										| 'groundAFeeReceipt'
										| 'groundASupporting'
										| 'groundBSupporting'
										| 'groundCSupporting'
										| 'groundDSupporting'
										| 'groundESupporting'
										| 'groundFSupporting'
										| 'groundGSupporting'
										| 'groundHSupporting'
										| 'groundISupporting'
										| 'groundJSupporting'
										| 'groundKSupporting'
										| 'hearingProcess'
										| 'historicEnglandConsultation'
										| 'inquiryCore'
										| 'inquiryPostEvent'
										| 'inspectorCorrespondence'
										| 'interestedPartyComment'
										| 'localDevelopmentOrder'
										| 'lpaCaseCorrespondence'
										| 'lpaCostsApplication'
										| 'lpaCostsCorrespondence'
										| 'lpaCostsDecisionLetter'
										| 'lpaCostsWithdrawal'
										| 'lpaEnforcementNotice'
										| 'lpaEnforcementNoticePlan'
										| 'lpaEnforcementNoticeWithdrawal'
										| 'lpaFinalComment'
										| 'lpaProofOfEvidence'
										| 'lpaQuestionnaire'
										| 'lpaStatement'
										| 'lpaWitnessesEvidence'
										| 'mainPartyCorrespondence'
										| 'newPlansDrawings'
										| 'noticeWithdrawal'
										| 'originalApplicationForm'
										| 'otherNewDocuments'
										| 'otherPartyRepresentations'
										| 'otherRelevantMatters'
										| 'otherRelevantPolicies'
										| 'ownershipCertificate'
										| 'planShowingExtentOfOrder'
										| 'planningContraventionNotice'
										| 'planningObligation'
										| 'planningOfficerReport'
										| 'planningPermission'
										| 'plansDrawings'
										| 'plansDrawingsLPA'
										| 'priorCorrespondenceWithPINS'
										| 'relatedApplications'
										| 'rule6ProofOfEvidence'
										| 'rule6Statement'
										| 'rule6WitnessesEvidence'
										| 'statementCommonGround'
										| 'stopNotice'
										| 'supplementaryPlanning'
										| 'treePreservationPlan'
										| 'uncategorised'
										| 'whoNotified'
										| 'whoNotifiedLetterToNeighbours'
										| 'whoNotifiedPressAdvert'
										| 'whoNotifiedSiteNotice';
									stage?:
										| 'appeal-decision'
										| 'appellant-case'
										| 'cancellation'
										| 'costs'
										| 'evidence'
										| 'final-comments'
										| 'internal'
										| 'lpa-questionnaire'
										| 'statements'
										| 'third-party-comments'
										| 'witnesses';
									documentURI: string;
									isLateEntry?: boolean;
									isDeleted?: boolean;
									versionAudit?:
										| {
												/** @format date-time */
												loggedAt: string;
												/** @format uuid */
												user: string;
												action: string;
												details: string;
										  }[]
										| null;
							  }[]
							| null;
				  }[]
				| null;
		};
		emergingPlan?: {
			caseId: number;
			folderId: number;
			path: string;
			documents:
				| {
						/** @format uuid */
						id: string;
						caseId?: number;
						folderId?: number;
						name: string;
						/** @format date-time */
						createdAt?: string;
						latestDocumentVersion?: {
							/** @format uuid */
							id: string;
							version: number;
							fileName?: string;
							originalFileName?: string;
							size?: number;
							mime?: string;
							/** @format date-time */
							createdAt?: string;
							/** @format date-time */
							dateReceived?: string;
							redactionStatus: 'no_redaction_required' | 'not_redacted' | 'redacted';
							virusCheckStatus: 'affected' | 'not_scanned' | 'scanned';
							documentType?:
								| 'additionalDocumentsLPA'
								| 'appealNotification'
								| 'appellantCase'
								| 'appellantCaseCorrespondence'
								| 'appellantCaseWithdrawalLetter'
								| 'appellantCostsApplication'
								| 'appellantCostsCorrespondence'
								| 'appellantCostsDecisionLetter'
								| 'appellantCostsWithdrawal'
								| 'appellantFinalComment'
								| 'appellantProofOfEvidence'
								| 'appellantStatement'
								| 'appellantWitnessesEvidence'
								| 'applicationDecisionLetter'
								| 'article4Direction'
								| 'caseDecisionLetter'
								| 'changedDescription'
								| 'communityInfrastructureLevy'
								| 'conservationDocuments'
								| 'conservationMap'
								| 'consultationResponses'
								| 'crossTeamCorrespondence'
								| 'definitiveMapAndStatementExtract'
								| 'definitiveMapStatement'
								| 'delegatedReport'
								| 'designAccessStatement'
								| 'designAccessStatementLPA'
								| 'developmentPlanPolicies'
								| 'discontinuanceNotice'
								| 'eiaEnvironmentalStatement'
								| 'eiaEnvironmentalStatementAppellant'
								| 'eiaScopingOpinion'
								| 'eiaScreeningDirection'
								| 'eiaScreeningOpinion'
								| 'emergingPlan'
								| 'enforcementList'
								| 'enforcementNotice'
								| 'enforcementNoticePlan'
								| 'environmentalAssessment'
								| 'generalSupporting'
								| 'groundAFeeReceipt'
								| 'groundASupporting'
								| 'groundBSupporting'
								| 'groundCSupporting'
								| 'groundDSupporting'
								| 'groundESupporting'
								| 'groundFSupporting'
								| 'groundGSupporting'
								| 'groundHSupporting'
								| 'groundISupporting'
								| 'groundJSupporting'
								| 'groundKSupporting'
								| 'hearingProcess'
								| 'historicEnglandConsultation'
								| 'inquiryCore'
								| 'inquiryPostEvent'
								| 'inspectorCorrespondence'
								| 'interestedPartyComment'
								| 'localDevelopmentOrder'
								| 'lpaCaseCorrespondence'
								| 'lpaCostsApplication'
								| 'lpaCostsCorrespondence'
								| 'lpaCostsDecisionLetter'
								| 'lpaCostsWithdrawal'
								| 'lpaEnforcementNotice'
								| 'lpaEnforcementNoticePlan'
								| 'lpaEnforcementNoticeWithdrawal'
								| 'lpaFinalComment'
								| 'lpaProofOfEvidence'
								| 'lpaQuestionnaire'
								| 'lpaStatement'
								| 'lpaWitnessesEvidence'
								| 'mainPartyCorrespondence'
								| 'newPlansDrawings'
								| 'noticeWithdrawal'
								| 'originalApplicationForm'
								| 'otherNewDocuments'
								| 'otherPartyRepresentations'
								| 'otherRelevantMatters'
								| 'otherRelevantPolicies'
								| 'ownershipCertificate'
								| 'planShowingExtentOfOrder'
								| 'planningContraventionNotice'
								| 'planningObligation'
								| 'planningOfficerReport'
								| 'planningPermission'
								| 'plansDrawings'
								| 'plansDrawingsLPA'
								| 'priorCorrespondenceWithPINS'
								| 'relatedApplications'
								| 'rule6ProofOfEvidence'
								| 'rule6Statement'
								| 'rule6WitnessesEvidence'
								| 'statementCommonGround'
								| 'stopNotice'
								| 'supplementaryPlanning'
								| 'treePreservationPlan'
								| 'uncategorised'
								| 'whoNotified'
								| 'whoNotifiedLetterToNeighbours'
								| 'whoNotifiedPressAdvert'
								| 'whoNotifiedSiteNotice';
							stage?:
								| 'appeal-decision'
								| 'appellant-case'
								| 'cancellation'
								| 'costs'
								| 'evidence'
								| 'final-comments'
								| 'internal'
								| 'lpa-questionnaire'
								| 'statements'
								| 'third-party-comments'
								| 'witnesses';
							documentURI: string;
							isLateEntry?: boolean;
							isDeleted?: boolean;
							versionAudit?:
								| {
										/** @format date-time */
										loggedAt: string;
										/** @format uuid */
										user: string;
										action: string;
										details: string;
								  }[]
								| null;
						} | null;
						allVersions?:
							| {
									/** @format uuid */
									id: string;
									version: number;
									fileName?: string;
									originalFileName?: string;
									size?: number;
									mime?: string;
									/** @format date-time */
									createdAt?: string;
									/** @format date-time */
									dateReceived?: string;
									redactionStatus: 'no_redaction_required' | 'not_redacted' | 'redacted';
									virusCheckStatus: 'affected' | 'not_scanned' | 'scanned';
									documentType?:
										| 'additionalDocumentsLPA'
										| 'appealNotification'
										| 'appellantCase'
										| 'appellantCaseCorrespondence'
										| 'appellantCaseWithdrawalLetter'
										| 'appellantCostsApplication'
										| 'appellantCostsCorrespondence'
										| 'appellantCostsDecisionLetter'
										| 'appellantCostsWithdrawal'
										| 'appellantFinalComment'
										| 'appellantProofOfEvidence'
										| 'appellantStatement'
										| 'appellantWitnessesEvidence'
										| 'applicationDecisionLetter'
										| 'article4Direction'
										| 'caseDecisionLetter'
										| 'changedDescription'
										| 'communityInfrastructureLevy'
										| 'conservationDocuments'
										| 'conservationMap'
										| 'consultationResponses'
										| 'crossTeamCorrespondence'
										| 'definitiveMapAndStatementExtract'
										| 'definitiveMapStatement'
										| 'delegatedReport'
										| 'designAccessStatement'
										| 'designAccessStatementLPA'
										| 'developmentPlanPolicies'
										| 'discontinuanceNotice'
										| 'eiaEnvironmentalStatement'
										| 'eiaEnvironmentalStatementAppellant'
										| 'eiaScopingOpinion'
										| 'eiaScreeningDirection'
										| 'eiaScreeningOpinion'
										| 'emergingPlan'
										| 'enforcementList'
										| 'enforcementNotice'
										| 'enforcementNoticePlan'
										| 'environmentalAssessment'
										| 'generalSupporting'
										| 'groundAFeeReceipt'
										| 'groundASupporting'
										| 'groundBSupporting'
										| 'groundCSupporting'
										| 'groundDSupporting'
										| 'groundESupporting'
										| 'groundFSupporting'
										| 'groundGSupporting'
										| 'groundHSupporting'
										| 'groundISupporting'
										| 'groundJSupporting'
										| 'groundKSupporting'
										| 'hearingProcess'
										| 'historicEnglandConsultation'
										| 'inquiryCore'
										| 'inquiryPostEvent'
										| 'inspectorCorrespondence'
										| 'interestedPartyComment'
										| 'localDevelopmentOrder'
										| 'lpaCaseCorrespondence'
										| 'lpaCostsApplication'
										| 'lpaCostsCorrespondence'
										| 'lpaCostsDecisionLetter'
										| 'lpaCostsWithdrawal'
										| 'lpaEnforcementNotice'
										| 'lpaEnforcementNoticePlan'
										| 'lpaEnforcementNoticeWithdrawal'
										| 'lpaFinalComment'
										| 'lpaProofOfEvidence'
										| 'lpaQuestionnaire'
										| 'lpaStatement'
										| 'lpaWitnessesEvidence'
										| 'mainPartyCorrespondence'
										| 'newPlansDrawings'
										| 'noticeWithdrawal'
										| 'originalApplicationForm'
										| 'otherNewDocuments'
										| 'otherPartyRepresentations'
										| 'otherRelevantMatters'
										| 'otherRelevantPolicies'
										| 'ownershipCertificate'
										| 'planShowingExtentOfOrder'
										| 'planningContraventionNotice'
										| 'planningObligation'
										| 'planningOfficerReport'
										| 'planningPermission'
										| 'plansDrawings'
										| 'plansDrawingsLPA'
										| 'priorCorrespondenceWithPINS'
										| 'relatedApplications'
										| 'rule6ProofOfEvidence'
										| 'rule6Statement'
										| 'rule6WitnessesEvidence'
										| 'statementCommonGround'
										| 'stopNotice'
										| 'supplementaryPlanning'
										| 'treePreservationPlan'
										| 'uncategorised'
										| 'whoNotified'
										| 'whoNotifiedLetterToNeighbours'
										| 'whoNotifiedPressAdvert'
										| 'whoNotifiedSiteNotice';
									stage?:
										| 'appeal-decision'
										| 'appellant-case'
										| 'cancellation'
										| 'costs'
										| 'evidence'
										| 'final-comments'
										| 'internal'
										| 'lpa-questionnaire'
										| 'statements'
										| 'third-party-comments'
										| 'witnesses';
									documentURI: string;
									isLateEntry?: boolean;
									isDeleted?: boolean;
									versionAudit?:
										| {
												/** @format date-time */
												loggedAt: string;
												/** @format uuid */
												user: string;
												action: string;
												details: string;
										  }[]
										| null;
							  }[]
							| null;
				  }[]
				| null;
		};
		consultationResponses?: {
			caseId: number;
			folderId: number;
			path: string;
			documents:
				| {
						/** @format uuid */
						id: string;
						caseId?: number;
						folderId?: number;
						name: string;
						/** @format date-time */
						createdAt?: string;
						latestDocumentVersion?: {
							/** @format uuid */
							id: string;
							version: number;
							fileName?: string;
							originalFileName?: string;
							size?: number;
							mime?: string;
							/** @format date-time */
							createdAt?: string;
							/** @format date-time */
							dateReceived?: string;
							redactionStatus: 'no_redaction_required' | 'not_redacted' | 'redacted';
							virusCheckStatus: 'affected' | 'not_scanned' | 'scanned';
							documentType?:
								| 'additionalDocumentsLPA'
								| 'appealNotification'
								| 'appellantCase'
								| 'appellantCaseCorrespondence'
								| 'appellantCaseWithdrawalLetter'
								| 'appellantCostsApplication'
								| 'appellantCostsCorrespondence'
								| 'appellantCostsDecisionLetter'
								| 'appellantCostsWithdrawal'
								| 'appellantFinalComment'
								| 'appellantProofOfEvidence'
								| 'appellantStatement'
								| 'appellantWitnessesEvidence'
								| 'applicationDecisionLetter'
								| 'article4Direction'
								| 'caseDecisionLetter'
								| 'changedDescription'
								| 'communityInfrastructureLevy'
								| 'conservationDocuments'
								| 'conservationMap'
								| 'consultationResponses'
								| 'crossTeamCorrespondence'
								| 'definitiveMapAndStatementExtract'
								| 'definitiveMapStatement'
								| 'delegatedReport'
								| 'designAccessStatement'
								| 'designAccessStatementLPA'
								| 'developmentPlanPolicies'
								| 'discontinuanceNotice'
								| 'eiaEnvironmentalStatement'
								| 'eiaEnvironmentalStatementAppellant'
								| 'eiaScopingOpinion'
								| 'eiaScreeningDirection'
								| 'eiaScreeningOpinion'
								| 'emergingPlan'
								| 'enforcementList'
								| 'enforcementNotice'
								| 'enforcementNoticePlan'
								| 'environmentalAssessment'
								| 'generalSupporting'
								| 'groundAFeeReceipt'
								| 'groundASupporting'
								| 'groundBSupporting'
								| 'groundCSupporting'
								| 'groundDSupporting'
								| 'groundESupporting'
								| 'groundFSupporting'
								| 'groundGSupporting'
								| 'groundHSupporting'
								| 'groundISupporting'
								| 'groundJSupporting'
								| 'groundKSupporting'
								| 'hearingProcess'
								| 'historicEnglandConsultation'
								| 'inquiryCore'
								| 'inquiryPostEvent'
								| 'inspectorCorrespondence'
								| 'interestedPartyComment'
								| 'localDevelopmentOrder'
								| 'lpaCaseCorrespondence'
								| 'lpaCostsApplication'
								| 'lpaCostsCorrespondence'
								| 'lpaCostsDecisionLetter'
								| 'lpaCostsWithdrawal'
								| 'lpaEnforcementNotice'
								| 'lpaEnforcementNoticePlan'
								| 'lpaEnforcementNoticeWithdrawal'
								| 'lpaFinalComment'
								| 'lpaProofOfEvidence'
								| 'lpaQuestionnaire'
								| 'lpaStatement'
								| 'lpaWitnessesEvidence'
								| 'mainPartyCorrespondence'
								| 'newPlansDrawings'
								| 'noticeWithdrawal'
								| 'originalApplicationForm'
								| 'otherNewDocuments'
								| 'otherPartyRepresentations'
								| 'otherRelevantMatters'
								| 'otherRelevantPolicies'
								| 'ownershipCertificate'
								| 'planShowingExtentOfOrder'
								| 'planningContraventionNotice'
								| 'planningObligation'
								| 'planningOfficerReport'
								| 'planningPermission'
								| 'plansDrawings'
								| 'plansDrawingsLPA'
								| 'priorCorrespondenceWithPINS'
								| 'relatedApplications'
								| 'rule6ProofOfEvidence'
								| 'rule6Statement'
								| 'rule6WitnessesEvidence'
								| 'statementCommonGround'
								| 'stopNotice'
								| 'supplementaryPlanning'
								| 'treePreservationPlan'
								| 'uncategorised'
								| 'whoNotified'
								| 'whoNotifiedLetterToNeighbours'
								| 'whoNotifiedPressAdvert'
								| 'whoNotifiedSiteNotice';
							stage?:
								| 'appeal-decision'
								| 'appellant-case'
								| 'cancellation'
								| 'costs'
								| 'evidence'
								| 'final-comments'
								| 'internal'
								| 'lpa-questionnaire'
								| 'statements'
								| 'third-party-comments'
								| 'witnesses';
							documentURI: string;
							isLateEntry?: boolean;
							isDeleted?: boolean;
							versionAudit?:
								| {
										/** @format date-time */
										loggedAt: string;
										/** @format uuid */
										user: string;
										action: string;
										details: string;
								  }[]
								| null;
						} | null;
						allVersions?:
							| {
									/** @format uuid */
									id: string;
									version: number;
									fileName?: string;
									originalFileName?: string;
									size?: number;
									mime?: string;
									/** @format date-time */
									createdAt?: string;
									/** @format date-time */
									dateReceived?: string;
									redactionStatus: 'no_redaction_required' | 'not_redacted' | 'redacted';
									virusCheckStatus: 'affected' | 'not_scanned' | 'scanned';
									documentType?:
										| 'additionalDocumentsLPA'
										| 'appealNotification'
										| 'appellantCase'
										| 'appellantCaseCorrespondence'
										| 'appellantCaseWithdrawalLetter'
										| 'appellantCostsApplication'
										| 'appellantCostsCorrespondence'
										| 'appellantCostsDecisionLetter'
										| 'appellantCostsWithdrawal'
										| 'appellantFinalComment'
										| 'appellantProofOfEvidence'
										| 'appellantStatement'
										| 'appellantWitnessesEvidence'
										| 'applicationDecisionLetter'
										| 'article4Direction'
										| 'caseDecisionLetter'
										| 'changedDescription'
										| 'communityInfrastructureLevy'
										| 'conservationDocuments'
										| 'conservationMap'
										| 'consultationResponses'
										| 'crossTeamCorrespondence'
										| 'definitiveMapAndStatementExtract'
										| 'definitiveMapStatement'
										| 'delegatedReport'
										| 'designAccessStatement'
										| 'designAccessStatementLPA'
										| 'developmentPlanPolicies'
										| 'discontinuanceNotice'
										| 'eiaEnvironmentalStatement'
										| 'eiaEnvironmentalStatementAppellant'
										| 'eiaScopingOpinion'
										| 'eiaScreeningDirection'
										| 'eiaScreeningOpinion'
										| 'emergingPlan'
										| 'enforcementList'
										| 'enforcementNotice'
										| 'enforcementNoticePlan'
										| 'environmentalAssessment'
										| 'generalSupporting'
										| 'groundAFeeReceipt'
										| 'groundASupporting'
										| 'groundBSupporting'
										| 'groundCSupporting'
										| 'groundDSupporting'
										| 'groundESupporting'
										| 'groundFSupporting'
										| 'groundGSupporting'
										| 'groundHSupporting'
										| 'groundISupporting'
										| 'groundJSupporting'
										| 'groundKSupporting'
										| 'hearingProcess'
										| 'historicEnglandConsultation'
										| 'inquiryCore'
										| 'inquiryPostEvent'
										| 'inspectorCorrespondence'
										| 'interestedPartyComment'
										| 'localDevelopmentOrder'
										| 'lpaCaseCorrespondence'
										| 'lpaCostsApplication'
										| 'lpaCostsCorrespondence'
										| 'lpaCostsDecisionLetter'
										| 'lpaCostsWithdrawal'
										| 'lpaEnforcementNotice'
										| 'lpaEnforcementNoticePlan'
										| 'lpaEnforcementNoticeWithdrawal'
										| 'lpaFinalComment'
										| 'lpaProofOfEvidence'
										| 'lpaQuestionnaire'
										| 'lpaStatement'
										| 'lpaWitnessesEvidence'
										| 'mainPartyCorrespondence'
										| 'newPlansDrawings'
										| 'noticeWithdrawal'
										| 'originalApplicationForm'
										| 'otherNewDocuments'
										| 'otherPartyRepresentations'
										| 'otherRelevantMatters'
										| 'otherRelevantPolicies'
										| 'ownershipCertificate'
										| 'planShowingExtentOfOrder'
										| 'planningContraventionNotice'
										| 'planningObligation'
										| 'planningOfficerReport'
										| 'planningPermission'
										| 'plansDrawings'
										| 'plansDrawingsLPA'
										| 'priorCorrespondenceWithPINS'
										| 'relatedApplications'
										| 'rule6ProofOfEvidence'
										| 'rule6Statement'
										| 'rule6WitnessesEvidence'
										| 'statementCommonGround'
										| 'stopNotice'
										| 'supplementaryPlanning'
										| 'treePreservationPlan'
										| 'uncategorised'
										| 'whoNotified'
										| 'whoNotifiedLetterToNeighbours'
										| 'whoNotifiedPressAdvert'
										| 'whoNotifiedSiteNotice';
									stage?:
										| 'appeal-decision'
										| 'appellant-case'
										| 'cancellation'
										| 'costs'
										| 'evidence'
										| 'final-comments'
										| 'internal'
										| 'lpa-questionnaire'
										| 'statements'
										| 'third-party-comments'
										| 'witnesses';
									documentURI: string;
									isLateEntry?: boolean;
									isDeleted?: boolean;
									versionAudit?:
										| {
												/** @format date-time */
												loggedAt: string;
												/** @format uuid */
												user: string;
												action: string;
												details: string;
										  }[]
										| null;
							  }[]
							| null;
				  }[]
				| null;
		};
		eiaEnvironmentalStatement?: {
			caseId: number;
			folderId: number;
			path: string;
			documents:
				| {
						/** @format uuid */
						id: string;
						caseId?: number;
						folderId?: number;
						name: string;
						/** @format date-time */
						createdAt?: string;
						latestDocumentVersion?: {
							/** @format uuid */
							id: string;
							version: number;
							fileName?: string;
							originalFileName?: string;
							size?: number;
							mime?: string;
							/** @format date-time */
							createdAt?: string;
							/** @format date-time */
							dateReceived?: string;
							redactionStatus: 'no_redaction_required' | 'not_redacted' | 'redacted';
							virusCheckStatus: 'affected' | 'not_scanned' | 'scanned';
							documentType?:
								| 'additionalDocumentsLPA'
								| 'appealNotification'
								| 'appellantCase'
								| 'appellantCaseCorrespondence'
								| 'appellantCaseWithdrawalLetter'
								| 'appellantCostsApplication'
								| 'appellantCostsCorrespondence'
								| 'appellantCostsDecisionLetter'
								| 'appellantCostsWithdrawal'
								| 'appellantFinalComment'
								| 'appellantProofOfEvidence'
								| 'appellantStatement'
								| 'appellantWitnessesEvidence'
								| 'applicationDecisionLetter'
								| 'article4Direction'
								| 'caseDecisionLetter'
								| 'changedDescription'
								| 'communityInfrastructureLevy'
								| 'conservationDocuments'
								| 'conservationMap'
								| 'consultationResponses'
								| 'crossTeamCorrespondence'
								| 'definitiveMapAndStatementExtract'
								| 'definitiveMapStatement'
								| 'delegatedReport'
								| 'designAccessStatement'
								| 'designAccessStatementLPA'
								| 'developmentPlanPolicies'
								| 'discontinuanceNotice'
								| 'eiaEnvironmentalStatement'
								| 'eiaEnvironmentalStatementAppellant'
								| 'eiaScopingOpinion'
								| 'eiaScreeningDirection'
								| 'eiaScreeningOpinion'
								| 'emergingPlan'
								| 'enforcementList'
								| 'enforcementNotice'
								| 'enforcementNoticePlan'
								| 'environmentalAssessment'
								| 'generalSupporting'
								| 'groundAFeeReceipt'
								| 'groundASupporting'
								| 'groundBSupporting'
								| 'groundCSupporting'
								| 'groundDSupporting'
								| 'groundESupporting'
								| 'groundFSupporting'
								| 'groundGSupporting'
								| 'groundHSupporting'
								| 'groundISupporting'
								| 'groundJSupporting'
								| 'groundKSupporting'
								| 'hearingProcess'
								| 'historicEnglandConsultation'
								| 'inquiryCore'
								| 'inquiryPostEvent'
								| 'inspectorCorrespondence'
								| 'interestedPartyComment'
								| 'localDevelopmentOrder'
								| 'lpaCaseCorrespondence'
								| 'lpaCostsApplication'
								| 'lpaCostsCorrespondence'
								| 'lpaCostsDecisionLetter'
								| 'lpaCostsWithdrawal'
								| 'lpaEnforcementNotice'
								| 'lpaEnforcementNoticePlan'
								| 'lpaEnforcementNoticeWithdrawal'
								| 'lpaFinalComment'
								| 'lpaProofOfEvidence'
								| 'lpaQuestionnaire'
								| 'lpaStatement'
								| 'lpaWitnessesEvidence'
								| 'mainPartyCorrespondence'
								| 'newPlansDrawings'
								| 'noticeWithdrawal'
								| 'originalApplicationForm'
								| 'otherNewDocuments'
								| 'otherPartyRepresentations'
								| 'otherRelevantMatters'
								| 'otherRelevantPolicies'
								| 'ownershipCertificate'
								| 'planShowingExtentOfOrder'
								| 'planningContraventionNotice'
								| 'planningObligation'
								| 'planningOfficerReport'
								| 'planningPermission'
								| 'plansDrawings'
								| 'plansDrawingsLPA'
								| 'priorCorrespondenceWithPINS'
								| 'relatedApplications'
								| 'rule6ProofOfEvidence'
								| 'rule6Statement'
								| 'rule6WitnessesEvidence'
								| 'statementCommonGround'
								| 'stopNotice'
								| 'supplementaryPlanning'
								| 'treePreservationPlan'
								| 'uncategorised'
								| 'whoNotified'
								| 'whoNotifiedLetterToNeighbours'
								| 'whoNotifiedPressAdvert'
								| 'whoNotifiedSiteNotice';
							stage?:
								| 'appeal-decision'
								| 'appellant-case'
								| 'cancellation'
								| 'costs'
								| 'evidence'
								| 'final-comments'
								| 'internal'
								| 'lpa-questionnaire'
								| 'statements'
								| 'third-party-comments'
								| 'witnesses';
							documentURI: string;
							isLateEntry?: boolean;
							isDeleted?: boolean;
							versionAudit?:
								| {
										/** @format date-time */
										loggedAt: string;
										/** @format uuid */
										user: string;
										action: string;
										details: string;
								  }[]
								| null;
						} | null;
						allVersions?:
							| {
									/** @format uuid */
									id: string;
									version: number;
									fileName?: string;
									originalFileName?: string;
									size?: number;
									mime?: string;
									/** @format date-time */
									createdAt?: string;
									/** @format date-time */
									dateReceived?: string;
									redactionStatus: 'no_redaction_required' | 'not_redacted' | 'redacted';
									virusCheckStatus: 'affected' | 'not_scanned' | 'scanned';
									documentType?:
										| 'additionalDocumentsLPA'
										| 'appealNotification'
										| 'appellantCase'
										| 'appellantCaseCorrespondence'
										| 'appellantCaseWithdrawalLetter'
										| 'appellantCostsApplication'
										| 'appellantCostsCorrespondence'
										| 'appellantCostsDecisionLetter'
										| 'appellantCostsWithdrawal'
										| 'appellantFinalComment'
										| 'appellantProofOfEvidence'
										| 'appellantStatement'
										| 'appellantWitnessesEvidence'
										| 'applicationDecisionLetter'
										| 'article4Direction'
										| 'caseDecisionLetter'
										| 'changedDescription'
										| 'communityInfrastructureLevy'
										| 'conservationDocuments'
										| 'conservationMap'
										| 'consultationResponses'
										| 'crossTeamCorrespondence'
										| 'definitiveMapAndStatementExtract'
										| 'definitiveMapStatement'
										| 'delegatedReport'
										| 'designAccessStatement'
										| 'designAccessStatementLPA'
										| 'developmentPlanPolicies'
										| 'discontinuanceNotice'
										| 'eiaEnvironmentalStatement'
										| 'eiaEnvironmentalStatementAppellant'
										| 'eiaScopingOpinion'
										| 'eiaScreeningDirection'
										| 'eiaScreeningOpinion'
										| 'emergingPlan'
										| 'enforcementList'
										| 'enforcementNotice'
										| 'enforcementNoticePlan'
										| 'environmentalAssessment'
										| 'generalSupporting'
										| 'groundAFeeReceipt'
										| 'groundASupporting'
										| 'groundBSupporting'
										| 'groundCSupporting'
										| 'groundDSupporting'
										| 'groundESupporting'
										| 'groundFSupporting'
										| 'groundGSupporting'
										| 'groundHSupporting'
										| 'groundISupporting'
										| 'groundJSupporting'
										| 'groundKSupporting'
										| 'hearingProcess'
										| 'historicEnglandConsultation'
										| 'inquiryCore'
										| 'inquiryPostEvent'
										| 'inspectorCorrespondence'
										| 'interestedPartyComment'
										| 'localDevelopmentOrder'
										| 'lpaCaseCorrespondence'
										| 'lpaCostsApplication'
										| 'lpaCostsCorrespondence'
										| 'lpaCostsDecisionLetter'
										| 'lpaCostsWithdrawal'
										| 'lpaEnforcementNotice'
										| 'lpaEnforcementNoticePlan'
										| 'lpaEnforcementNoticeWithdrawal'
										| 'lpaFinalComment'
										| 'lpaProofOfEvidence'
										| 'lpaQuestionnaire'
										| 'lpaStatement'
										| 'lpaWitnessesEvidence'
										| 'mainPartyCorrespondence'
										| 'newPlansDrawings'
										| 'noticeWithdrawal'
										| 'originalApplicationForm'
										| 'otherNewDocuments'
										| 'otherPartyRepresentations'
										| 'otherRelevantMatters'
										| 'otherRelevantPolicies'
										| 'ownershipCertificate'
										| 'planShowingExtentOfOrder'
										| 'planningContraventionNotice'
										| 'planningObligation'
										| 'planningOfficerReport'
										| 'planningPermission'
										| 'plansDrawings'
										| 'plansDrawingsLPA'
										| 'priorCorrespondenceWithPINS'
										| 'relatedApplications'
										| 'rule6ProofOfEvidence'
										| 'rule6Statement'
										| 'rule6WitnessesEvidence'
										| 'statementCommonGround'
										| 'stopNotice'
										| 'supplementaryPlanning'
										| 'treePreservationPlan'
										| 'uncategorised'
										| 'whoNotified'
										| 'whoNotifiedLetterToNeighbours'
										| 'whoNotifiedPressAdvert'
										| 'whoNotifiedSiteNotice';
									stage?:
										| 'appeal-decision'
										| 'appellant-case'
										| 'cancellation'
										| 'costs'
										| 'evidence'
										| 'final-comments'
										| 'internal'
										| 'lpa-questionnaire'
										| 'statements'
										| 'third-party-comments'
										| 'witnesses';
									documentURI: string;
									isLateEntry?: boolean;
									isDeleted?: boolean;
									versionAudit?:
										| {
												/** @format date-time */
												loggedAt: string;
												/** @format uuid */
												user: string;
												action: string;
												details: string;
										  }[]
										| null;
							  }[]
							| null;
				  }[]
				| null;
		};
		eiaScreeningOpinion?: {
			caseId: number;
			folderId: number;
			path: string;
			documents:
				| {
						/** @format uuid */
						id: string;
						caseId?: number;
						folderId?: number;
						name: string;
						/** @format date-time */
						createdAt?: string;
						latestDocumentVersion?: {
							/** @format uuid */
							id: string;
							version: number;
							fileName?: string;
							originalFileName?: string;
							size?: number;
							mime?: string;
							/** @format date-time */
							createdAt?: string;
							/** @format date-time */
							dateReceived?: string;
							redactionStatus: 'no_redaction_required' | 'not_redacted' | 'redacted';
							virusCheckStatus: 'affected' | 'not_scanned' | 'scanned';
							documentType?:
								| 'additionalDocumentsLPA'
								| 'appealNotification'
								| 'appellantCase'
								| 'appellantCaseCorrespondence'
								| 'appellantCaseWithdrawalLetter'
								| 'appellantCostsApplication'
								| 'appellantCostsCorrespondence'
								| 'appellantCostsDecisionLetter'
								| 'appellantCostsWithdrawal'
								| 'appellantFinalComment'
								| 'appellantProofOfEvidence'
								| 'appellantStatement'
								| 'appellantWitnessesEvidence'
								| 'applicationDecisionLetter'
								| 'article4Direction'
								| 'caseDecisionLetter'
								| 'changedDescription'
								| 'communityInfrastructureLevy'
								| 'conservationDocuments'
								| 'conservationMap'
								| 'consultationResponses'
								| 'crossTeamCorrespondence'
								| 'definitiveMapAndStatementExtract'
								| 'definitiveMapStatement'
								| 'delegatedReport'
								| 'designAccessStatement'
								| 'designAccessStatementLPA'
								| 'developmentPlanPolicies'
								| 'discontinuanceNotice'
								| 'eiaEnvironmentalStatement'
								| 'eiaEnvironmentalStatementAppellant'
								| 'eiaScopingOpinion'
								| 'eiaScreeningDirection'
								| 'eiaScreeningOpinion'
								| 'emergingPlan'
								| 'enforcementList'
								| 'enforcementNotice'
								| 'enforcementNoticePlan'
								| 'environmentalAssessment'
								| 'generalSupporting'
								| 'groundAFeeReceipt'
								| 'groundASupporting'
								| 'groundBSupporting'
								| 'groundCSupporting'
								| 'groundDSupporting'
								| 'groundESupporting'
								| 'groundFSupporting'
								| 'groundGSupporting'
								| 'groundHSupporting'
								| 'groundISupporting'
								| 'groundJSupporting'
								| 'groundKSupporting'
								| 'hearingProcess'
								| 'historicEnglandConsultation'
								| 'inquiryCore'
								| 'inquiryPostEvent'
								| 'inspectorCorrespondence'
								| 'interestedPartyComment'
								| 'localDevelopmentOrder'
								| 'lpaCaseCorrespondence'
								| 'lpaCostsApplication'
								| 'lpaCostsCorrespondence'
								| 'lpaCostsDecisionLetter'
								| 'lpaCostsWithdrawal'
								| 'lpaEnforcementNotice'
								| 'lpaEnforcementNoticePlan'
								| 'lpaEnforcementNoticeWithdrawal'
								| 'lpaFinalComment'
								| 'lpaProofOfEvidence'
								| 'lpaQuestionnaire'
								| 'lpaStatement'
								| 'lpaWitnessesEvidence'
								| 'mainPartyCorrespondence'
								| 'newPlansDrawings'
								| 'noticeWithdrawal'
								| 'originalApplicationForm'
								| 'otherNewDocuments'
								| 'otherPartyRepresentations'
								| 'otherRelevantMatters'
								| 'otherRelevantPolicies'
								| 'ownershipCertificate'
								| 'planShowingExtentOfOrder'
								| 'planningContraventionNotice'
								| 'planningObligation'
								| 'planningOfficerReport'
								| 'planningPermission'
								| 'plansDrawings'
								| 'plansDrawingsLPA'
								| 'priorCorrespondenceWithPINS'
								| 'relatedApplications'
								| 'rule6ProofOfEvidence'
								| 'rule6Statement'
								| 'rule6WitnessesEvidence'
								| 'statementCommonGround'
								| 'stopNotice'
								| 'supplementaryPlanning'
								| 'treePreservationPlan'
								| 'uncategorised'
								| 'whoNotified'
								| 'whoNotifiedLetterToNeighbours'
								| 'whoNotifiedPressAdvert'
								| 'whoNotifiedSiteNotice';
							stage?:
								| 'appeal-decision'
								| 'appellant-case'
								| 'cancellation'
								| 'costs'
								| 'evidence'
								| 'final-comments'
								| 'internal'
								| 'lpa-questionnaire'
								| 'statements'
								| 'third-party-comments'
								| 'witnesses';
							documentURI: string;
							isLateEntry?: boolean;
							isDeleted?: boolean;
							versionAudit?:
								| {
										/** @format date-time */
										loggedAt: string;
										/** @format uuid */
										user: string;
										action: string;
										details: string;
								  }[]
								| null;
						} | null;
						allVersions?:
							| {
									/** @format uuid */
									id: string;
									version: number;
									fileName?: string;
									originalFileName?: string;
									size?: number;
									mime?: string;
									/** @format date-time */
									createdAt?: string;
									/** @format date-time */
									dateReceived?: string;
									redactionStatus: 'no_redaction_required' | 'not_redacted' | 'redacted';
									virusCheckStatus: 'affected' | 'not_scanned' | 'scanned';
									documentType?:
										| 'additionalDocumentsLPA'
										| 'appealNotification'
										| 'appellantCase'
										| 'appellantCaseCorrespondence'
										| 'appellantCaseWithdrawalLetter'
										| 'appellantCostsApplication'
										| 'appellantCostsCorrespondence'
										| 'appellantCostsDecisionLetter'
										| 'appellantCostsWithdrawal'
										| 'appellantFinalComment'
										| 'appellantProofOfEvidence'
										| 'appellantStatement'
										| 'appellantWitnessesEvidence'
										| 'applicationDecisionLetter'
										| 'article4Direction'
										| 'caseDecisionLetter'
										| 'changedDescription'
										| 'communityInfrastructureLevy'
										| 'conservationDocuments'
										| 'conservationMap'
										| 'consultationResponses'
										| 'crossTeamCorrespondence'
										| 'definitiveMapAndStatementExtract'
										| 'definitiveMapStatement'
										| 'delegatedReport'
										| 'designAccessStatement'
										| 'designAccessStatementLPA'
										| 'developmentPlanPolicies'
										| 'discontinuanceNotice'
										| 'eiaEnvironmentalStatement'
										| 'eiaEnvironmentalStatementAppellant'
										| 'eiaScopingOpinion'
										| 'eiaScreeningDirection'
										| 'eiaScreeningOpinion'
										| 'emergingPlan'
										| 'enforcementList'
										| 'enforcementNotice'
										| 'enforcementNoticePlan'
										| 'environmentalAssessment'
										| 'generalSupporting'
										| 'groundAFeeReceipt'
										| 'groundASupporting'
										| 'groundBSupporting'
										| 'groundCSupporting'
										| 'groundDSupporting'
										| 'groundESupporting'
										| 'groundFSupporting'
										| 'groundGSupporting'
										| 'groundHSupporting'
										| 'groundISupporting'
										| 'groundJSupporting'
										| 'groundKSupporting'
										| 'hearingProcess'
										| 'historicEnglandConsultation'
										| 'inquiryCore'
										| 'inquiryPostEvent'
										| 'inspectorCorrespondence'
										| 'interestedPartyComment'
										| 'localDevelopmentOrder'
										| 'lpaCaseCorrespondence'
										| 'lpaCostsApplication'
										| 'lpaCostsCorrespondence'
										| 'lpaCostsDecisionLetter'
										| 'lpaCostsWithdrawal'
										| 'lpaEnforcementNotice'
										| 'lpaEnforcementNoticePlan'
										| 'lpaEnforcementNoticeWithdrawal'
										| 'lpaFinalComment'
										| 'lpaProofOfEvidence'
										| 'lpaQuestionnaire'
										| 'lpaStatement'
										| 'lpaWitnessesEvidence'
										| 'mainPartyCorrespondence'
										| 'newPlansDrawings'
										| 'noticeWithdrawal'
										| 'originalApplicationForm'
										| 'otherNewDocuments'
										| 'otherPartyRepresentations'
										| 'otherRelevantMatters'
										| 'otherRelevantPolicies'
										| 'ownershipCertificate'
										| 'planShowingExtentOfOrder'
										| 'planningContraventionNotice'
										| 'planningObligation'
										| 'planningOfficerReport'
										| 'planningPermission'
										| 'plansDrawings'
										| 'plansDrawingsLPA'
										| 'priorCorrespondenceWithPINS'
										| 'relatedApplications'
										| 'rule6ProofOfEvidence'
										| 'rule6Statement'
										| 'rule6WitnessesEvidence'
										| 'statementCommonGround'
										| 'stopNotice'
										| 'supplementaryPlanning'
										| 'treePreservationPlan'
										| 'uncategorised'
										| 'whoNotified'
										| 'whoNotifiedLetterToNeighbours'
										| 'whoNotifiedPressAdvert'
										| 'whoNotifiedSiteNotice';
									stage?:
										| 'appeal-decision'
										| 'appellant-case'
										| 'cancellation'
										| 'costs'
										| 'evidence'
										| 'final-comments'
										| 'internal'
										| 'lpa-questionnaire'
										| 'statements'
										| 'third-party-comments'
										| 'witnesses';
									documentURI: string;
									isLateEntry?: boolean;
									isDeleted?: boolean;
									versionAudit?:
										| {
												/** @format date-time */
												loggedAt: string;
												/** @format uuid */
												user: string;
												action: string;
												details: string;
										  }[]
										| null;
							  }[]
							| null;
				  }[]
				| null;
		};
		eiaScreeningDirection?: {
			caseId: number;
			folderId: number;
			path: string;
			documents:
				| {
						/** @format uuid */
						id: string;
						caseId?: number;
						folderId?: number;
						name: string;
						/** @format date-time */
						createdAt?: string;
						latestDocumentVersion?: {
							/** @format uuid */
							id: string;
							version: number;
							fileName?: string;
							originalFileName?: string;
							size?: number;
							mime?: string;
							/** @format date-time */
							createdAt?: string;
							/** @format date-time */
							dateReceived?: string;
							redactionStatus: 'no_redaction_required' | 'not_redacted' | 'redacted';
							virusCheckStatus: 'affected' | 'not_scanned' | 'scanned';
							documentType?:
								| 'additionalDocumentsLPA'
								| 'appealNotification'
								| 'appellantCase'
								| 'appellantCaseCorrespondence'
								| 'appellantCaseWithdrawalLetter'
								| 'appellantCostsApplication'
								| 'appellantCostsCorrespondence'
								| 'appellantCostsDecisionLetter'
								| 'appellantCostsWithdrawal'
								| 'appellantFinalComment'
								| 'appellantProofOfEvidence'
								| 'appellantStatement'
								| 'appellantWitnessesEvidence'
								| 'applicationDecisionLetter'
								| 'article4Direction'
								| 'caseDecisionLetter'
								| 'changedDescription'
								| 'communityInfrastructureLevy'
								| 'conservationDocuments'
								| 'conservationMap'
								| 'consultationResponses'
								| 'crossTeamCorrespondence'
								| 'definitiveMapAndStatementExtract'
								| 'definitiveMapStatement'
								| 'delegatedReport'
								| 'designAccessStatement'
								| 'designAccessStatementLPA'
								| 'developmentPlanPolicies'
								| 'discontinuanceNotice'
								| 'eiaEnvironmentalStatement'
								| 'eiaEnvironmentalStatementAppellant'
								| 'eiaScopingOpinion'
								| 'eiaScreeningDirection'
								| 'eiaScreeningOpinion'
								| 'emergingPlan'
								| 'enforcementList'
								| 'enforcementNotice'
								| 'enforcementNoticePlan'
								| 'environmentalAssessment'
								| 'generalSupporting'
								| 'groundAFeeReceipt'
								| 'groundASupporting'
								| 'groundBSupporting'
								| 'groundCSupporting'
								| 'groundDSupporting'
								| 'groundESupporting'
								| 'groundFSupporting'
								| 'groundGSupporting'
								| 'groundHSupporting'
								| 'groundISupporting'
								| 'groundJSupporting'
								| 'groundKSupporting'
								| 'hearingProcess'
								| 'historicEnglandConsultation'
								| 'inquiryCore'
								| 'inquiryPostEvent'
								| 'inspectorCorrespondence'
								| 'interestedPartyComment'
								| 'localDevelopmentOrder'
								| 'lpaCaseCorrespondence'
								| 'lpaCostsApplication'
								| 'lpaCostsCorrespondence'
								| 'lpaCostsDecisionLetter'
								| 'lpaCostsWithdrawal'
								| 'lpaEnforcementNotice'
								| 'lpaEnforcementNoticePlan'
								| 'lpaEnforcementNoticeWithdrawal'
								| 'lpaFinalComment'
								| 'lpaProofOfEvidence'
								| 'lpaQuestionnaire'
								| 'lpaStatement'
								| 'lpaWitnessesEvidence'
								| 'mainPartyCorrespondence'
								| 'newPlansDrawings'
								| 'noticeWithdrawal'
								| 'originalApplicationForm'
								| 'otherNewDocuments'
								| 'otherPartyRepresentations'
								| 'otherRelevantMatters'
								| 'otherRelevantPolicies'
								| 'ownershipCertificate'
								| 'planShowingExtentOfOrder'
								| 'planningContraventionNotice'
								| 'planningObligation'
								| 'planningOfficerReport'
								| 'planningPermission'
								| 'plansDrawings'
								| 'plansDrawingsLPA'
								| 'priorCorrespondenceWithPINS'
								| 'relatedApplications'
								| 'rule6ProofOfEvidence'
								| 'rule6Statement'
								| 'rule6WitnessesEvidence'
								| 'statementCommonGround'
								| 'stopNotice'
								| 'supplementaryPlanning'
								| 'treePreservationPlan'
								| 'uncategorised'
								| 'whoNotified'
								| 'whoNotifiedLetterToNeighbours'
								| 'whoNotifiedPressAdvert'
								| 'whoNotifiedSiteNotice';
							stage?:
								| 'appeal-decision'
								| 'appellant-case'
								| 'cancellation'
								| 'costs'
								| 'evidence'
								| 'final-comments'
								| 'internal'
								| 'lpa-questionnaire'
								| 'statements'
								| 'third-party-comments'
								| 'witnesses';
							documentURI: string;
							isLateEntry?: boolean;
							isDeleted?: boolean;
							versionAudit?:
								| {
										/** @format date-time */
										loggedAt: string;
										/** @format uuid */
										user: string;
										action: string;
										details: string;
								  }[]
								| null;
						} | null;
						allVersions?:
							| {
									/** @format uuid */
									id: string;
									version: number;
									fileName?: string;
									originalFileName?: string;
									size?: number;
									mime?: string;
									/** @format date-time */
									createdAt?: string;
									/** @format date-time */
									dateReceived?: string;
									redactionStatus: 'no_redaction_required' | 'not_redacted' | 'redacted';
									virusCheckStatus: 'affected' | 'not_scanned' | 'scanned';
									documentType?:
										| 'additionalDocumentsLPA'
										| 'appealNotification'
										| 'appellantCase'
										| 'appellantCaseCorrespondence'
										| 'appellantCaseWithdrawalLetter'
										| 'appellantCostsApplication'
										| 'appellantCostsCorrespondence'
										| 'appellantCostsDecisionLetter'
										| 'appellantCostsWithdrawal'
										| 'appellantFinalComment'
										| 'appellantProofOfEvidence'
										| 'appellantStatement'
										| 'appellantWitnessesEvidence'
										| 'applicationDecisionLetter'
										| 'article4Direction'
										| 'caseDecisionLetter'
										| 'changedDescription'
										| 'communityInfrastructureLevy'
										| 'conservationDocuments'
										| 'conservationMap'
										| 'consultationResponses'
										| 'crossTeamCorrespondence'
										| 'definitiveMapAndStatementExtract'
										| 'definitiveMapStatement'
										| 'delegatedReport'
										| 'designAccessStatement'
										| 'designAccessStatementLPA'
										| 'developmentPlanPolicies'
										| 'discontinuanceNotice'
										| 'eiaEnvironmentalStatement'
										| 'eiaEnvironmentalStatementAppellant'
										| 'eiaScopingOpinion'
										| 'eiaScreeningDirection'
										| 'eiaScreeningOpinion'
										| 'emergingPlan'
										| 'enforcementList'
										| 'enforcementNotice'
										| 'enforcementNoticePlan'
										| 'environmentalAssessment'
										| 'generalSupporting'
										| 'groundAFeeReceipt'
										| 'groundASupporting'
										| 'groundBSupporting'
										| 'groundCSupporting'
										| 'groundDSupporting'
										| 'groundESupporting'
										| 'groundFSupporting'
										| 'groundGSupporting'
										| 'groundHSupporting'
										| 'groundISupporting'
										| 'groundJSupporting'
										| 'groundKSupporting'
										| 'hearingProcess'
										| 'historicEnglandConsultation'
										| 'inquiryCore'
										| 'inquiryPostEvent'
										| 'inspectorCorrespondence'
										| 'interestedPartyComment'
										| 'localDevelopmentOrder'
										| 'lpaCaseCorrespondence'
										| 'lpaCostsApplication'
										| 'lpaCostsCorrespondence'
										| 'lpaCostsDecisionLetter'
										| 'lpaCostsWithdrawal'
										| 'lpaEnforcementNotice'
										| 'lpaEnforcementNoticePlan'
										| 'lpaEnforcementNoticeWithdrawal'
										| 'lpaFinalComment'
										| 'lpaProofOfEvidence'
										| 'lpaQuestionnaire'
										| 'lpaStatement'
										| 'lpaWitnessesEvidence'
										| 'mainPartyCorrespondence'
										| 'newPlansDrawings'
										| 'noticeWithdrawal'
										| 'originalApplicationForm'
										| 'otherNewDocuments'
										| 'otherPartyRepresentations'
										| 'otherRelevantMatters'
										| 'otherRelevantPolicies'
										| 'ownershipCertificate'
										| 'planShowingExtentOfOrder'
										| 'planningContraventionNotice'
										| 'planningObligation'
										| 'planningOfficerReport'
										| 'planningPermission'
										| 'plansDrawings'
										| 'plansDrawingsLPA'
										| 'priorCorrespondenceWithPINS'
										| 'relatedApplications'
										| 'rule6ProofOfEvidence'
										| 'rule6Statement'
										| 'rule6WitnessesEvidence'
										| 'statementCommonGround'
										| 'stopNotice'
										| 'supplementaryPlanning'
										| 'treePreservationPlan'
										| 'uncategorised'
										| 'whoNotified'
										| 'whoNotifiedLetterToNeighbours'
										| 'whoNotifiedPressAdvert'
										| 'whoNotifiedSiteNotice';
									stage?:
										| 'appeal-decision'
										| 'appellant-case'
										| 'cancellation'
										| 'costs'
										| 'evidence'
										| 'final-comments'
										| 'internal'
										| 'lpa-questionnaire'
										| 'statements'
										| 'third-party-comments'
										| 'witnesses';
									documentURI: string;
									isLateEntry?: boolean;
									isDeleted?: boolean;
									versionAudit?:
										| {
												/** @format date-time */
												loggedAt: string;
												/** @format uuid */
												user: string;
												action: string;
												details: string;
										  }[]
										| null;
							  }[]
							| null;
				  }[]
				| null;
		};
		eiaScopingOpinion?: {
			caseId: number;
			folderId: number;
			path: string;
			documents:
				| {
						/** @format uuid */
						id: string;
						caseId?: number;
						folderId?: number;
						name: string;
						/** @format date-time */
						createdAt?: string;
						latestDocumentVersion?: {
							/** @format uuid */
							id: string;
							version: number;
							fileName?: string;
							originalFileName?: string;
							size?: number;
							mime?: string;
							/** @format date-time */
							createdAt?: string;
							/** @format date-time */
							dateReceived?: string;
							redactionStatus: 'no_redaction_required' | 'not_redacted' | 'redacted';
							virusCheckStatus: 'affected' | 'not_scanned' | 'scanned';
							documentType?:
								| 'additionalDocumentsLPA'
								| 'appealNotification'
								| 'appellantCase'
								| 'appellantCaseCorrespondence'
								| 'appellantCaseWithdrawalLetter'
								| 'appellantCostsApplication'
								| 'appellantCostsCorrespondence'
								| 'appellantCostsDecisionLetter'
								| 'appellantCostsWithdrawal'
								| 'appellantFinalComment'
								| 'appellantProofOfEvidence'
								| 'appellantStatement'
								| 'appellantWitnessesEvidence'
								| 'applicationDecisionLetter'
								| 'article4Direction'
								| 'caseDecisionLetter'
								| 'changedDescription'
								| 'communityInfrastructureLevy'
								| 'conservationDocuments'
								| 'conservationMap'
								| 'consultationResponses'
								| 'crossTeamCorrespondence'
								| 'definitiveMapAndStatementExtract'
								| 'definitiveMapStatement'
								| 'delegatedReport'
								| 'designAccessStatement'
								| 'designAccessStatementLPA'
								| 'developmentPlanPolicies'
								| 'discontinuanceNotice'
								| 'eiaEnvironmentalStatement'
								| 'eiaEnvironmentalStatementAppellant'
								| 'eiaScopingOpinion'
								| 'eiaScreeningDirection'
								| 'eiaScreeningOpinion'
								| 'emergingPlan'
								| 'enforcementList'
								| 'enforcementNotice'
								| 'enforcementNoticePlan'
								| 'environmentalAssessment'
								| 'generalSupporting'
								| 'groundAFeeReceipt'
								| 'groundASupporting'
								| 'groundBSupporting'
								| 'groundCSupporting'
								| 'groundDSupporting'
								| 'groundESupporting'
								| 'groundFSupporting'
								| 'groundGSupporting'
								| 'groundHSupporting'
								| 'groundISupporting'
								| 'groundJSupporting'
								| 'groundKSupporting'
								| 'hearingProcess'
								| 'historicEnglandConsultation'
								| 'inquiryCore'
								| 'inquiryPostEvent'
								| 'inspectorCorrespondence'
								| 'interestedPartyComment'
								| 'localDevelopmentOrder'
								| 'lpaCaseCorrespondence'
								| 'lpaCostsApplication'
								| 'lpaCostsCorrespondence'
								| 'lpaCostsDecisionLetter'
								| 'lpaCostsWithdrawal'
								| 'lpaEnforcementNotice'
								| 'lpaEnforcementNoticePlan'
								| 'lpaEnforcementNoticeWithdrawal'
								| 'lpaFinalComment'
								| 'lpaProofOfEvidence'
								| 'lpaQuestionnaire'
								| 'lpaStatement'
								| 'lpaWitnessesEvidence'
								| 'mainPartyCorrespondence'
								| 'newPlansDrawings'
								| 'noticeWithdrawal'
								| 'originalApplicationForm'
								| 'otherNewDocuments'
								| 'otherPartyRepresentations'
								| 'otherRelevantMatters'
								| 'otherRelevantPolicies'
								| 'ownershipCertificate'
								| 'planShowingExtentOfOrder'
								| 'planningContraventionNotice'
								| 'planningObligation'
								| 'planningOfficerReport'
								| 'planningPermission'
								| 'plansDrawings'
								| 'plansDrawingsLPA'
								| 'priorCorrespondenceWithPINS'
								| 'relatedApplications'
								| 'rule6ProofOfEvidence'
								| 'rule6Statement'
								| 'rule6WitnessesEvidence'
								| 'statementCommonGround'
								| 'stopNotice'
								| 'supplementaryPlanning'
								| 'treePreservationPlan'
								| 'uncategorised'
								| 'whoNotified'
								| 'whoNotifiedLetterToNeighbours'
								| 'whoNotifiedPressAdvert'
								| 'whoNotifiedSiteNotice';
							stage?:
								| 'appeal-decision'
								| 'appellant-case'
								| 'cancellation'
								| 'costs'
								| 'evidence'
								| 'final-comments'
								| 'internal'
								| 'lpa-questionnaire'
								| 'statements'
								| 'third-party-comments'
								| 'witnesses';
							documentURI: string;
							isLateEntry?: boolean;
							isDeleted?: boolean;
							versionAudit?:
								| {
										/** @format date-time */
										loggedAt: string;
										/** @format uuid */
										user: string;
										action: string;
										details: string;
								  }[]
								| null;
						} | null;
						allVersions?:
							| {
									/** @format uuid */
									id: string;
									version: number;
									fileName?: string;
									originalFileName?: string;
									size?: number;
									mime?: string;
									/** @format date-time */
									createdAt?: string;
									/** @format date-time */
									dateReceived?: string;
									redactionStatus: 'no_redaction_required' | 'not_redacted' | 'redacted';
									virusCheckStatus: 'affected' | 'not_scanned' | 'scanned';
									documentType?:
										| 'additionalDocumentsLPA'
										| 'appealNotification'
										| 'appellantCase'
										| 'appellantCaseCorrespondence'
										| 'appellantCaseWithdrawalLetter'
										| 'appellantCostsApplication'
										| 'appellantCostsCorrespondence'
										| 'appellantCostsDecisionLetter'
										| 'appellantCostsWithdrawal'
										| 'appellantFinalComment'
										| 'appellantProofOfEvidence'
										| 'appellantStatement'
										| 'appellantWitnessesEvidence'
										| 'applicationDecisionLetter'
										| 'article4Direction'
										| 'caseDecisionLetter'
										| 'changedDescription'
										| 'communityInfrastructureLevy'
										| 'conservationDocuments'
										| 'conservationMap'
										| 'consultationResponses'
										| 'crossTeamCorrespondence'
										| 'definitiveMapAndStatementExtract'
										| 'definitiveMapStatement'
										| 'delegatedReport'
										| 'designAccessStatement'
										| 'designAccessStatementLPA'
										| 'developmentPlanPolicies'
										| 'discontinuanceNotice'
										| 'eiaEnvironmentalStatement'
										| 'eiaEnvironmentalStatementAppellant'
										| 'eiaScopingOpinion'
										| 'eiaScreeningDirection'
										| 'eiaScreeningOpinion'
										| 'emergingPlan'
										| 'enforcementList'
										| 'enforcementNotice'
										| 'enforcementNoticePlan'
										| 'environmentalAssessment'
										| 'generalSupporting'
										| 'groundAFeeReceipt'
										| 'groundASupporting'
										| 'groundBSupporting'
										| 'groundCSupporting'
										| 'groundDSupporting'
										| 'groundESupporting'
										| 'groundFSupporting'
										| 'groundGSupporting'
										| 'groundHSupporting'
										| 'groundISupporting'
										| 'groundJSupporting'
										| 'groundKSupporting'
										| 'hearingProcess'
										| 'historicEnglandConsultation'
										| 'inquiryCore'
										| 'inquiryPostEvent'
										| 'inspectorCorrespondence'
										| 'interestedPartyComment'
										| 'localDevelopmentOrder'
										| 'lpaCaseCorrespondence'
										| 'lpaCostsApplication'
										| 'lpaCostsCorrespondence'
										| 'lpaCostsDecisionLetter'
										| 'lpaCostsWithdrawal'
										| 'lpaEnforcementNotice'
										| 'lpaEnforcementNoticePlan'
										| 'lpaEnforcementNoticeWithdrawal'
										| 'lpaFinalComment'
										| 'lpaProofOfEvidence'
										| 'lpaQuestionnaire'
										| 'lpaStatement'
										| 'lpaWitnessesEvidence'
										| 'mainPartyCorrespondence'
										| 'newPlansDrawings'
										| 'noticeWithdrawal'
										| 'originalApplicationForm'
										| 'otherNewDocuments'
										| 'otherPartyRepresentations'
										| 'otherRelevantMatters'
										| 'otherRelevantPolicies'
										| 'ownershipCertificate'
										| 'planShowingExtentOfOrder'
										| 'planningContraventionNotice'
										| 'planningObligation'
										| 'planningOfficerReport'
										| 'planningPermission'
										| 'plansDrawings'
										| 'plansDrawingsLPA'
										| 'priorCorrespondenceWithPINS'
										| 'relatedApplications'
										| 'rule6ProofOfEvidence'
										| 'rule6Statement'
										| 'rule6WitnessesEvidence'
										| 'statementCommonGround'
										| 'stopNotice'
										| 'supplementaryPlanning'
										| 'treePreservationPlan'
										| 'uncategorised'
										| 'whoNotified'
										| 'whoNotifiedLetterToNeighbours'
										| 'whoNotifiedPressAdvert'
										| 'whoNotifiedSiteNotice';
									stage?:
										| 'appeal-decision'
										| 'appellant-case'
										| 'cancellation'
										| 'costs'
										| 'evidence'
										| 'final-comments'
										| 'internal'
										| 'lpa-questionnaire'
										| 'statements'
										| 'third-party-comments'
										| 'witnesses';
									documentURI: string;
									isLateEntry?: boolean;
									isDeleted?: boolean;
									versionAudit?:
										| {
												/** @format date-time */
												loggedAt: string;
												/** @format uuid */
												user: string;
												action: string;
												details: string;
										  }[]
										| null;
							  }[]
							| null;
				  }[]
				| null;
		};
		lpaCaseCorrespondence?: {
			caseId: number;
			folderId: number;
			path: string;
			documents:
				| {
						/** @format uuid */
						id: string;
						caseId?: number;
						folderId?: number;
						name: string;
						/** @format date-time */
						createdAt?: string;
						latestDocumentVersion?: {
							/** @format uuid */
							id: string;
							version: number;
							fileName?: string;
							originalFileName?: string;
							size?: number;
							mime?: string;
							/** @format date-time */
							createdAt?: string;
							/** @format date-time */
							dateReceived?: string;
							redactionStatus: 'no_redaction_required' | 'not_redacted' | 'redacted';
							virusCheckStatus: 'affected' | 'not_scanned' | 'scanned';
							documentType?:
								| 'additionalDocumentsLPA'
								| 'appealNotification'
								| 'appellantCase'
								| 'appellantCaseCorrespondence'
								| 'appellantCaseWithdrawalLetter'
								| 'appellantCostsApplication'
								| 'appellantCostsCorrespondence'
								| 'appellantCostsDecisionLetter'
								| 'appellantCostsWithdrawal'
								| 'appellantFinalComment'
								| 'appellantProofOfEvidence'
								| 'appellantStatement'
								| 'appellantWitnessesEvidence'
								| 'applicationDecisionLetter'
								| 'article4Direction'
								| 'caseDecisionLetter'
								| 'changedDescription'
								| 'communityInfrastructureLevy'
								| 'conservationDocuments'
								| 'conservationMap'
								| 'consultationResponses'
								| 'crossTeamCorrespondence'
								| 'definitiveMapAndStatementExtract'
								| 'definitiveMapStatement'
								| 'delegatedReport'
								| 'designAccessStatement'
								| 'designAccessStatementLPA'
								| 'developmentPlanPolicies'
								| 'discontinuanceNotice'
								| 'eiaEnvironmentalStatement'
								| 'eiaEnvironmentalStatementAppellant'
								| 'eiaScopingOpinion'
								| 'eiaScreeningDirection'
								| 'eiaScreeningOpinion'
								| 'emergingPlan'
								| 'enforcementList'
								| 'enforcementNotice'
								| 'enforcementNoticePlan'
								| 'environmentalAssessment'
								| 'generalSupporting'
								| 'groundAFeeReceipt'
								| 'groundASupporting'
								| 'groundBSupporting'
								| 'groundCSupporting'
								| 'groundDSupporting'
								| 'groundESupporting'
								| 'groundFSupporting'
								| 'groundGSupporting'
								| 'groundHSupporting'
								| 'groundISupporting'
								| 'groundJSupporting'
								| 'groundKSupporting'
								| 'hearingProcess'
								| 'historicEnglandConsultation'
								| 'inquiryCore'
								| 'inquiryPostEvent'
								| 'inspectorCorrespondence'
								| 'interestedPartyComment'
								| 'localDevelopmentOrder'
								| 'lpaCaseCorrespondence'
								| 'lpaCostsApplication'
								| 'lpaCostsCorrespondence'
								| 'lpaCostsDecisionLetter'
								| 'lpaCostsWithdrawal'
								| 'lpaEnforcementNotice'
								| 'lpaEnforcementNoticePlan'
								| 'lpaEnforcementNoticeWithdrawal'
								| 'lpaFinalComment'
								| 'lpaProofOfEvidence'
								| 'lpaQuestionnaire'
								| 'lpaStatement'
								| 'lpaWitnessesEvidence'
								| 'mainPartyCorrespondence'
								| 'newPlansDrawings'
								| 'noticeWithdrawal'
								| 'originalApplicationForm'
								| 'otherNewDocuments'
								| 'otherPartyRepresentations'
								| 'otherRelevantMatters'
								| 'otherRelevantPolicies'
								| 'ownershipCertificate'
								| 'planShowingExtentOfOrder'
								| 'planningContraventionNotice'
								| 'planningObligation'
								| 'planningOfficerReport'
								| 'planningPermission'
								| 'plansDrawings'
								| 'plansDrawingsLPA'
								| 'priorCorrespondenceWithPINS'
								| 'relatedApplications'
								| 'rule6ProofOfEvidence'
								| 'rule6Statement'
								| 'rule6WitnessesEvidence'
								| 'statementCommonGround'
								| 'stopNotice'
								| 'supplementaryPlanning'
								| 'treePreservationPlan'
								| 'uncategorised'
								| 'whoNotified'
								| 'whoNotifiedLetterToNeighbours'
								| 'whoNotifiedPressAdvert'
								| 'whoNotifiedSiteNotice';
							stage?:
								| 'appeal-decision'
								| 'appellant-case'
								| 'cancellation'
								| 'costs'
								| 'evidence'
								| 'final-comments'
								| 'internal'
								| 'lpa-questionnaire'
								| 'statements'
								| 'third-party-comments'
								| 'witnesses';
							documentURI: string;
							isLateEntry?: boolean;
							isDeleted?: boolean;
							versionAudit?:
								| {
										/** @format date-time */
										loggedAt: string;
										/** @format uuid */
										user: string;
										action: string;
										details: string;
								  }[]
								| null;
						} | null;
						allVersions?:
							| {
									/** @format uuid */
									id: string;
									version: number;
									fileName?: string;
									originalFileName?: string;
									size?: number;
									mime?: string;
									/** @format date-time */
									createdAt?: string;
									/** @format date-time */
									dateReceived?: string;
									redactionStatus: 'no_redaction_required' | 'not_redacted' | 'redacted';
									virusCheckStatus: 'affected' | 'not_scanned' | 'scanned';
									documentType?:
										| 'additionalDocumentsLPA'
										| 'appealNotification'
										| 'appellantCase'
										| 'appellantCaseCorrespondence'
										| 'appellantCaseWithdrawalLetter'
										| 'appellantCostsApplication'
										| 'appellantCostsCorrespondence'
										| 'appellantCostsDecisionLetter'
										| 'appellantCostsWithdrawal'
										| 'appellantFinalComment'
										| 'appellantProofOfEvidence'
										| 'appellantStatement'
										| 'appellantWitnessesEvidence'
										| 'applicationDecisionLetter'
										| 'article4Direction'
										| 'caseDecisionLetter'
										| 'changedDescription'
										| 'communityInfrastructureLevy'
										| 'conservationDocuments'
										| 'conservationMap'
										| 'consultationResponses'
										| 'crossTeamCorrespondence'
										| 'definitiveMapAndStatementExtract'
										| 'definitiveMapStatement'
										| 'delegatedReport'
										| 'designAccessStatement'
										| 'designAccessStatementLPA'
										| 'developmentPlanPolicies'
										| 'discontinuanceNotice'
										| 'eiaEnvironmentalStatement'
										| 'eiaEnvironmentalStatementAppellant'
										| 'eiaScopingOpinion'
										| 'eiaScreeningDirection'
										| 'eiaScreeningOpinion'
										| 'emergingPlan'
										| 'enforcementList'
										| 'enforcementNotice'
										| 'enforcementNoticePlan'
										| 'environmentalAssessment'
										| 'generalSupporting'
										| 'groundAFeeReceipt'
										| 'groundASupporting'
										| 'groundBSupporting'
										| 'groundCSupporting'
										| 'groundDSupporting'
										| 'groundESupporting'
										| 'groundFSupporting'
										| 'groundGSupporting'
										| 'groundHSupporting'
										| 'groundISupporting'
										| 'groundJSupporting'
										| 'groundKSupporting'
										| 'hearingProcess'
										| 'historicEnglandConsultation'
										| 'inquiryCore'
										| 'inquiryPostEvent'
										| 'inspectorCorrespondence'
										| 'interestedPartyComment'
										| 'localDevelopmentOrder'
										| 'lpaCaseCorrespondence'
										| 'lpaCostsApplication'
										| 'lpaCostsCorrespondence'
										| 'lpaCostsDecisionLetter'
										| 'lpaCostsWithdrawal'
										| 'lpaEnforcementNotice'
										| 'lpaEnforcementNoticePlan'
										| 'lpaEnforcementNoticeWithdrawal'
										| 'lpaFinalComment'
										| 'lpaProofOfEvidence'
										| 'lpaQuestionnaire'
										| 'lpaStatement'
										| 'lpaWitnessesEvidence'
										| 'mainPartyCorrespondence'
										| 'newPlansDrawings'
										| 'noticeWithdrawal'
										| 'originalApplicationForm'
										| 'otherNewDocuments'
										| 'otherPartyRepresentations'
										| 'otherRelevantMatters'
										| 'otherRelevantPolicies'
										| 'ownershipCertificate'
										| 'planShowingExtentOfOrder'
										| 'planningContraventionNotice'
										| 'planningObligation'
										| 'planningOfficerReport'
										| 'planningPermission'
										| 'plansDrawings'
										| 'plansDrawingsLPA'
										| 'priorCorrespondenceWithPINS'
										| 'relatedApplications'
										| 'rule6ProofOfEvidence'
										| 'rule6Statement'
										| 'rule6WitnessesEvidence'
										| 'statementCommonGround'
										| 'stopNotice'
										| 'supplementaryPlanning'
										| 'treePreservationPlan'
										| 'uncategorised'
										| 'whoNotified'
										| 'whoNotifiedLetterToNeighbours'
										| 'whoNotifiedPressAdvert'
										| 'whoNotifiedSiteNotice';
									stage?:
										| 'appeal-decision'
										| 'appellant-case'
										| 'cancellation'
										| 'costs'
										| 'evidence'
										| 'final-comments'
										| 'internal'
										| 'lpa-questionnaire'
										| 'statements'
										| 'third-party-comments'
										| 'witnesses';
									documentURI: string;
									isLateEntry?: boolean;
									isDeleted?: boolean;
									versionAudit?:
										| {
												/** @format date-time */
												loggedAt: string;
												/** @format uuid */
												user: string;
												action: string;
												details: string;
										  }[]
										| null;
							  }[]
							| null;
				  }[]
				| null;
		};
		otherRelevantPolicies?: {
			caseId: number;
			folderId: number;
			path: string;
			documents:
				| {
						/** @format uuid */
						id: string;
						caseId?: number;
						folderId?: number;
						name: string;
						/** @format date-time */
						createdAt?: string;
						latestDocumentVersion?: {
							/** @format uuid */
							id: string;
							version: number;
							fileName?: string;
							originalFileName?: string;
							size?: number;
							mime?: string;
							/** @format date-time */
							createdAt?: string;
							/** @format date-time */
							dateReceived?: string;
							redactionStatus: 'no_redaction_required' | 'not_redacted' | 'redacted';
							virusCheckStatus: 'affected' | 'not_scanned' | 'scanned';
							documentType?:
								| 'additionalDocumentsLPA'
								| 'appealNotification'
								| 'appellantCase'
								| 'appellantCaseCorrespondence'
								| 'appellantCaseWithdrawalLetter'
								| 'appellantCostsApplication'
								| 'appellantCostsCorrespondence'
								| 'appellantCostsDecisionLetter'
								| 'appellantCostsWithdrawal'
								| 'appellantFinalComment'
								| 'appellantProofOfEvidence'
								| 'appellantStatement'
								| 'appellantWitnessesEvidence'
								| 'applicationDecisionLetter'
								| 'article4Direction'
								| 'caseDecisionLetter'
								| 'changedDescription'
								| 'communityInfrastructureLevy'
								| 'conservationDocuments'
								| 'conservationMap'
								| 'consultationResponses'
								| 'crossTeamCorrespondence'
								| 'definitiveMapAndStatementExtract'
								| 'definitiveMapStatement'
								| 'delegatedReport'
								| 'designAccessStatement'
								| 'designAccessStatementLPA'
								| 'developmentPlanPolicies'
								| 'discontinuanceNotice'
								| 'eiaEnvironmentalStatement'
								| 'eiaEnvironmentalStatementAppellant'
								| 'eiaScopingOpinion'
								| 'eiaScreeningDirection'
								| 'eiaScreeningOpinion'
								| 'emergingPlan'
								| 'enforcementList'
								| 'enforcementNotice'
								| 'enforcementNoticePlan'
								| 'environmentalAssessment'
								| 'generalSupporting'
								| 'groundAFeeReceipt'
								| 'groundASupporting'
								| 'groundBSupporting'
								| 'groundCSupporting'
								| 'groundDSupporting'
								| 'groundESupporting'
								| 'groundFSupporting'
								| 'groundGSupporting'
								| 'groundHSupporting'
								| 'groundISupporting'
								| 'groundJSupporting'
								| 'groundKSupporting'
								| 'hearingProcess'
								| 'historicEnglandConsultation'
								| 'inquiryCore'
								| 'inquiryPostEvent'
								| 'inspectorCorrespondence'
								| 'interestedPartyComment'
								| 'localDevelopmentOrder'
								| 'lpaCaseCorrespondence'
								| 'lpaCostsApplication'
								| 'lpaCostsCorrespondence'
								| 'lpaCostsDecisionLetter'
								| 'lpaCostsWithdrawal'
								| 'lpaEnforcementNotice'
								| 'lpaEnforcementNoticePlan'
								| 'lpaEnforcementNoticeWithdrawal'
								| 'lpaFinalComment'
								| 'lpaProofOfEvidence'
								| 'lpaQuestionnaire'
								| 'lpaStatement'
								| 'lpaWitnessesEvidence'
								| 'mainPartyCorrespondence'
								| 'newPlansDrawings'
								| 'noticeWithdrawal'
								| 'originalApplicationForm'
								| 'otherNewDocuments'
								| 'otherPartyRepresentations'
								| 'otherRelevantMatters'
								| 'otherRelevantPolicies'
								| 'ownershipCertificate'
								| 'planShowingExtentOfOrder'
								| 'planningContraventionNotice'
								| 'planningObligation'
								| 'planningOfficerReport'
								| 'planningPermission'
								| 'plansDrawings'
								| 'plansDrawingsLPA'
								| 'priorCorrespondenceWithPINS'
								| 'relatedApplications'
								| 'rule6ProofOfEvidence'
								| 'rule6Statement'
								| 'rule6WitnessesEvidence'
								| 'statementCommonGround'
								| 'stopNotice'
								| 'supplementaryPlanning'
								| 'treePreservationPlan'
								| 'uncategorised'
								| 'whoNotified'
								| 'whoNotifiedLetterToNeighbours'
								| 'whoNotifiedPressAdvert'
								| 'whoNotifiedSiteNotice';
							stage?:
								| 'appeal-decision'
								| 'appellant-case'
								| 'cancellation'
								| 'costs'
								| 'evidence'
								| 'final-comments'
								| 'internal'
								| 'lpa-questionnaire'
								| 'statements'
								| 'third-party-comments'
								| 'witnesses';
							documentURI: string;
							isLateEntry?: boolean;
							isDeleted?: boolean;
							versionAudit?:
								| {
										/** @format date-time */
										loggedAt: string;
										/** @format uuid */
										user: string;
										action: string;
										details: string;
								  }[]
								| null;
						} | null;
						allVersions?:
							| {
									/** @format uuid */
									id: string;
									version: number;
									fileName?: string;
									originalFileName?: string;
									size?: number;
									mime?: string;
									/** @format date-time */
									createdAt?: string;
									/** @format date-time */
									dateReceived?: string;
									redactionStatus: 'no_redaction_required' | 'not_redacted' | 'redacted';
									virusCheckStatus: 'affected' | 'not_scanned' | 'scanned';
									documentType?:
										| 'additionalDocumentsLPA'
										| 'appealNotification'
										| 'appellantCase'
										| 'appellantCaseCorrespondence'
										| 'appellantCaseWithdrawalLetter'
										| 'appellantCostsApplication'
										| 'appellantCostsCorrespondence'
										| 'appellantCostsDecisionLetter'
										| 'appellantCostsWithdrawal'
										| 'appellantFinalComment'
										| 'appellantProofOfEvidence'
										| 'appellantStatement'
										| 'appellantWitnessesEvidence'
										| 'applicationDecisionLetter'
										| 'article4Direction'
										| 'caseDecisionLetter'
										| 'changedDescription'
										| 'communityInfrastructureLevy'
										| 'conservationDocuments'
										| 'conservationMap'
										| 'consultationResponses'
										| 'crossTeamCorrespondence'
										| 'definitiveMapAndStatementExtract'
										| 'definitiveMapStatement'
										| 'delegatedReport'
										| 'designAccessStatement'
										| 'designAccessStatementLPA'
										| 'developmentPlanPolicies'
										| 'discontinuanceNotice'
										| 'eiaEnvironmentalStatement'
										| 'eiaEnvironmentalStatementAppellant'
										| 'eiaScopingOpinion'
										| 'eiaScreeningDirection'
										| 'eiaScreeningOpinion'
										| 'emergingPlan'
										| 'enforcementList'
										| 'enforcementNotice'
										| 'enforcementNoticePlan'
										| 'environmentalAssessment'
										| 'generalSupporting'
										| 'groundAFeeReceipt'
										| 'groundASupporting'
										| 'groundBSupporting'
										| 'groundCSupporting'
										| 'groundDSupporting'
										| 'groundESupporting'
										| 'groundFSupporting'
										| 'groundGSupporting'
										| 'groundHSupporting'
										| 'groundISupporting'
										| 'groundJSupporting'
										| 'groundKSupporting'
										| 'hearingProcess'
										| 'historicEnglandConsultation'
										| 'inquiryCore'
										| 'inquiryPostEvent'
										| 'inspectorCorrespondence'
										| 'interestedPartyComment'
										| 'localDevelopmentOrder'
										| 'lpaCaseCorrespondence'
										| 'lpaCostsApplication'
										| 'lpaCostsCorrespondence'
										| 'lpaCostsDecisionLetter'
										| 'lpaCostsWithdrawal'
										| 'lpaEnforcementNotice'
										| 'lpaEnforcementNoticePlan'
										| 'lpaEnforcementNoticeWithdrawal'
										| 'lpaFinalComment'
										| 'lpaProofOfEvidence'
										| 'lpaQuestionnaire'
										| 'lpaStatement'
										| 'lpaWitnessesEvidence'
										| 'mainPartyCorrespondence'
										| 'newPlansDrawings'
										| 'noticeWithdrawal'
										| 'originalApplicationForm'
										| 'otherNewDocuments'
										| 'otherPartyRepresentations'
										| 'otherRelevantMatters'
										| 'otherRelevantPolicies'
										| 'ownershipCertificate'
										| 'planShowingExtentOfOrder'
										| 'planningContraventionNotice'
										| 'planningObligation'
										| 'planningOfficerReport'
										| 'planningPermission'
										| 'plansDrawings'
										| 'plansDrawingsLPA'
										| 'priorCorrespondenceWithPINS'
										| 'relatedApplications'
										| 'rule6ProofOfEvidence'
										| 'rule6Statement'
										| 'rule6WitnessesEvidence'
										| 'statementCommonGround'
										| 'stopNotice'
										| 'supplementaryPlanning'
										| 'treePreservationPlan'
										| 'uncategorised'
										| 'whoNotified'
										| 'whoNotifiedLetterToNeighbours'
										| 'whoNotifiedPressAdvert'
										| 'whoNotifiedSiteNotice';
									stage?:
										| 'appeal-decision'
										| 'appellant-case'
										| 'cancellation'
										| 'costs'
										| 'evidence'
										| 'final-comments'
										| 'internal'
										| 'lpa-questionnaire'
										| 'statements'
										| 'third-party-comments'
										| 'witnesses';
									documentURI: string;
									isLateEntry?: boolean;
									isDeleted?: boolean;
									versionAudit?:
										| {
												/** @format date-time */
												loggedAt: string;
												/** @format uuid */
												user: string;
												action: string;
												details: string;
										  }[]
										| null;
							  }[]
							| null;
				  }[]
				| null;
		};
		historicEnglandConsultation?: {
			caseId: number;
			folderId: number;
			path: string;
			documents:
				| {
						/** @format uuid */
						id: string;
						caseId?: number;
						folderId?: number;
						name: string;
						/** @format date-time */
						createdAt?: string;
						latestDocumentVersion?: {
							/** @format uuid */
							id: string;
							version: number;
							fileName?: string;
							originalFileName?: string;
							size?: number;
							mime?: string;
							/** @format date-time */
							createdAt?: string;
							/** @format date-time */
							dateReceived?: string;
							redactionStatus: 'no_redaction_required' | 'not_redacted' | 'redacted';
							virusCheckStatus: 'affected' | 'not_scanned' | 'scanned';
							documentType?:
								| 'additionalDocumentsLPA'
								| 'appealNotification'
								| 'appellantCase'
								| 'appellantCaseCorrespondence'
								| 'appellantCaseWithdrawalLetter'
								| 'appellantCostsApplication'
								| 'appellantCostsCorrespondence'
								| 'appellantCostsDecisionLetter'
								| 'appellantCostsWithdrawal'
								| 'appellantFinalComment'
								| 'appellantProofOfEvidence'
								| 'appellantStatement'
								| 'appellantWitnessesEvidence'
								| 'applicationDecisionLetter'
								| 'article4Direction'
								| 'caseDecisionLetter'
								| 'changedDescription'
								| 'communityInfrastructureLevy'
								| 'conservationDocuments'
								| 'conservationMap'
								| 'consultationResponses'
								| 'crossTeamCorrespondence'
								| 'definitiveMapAndStatementExtract'
								| 'definitiveMapStatement'
								| 'delegatedReport'
								| 'designAccessStatement'
								| 'designAccessStatementLPA'
								| 'developmentPlanPolicies'
								| 'discontinuanceNotice'
								| 'eiaEnvironmentalStatement'
								| 'eiaEnvironmentalStatementAppellant'
								| 'eiaScopingOpinion'
								| 'eiaScreeningDirection'
								| 'eiaScreeningOpinion'
								| 'emergingPlan'
								| 'enforcementList'
								| 'enforcementNotice'
								| 'enforcementNoticePlan'
								| 'environmentalAssessment'
								| 'generalSupporting'
								| 'groundAFeeReceipt'
								| 'groundASupporting'
								| 'groundBSupporting'
								| 'groundCSupporting'
								| 'groundDSupporting'
								| 'groundESupporting'
								| 'groundFSupporting'
								| 'groundGSupporting'
								| 'groundHSupporting'
								| 'groundISupporting'
								| 'groundJSupporting'
								| 'groundKSupporting'
								| 'hearingProcess'
								| 'historicEnglandConsultation'
								| 'inquiryCore'
								| 'inquiryPostEvent'
								| 'inspectorCorrespondence'
								| 'interestedPartyComment'
								| 'localDevelopmentOrder'
								| 'lpaCaseCorrespondence'
								| 'lpaCostsApplication'
								| 'lpaCostsCorrespondence'
								| 'lpaCostsDecisionLetter'
								| 'lpaCostsWithdrawal'
								| 'lpaEnforcementNotice'
								| 'lpaEnforcementNoticePlan'
								| 'lpaEnforcementNoticeWithdrawal'
								| 'lpaFinalComment'
								| 'lpaProofOfEvidence'
								| 'lpaQuestionnaire'
								| 'lpaStatement'
								| 'lpaWitnessesEvidence'
								| 'mainPartyCorrespondence'
								| 'newPlansDrawings'
								| 'noticeWithdrawal'
								| 'originalApplicationForm'
								| 'otherNewDocuments'
								| 'otherPartyRepresentations'
								| 'otherRelevantMatters'
								| 'otherRelevantPolicies'
								| 'ownershipCertificate'
								| 'planShowingExtentOfOrder'
								| 'planningContraventionNotice'
								| 'planningObligation'
								| 'planningOfficerReport'
								| 'planningPermission'
								| 'plansDrawings'
								| 'plansDrawingsLPA'
								| 'priorCorrespondenceWithPINS'
								| 'relatedApplications'
								| 'rule6ProofOfEvidence'
								| 'rule6Statement'
								| 'rule6WitnessesEvidence'
								| 'statementCommonGround'
								| 'stopNotice'
								| 'supplementaryPlanning'
								| 'treePreservationPlan'
								| 'uncategorised'
								| 'whoNotified'
								| 'whoNotifiedLetterToNeighbours'
								| 'whoNotifiedPressAdvert'
								| 'whoNotifiedSiteNotice';
							stage?:
								| 'appeal-decision'
								| 'appellant-case'
								| 'cancellation'
								| 'costs'
								| 'evidence'
								| 'final-comments'
								| 'internal'
								| 'lpa-questionnaire'
								| 'statements'
								| 'third-party-comments'
								| 'witnesses';
							documentURI: string;
							isLateEntry?: boolean;
							isDeleted?: boolean;
							versionAudit?:
								| {
										/** @format date-time */
										loggedAt: string;
										/** @format uuid */
										user: string;
										action: string;
										details: string;
								  }[]
								| null;
						} | null;
						allVersions?:
							| {
									/** @format uuid */
									id: string;
									version: number;
									fileName?: string;
									originalFileName?: string;
									size?: number;
									mime?: string;
									/** @format date-time */
									createdAt?: string;
									/** @format date-time */
									dateReceived?: string;
									redactionStatus: 'no_redaction_required' | 'not_redacted' | 'redacted';
									virusCheckStatus: 'affected' | 'not_scanned' | 'scanned';
									documentType?:
										| 'additionalDocumentsLPA'
										| 'appealNotification'
										| 'appellantCase'
										| 'appellantCaseCorrespondence'
										| 'appellantCaseWithdrawalLetter'
										| 'appellantCostsApplication'
										| 'appellantCostsCorrespondence'
										| 'appellantCostsDecisionLetter'
										| 'appellantCostsWithdrawal'
										| 'appellantFinalComment'
										| 'appellantProofOfEvidence'
										| 'appellantStatement'
										| 'appellantWitnessesEvidence'
										| 'applicationDecisionLetter'
										| 'article4Direction'
										| 'caseDecisionLetter'
										| 'changedDescription'
										| 'communityInfrastructureLevy'
										| 'conservationDocuments'
										| 'conservationMap'
										| 'consultationResponses'
										| 'crossTeamCorrespondence'
										| 'definitiveMapAndStatementExtract'
										| 'definitiveMapStatement'
										| 'delegatedReport'
										| 'designAccessStatement'
										| 'designAccessStatementLPA'
										| 'developmentPlanPolicies'
										| 'discontinuanceNotice'
										| 'eiaEnvironmentalStatement'
										| 'eiaEnvironmentalStatementAppellant'
										| 'eiaScopingOpinion'
										| 'eiaScreeningDirection'
										| 'eiaScreeningOpinion'
										| 'emergingPlan'
										| 'enforcementList'
										| 'enforcementNotice'
										| 'enforcementNoticePlan'
										| 'environmentalAssessment'
										| 'generalSupporting'
										| 'groundAFeeReceipt'
										| 'groundASupporting'
										| 'groundBSupporting'
										| 'groundCSupporting'
										| 'groundDSupporting'
										| 'groundESupporting'
										| 'groundFSupporting'
										| 'groundGSupporting'
										| 'groundHSupporting'
										| 'groundISupporting'
										| 'groundJSupporting'
										| 'groundKSupporting'
										| 'hearingProcess'
										| 'historicEnglandConsultation'
										| 'inquiryCore'
										| 'inquiryPostEvent'
										| 'inspectorCorrespondence'
										| 'interestedPartyComment'
										| 'localDevelopmentOrder'
										| 'lpaCaseCorrespondence'
										| 'lpaCostsApplication'
										| 'lpaCostsCorrespondence'
										| 'lpaCostsDecisionLetter'
										| 'lpaCostsWithdrawal'
										| 'lpaEnforcementNotice'
										| 'lpaEnforcementNoticePlan'
										| 'lpaEnforcementNoticeWithdrawal'
										| 'lpaFinalComment'
										| 'lpaProofOfEvidence'
										| 'lpaQuestionnaire'
										| 'lpaStatement'
										| 'lpaWitnessesEvidence'
										| 'mainPartyCorrespondence'
										| 'newPlansDrawings'
										| 'noticeWithdrawal'
										| 'originalApplicationForm'
										| 'otherNewDocuments'
										| 'otherPartyRepresentations'
										| 'otherRelevantMatters'
										| 'otherRelevantPolicies'
										| 'ownershipCertificate'
										| 'planShowingExtentOfOrder'
										| 'planningContraventionNotice'
										| 'planningObligation'
										| 'planningOfficerReport'
										| 'planningPermission'
										| 'plansDrawings'
										| 'plansDrawingsLPA'
										| 'priorCorrespondenceWithPINS'
										| 'relatedApplications'
										| 'rule6ProofOfEvidence'
										| 'rule6Statement'
										| 'rule6WitnessesEvidence'
										| 'statementCommonGround'
										| 'stopNotice'
										| 'supplementaryPlanning'
										| 'treePreservationPlan'
										| 'uncategorised'
										| 'whoNotified'
										| 'whoNotifiedLetterToNeighbours'
										| 'whoNotifiedPressAdvert'
										| 'whoNotifiedSiteNotice';
									stage?:
										| 'appeal-decision'
										| 'appellant-case'
										| 'cancellation'
										| 'costs'
										| 'evidence'
										| 'final-comments'
										| 'internal'
										| 'lpa-questionnaire'
										| 'statements'
										| 'third-party-comments'
										| 'witnesses';
									documentURI: string;
									isLateEntry?: boolean;
									isDeleted?: boolean;
									versionAudit?:
										| {
												/** @format date-time */
												loggedAt: string;
												/** @format uuid */
												user: string;
												action: string;
												details: string;
										  }[]
										| null;
							  }[]
							| null;
				  }[]
				| null;
		};
		stopNotice?: {
			caseId: number;
			folderId: number;
			path: string;
			documents:
				| {
						/** @format uuid */
						id: string;
						caseId?: number;
						folderId?: number;
						name: string;
						/** @format date-time */
						createdAt?: string;
						latestDocumentVersion?: {
							/** @format uuid */
							id: string;
							version: number;
							fileName?: string;
							originalFileName?: string;
							size?: number;
							mime?: string;
							/** @format date-time */
							createdAt?: string;
							/** @format date-time */
							dateReceived?: string;
							redactionStatus: 'no_redaction_required' | 'not_redacted' | 'redacted';
							virusCheckStatus: 'affected' | 'not_scanned' | 'scanned';
							documentType?:
								| 'additionalDocumentsLPA'
								| 'appealNotification'
								| 'appellantCase'
								| 'appellantCaseCorrespondence'
								| 'appellantCaseWithdrawalLetter'
								| 'appellantCostsApplication'
								| 'appellantCostsCorrespondence'
								| 'appellantCostsDecisionLetter'
								| 'appellantCostsWithdrawal'
								| 'appellantFinalComment'
								| 'appellantProofOfEvidence'
								| 'appellantStatement'
								| 'appellantWitnessesEvidence'
								| 'applicationDecisionLetter'
								| 'article4Direction'
								| 'caseDecisionLetter'
								| 'changedDescription'
								| 'communityInfrastructureLevy'
								| 'conservationDocuments'
								| 'conservationMap'
								| 'consultationResponses'
								| 'crossTeamCorrespondence'
								| 'definitiveMapAndStatementExtract'
								| 'definitiveMapStatement'
								| 'delegatedReport'
								| 'designAccessStatement'
								| 'designAccessStatementLPA'
								| 'developmentPlanPolicies'
								| 'discontinuanceNotice'
								| 'eiaEnvironmentalStatement'
								| 'eiaEnvironmentalStatementAppellant'
								| 'eiaScopingOpinion'
								| 'eiaScreeningDirection'
								| 'eiaScreeningOpinion'
								| 'emergingPlan'
								| 'enforcementList'
								| 'enforcementNotice'
								| 'enforcementNoticePlan'
								| 'environmentalAssessment'
								| 'generalSupporting'
								| 'groundAFeeReceipt'
								| 'groundASupporting'
								| 'groundBSupporting'
								| 'groundCSupporting'
								| 'groundDSupporting'
								| 'groundESupporting'
								| 'groundFSupporting'
								| 'groundGSupporting'
								| 'groundHSupporting'
								| 'groundISupporting'
								| 'groundJSupporting'
								| 'groundKSupporting'
								| 'hearingProcess'
								| 'historicEnglandConsultation'
								| 'inquiryCore'
								| 'inquiryPostEvent'
								| 'inspectorCorrespondence'
								| 'interestedPartyComment'
								| 'localDevelopmentOrder'
								| 'lpaCaseCorrespondence'
								| 'lpaCostsApplication'
								| 'lpaCostsCorrespondence'
								| 'lpaCostsDecisionLetter'
								| 'lpaCostsWithdrawal'
								| 'lpaEnforcementNotice'
								| 'lpaEnforcementNoticePlan'
								| 'lpaEnforcementNoticeWithdrawal'
								| 'lpaFinalComment'
								| 'lpaProofOfEvidence'
								| 'lpaQuestionnaire'
								| 'lpaStatement'
								| 'lpaWitnessesEvidence'
								| 'mainPartyCorrespondence'
								| 'newPlansDrawings'
								| 'noticeWithdrawal'
								| 'originalApplicationForm'
								| 'otherNewDocuments'
								| 'otherPartyRepresentations'
								| 'otherRelevantMatters'
								| 'otherRelevantPolicies'
								| 'ownershipCertificate'
								| 'planShowingExtentOfOrder'
								| 'planningContraventionNotice'
								| 'planningObligation'
								| 'planningOfficerReport'
								| 'planningPermission'
								| 'plansDrawings'
								| 'plansDrawingsLPA'
								| 'priorCorrespondenceWithPINS'
								| 'relatedApplications'
								| 'rule6ProofOfEvidence'
								| 'rule6Statement'
								| 'rule6WitnessesEvidence'
								| 'statementCommonGround'
								| 'stopNotice'
								| 'supplementaryPlanning'
								| 'treePreservationPlan'
								| 'uncategorised'
								| 'whoNotified'
								| 'whoNotifiedLetterToNeighbours'
								| 'whoNotifiedPressAdvert'
								| 'whoNotifiedSiteNotice';
							stage?:
								| 'appeal-decision'
								| 'appellant-case'
								| 'cancellation'
								| 'costs'
								| 'evidence'
								| 'final-comments'
								| 'internal'
								| 'lpa-questionnaire'
								| 'statements'
								| 'third-party-comments'
								| 'witnesses';
							documentURI: string;
							isLateEntry?: boolean;
							isDeleted?: boolean;
							versionAudit?:
								| {
										/** @format date-time */
										loggedAt: string;
										/** @format uuid */
										user: string;
										action: string;
										details: string;
								  }[]
								| null;
						} | null;
						allVersions?:
							| {
									/** @format uuid */
									id: string;
									version: number;
									fileName?: string;
									originalFileName?: string;
									size?: number;
									mime?: string;
									/** @format date-time */
									createdAt?: string;
									/** @format date-time */
									dateReceived?: string;
									redactionStatus: 'no_redaction_required' | 'not_redacted' | 'redacted';
									virusCheckStatus: 'affected' | 'not_scanned' | 'scanned';
									documentType?:
										| 'additionalDocumentsLPA'
										| 'appealNotification'
										| 'appellantCase'
										| 'appellantCaseCorrespondence'
										| 'appellantCaseWithdrawalLetter'
										| 'appellantCostsApplication'
										| 'appellantCostsCorrespondence'
										| 'appellantCostsDecisionLetter'
										| 'appellantCostsWithdrawal'
										| 'appellantFinalComment'
										| 'appellantProofOfEvidence'
										| 'appellantStatement'
										| 'appellantWitnessesEvidence'
										| 'applicationDecisionLetter'
										| 'article4Direction'
										| 'caseDecisionLetter'
										| 'changedDescription'
										| 'communityInfrastructureLevy'
										| 'conservationDocuments'
										| 'conservationMap'
										| 'consultationResponses'
										| 'crossTeamCorrespondence'
										| 'definitiveMapAndStatementExtract'
										| 'definitiveMapStatement'
										| 'delegatedReport'
										| 'designAccessStatement'
										| 'designAccessStatementLPA'
										| 'developmentPlanPolicies'
										| 'discontinuanceNotice'
										| 'eiaEnvironmentalStatement'
										| 'eiaEnvironmentalStatementAppellant'
										| 'eiaScopingOpinion'
										| 'eiaScreeningDirection'
										| 'eiaScreeningOpinion'
										| 'emergingPlan'
										| 'enforcementList'
										| 'enforcementNotice'
										| 'enforcementNoticePlan'
										| 'environmentalAssessment'
										| 'generalSupporting'
										| 'groundAFeeReceipt'
										| 'groundASupporting'
										| 'groundBSupporting'
										| 'groundCSupporting'
										| 'groundDSupporting'
										| 'groundESupporting'
										| 'groundFSupporting'
										| 'groundGSupporting'
										| 'groundHSupporting'
										| 'groundISupporting'
										| 'groundJSupporting'
										| 'groundKSupporting'
										| 'hearingProcess'
										| 'historicEnglandConsultation'
										| 'inquiryCore'
										| 'inquiryPostEvent'
										| 'inspectorCorrespondence'
										| 'interestedPartyComment'
										| 'localDevelopmentOrder'
										| 'lpaCaseCorrespondence'
										| 'lpaCostsApplication'
										| 'lpaCostsCorrespondence'
										| 'lpaCostsDecisionLetter'
										| 'lpaCostsWithdrawal'
										| 'lpaEnforcementNotice'
										| 'lpaEnforcementNoticePlan'
										| 'lpaEnforcementNoticeWithdrawal'
										| 'lpaFinalComment'
										| 'lpaProofOfEvidence'
										| 'lpaQuestionnaire'
										| 'lpaStatement'
										| 'lpaWitnessesEvidence'
										| 'mainPartyCorrespondence'
										| 'newPlansDrawings'
										| 'noticeWithdrawal'
										| 'originalApplicationForm'
										| 'otherNewDocuments'
										| 'otherPartyRepresentations'
										| 'otherRelevantMatters'
										| 'otherRelevantPolicies'
										| 'ownershipCertificate'
										| 'planShowingExtentOfOrder'
										| 'planningContraventionNotice'
										| 'planningObligation'
										| 'planningOfficerReport'
										| 'planningPermission'
										| 'plansDrawings'
										| 'plansDrawingsLPA'
										| 'priorCorrespondenceWithPINS'
										| 'relatedApplications'
										| 'rule6ProofOfEvidence'
										| 'rule6Statement'
										| 'rule6WitnessesEvidence'
										| 'statementCommonGround'
										| 'stopNotice'
										| 'supplementaryPlanning'
										| 'treePreservationPlan'
										| 'uncategorised'
										| 'whoNotified'
										| 'whoNotifiedLetterToNeighbours'
										| 'whoNotifiedPressAdvert'
										| 'whoNotifiedSiteNotice';
									stage?:
										| 'appeal-decision'
										| 'appellant-case'
										| 'cancellation'
										| 'costs'
										| 'evidence'
										| 'final-comments'
										| 'internal'
										| 'lpa-questionnaire'
										| 'statements'
										| 'third-party-comments'
										| 'witnesses';
									documentURI: string;
									isLateEntry?: boolean;
									isDeleted?: boolean;
									versionAudit?:
										| {
												/** @format date-time */
												loggedAt: string;
												/** @format uuid */
												user: string;
												action: string;
												details: string;
										  }[]
										| null;
							  }[]
							| null;
				  }[]
				| null;
		};
		article4Direction?: {
			caseId: number;
			folderId: number;
			path: string;
			documents:
				| {
						/** @format uuid */
						id: string;
						caseId?: number;
						folderId?: number;
						name: string;
						/** @format date-time */
						createdAt?: string;
						latestDocumentVersion?: {
							/** @format uuid */
							id: string;
							version: number;
							fileName?: string;
							originalFileName?: string;
							size?: number;
							mime?: string;
							/** @format date-time */
							createdAt?: string;
							/** @format date-time */
							dateReceived?: string;
							redactionStatus: 'no_redaction_required' | 'not_redacted' | 'redacted';
							virusCheckStatus: 'affected' | 'not_scanned' | 'scanned';
							documentType?:
								| 'additionalDocumentsLPA'
								| 'appealNotification'
								| 'appellantCase'
								| 'appellantCaseCorrespondence'
								| 'appellantCaseWithdrawalLetter'
								| 'appellantCostsApplication'
								| 'appellantCostsCorrespondence'
								| 'appellantCostsDecisionLetter'
								| 'appellantCostsWithdrawal'
								| 'appellantFinalComment'
								| 'appellantProofOfEvidence'
								| 'appellantStatement'
								| 'appellantWitnessesEvidence'
								| 'applicationDecisionLetter'
								| 'article4Direction'
								| 'caseDecisionLetter'
								| 'changedDescription'
								| 'communityInfrastructureLevy'
								| 'conservationDocuments'
								| 'conservationMap'
								| 'consultationResponses'
								| 'crossTeamCorrespondence'
								| 'definitiveMapAndStatementExtract'
								| 'definitiveMapStatement'
								| 'delegatedReport'
								| 'designAccessStatement'
								| 'designAccessStatementLPA'
								| 'developmentPlanPolicies'
								| 'discontinuanceNotice'
								| 'eiaEnvironmentalStatement'
								| 'eiaEnvironmentalStatementAppellant'
								| 'eiaScopingOpinion'
								| 'eiaScreeningDirection'
								| 'eiaScreeningOpinion'
								| 'emergingPlan'
								| 'enforcementList'
								| 'enforcementNotice'
								| 'enforcementNoticePlan'
								| 'environmentalAssessment'
								| 'generalSupporting'
								| 'groundAFeeReceipt'
								| 'groundASupporting'
								| 'groundBSupporting'
								| 'groundCSupporting'
								| 'groundDSupporting'
								| 'groundESupporting'
								| 'groundFSupporting'
								| 'groundGSupporting'
								| 'groundHSupporting'
								| 'groundISupporting'
								| 'groundJSupporting'
								| 'groundKSupporting'
								| 'hearingProcess'
								| 'historicEnglandConsultation'
								| 'inquiryCore'
								| 'inquiryPostEvent'
								| 'inspectorCorrespondence'
								| 'interestedPartyComment'
								| 'localDevelopmentOrder'
								| 'lpaCaseCorrespondence'
								| 'lpaCostsApplication'
								| 'lpaCostsCorrespondence'
								| 'lpaCostsDecisionLetter'
								| 'lpaCostsWithdrawal'
								| 'lpaEnforcementNotice'
								| 'lpaEnforcementNoticePlan'
								| 'lpaEnforcementNoticeWithdrawal'
								| 'lpaFinalComment'
								| 'lpaProofOfEvidence'
								| 'lpaQuestionnaire'
								| 'lpaStatement'
								| 'lpaWitnessesEvidence'
								| 'mainPartyCorrespondence'
								| 'newPlansDrawings'
								| 'noticeWithdrawal'
								| 'originalApplicationForm'
								| 'otherNewDocuments'
								| 'otherPartyRepresentations'
								| 'otherRelevantMatters'
								| 'otherRelevantPolicies'
								| 'ownershipCertificate'
								| 'planShowingExtentOfOrder'
								| 'planningContraventionNotice'
								| 'planningObligation'
								| 'planningOfficerReport'
								| 'planningPermission'
								| 'plansDrawings'
								| 'plansDrawingsLPA'
								| 'priorCorrespondenceWithPINS'
								| 'relatedApplications'
								| 'rule6ProofOfEvidence'
								| 'rule6Statement'
								| 'rule6WitnessesEvidence'
								| 'statementCommonGround'
								| 'stopNotice'
								| 'supplementaryPlanning'
								| 'treePreservationPlan'
								| 'uncategorised'
								| 'whoNotified'
								| 'whoNotifiedLetterToNeighbours'
								| 'whoNotifiedPressAdvert'
								| 'whoNotifiedSiteNotice';
							stage?:
								| 'appeal-decision'
								| 'appellant-case'
								| 'cancellation'
								| 'costs'
								| 'evidence'
								| 'final-comments'
								| 'internal'
								| 'lpa-questionnaire'
								| 'statements'
								| 'third-party-comments'
								| 'witnesses';
							documentURI: string;
							isLateEntry?: boolean;
							isDeleted?: boolean;
							versionAudit?:
								| {
										/** @format date-time */
										loggedAt: string;
										/** @format uuid */
										user: string;
										action: string;
										details: string;
								  }[]
								| null;
						} | null;
						allVersions?:
							| {
									/** @format uuid */
									id: string;
									version: number;
									fileName?: string;
									originalFileName?: string;
									size?: number;
									mime?: string;
									/** @format date-time */
									createdAt?: string;
									/** @format date-time */
									dateReceived?: string;
									redactionStatus: 'no_redaction_required' | 'not_redacted' | 'redacted';
									virusCheckStatus: 'affected' | 'not_scanned' | 'scanned';
									documentType?:
										| 'additionalDocumentsLPA'
										| 'appealNotification'
										| 'appellantCase'
										| 'appellantCaseCorrespondence'
										| 'appellantCaseWithdrawalLetter'
										| 'appellantCostsApplication'
										| 'appellantCostsCorrespondence'
										| 'appellantCostsDecisionLetter'
										| 'appellantCostsWithdrawal'
										| 'appellantFinalComment'
										| 'appellantProofOfEvidence'
										| 'appellantStatement'
										| 'appellantWitnessesEvidence'
										| 'applicationDecisionLetter'
										| 'article4Direction'
										| 'caseDecisionLetter'
										| 'changedDescription'
										| 'communityInfrastructureLevy'
										| 'conservationDocuments'
										| 'conservationMap'
										| 'consultationResponses'
										| 'crossTeamCorrespondence'
										| 'definitiveMapAndStatementExtract'
										| 'definitiveMapStatement'
										| 'delegatedReport'
										| 'designAccessStatement'
										| 'designAccessStatementLPA'
										| 'developmentPlanPolicies'
										| 'discontinuanceNotice'
										| 'eiaEnvironmentalStatement'
										| 'eiaEnvironmentalStatementAppellant'
										| 'eiaScopingOpinion'
										| 'eiaScreeningDirection'
										| 'eiaScreeningOpinion'
										| 'emergingPlan'
										| 'enforcementList'
										| 'enforcementNotice'
										| 'enforcementNoticePlan'
										| 'environmentalAssessment'
										| 'generalSupporting'
										| 'groundAFeeReceipt'
										| 'groundASupporting'
										| 'groundBSupporting'
										| 'groundCSupporting'
										| 'groundDSupporting'
										| 'groundESupporting'
										| 'groundFSupporting'
										| 'groundGSupporting'
										| 'groundHSupporting'
										| 'groundISupporting'
										| 'groundJSupporting'
										| 'groundKSupporting'
										| 'hearingProcess'
										| 'historicEnglandConsultation'
										| 'inquiryCore'
										| 'inquiryPostEvent'
										| 'inspectorCorrespondence'
										| 'interestedPartyComment'
										| 'localDevelopmentOrder'
										| 'lpaCaseCorrespondence'
										| 'lpaCostsApplication'
										| 'lpaCostsCorrespondence'
										| 'lpaCostsDecisionLetter'
										| 'lpaCostsWithdrawal'
										| 'lpaEnforcementNotice'
										| 'lpaEnforcementNoticePlan'
										| 'lpaEnforcementNoticeWithdrawal'
										| 'lpaFinalComment'
										| 'lpaProofOfEvidence'
										| 'lpaQuestionnaire'
										| 'lpaStatement'
										| 'lpaWitnessesEvidence'
										| 'mainPartyCorrespondence'
										| 'newPlansDrawings'
										| 'noticeWithdrawal'
										| 'originalApplicationForm'
										| 'otherNewDocuments'
										| 'otherPartyRepresentations'
										| 'otherRelevantMatters'
										| 'otherRelevantPolicies'
										| 'ownershipCertificate'
										| 'planShowingExtentOfOrder'
										| 'planningContraventionNotice'
										| 'planningObligation'
										| 'planningOfficerReport'
										| 'planningPermission'
										| 'plansDrawings'
										| 'plansDrawingsLPA'
										| 'priorCorrespondenceWithPINS'
										| 'relatedApplications'
										| 'rule6ProofOfEvidence'
										| 'rule6Statement'
										| 'rule6WitnessesEvidence'
										| 'statementCommonGround'
										| 'stopNotice'
										| 'supplementaryPlanning'
										| 'treePreservationPlan'
										| 'uncategorised'
										| 'whoNotified'
										| 'whoNotifiedLetterToNeighbours'
										| 'whoNotifiedPressAdvert'
										| 'whoNotifiedSiteNotice';
									stage?:
										| 'appeal-decision'
										| 'appellant-case'
										| 'cancellation'
										| 'costs'
										| 'evidence'
										| 'final-comments'
										| 'internal'
										| 'lpa-questionnaire'
										| 'statements'
										| 'third-party-comments'
										| 'witnesses';
									documentURI: string;
									isLateEntry?: boolean;
									isDeleted?: boolean;
									versionAudit?:
										| {
												/** @format date-time */
												loggedAt: string;
												/** @format uuid */
												user: string;
												action: string;
												details: string;
										  }[]
										| null;
							  }[]
							| null;
				  }[]
				| null;
		};
		relatedApplications?: {
			caseId: number;
			folderId: number;
			path: string;
			documents:
				| {
						/** @format uuid */
						id: string;
						caseId?: number;
						folderId?: number;
						name: string;
						/** @format date-time */
						createdAt?: string;
						latestDocumentVersion?: {
							/** @format uuid */
							id: string;
							version: number;
							fileName?: string;
							originalFileName?: string;
							size?: number;
							mime?: string;
							/** @format date-time */
							createdAt?: string;
							/** @format date-time */
							dateReceived?: string;
							redactionStatus: 'no_redaction_required' | 'not_redacted' | 'redacted';
							virusCheckStatus: 'affected' | 'not_scanned' | 'scanned';
							documentType?:
								| 'additionalDocumentsLPA'
								| 'appealNotification'
								| 'appellantCase'
								| 'appellantCaseCorrespondence'
								| 'appellantCaseWithdrawalLetter'
								| 'appellantCostsApplication'
								| 'appellantCostsCorrespondence'
								| 'appellantCostsDecisionLetter'
								| 'appellantCostsWithdrawal'
								| 'appellantFinalComment'
								| 'appellantProofOfEvidence'
								| 'appellantStatement'
								| 'appellantWitnessesEvidence'
								| 'applicationDecisionLetter'
								| 'article4Direction'
								| 'caseDecisionLetter'
								| 'changedDescription'
								| 'communityInfrastructureLevy'
								| 'conservationDocuments'
								| 'conservationMap'
								| 'consultationResponses'
								| 'crossTeamCorrespondence'
								| 'definitiveMapAndStatementExtract'
								| 'definitiveMapStatement'
								| 'delegatedReport'
								| 'designAccessStatement'
								| 'designAccessStatementLPA'
								| 'developmentPlanPolicies'
								| 'discontinuanceNotice'
								| 'eiaEnvironmentalStatement'
								| 'eiaEnvironmentalStatementAppellant'
								| 'eiaScopingOpinion'
								| 'eiaScreeningDirection'
								| 'eiaScreeningOpinion'
								| 'emergingPlan'
								| 'enforcementList'
								| 'enforcementNotice'
								| 'enforcementNoticePlan'
								| 'environmentalAssessment'
								| 'generalSupporting'
								| 'groundAFeeReceipt'
								| 'groundASupporting'
								| 'groundBSupporting'
								| 'groundCSupporting'
								| 'groundDSupporting'
								| 'groundESupporting'
								| 'groundFSupporting'
								| 'groundGSupporting'
								| 'groundHSupporting'
								| 'groundISupporting'
								| 'groundJSupporting'
								| 'groundKSupporting'
								| 'hearingProcess'
								| 'historicEnglandConsultation'
								| 'inquiryCore'
								| 'inquiryPostEvent'
								| 'inspectorCorrespondence'
								| 'interestedPartyComment'
								| 'localDevelopmentOrder'
								| 'lpaCaseCorrespondence'
								| 'lpaCostsApplication'
								| 'lpaCostsCorrespondence'
								| 'lpaCostsDecisionLetter'
								| 'lpaCostsWithdrawal'
								| 'lpaEnforcementNotice'
								| 'lpaEnforcementNoticePlan'
								| 'lpaEnforcementNoticeWithdrawal'
								| 'lpaFinalComment'
								| 'lpaProofOfEvidence'
								| 'lpaQuestionnaire'
								| 'lpaStatement'
								| 'lpaWitnessesEvidence'
								| 'mainPartyCorrespondence'
								| 'newPlansDrawings'
								| 'noticeWithdrawal'
								| 'originalApplicationForm'
								| 'otherNewDocuments'
								| 'otherPartyRepresentations'
								| 'otherRelevantMatters'
								| 'otherRelevantPolicies'
								| 'ownershipCertificate'
								| 'planShowingExtentOfOrder'
								| 'planningContraventionNotice'
								| 'planningObligation'
								| 'planningOfficerReport'
								| 'planningPermission'
								| 'plansDrawings'
								| 'plansDrawingsLPA'
								| 'priorCorrespondenceWithPINS'
								| 'relatedApplications'
								| 'rule6ProofOfEvidence'
								| 'rule6Statement'
								| 'rule6WitnessesEvidence'
								| 'statementCommonGround'
								| 'stopNotice'
								| 'supplementaryPlanning'
								| 'treePreservationPlan'
								| 'uncategorised'
								| 'whoNotified'
								| 'whoNotifiedLetterToNeighbours'
								| 'whoNotifiedPressAdvert'
								| 'whoNotifiedSiteNotice';
							stage?:
								| 'appeal-decision'
								| 'appellant-case'
								| 'cancellation'
								| 'costs'
								| 'evidence'
								| 'final-comments'
								| 'internal'
								| 'lpa-questionnaire'
								| 'statements'
								| 'third-party-comments'
								| 'witnesses';
							documentURI: string;
							isLateEntry?: boolean;
							isDeleted?: boolean;
							versionAudit?:
								| {
										/** @format date-time */
										loggedAt: string;
										/** @format uuid */
										user: string;
										action: string;
										details: string;
								  }[]
								| null;
						} | null;
						allVersions?:
							| {
									/** @format uuid */
									id: string;
									version: number;
									fileName?: string;
									originalFileName?: string;
									size?: number;
									mime?: string;
									/** @format date-time */
									createdAt?: string;
									/** @format date-time */
									dateReceived?: string;
									redactionStatus: 'no_redaction_required' | 'not_redacted' | 'redacted';
									virusCheckStatus: 'affected' | 'not_scanned' | 'scanned';
									documentType?:
										| 'additionalDocumentsLPA'
										| 'appealNotification'
										| 'appellantCase'
										| 'appellantCaseCorrespondence'
										| 'appellantCaseWithdrawalLetter'
										| 'appellantCostsApplication'
										| 'appellantCostsCorrespondence'
										| 'appellantCostsDecisionLetter'
										| 'appellantCostsWithdrawal'
										| 'appellantFinalComment'
										| 'appellantProofOfEvidence'
										| 'appellantStatement'
										| 'appellantWitnessesEvidence'
										| 'applicationDecisionLetter'
										| 'article4Direction'
										| 'caseDecisionLetter'
										| 'changedDescription'
										| 'communityInfrastructureLevy'
										| 'conservationDocuments'
										| 'conservationMap'
										| 'consultationResponses'
										| 'crossTeamCorrespondence'
										| 'definitiveMapAndStatementExtract'
										| 'definitiveMapStatement'
										| 'delegatedReport'
										| 'designAccessStatement'
										| 'designAccessStatementLPA'
										| 'developmentPlanPolicies'
										| 'discontinuanceNotice'
										| 'eiaEnvironmentalStatement'
										| 'eiaEnvironmentalStatementAppellant'
										| 'eiaScopingOpinion'
										| 'eiaScreeningDirection'
										| 'eiaScreeningOpinion'
										| 'emergingPlan'
										| 'enforcementList'
										| 'enforcementNotice'
										| 'enforcementNoticePlan'
										| 'environmentalAssessment'
										| 'generalSupporting'
										| 'groundAFeeReceipt'
										| 'groundASupporting'
										| 'groundBSupporting'
										| 'groundCSupporting'
										| 'groundDSupporting'
										| 'groundESupporting'
										| 'groundFSupporting'
										| 'groundGSupporting'
										| 'groundHSupporting'
										| 'groundISupporting'
										| 'groundJSupporting'
										| 'groundKSupporting'
										| 'hearingProcess'
										| 'historicEnglandConsultation'
										| 'inquiryCore'
										| 'inquiryPostEvent'
										| 'inspectorCorrespondence'
										| 'interestedPartyComment'
										| 'localDevelopmentOrder'
										| 'lpaCaseCorrespondence'
										| 'lpaCostsApplication'
										| 'lpaCostsCorrespondence'
										| 'lpaCostsDecisionLetter'
										| 'lpaCostsWithdrawal'
										| 'lpaEnforcementNotice'
										| 'lpaEnforcementNoticePlan'
										| 'lpaEnforcementNoticeWithdrawal'
										| 'lpaFinalComment'
										| 'lpaProofOfEvidence'
										| 'lpaQuestionnaire'
										| 'lpaStatement'
										| 'lpaWitnessesEvidence'
										| 'mainPartyCorrespondence'
										| 'newPlansDrawings'
										| 'noticeWithdrawal'
										| 'originalApplicationForm'
										| 'otherNewDocuments'
										| 'otherPartyRepresentations'
										| 'otherRelevantMatters'
										| 'otherRelevantPolicies'
										| 'ownershipCertificate'
										| 'planShowingExtentOfOrder'
										| 'planningContraventionNotice'
										| 'planningObligation'
										| 'planningOfficerReport'
										| 'planningPermission'
										| 'plansDrawings'
										| 'plansDrawingsLPA'
										| 'priorCorrespondenceWithPINS'
										| 'relatedApplications'
										| 'rule6ProofOfEvidence'
										| 'rule6Statement'
										| 'rule6WitnessesEvidence'
										| 'statementCommonGround'
										| 'stopNotice'
										| 'supplementaryPlanning'
										| 'treePreservationPlan'
										| 'uncategorised'
										| 'whoNotified'
										| 'whoNotifiedLetterToNeighbours'
										| 'whoNotifiedPressAdvert'
										| 'whoNotifiedSiteNotice';
									stage?:
										| 'appeal-decision'
										| 'appellant-case'
										| 'cancellation'
										| 'costs'
										| 'evidence'
										| 'final-comments'
										| 'internal'
										| 'lpa-questionnaire'
										| 'statements'
										| 'third-party-comments'
										| 'witnesses';
									documentURI: string;
									isLateEntry?: boolean;
									isDeleted?: boolean;
									versionAudit?:
										| {
												/** @format date-time */
												loggedAt: string;
												/** @format uuid */
												user: string;
												action: string;
												details: string;
										  }[]
										| null;
							  }[]
							| null;
				  }[]
				| null;
		};
		enforcementList?: {
			caseId: number;
			folderId: number;
			path: string;
			documents:
				| {
						/** @format uuid */
						id: string;
						caseId?: number;
						folderId?: number;
						name: string;
						/** @format date-time */
						createdAt?: string;
						latestDocumentVersion?: {
							/** @format uuid */
							id: string;
							version: number;
							fileName?: string;
							originalFileName?: string;
							size?: number;
							mime?: string;
							/** @format date-time */
							createdAt?: string;
							/** @format date-time */
							dateReceived?: string;
							redactionStatus: 'no_redaction_required' | 'not_redacted' | 'redacted';
							virusCheckStatus: 'affected' | 'not_scanned' | 'scanned';
							documentType?:
								| 'additionalDocumentsLPA'
								| 'appealNotification'
								| 'appellantCase'
								| 'appellantCaseCorrespondence'
								| 'appellantCaseWithdrawalLetter'
								| 'appellantCostsApplication'
								| 'appellantCostsCorrespondence'
								| 'appellantCostsDecisionLetter'
								| 'appellantCostsWithdrawal'
								| 'appellantFinalComment'
								| 'appellantProofOfEvidence'
								| 'appellantStatement'
								| 'appellantWitnessesEvidence'
								| 'applicationDecisionLetter'
								| 'article4Direction'
								| 'caseDecisionLetter'
								| 'changedDescription'
								| 'communityInfrastructureLevy'
								| 'conservationDocuments'
								| 'conservationMap'
								| 'consultationResponses'
								| 'crossTeamCorrespondence'
								| 'definitiveMapAndStatementExtract'
								| 'definitiveMapStatement'
								| 'delegatedReport'
								| 'designAccessStatement'
								| 'designAccessStatementLPA'
								| 'developmentPlanPolicies'
								| 'discontinuanceNotice'
								| 'eiaEnvironmentalStatement'
								| 'eiaEnvironmentalStatementAppellant'
								| 'eiaScopingOpinion'
								| 'eiaScreeningDirection'
								| 'eiaScreeningOpinion'
								| 'emergingPlan'
								| 'enforcementList'
								| 'enforcementNotice'
								| 'enforcementNoticePlan'
								| 'environmentalAssessment'
								| 'generalSupporting'
								| 'groundAFeeReceipt'
								| 'groundASupporting'
								| 'groundBSupporting'
								| 'groundCSupporting'
								| 'groundDSupporting'
								| 'groundESupporting'
								| 'groundFSupporting'
								| 'groundGSupporting'
								| 'groundHSupporting'
								| 'groundISupporting'
								| 'groundJSupporting'
								| 'groundKSupporting'
								| 'hearingProcess'
								| 'historicEnglandConsultation'
								| 'inquiryCore'
								| 'inquiryPostEvent'
								| 'inspectorCorrespondence'
								| 'interestedPartyComment'
								| 'localDevelopmentOrder'
								| 'lpaCaseCorrespondence'
								| 'lpaCostsApplication'
								| 'lpaCostsCorrespondence'
								| 'lpaCostsDecisionLetter'
								| 'lpaCostsWithdrawal'
								| 'lpaEnforcementNotice'
								| 'lpaEnforcementNoticePlan'
								| 'lpaEnforcementNoticeWithdrawal'
								| 'lpaFinalComment'
								| 'lpaProofOfEvidence'
								| 'lpaQuestionnaire'
								| 'lpaStatement'
								| 'lpaWitnessesEvidence'
								| 'mainPartyCorrespondence'
								| 'newPlansDrawings'
								| 'noticeWithdrawal'
								| 'originalApplicationForm'
								| 'otherNewDocuments'
								| 'otherPartyRepresentations'
								| 'otherRelevantMatters'
								| 'otherRelevantPolicies'
								| 'ownershipCertificate'
								| 'planShowingExtentOfOrder'
								| 'planningContraventionNotice'
								| 'planningObligation'
								| 'planningOfficerReport'
								| 'planningPermission'
								| 'plansDrawings'
								| 'plansDrawingsLPA'
								| 'priorCorrespondenceWithPINS'
								| 'relatedApplications'
								| 'rule6ProofOfEvidence'
								| 'rule6Statement'
								| 'rule6WitnessesEvidence'
								| 'statementCommonGround'
								| 'stopNotice'
								| 'supplementaryPlanning'
								| 'treePreservationPlan'
								| 'uncategorised'
								| 'whoNotified'
								| 'whoNotifiedLetterToNeighbours'
								| 'whoNotifiedPressAdvert'
								| 'whoNotifiedSiteNotice';
							stage?:
								| 'appeal-decision'
								| 'appellant-case'
								| 'cancellation'
								| 'costs'
								| 'evidence'
								| 'final-comments'
								| 'internal'
								| 'lpa-questionnaire'
								| 'statements'
								| 'third-party-comments'
								| 'witnesses';
							documentURI: string;
							isLateEntry?: boolean;
							isDeleted?: boolean;
							versionAudit?:
								| {
										/** @format date-time */
										loggedAt: string;
										/** @format uuid */
										user: string;
										action: string;
										details: string;
								  }[]
								| null;
						} | null;
						allVersions?:
							| {
									/** @format uuid */
									id: string;
									version: number;
									fileName?: string;
									originalFileName?: string;
									size?: number;
									mime?: string;
									/** @format date-time */
									createdAt?: string;
									/** @format date-time */
									dateReceived?: string;
									redactionStatus: 'no_redaction_required' | 'not_redacted' | 'redacted';
									virusCheckStatus: 'affected' | 'not_scanned' | 'scanned';
									documentType?:
										| 'additionalDocumentsLPA'
										| 'appealNotification'
										| 'appellantCase'
										| 'appellantCaseCorrespondence'
										| 'appellantCaseWithdrawalLetter'
										| 'appellantCostsApplication'
										| 'appellantCostsCorrespondence'
										| 'appellantCostsDecisionLetter'
										| 'appellantCostsWithdrawal'
										| 'appellantFinalComment'
										| 'appellantProofOfEvidence'
										| 'appellantStatement'
										| 'appellantWitnessesEvidence'
										| 'applicationDecisionLetter'
										| 'article4Direction'
										| 'caseDecisionLetter'
										| 'changedDescription'
										| 'communityInfrastructureLevy'
										| 'conservationDocuments'
										| 'conservationMap'
										| 'consultationResponses'
										| 'crossTeamCorrespondence'
										| 'definitiveMapAndStatementExtract'
										| 'definitiveMapStatement'
										| 'delegatedReport'
										| 'designAccessStatement'
										| 'designAccessStatementLPA'
										| 'developmentPlanPolicies'
										| 'discontinuanceNotice'
										| 'eiaEnvironmentalStatement'
										| 'eiaEnvironmentalStatementAppellant'
										| 'eiaScopingOpinion'
										| 'eiaScreeningDirection'
										| 'eiaScreeningOpinion'
										| 'emergingPlan'
										| 'enforcementList'
										| 'enforcementNotice'
										| 'enforcementNoticePlan'
										| 'environmentalAssessment'
										| 'generalSupporting'
										| 'groundAFeeReceipt'
										| 'groundASupporting'
										| 'groundBSupporting'
										| 'groundCSupporting'
										| 'groundDSupporting'
										| 'groundESupporting'
										| 'groundFSupporting'
										| 'groundGSupporting'
										| 'groundHSupporting'
										| 'groundISupporting'
										| 'groundJSupporting'
										| 'groundKSupporting'
										| 'hearingProcess'
										| 'historicEnglandConsultation'
										| 'inquiryCore'
										| 'inquiryPostEvent'
										| 'inspectorCorrespondence'
										| 'interestedPartyComment'
										| 'localDevelopmentOrder'
										| 'lpaCaseCorrespondence'
										| 'lpaCostsApplication'
										| 'lpaCostsCorrespondence'
										| 'lpaCostsDecisionLetter'
										| 'lpaCostsWithdrawal'
										| 'lpaEnforcementNotice'
										| 'lpaEnforcementNoticePlan'
										| 'lpaEnforcementNoticeWithdrawal'
										| 'lpaFinalComment'
										| 'lpaProofOfEvidence'
										| 'lpaQuestionnaire'
										| 'lpaStatement'
										| 'lpaWitnessesEvidence'
										| 'mainPartyCorrespondence'
										| 'newPlansDrawings'
										| 'noticeWithdrawal'
										| 'originalApplicationForm'
										| 'otherNewDocuments'
										| 'otherPartyRepresentations'
										| 'otherRelevantMatters'
										| 'otherRelevantPolicies'
										| 'ownershipCertificate'
										| 'planShowingExtentOfOrder'
										| 'planningContraventionNotice'
										| 'planningObligation'
										| 'planningOfficerReport'
										| 'planningPermission'
										| 'plansDrawings'
										| 'plansDrawingsLPA'
										| 'priorCorrespondenceWithPINS'
										| 'relatedApplications'
										| 'rule6ProofOfEvidence'
										| 'rule6Statement'
										| 'rule6WitnessesEvidence'
										| 'statementCommonGround'
										| 'stopNotice'
										| 'supplementaryPlanning'
										| 'treePreservationPlan'
										| 'uncategorised'
										| 'whoNotified'
										| 'whoNotifiedLetterToNeighbours'
										| 'whoNotifiedPressAdvert'
										| 'whoNotifiedSiteNotice';
									stage?:
										| 'appeal-decision'
										| 'appellant-case'
										| 'cancellation'
										| 'costs'
										| 'evidence'
										| 'final-comments'
										| 'internal'
										| 'lpa-questionnaire'
										| 'statements'
										| 'third-party-comments'
										| 'witnesses';
									documentURI: string;
									isLateEntry?: boolean;
									isDeleted?: boolean;
									versionAudit?:
										| {
												/** @format date-time */
												loggedAt: string;
												/** @format uuid */
												user: string;
												action: string;
												details: string;
										  }[]
										| null;
							  }[]
							| null;
				  }[]
				| null;
		};
		localDevelopmentOrder?: {
			caseId: number;
			folderId: number;
			path: string;
			documents:
				| {
						/** @format uuid */
						id: string;
						caseId?: number;
						folderId?: number;
						name: string;
						/** @format date-time */
						createdAt?: string;
						latestDocumentVersion?: {
							/** @format uuid */
							id: string;
							version: number;
							fileName?: string;
							originalFileName?: string;
							size?: number;
							mime?: string;
							/** @format date-time */
							createdAt?: string;
							/** @format date-time */
							dateReceived?: string;
							redactionStatus: 'no_redaction_required' | 'not_redacted' | 'redacted';
							virusCheckStatus: 'affected' | 'not_scanned' | 'scanned';
							documentType?:
								| 'additionalDocumentsLPA'
								| 'appealNotification'
								| 'appellantCase'
								| 'appellantCaseCorrespondence'
								| 'appellantCaseWithdrawalLetter'
								| 'appellantCostsApplication'
								| 'appellantCostsCorrespondence'
								| 'appellantCostsDecisionLetter'
								| 'appellantCostsWithdrawal'
								| 'appellantFinalComment'
								| 'appellantProofOfEvidence'
								| 'appellantStatement'
								| 'appellantWitnessesEvidence'
								| 'applicationDecisionLetter'
								| 'article4Direction'
								| 'caseDecisionLetter'
								| 'changedDescription'
								| 'communityInfrastructureLevy'
								| 'conservationDocuments'
								| 'conservationMap'
								| 'consultationResponses'
								| 'crossTeamCorrespondence'
								| 'definitiveMapAndStatementExtract'
								| 'definitiveMapStatement'
								| 'delegatedReport'
								| 'designAccessStatement'
								| 'designAccessStatementLPA'
								| 'developmentPlanPolicies'
								| 'discontinuanceNotice'
								| 'eiaEnvironmentalStatement'
								| 'eiaEnvironmentalStatementAppellant'
								| 'eiaScopingOpinion'
								| 'eiaScreeningDirection'
								| 'eiaScreeningOpinion'
								| 'emergingPlan'
								| 'enforcementList'
								| 'enforcementNotice'
								| 'enforcementNoticePlan'
								| 'environmentalAssessment'
								| 'generalSupporting'
								| 'groundAFeeReceipt'
								| 'groundASupporting'
								| 'groundBSupporting'
								| 'groundCSupporting'
								| 'groundDSupporting'
								| 'groundESupporting'
								| 'groundFSupporting'
								| 'groundGSupporting'
								| 'groundHSupporting'
								| 'groundISupporting'
								| 'groundJSupporting'
								| 'groundKSupporting'
								| 'hearingProcess'
								| 'historicEnglandConsultation'
								| 'inquiryCore'
								| 'inquiryPostEvent'
								| 'inspectorCorrespondence'
								| 'interestedPartyComment'
								| 'localDevelopmentOrder'
								| 'lpaCaseCorrespondence'
								| 'lpaCostsApplication'
								| 'lpaCostsCorrespondence'
								| 'lpaCostsDecisionLetter'
								| 'lpaCostsWithdrawal'
								| 'lpaEnforcementNotice'
								| 'lpaEnforcementNoticePlan'
								| 'lpaEnforcementNoticeWithdrawal'
								| 'lpaFinalComment'
								| 'lpaProofOfEvidence'
								| 'lpaQuestionnaire'
								| 'lpaStatement'
								| 'lpaWitnessesEvidence'
								| 'mainPartyCorrespondence'
								| 'newPlansDrawings'
								| 'noticeWithdrawal'
								| 'originalApplicationForm'
								| 'otherNewDocuments'
								| 'otherPartyRepresentations'
								| 'otherRelevantMatters'
								| 'otherRelevantPolicies'
								| 'ownershipCertificate'
								| 'planShowingExtentOfOrder'
								| 'planningContraventionNotice'
								| 'planningObligation'
								| 'planningOfficerReport'
								| 'planningPermission'
								| 'plansDrawings'
								| 'plansDrawingsLPA'
								| 'priorCorrespondenceWithPINS'
								| 'relatedApplications'
								| 'rule6ProofOfEvidence'
								| 'rule6Statement'
								| 'rule6WitnessesEvidence'
								| 'statementCommonGround'
								| 'stopNotice'
								| 'supplementaryPlanning'
								| 'treePreservationPlan'
								| 'uncategorised'
								| 'whoNotified'
								| 'whoNotifiedLetterToNeighbours'
								| 'whoNotifiedPressAdvert'
								| 'whoNotifiedSiteNotice';
							stage?:
								| 'appeal-decision'
								| 'appellant-case'
								| 'cancellation'
								| 'costs'
								| 'evidence'
								| 'final-comments'
								| 'internal'
								| 'lpa-questionnaire'
								| 'statements'
								| 'third-party-comments'
								| 'witnesses';
							documentURI: string;
							isLateEntry?: boolean;
							isDeleted?: boolean;
							versionAudit?:
								| {
										/** @format date-time */
										loggedAt: string;
										/** @format uuid */
										user: string;
										action: string;
										details: string;
								  }[]
								| null;
						} | null;
						allVersions?:
							| {
									/** @format uuid */
									id: string;
									version: number;
									fileName?: string;
									originalFileName?: string;
									size?: number;
									mime?: string;
									/** @format date-time */
									createdAt?: string;
									/** @format date-time */
									dateReceived?: string;
									redactionStatus: 'no_redaction_required' | 'not_redacted' | 'redacted';
									virusCheckStatus: 'affected' | 'not_scanned' | 'scanned';
									documentType?:
										| 'additionalDocumentsLPA'
										| 'appealNotification'
										| 'appellantCase'
										| 'appellantCaseCorrespondence'
										| 'appellantCaseWithdrawalLetter'
										| 'appellantCostsApplication'
										| 'appellantCostsCorrespondence'
										| 'appellantCostsDecisionLetter'
										| 'appellantCostsWithdrawal'
										| 'appellantFinalComment'
										| 'appellantProofOfEvidence'
										| 'appellantStatement'
										| 'appellantWitnessesEvidence'
										| 'applicationDecisionLetter'
										| 'article4Direction'
										| 'caseDecisionLetter'
										| 'changedDescription'
										| 'communityInfrastructureLevy'
										| 'conservationDocuments'
										| 'conservationMap'
										| 'consultationResponses'
										| 'crossTeamCorrespondence'
										| 'definitiveMapAndStatementExtract'
										| 'definitiveMapStatement'
										| 'delegatedReport'
										| 'designAccessStatement'
										| 'designAccessStatementLPA'
										| 'developmentPlanPolicies'
										| 'discontinuanceNotice'
										| 'eiaEnvironmentalStatement'
										| 'eiaEnvironmentalStatementAppellant'
										| 'eiaScopingOpinion'
										| 'eiaScreeningDirection'
										| 'eiaScreeningOpinion'
										| 'emergingPlan'
										| 'enforcementList'
										| 'enforcementNotice'
										| 'enforcementNoticePlan'
										| 'environmentalAssessment'
										| 'generalSupporting'
										| 'groundAFeeReceipt'
										| 'groundASupporting'
										| 'groundBSupporting'
										| 'groundCSupporting'
										| 'groundDSupporting'
										| 'groundESupporting'
										| 'groundFSupporting'
										| 'groundGSupporting'
										| 'groundHSupporting'
										| 'groundISupporting'
										| 'groundJSupporting'
										| 'groundKSupporting'
										| 'hearingProcess'
										| 'historicEnglandConsultation'
										| 'inquiryCore'
										| 'inquiryPostEvent'
										| 'inspectorCorrespondence'
										| 'interestedPartyComment'
										| 'localDevelopmentOrder'
										| 'lpaCaseCorrespondence'
										| 'lpaCostsApplication'
										| 'lpaCostsCorrespondence'
										| 'lpaCostsDecisionLetter'
										| 'lpaCostsWithdrawal'
										| 'lpaEnforcementNotice'
										| 'lpaEnforcementNoticePlan'
										| 'lpaEnforcementNoticeWithdrawal'
										| 'lpaFinalComment'
										| 'lpaProofOfEvidence'
										| 'lpaQuestionnaire'
										| 'lpaStatement'
										| 'lpaWitnessesEvidence'
										| 'mainPartyCorrespondence'
										| 'newPlansDrawings'
										| 'noticeWithdrawal'
										| 'originalApplicationForm'
										| 'otherNewDocuments'
										| 'otherPartyRepresentations'
										| 'otherRelevantMatters'
										| 'otherRelevantPolicies'
										| 'ownershipCertificate'
										| 'planShowingExtentOfOrder'
										| 'planningContraventionNotice'
										| 'planningObligation'
										| 'planningOfficerReport'
										| 'planningPermission'
										| 'plansDrawings'
										| 'plansDrawingsLPA'
										| 'priorCorrespondenceWithPINS'
										| 'relatedApplications'
										| 'rule6ProofOfEvidence'
										| 'rule6Statement'
										| 'rule6WitnessesEvidence'
										| 'statementCommonGround'
										| 'stopNotice'
										| 'supplementaryPlanning'
										| 'treePreservationPlan'
										| 'uncategorised'
										| 'whoNotified'
										| 'whoNotifiedLetterToNeighbours'
										| 'whoNotifiedPressAdvert'
										| 'whoNotifiedSiteNotice';
									stage?:
										| 'appeal-decision'
										| 'appellant-case'
										| 'cancellation'
										| 'costs'
										| 'evidence'
										| 'final-comments'
										| 'internal'
										| 'lpa-questionnaire'
										| 'statements'
										| 'third-party-comments'
										| 'witnesses';
									documentURI: string;
									isLateEntry?: boolean;
									isDeleted?: boolean;
									versionAudit?:
										| {
												/** @format date-time */
												loggedAt: string;
												/** @format uuid */
												user: string;
												action: string;
												details: string;
										  }[]
										| null;
							  }[]
							| null;
				  }[]
				| null;
		};
		planningPermission?: {
			caseId: number;
			folderId: number;
			path: string;
			documents:
				| {
						/** @format uuid */
						id: string;
						caseId?: number;
						folderId?: number;
						name: string;
						/** @format date-time */
						createdAt?: string;
						latestDocumentVersion?: {
							/** @format uuid */
							id: string;
							version: number;
							fileName?: string;
							originalFileName?: string;
							size?: number;
							mime?: string;
							/** @format date-time */
							createdAt?: string;
							/** @format date-time */
							dateReceived?: string;
							redactionStatus: 'no_redaction_required' | 'not_redacted' | 'redacted';
							virusCheckStatus: 'affected' | 'not_scanned' | 'scanned';
							documentType?:
								| 'additionalDocumentsLPA'
								| 'appealNotification'
								| 'appellantCase'
								| 'appellantCaseCorrespondence'
								| 'appellantCaseWithdrawalLetter'
								| 'appellantCostsApplication'
								| 'appellantCostsCorrespondence'
								| 'appellantCostsDecisionLetter'
								| 'appellantCostsWithdrawal'
								| 'appellantFinalComment'
								| 'appellantProofOfEvidence'
								| 'appellantStatement'
								| 'appellantWitnessesEvidence'
								| 'applicationDecisionLetter'
								| 'article4Direction'
								| 'caseDecisionLetter'
								| 'changedDescription'
								| 'communityInfrastructureLevy'
								| 'conservationDocuments'
								| 'conservationMap'
								| 'consultationResponses'
								| 'crossTeamCorrespondence'
								| 'definitiveMapAndStatementExtract'
								| 'definitiveMapStatement'
								| 'delegatedReport'
								| 'designAccessStatement'
								| 'designAccessStatementLPA'
								| 'developmentPlanPolicies'
								| 'discontinuanceNotice'
								| 'eiaEnvironmentalStatement'
								| 'eiaEnvironmentalStatementAppellant'
								| 'eiaScopingOpinion'
								| 'eiaScreeningDirection'
								| 'eiaScreeningOpinion'
								| 'emergingPlan'
								| 'enforcementList'
								| 'enforcementNotice'
								| 'enforcementNoticePlan'
								| 'environmentalAssessment'
								| 'generalSupporting'
								| 'groundAFeeReceipt'
								| 'groundASupporting'
								| 'groundBSupporting'
								| 'groundCSupporting'
								| 'groundDSupporting'
								| 'groundESupporting'
								| 'groundFSupporting'
								| 'groundGSupporting'
								| 'groundHSupporting'
								| 'groundISupporting'
								| 'groundJSupporting'
								| 'groundKSupporting'
								| 'hearingProcess'
								| 'historicEnglandConsultation'
								| 'inquiryCore'
								| 'inquiryPostEvent'
								| 'inspectorCorrespondence'
								| 'interestedPartyComment'
								| 'localDevelopmentOrder'
								| 'lpaCaseCorrespondence'
								| 'lpaCostsApplication'
								| 'lpaCostsCorrespondence'
								| 'lpaCostsDecisionLetter'
								| 'lpaCostsWithdrawal'
								| 'lpaEnforcementNotice'
								| 'lpaEnforcementNoticePlan'
								| 'lpaEnforcementNoticeWithdrawal'
								| 'lpaFinalComment'
								| 'lpaProofOfEvidence'
								| 'lpaQuestionnaire'
								| 'lpaStatement'
								| 'lpaWitnessesEvidence'
								| 'mainPartyCorrespondence'
								| 'newPlansDrawings'
								| 'noticeWithdrawal'
								| 'originalApplicationForm'
								| 'otherNewDocuments'
								| 'otherPartyRepresentations'
								| 'otherRelevantMatters'
								| 'otherRelevantPolicies'
								| 'ownershipCertificate'
								| 'planShowingExtentOfOrder'
								| 'planningContraventionNotice'
								| 'planningObligation'
								| 'planningOfficerReport'
								| 'planningPermission'
								| 'plansDrawings'
								| 'plansDrawingsLPA'
								| 'priorCorrespondenceWithPINS'
								| 'relatedApplications'
								| 'rule6ProofOfEvidence'
								| 'rule6Statement'
								| 'rule6WitnessesEvidence'
								| 'statementCommonGround'
								| 'stopNotice'
								| 'supplementaryPlanning'
								| 'treePreservationPlan'
								| 'uncategorised'
								| 'whoNotified'
								| 'whoNotifiedLetterToNeighbours'
								| 'whoNotifiedPressAdvert'
								| 'whoNotifiedSiteNotice';
							stage?:
								| 'appeal-decision'
								| 'appellant-case'
								| 'cancellation'
								| 'costs'
								| 'evidence'
								| 'final-comments'
								| 'internal'
								| 'lpa-questionnaire'
								| 'statements'
								| 'third-party-comments'
								| 'witnesses';
							documentURI: string;
							isLateEntry?: boolean;
							isDeleted?: boolean;
							versionAudit?:
								| {
										/** @format date-time */
										loggedAt: string;
										/** @format uuid */
										user: string;
										action: string;
										details: string;
								  }[]
								| null;
						} | null;
						allVersions?:
							| {
									/** @format uuid */
									id: string;
									version: number;
									fileName?: string;
									originalFileName?: string;
									size?: number;
									mime?: string;
									/** @format date-time */
									createdAt?: string;
									/** @format date-time */
									dateReceived?: string;
									redactionStatus: 'no_redaction_required' | 'not_redacted' | 'redacted';
									virusCheckStatus: 'affected' | 'not_scanned' | 'scanned';
									documentType?:
										| 'additionalDocumentsLPA'
										| 'appealNotification'
										| 'appellantCase'
										| 'appellantCaseCorrespondence'
										| 'appellantCaseWithdrawalLetter'
										| 'appellantCostsApplication'
										| 'appellantCostsCorrespondence'
										| 'appellantCostsDecisionLetter'
										| 'appellantCostsWithdrawal'
										| 'appellantFinalComment'
										| 'appellantProofOfEvidence'
										| 'appellantStatement'
										| 'appellantWitnessesEvidence'
										| 'applicationDecisionLetter'
										| 'article4Direction'
										| 'caseDecisionLetter'
										| 'changedDescription'
										| 'communityInfrastructureLevy'
										| 'conservationDocuments'
										| 'conservationMap'
										| 'consultationResponses'
										| 'crossTeamCorrespondence'
										| 'definitiveMapAndStatementExtract'
										| 'definitiveMapStatement'
										| 'delegatedReport'
										| 'designAccessStatement'
										| 'designAccessStatementLPA'
										| 'developmentPlanPolicies'
										| 'discontinuanceNotice'
										| 'eiaEnvironmentalStatement'
										| 'eiaEnvironmentalStatementAppellant'
										| 'eiaScopingOpinion'
										| 'eiaScreeningDirection'
										| 'eiaScreeningOpinion'
										| 'emergingPlan'
										| 'enforcementList'
										| 'enforcementNotice'
										| 'enforcementNoticePlan'
										| 'environmentalAssessment'
										| 'generalSupporting'
										| 'groundAFeeReceipt'
										| 'groundASupporting'
										| 'groundBSupporting'
										| 'groundCSupporting'
										| 'groundDSupporting'
										| 'groundESupporting'
										| 'groundFSupporting'
										| 'groundGSupporting'
										| 'groundHSupporting'
										| 'groundISupporting'
										| 'groundJSupporting'
										| 'groundKSupporting'
										| 'hearingProcess'
										| 'historicEnglandConsultation'
										| 'inquiryCore'
										| 'inquiryPostEvent'
										| 'inspectorCorrespondence'
										| 'interestedPartyComment'
										| 'localDevelopmentOrder'
										| 'lpaCaseCorrespondence'
										| 'lpaCostsApplication'
										| 'lpaCostsCorrespondence'
										| 'lpaCostsDecisionLetter'
										| 'lpaCostsWithdrawal'
										| 'lpaEnforcementNotice'
										| 'lpaEnforcementNoticePlan'
										| 'lpaEnforcementNoticeWithdrawal'
										| 'lpaFinalComment'
										| 'lpaProofOfEvidence'
										| 'lpaQuestionnaire'
										| 'lpaStatement'
										| 'lpaWitnessesEvidence'
										| 'mainPartyCorrespondence'
										| 'newPlansDrawings'
										| 'noticeWithdrawal'
										| 'originalApplicationForm'
										| 'otherNewDocuments'
										| 'otherPartyRepresentations'
										| 'otherRelevantMatters'
										| 'otherRelevantPolicies'
										| 'ownershipCertificate'
										| 'planShowingExtentOfOrder'
										| 'planningContraventionNotice'
										| 'planningObligation'
										| 'planningOfficerReport'
										| 'planningPermission'
										| 'plansDrawings'
										| 'plansDrawingsLPA'
										| 'priorCorrespondenceWithPINS'
										| 'relatedApplications'
										| 'rule6ProofOfEvidence'
										| 'rule6Statement'
										| 'rule6WitnessesEvidence'
										| 'statementCommonGround'
										| 'stopNotice'
										| 'supplementaryPlanning'
										| 'treePreservationPlan'
										| 'uncategorised'
										| 'whoNotified'
										| 'whoNotifiedLetterToNeighbours'
										| 'whoNotifiedPressAdvert'
										| 'whoNotifiedSiteNotice';
									stage?:
										| 'appeal-decision'
										| 'appellant-case'
										| 'cancellation'
										| 'costs'
										| 'evidence'
										| 'final-comments'
										| 'internal'
										| 'lpa-questionnaire'
										| 'statements'
										| 'third-party-comments'
										| 'witnesses';
									documentURI: string;
									isLateEntry?: boolean;
									isDeleted?: boolean;
									versionAudit?:
										| {
												/** @format date-time */
												loggedAt: string;
												/** @format uuid */
												user: string;
												action: string;
												details: string;
										  }[]
										| null;
							  }[]
							| null;
				  }[]
				| null;
		};
		lpaEnforcementNotice?: {
			caseId: number;
			folderId: number;
			path: string;
			documents:
				| {
						/** @format uuid */
						id: string;
						caseId?: number;
						folderId?: number;
						name: string;
						/** @format date-time */
						createdAt?: string;
						latestDocumentVersion?: {
							/** @format uuid */
							id: string;
							version: number;
							fileName?: string;
							originalFileName?: string;
							size?: number;
							mime?: string;
							/** @format date-time */
							createdAt?: string;
							/** @format date-time */
							dateReceived?: string;
							redactionStatus: 'no_redaction_required' | 'not_redacted' | 'redacted';
							virusCheckStatus: 'affected' | 'not_scanned' | 'scanned';
							documentType?:
								| 'additionalDocumentsLPA'
								| 'appealNotification'
								| 'appellantCase'
								| 'appellantCaseCorrespondence'
								| 'appellantCaseWithdrawalLetter'
								| 'appellantCostsApplication'
								| 'appellantCostsCorrespondence'
								| 'appellantCostsDecisionLetter'
								| 'appellantCostsWithdrawal'
								| 'appellantFinalComment'
								| 'appellantProofOfEvidence'
								| 'appellantStatement'
								| 'appellantWitnessesEvidence'
								| 'applicationDecisionLetter'
								| 'article4Direction'
								| 'caseDecisionLetter'
								| 'changedDescription'
								| 'communityInfrastructureLevy'
								| 'conservationDocuments'
								| 'conservationMap'
								| 'consultationResponses'
								| 'crossTeamCorrespondence'
								| 'definitiveMapAndStatementExtract'
								| 'definitiveMapStatement'
								| 'delegatedReport'
								| 'designAccessStatement'
								| 'designAccessStatementLPA'
								| 'developmentPlanPolicies'
								| 'discontinuanceNotice'
								| 'eiaEnvironmentalStatement'
								| 'eiaEnvironmentalStatementAppellant'
								| 'eiaScopingOpinion'
								| 'eiaScreeningDirection'
								| 'eiaScreeningOpinion'
								| 'emergingPlan'
								| 'enforcementList'
								| 'enforcementNotice'
								| 'enforcementNoticePlan'
								| 'environmentalAssessment'
								| 'generalSupporting'
								| 'groundAFeeReceipt'
								| 'groundASupporting'
								| 'groundBSupporting'
								| 'groundCSupporting'
								| 'groundDSupporting'
								| 'groundESupporting'
								| 'groundFSupporting'
								| 'groundGSupporting'
								| 'groundHSupporting'
								| 'groundISupporting'
								| 'groundJSupporting'
								| 'groundKSupporting'
								| 'hearingProcess'
								| 'historicEnglandConsultation'
								| 'inquiryCore'
								| 'inquiryPostEvent'
								| 'inspectorCorrespondence'
								| 'interestedPartyComment'
								| 'localDevelopmentOrder'
								| 'lpaCaseCorrespondence'
								| 'lpaCostsApplication'
								| 'lpaCostsCorrespondence'
								| 'lpaCostsDecisionLetter'
								| 'lpaCostsWithdrawal'
								| 'lpaEnforcementNotice'
								| 'lpaEnforcementNoticePlan'
								| 'lpaEnforcementNoticeWithdrawal'
								| 'lpaFinalComment'
								| 'lpaProofOfEvidence'
								| 'lpaQuestionnaire'
								| 'lpaStatement'
								| 'lpaWitnessesEvidence'
								| 'mainPartyCorrespondence'
								| 'newPlansDrawings'
								| 'noticeWithdrawal'
								| 'originalApplicationForm'
								| 'otherNewDocuments'
								| 'otherPartyRepresentations'
								| 'otherRelevantMatters'
								| 'otherRelevantPolicies'
								| 'ownershipCertificate'
								| 'planShowingExtentOfOrder'
								| 'planningContraventionNotice'
								| 'planningObligation'
								| 'planningOfficerReport'
								| 'planningPermission'
								| 'plansDrawings'
								| 'plansDrawingsLPA'
								| 'priorCorrespondenceWithPINS'
								| 'relatedApplications'
								| 'rule6ProofOfEvidence'
								| 'rule6Statement'
								| 'rule6WitnessesEvidence'
								| 'statementCommonGround'
								| 'stopNotice'
								| 'supplementaryPlanning'
								| 'treePreservationPlan'
								| 'uncategorised'
								| 'whoNotified'
								| 'whoNotifiedLetterToNeighbours'
								| 'whoNotifiedPressAdvert'
								| 'whoNotifiedSiteNotice';
							stage?:
								| 'appeal-decision'
								| 'appellant-case'
								| 'cancellation'
								| 'costs'
								| 'evidence'
								| 'final-comments'
								| 'internal'
								| 'lpa-questionnaire'
								| 'statements'
								| 'third-party-comments'
								| 'witnesses';
							documentURI: string;
							isLateEntry?: boolean;
							isDeleted?: boolean;
							versionAudit?:
								| {
										/** @format date-time */
										loggedAt: string;
										/** @format uuid */
										user: string;
										action: string;
										details: string;
								  }[]
								| null;
						} | null;
						allVersions?:
							| {
									/** @format uuid */
									id: string;
									version: number;
									fileName?: string;
									originalFileName?: string;
									size?: number;
									mime?: string;
									/** @format date-time */
									createdAt?: string;
									/** @format date-time */
									dateReceived?: string;
									redactionStatus: 'no_redaction_required' | 'not_redacted' | 'redacted';
									virusCheckStatus: 'affected' | 'not_scanned' | 'scanned';
									documentType?:
										| 'additionalDocumentsLPA'
										| 'appealNotification'
										| 'appellantCase'
										| 'appellantCaseCorrespondence'
										| 'appellantCaseWithdrawalLetter'
										| 'appellantCostsApplication'
										| 'appellantCostsCorrespondence'
										| 'appellantCostsDecisionLetter'
										| 'appellantCostsWithdrawal'
										| 'appellantFinalComment'
										| 'appellantProofOfEvidence'
										| 'appellantStatement'
										| 'appellantWitnessesEvidence'
										| 'applicationDecisionLetter'
										| 'article4Direction'
										| 'caseDecisionLetter'
										| 'changedDescription'
										| 'communityInfrastructureLevy'
										| 'conservationDocuments'
										| 'conservationMap'
										| 'consultationResponses'
										| 'crossTeamCorrespondence'
										| 'definitiveMapAndStatementExtract'
										| 'definitiveMapStatement'
										| 'delegatedReport'
										| 'designAccessStatement'
										| 'designAccessStatementLPA'
										| 'developmentPlanPolicies'
										| 'discontinuanceNotice'
										| 'eiaEnvironmentalStatement'
										| 'eiaEnvironmentalStatementAppellant'
										| 'eiaScopingOpinion'
										| 'eiaScreeningDirection'
										| 'eiaScreeningOpinion'
										| 'emergingPlan'
										| 'enforcementList'
										| 'enforcementNotice'
										| 'enforcementNoticePlan'
										| 'environmentalAssessment'
										| 'generalSupporting'
										| 'groundAFeeReceipt'
										| 'groundASupporting'
										| 'groundBSupporting'
										| 'groundCSupporting'
										| 'groundDSupporting'
										| 'groundESupporting'
										| 'groundFSupporting'
										| 'groundGSupporting'
										| 'groundHSupporting'
										| 'groundISupporting'
										| 'groundJSupporting'
										| 'groundKSupporting'
										| 'hearingProcess'
										| 'historicEnglandConsultation'
										| 'inquiryCore'
										| 'inquiryPostEvent'
										| 'inspectorCorrespondence'
										| 'interestedPartyComment'
										| 'localDevelopmentOrder'
										| 'lpaCaseCorrespondence'
										| 'lpaCostsApplication'
										| 'lpaCostsCorrespondence'
										| 'lpaCostsDecisionLetter'
										| 'lpaCostsWithdrawal'
										| 'lpaEnforcementNotice'
										| 'lpaEnforcementNoticePlan'
										| 'lpaEnforcementNoticeWithdrawal'
										| 'lpaFinalComment'
										| 'lpaProofOfEvidence'
										| 'lpaQuestionnaire'
										| 'lpaStatement'
										| 'lpaWitnessesEvidence'
										| 'mainPartyCorrespondence'
										| 'newPlansDrawings'
										| 'noticeWithdrawal'
										| 'originalApplicationForm'
										| 'otherNewDocuments'
										| 'otherPartyRepresentations'
										| 'otherRelevantMatters'
										| 'otherRelevantPolicies'
										| 'ownershipCertificate'
										| 'planShowingExtentOfOrder'
										| 'planningContraventionNotice'
										| 'planningObligation'
										| 'planningOfficerReport'
										| 'planningPermission'
										| 'plansDrawings'
										| 'plansDrawingsLPA'
										| 'priorCorrespondenceWithPINS'
										| 'relatedApplications'
										| 'rule6ProofOfEvidence'
										| 'rule6Statement'
										| 'rule6WitnessesEvidence'
										| 'statementCommonGround'
										| 'stopNotice'
										| 'supplementaryPlanning'
										| 'treePreservationPlan'
										| 'uncategorised'
										| 'whoNotified'
										| 'whoNotifiedLetterToNeighbours'
										| 'whoNotifiedPressAdvert'
										| 'whoNotifiedSiteNotice';
									stage?:
										| 'appeal-decision'
										| 'appellant-case'
										| 'cancellation'
										| 'costs'
										| 'evidence'
										| 'final-comments'
										| 'internal'
										| 'lpa-questionnaire'
										| 'statements'
										| 'third-party-comments'
										| 'witnesses';
									documentURI: string;
									isLateEntry?: boolean;
									isDeleted?: boolean;
									versionAudit?:
										| {
												/** @format date-time */
												loggedAt: string;
												/** @format uuid */
												user: string;
												action: string;
												details: string;
										  }[]
										| null;
							  }[]
							| null;
				  }[]
				| null;
		};
		lpaEnforcementNoticePlan?: {
			caseId: number;
			folderId: number;
			path: string;
			documents:
				| {
						/** @format uuid */
						id: string;
						caseId?: number;
						folderId?: number;
						name: string;
						/** @format date-time */
						createdAt?: string;
						latestDocumentVersion?: {
							/** @format uuid */
							id: string;
							version: number;
							fileName?: string;
							originalFileName?: string;
							size?: number;
							mime?: string;
							/** @format date-time */
							createdAt?: string;
							/** @format date-time */
							dateReceived?: string;
							redactionStatus: 'no_redaction_required' | 'not_redacted' | 'redacted';
							virusCheckStatus: 'affected' | 'not_scanned' | 'scanned';
							documentType?:
								| 'additionalDocumentsLPA'
								| 'appealNotification'
								| 'appellantCase'
								| 'appellantCaseCorrespondence'
								| 'appellantCaseWithdrawalLetter'
								| 'appellantCostsApplication'
								| 'appellantCostsCorrespondence'
								| 'appellantCostsDecisionLetter'
								| 'appellantCostsWithdrawal'
								| 'appellantFinalComment'
								| 'appellantProofOfEvidence'
								| 'appellantStatement'
								| 'appellantWitnessesEvidence'
								| 'applicationDecisionLetter'
								| 'article4Direction'
								| 'caseDecisionLetter'
								| 'changedDescription'
								| 'communityInfrastructureLevy'
								| 'conservationDocuments'
								| 'conservationMap'
								| 'consultationResponses'
								| 'crossTeamCorrespondence'
								| 'definitiveMapAndStatementExtract'
								| 'definitiveMapStatement'
								| 'delegatedReport'
								| 'designAccessStatement'
								| 'designAccessStatementLPA'
								| 'developmentPlanPolicies'
								| 'discontinuanceNotice'
								| 'eiaEnvironmentalStatement'
								| 'eiaEnvironmentalStatementAppellant'
								| 'eiaScopingOpinion'
								| 'eiaScreeningDirection'
								| 'eiaScreeningOpinion'
								| 'emergingPlan'
								| 'enforcementList'
								| 'enforcementNotice'
								| 'enforcementNoticePlan'
								| 'environmentalAssessment'
								| 'generalSupporting'
								| 'groundAFeeReceipt'
								| 'groundASupporting'
								| 'groundBSupporting'
								| 'groundCSupporting'
								| 'groundDSupporting'
								| 'groundESupporting'
								| 'groundFSupporting'
								| 'groundGSupporting'
								| 'groundHSupporting'
								| 'groundISupporting'
								| 'groundJSupporting'
								| 'groundKSupporting'
								| 'hearingProcess'
								| 'historicEnglandConsultation'
								| 'inquiryCore'
								| 'inquiryPostEvent'
								| 'inspectorCorrespondence'
								| 'interestedPartyComment'
								| 'localDevelopmentOrder'
								| 'lpaCaseCorrespondence'
								| 'lpaCostsApplication'
								| 'lpaCostsCorrespondence'
								| 'lpaCostsDecisionLetter'
								| 'lpaCostsWithdrawal'
								| 'lpaEnforcementNotice'
								| 'lpaEnforcementNoticePlan'
								| 'lpaEnforcementNoticeWithdrawal'
								| 'lpaFinalComment'
								| 'lpaProofOfEvidence'
								| 'lpaQuestionnaire'
								| 'lpaStatement'
								| 'lpaWitnessesEvidence'
								| 'mainPartyCorrespondence'
								| 'newPlansDrawings'
								| 'noticeWithdrawal'
								| 'originalApplicationForm'
								| 'otherNewDocuments'
								| 'otherPartyRepresentations'
								| 'otherRelevantMatters'
								| 'otherRelevantPolicies'
								| 'ownershipCertificate'
								| 'planShowingExtentOfOrder'
								| 'planningContraventionNotice'
								| 'planningObligation'
								| 'planningOfficerReport'
								| 'planningPermission'
								| 'plansDrawings'
								| 'plansDrawingsLPA'
								| 'priorCorrespondenceWithPINS'
								| 'relatedApplications'
								| 'rule6ProofOfEvidence'
								| 'rule6Statement'
								| 'rule6WitnessesEvidence'
								| 'statementCommonGround'
								| 'stopNotice'
								| 'supplementaryPlanning'
								| 'treePreservationPlan'
								| 'uncategorised'
								| 'whoNotified'
								| 'whoNotifiedLetterToNeighbours'
								| 'whoNotifiedPressAdvert'
								| 'whoNotifiedSiteNotice';
							stage?:
								| 'appeal-decision'
								| 'appellant-case'
								| 'cancellation'
								| 'costs'
								| 'evidence'
								| 'final-comments'
								| 'internal'
								| 'lpa-questionnaire'
								| 'statements'
								| 'third-party-comments'
								| 'witnesses';
							documentURI: string;
							isLateEntry?: boolean;
							isDeleted?: boolean;
							versionAudit?:
								| {
										/** @format date-time */
										loggedAt: string;
										/** @format uuid */
										user: string;
										action: string;
										details: string;
								  }[]
								| null;
						} | null;
						allVersions?:
							| {
									/** @format uuid */
									id: string;
									version: number;
									fileName?: string;
									originalFileName?: string;
									size?: number;
									mime?: string;
									/** @format date-time */
									createdAt?: string;
									/** @format date-time */
									dateReceived?: string;
									redactionStatus: 'no_redaction_required' | 'not_redacted' | 'redacted';
									virusCheckStatus: 'affected' | 'not_scanned' | 'scanned';
									documentType?:
										| 'additionalDocumentsLPA'
										| 'appealNotification'
										| 'appellantCase'
										| 'appellantCaseCorrespondence'
										| 'appellantCaseWithdrawalLetter'
										| 'appellantCostsApplication'
										| 'appellantCostsCorrespondence'
										| 'appellantCostsDecisionLetter'
										| 'appellantCostsWithdrawal'
										| 'appellantFinalComment'
										| 'appellantProofOfEvidence'
										| 'appellantStatement'
										| 'appellantWitnessesEvidence'
										| 'applicationDecisionLetter'
										| 'article4Direction'
										| 'caseDecisionLetter'
										| 'changedDescription'
										| 'communityInfrastructureLevy'
										| 'conservationDocuments'
										| 'conservationMap'
										| 'consultationResponses'
										| 'crossTeamCorrespondence'
										| 'definitiveMapAndStatementExtract'
										| 'definitiveMapStatement'
										| 'delegatedReport'
										| 'designAccessStatement'
										| 'designAccessStatementLPA'
										| 'developmentPlanPolicies'
										| 'discontinuanceNotice'
										| 'eiaEnvironmentalStatement'
										| 'eiaEnvironmentalStatementAppellant'
										| 'eiaScopingOpinion'
										| 'eiaScreeningDirection'
										| 'eiaScreeningOpinion'
										| 'emergingPlan'
										| 'enforcementList'
										| 'enforcementNotice'
										| 'enforcementNoticePlan'
										| 'environmentalAssessment'
										| 'generalSupporting'
										| 'groundAFeeReceipt'
										| 'groundASupporting'
										| 'groundBSupporting'
										| 'groundCSupporting'
										| 'groundDSupporting'
										| 'groundESupporting'
										| 'groundFSupporting'
										| 'groundGSupporting'
										| 'groundHSupporting'
										| 'groundISupporting'
										| 'groundJSupporting'
										| 'groundKSupporting'
										| 'hearingProcess'
										| 'historicEnglandConsultation'
										| 'inquiryCore'
										| 'inquiryPostEvent'
										| 'inspectorCorrespondence'
										| 'interestedPartyComment'
										| 'localDevelopmentOrder'
										| 'lpaCaseCorrespondence'
										| 'lpaCostsApplication'
										| 'lpaCostsCorrespondence'
										| 'lpaCostsDecisionLetter'
										| 'lpaCostsWithdrawal'
										| 'lpaEnforcementNotice'
										| 'lpaEnforcementNoticePlan'
										| 'lpaEnforcementNoticeWithdrawal'
										| 'lpaFinalComment'
										| 'lpaProofOfEvidence'
										| 'lpaQuestionnaire'
										| 'lpaStatement'
										| 'lpaWitnessesEvidence'
										| 'mainPartyCorrespondence'
										| 'newPlansDrawings'
										| 'noticeWithdrawal'
										| 'originalApplicationForm'
										| 'otherNewDocuments'
										| 'otherPartyRepresentations'
										| 'otherRelevantMatters'
										| 'otherRelevantPolicies'
										| 'ownershipCertificate'
										| 'planShowingExtentOfOrder'
										| 'planningContraventionNotice'
										| 'planningObligation'
										| 'planningOfficerReport'
										| 'planningPermission'
										| 'plansDrawings'
										| 'plansDrawingsLPA'
										| 'priorCorrespondenceWithPINS'
										| 'relatedApplications'
										| 'rule6ProofOfEvidence'
										| 'rule6Statement'
										| 'rule6WitnessesEvidence'
										| 'statementCommonGround'
										| 'stopNotice'
										| 'supplementaryPlanning'
										| 'treePreservationPlan'
										| 'uncategorised'
										| 'whoNotified'
										| 'whoNotifiedLetterToNeighbours'
										| 'whoNotifiedPressAdvert'
										| 'whoNotifiedSiteNotice';
									stage?:
										| 'appeal-decision'
										| 'appellant-case'
										| 'cancellation'
										| 'costs'
										| 'evidence'
										| 'final-comments'
										| 'internal'
										| 'lpa-questionnaire'
										| 'statements'
										| 'third-party-comments'
										| 'witnesses';
									documentURI: string;
									isLateEntry?: boolean;
									isDeleted?: boolean;
									versionAudit?:
										| {
												/** @format date-time */
												loggedAt: string;
												/** @format uuid */
												user: string;
												action: string;
												details: string;
										  }[]
										| null;
							  }[]
							| null;
				  }[]
				| null;
		};
		planningContraventionNotice?: {
			caseId: number;
			folderId: number;
			path: string;
			documents:
				| {
						/** @format uuid */
						id: string;
						caseId?: number;
						folderId?: number;
						name: string;
						/** @format date-time */
						createdAt?: string;
						latestDocumentVersion?: {
							/** @format uuid */
							id: string;
							version: number;
							fileName?: string;
							originalFileName?: string;
							size?: number;
							mime?: string;
							/** @format date-time */
							createdAt?: string;
							/** @format date-time */
							dateReceived?: string;
							redactionStatus: 'no_redaction_required' | 'not_redacted' | 'redacted';
							virusCheckStatus: 'affected' | 'not_scanned' | 'scanned';
							documentType?:
								| 'additionalDocumentsLPA'
								| 'appealNotification'
								| 'appellantCase'
								| 'appellantCaseCorrespondence'
								| 'appellantCaseWithdrawalLetter'
								| 'appellantCostsApplication'
								| 'appellantCostsCorrespondence'
								| 'appellantCostsDecisionLetter'
								| 'appellantCostsWithdrawal'
								| 'appellantFinalComment'
								| 'appellantProofOfEvidence'
								| 'appellantStatement'
								| 'appellantWitnessesEvidence'
								| 'applicationDecisionLetter'
								| 'article4Direction'
								| 'caseDecisionLetter'
								| 'changedDescription'
								| 'communityInfrastructureLevy'
								| 'conservationDocuments'
								| 'conservationMap'
								| 'consultationResponses'
								| 'crossTeamCorrespondence'
								| 'definitiveMapAndStatementExtract'
								| 'definitiveMapStatement'
								| 'delegatedReport'
								| 'designAccessStatement'
								| 'designAccessStatementLPA'
								| 'developmentPlanPolicies'
								| 'discontinuanceNotice'
								| 'eiaEnvironmentalStatement'
								| 'eiaEnvironmentalStatementAppellant'
								| 'eiaScopingOpinion'
								| 'eiaScreeningDirection'
								| 'eiaScreeningOpinion'
								| 'emergingPlan'
								| 'enforcementList'
								| 'enforcementNotice'
								| 'enforcementNoticePlan'
								| 'environmentalAssessment'
								| 'generalSupporting'
								| 'groundAFeeReceipt'
								| 'groundASupporting'
								| 'groundBSupporting'
								| 'groundCSupporting'
								| 'groundDSupporting'
								| 'groundESupporting'
								| 'groundFSupporting'
								| 'groundGSupporting'
								| 'groundHSupporting'
								| 'groundISupporting'
								| 'groundJSupporting'
								| 'groundKSupporting'
								| 'hearingProcess'
								| 'historicEnglandConsultation'
								| 'inquiryCore'
								| 'inquiryPostEvent'
								| 'inspectorCorrespondence'
								| 'interestedPartyComment'
								| 'localDevelopmentOrder'
								| 'lpaCaseCorrespondence'
								| 'lpaCostsApplication'
								| 'lpaCostsCorrespondence'
								| 'lpaCostsDecisionLetter'
								| 'lpaCostsWithdrawal'
								| 'lpaEnforcementNotice'
								| 'lpaEnforcementNoticePlan'
								| 'lpaEnforcementNoticeWithdrawal'
								| 'lpaFinalComment'
								| 'lpaProofOfEvidence'
								| 'lpaQuestionnaire'
								| 'lpaStatement'
								| 'lpaWitnessesEvidence'
								| 'mainPartyCorrespondence'
								| 'newPlansDrawings'
								| 'noticeWithdrawal'
								| 'originalApplicationForm'
								| 'otherNewDocuments'
								| 'otherPartyRepresentations'
								| 'otherRelevantMatters'
								| 'otherRelevantPolicies'
								| 'ownershipCertificate'
								| 'planShowingExtentOfOrder'
								| 'planningContraventionNotice'
								| 'planningObligation'
								| 'planningOfficerReport'
								| 'planningPermission'
								| 'plansDrawings'
								| 'plansDrawingsLPA'
								| 'priorCorrespondenceWithPINS'
								| 'relatedApplications'
								| 'rule6ProofOfEvidence'
								| 'rule6Statement'
								| 'rule6WitnessesEvidence'
								| 'statementCommonGround'
								| 'stopNotice'
								| 'supplementaryPlanning'
								| 'treePreservationPlan'
								| 'uncategorised'
								| 'whoNotified'
								| 'whoNotifiedLetterToNeighbours'
								| 'whoNotifiedPressAdvert'
								| 'whoNotifiedSiteNotice';
							stage?:
								| 'appeal-decision'
								| 'appellant-case'
								| 'cancellation'
								| 'costs'
								| 'evidence'
								| 'final-comments'
								| 'internal'
								| 'lpa-questionnaire'
								| 'statements'
								| 'third-party-comments'
								| 'witnesses';
							documentURI: string;
							isLateEntry?: boolean;
							isDeleted?: boolean;
							versionAudit?:
								| {
										/** @format date-time */
										loggedAt: string;
										/** @format uuid */
										user: string;
										action: string;
										details: string;
								  }[]
								| null;
						} | null;
						allVersions?:
							| {
									/** @format uuid */
									id: string;
									version: number;
									fileName?: string;
									originalFileName?: string;
									size?: number;
									mime?: string;
									/** @format date-time */
									createdAt?: string;
									/** @format date-time */
									dateReceived?: string;
									redactionStatus: 'no_redaction_required' | 'not_redacted' | 'redacted';
									virusCheckStatus: 'affected' | 'not_scanned' | 'scanned';
									documentType?:
										| 'additionalDocumentsLPA'
										| 'appealNotification'
										| 'appellantCase'
										| 'appellantCaseCorrespondence'
										| 'appellantCaseWithdrawalLetter'
										| 'appellantCostsApplication'
										| 'appellantCostsCorrespondence'
										| 'appellantCostsDecisionLetter'
										| 'appellantCostsWithdrawal'
										| 'appellantFinalComment'
										| 'appellantProofOfEvidence'
										| 'appellantStatement'
										| 'appellantWitnessesEvidence'
										| 'applicationDecisionLetter'
										| 'article4Direction'
										| 'caseDecisionLetter'
										| 'changedDescription'
										| 'communityInfrastructureLevy'
										| 'conservationDocuments'
										| 'conservationMap'
										| 'consultationResponses'
										| 'crossTeamCorrespondence'
										| 'definitiveMapAndStatementExtract'
										| 'definitiveMapStatement'
										| 'delegatedReport'
										| 'designAccessStatement'
										| 'designAccessStatementLPA'
										| 'developmentPlanPolicies'
										| 'discontinuanceNotice'
										| 'eiaEnvironmentalStatement'
										| 'eiaEnvironmentalStatementAppellant'
										| 'eiaScopingOpinion'
										| 'eiaScreeningDirection'
										| 'eiaScreeningOpinion'
										| 'emergingPlan'
										| 'enforcementList'
										| 'enforcementNotice'
										| 'enforcementNoticePlan'
										| 'environmentalAssessment'
										| 'generalSupporting'
										| 'groundAFeeReceipt'
										| 'groundASupporting'
										| 'groundBSupporting'
										| 'groundCSupporting'
										| 'groundDSupporting'
										| 'groundESupporting'
										| 'groundFSupporting'
										| 'groundGSupporting'
										| 'groundHSupporting'
										| 'groundISupporting'
										| 'groundJSupporting'
										| 'groundKSupporting'
										| 'hearingProcess'
										| 'historicEnglandConsultation'
										| 'inquiryCore'
										| 'inquiryPostEvent'
										| 'inspectorCorrespondence'
										| 'interestedPartyComment'
										| 'localDevelopmentOrder'
										| 'lpaCaseCorrespondence'
										| 'lpaCostsApplication'
										| 'lpaCostsCorrespondence'
										| 'lpaCostsDecisionLetter'
										| 'lpaCostsWithdrawal'
										| 'lpaEnforcementNotice'
										| 'lpaEnforcementNoticePlan'
										| 'lpaEnforcementNoticeWithdrawal'
										| 'lpaFinalComment'
										| 'lpaProofOfEvidence'
										| 'lpaQuestionnaire'
										| 'lpaStatement'
										| 'lpaWitnessesEvidence'
										| 'mainPartyCorrespondence'
										| 'newPlansDrawings'
										| 'noticeWithdrawal'
										| 'originalApplicationForm'
										| 'otherNewDocuments'
										| 'otherPartyRepresentations'
										| 'otherRelevantMatters'
										| 'otherRelevantPolicies'
										| 'ownershipCertificate'
										| 'planShowingExtentOfOrder'
										| 'planningContraventionNotice'
										| 'planningObligation'
										| 'planningOfficerReport'
										| 'planningPermission'
										| 'plansDrawings'
										| 'plansDrawingsLPA'
										| 'priorCorrespondenceWithPINS'
										| 'relatedApplications'
										| 'rule6ProofOfEvidence'
										| 'rule6Statement'
										| 'rule6WitnessesEvidence'
										| 'statementCommonGround'
										| 'stopNotice'
										| 'supplementaryPlanning'
										| 'treePreservationPlan'
										| 'uncategorised'
										| 'whoNotified'
										| 'whoNotifiedLetterToNeighbours'
										| 'whoNotifiedPressAdvert'
										| 'whoNotifiedSiteNotice';
									stage?:
										| 'appeal-decision'
										| 'appellant-case'
										| 'cancellation'
										| 'costs'
										| 'evidence'
										| 'final-comments'
										| 'internal'
										| 'lpa-questionnaire'
										| 'statements'
										| 'third-party-comments'
										| 'witnesses';
									documentURI: string;
									isLateEntry?: boolean;
									isDeleted?: boolean;
									versionAudit?:
										| {
												/** @format date-time */
												loggedAt: string;
												/** @format uuid */
												user: string;
												action: string;
												details: string;
										  }[]
										| null;
							  }[]
							| null;
				  }[]
				| null;
		};
		designAccessStatementLpa?: {
			caseId: number;
			folderId: number;
			path: string;
			documents:
				| {
						/** @format uuid */
						id: string;
						caseId?: number;
						folderId?: number;
						name: string;
						/** @format date-time */
						createdAt?: string;
						latestDocumentVersion?: {
							/** @format uuid */
							id: string;
							version: number;
							fileName?: string;
							originalFileName?: string;
							size?: number;
							mime?: string;
							/** @format date-time */
							createdAt?: string;
							/** @format date-time */
							dateReceived?: string;
							redactionStatus: 'no_redaction_required' | 'not_redacted' | 'redacted';
							virusCheckStatus: 'affected' | 'not_scanned' | 'scanned';
							documentType?:
								| 'additionalDocumentsLPA'
								| 'appealNotification'
								| 'appellantCase'
								| 'appellantCaseCorrespondence'
								| 'appellantCaseWithdrawalLetter'
								| 'appellantCostsApplication'
								| 'appellantCostsCorrespondence'
								| 'appellantCostsDecisionLetter'
								| 'appellantCostsWithdrawal'
								| 'appellantFinalComment'
								| 'appellantProofOfEvidence'
								| 'appellantStatement'
								| 'appellantWitnessesEvidence'
								| 'applicationDecisionLetter'
								| 'article4Direction'
								| 'caseDecisionLetter'
								| 'changedDescription'
								| 'communityInfrastructureLevy'
								| 'conservationDocuments'
								| 'conservationMap'
								| 'consultationResponses'
								| 'crossTeamCorrespondence'
								| 'definitiveMapAndStatementExtract'
								| 'definitiveMapStatement'
								| 'delegatedReport'
								| 'designAccessStatement'
								| 'designAccessStatementLPA'
								| 'developmentPlanPolicies'
								| 'discontinuanceNotice'
								| 'eiaEnvironmentalStatement'
								| 'eiaEnvironmentalStatementAppellant'
								| 'eiaScopingOpinion'
								| 'eiaScreeningDirection'
								| 'eiaScreeningOpinion'
								| 'emergingPlan'
								| 'enforcementList'
								| 'enforcementNotice'
								| 'enforcementNoticePlan'
								| 'environmentalAssessment'
								| 'generalSupporting'
								| 'groundAFeeReceipt'
								| 'groundASupporting'
								| 'groundBSupporting'
								| 'groundCSupporting'
								| 'groundDSupporting'
								| 'groundESupporting'
								| 'groundFSupporting'
								| 'groundGSupporting'
								| 'groundHSupporting'
								| 'groundISupporting'
								| 'groundJSupporting'
								| 'groundKSupporting'
								| 'hearingProcess'
								| 'historicEnglandConsultation'
								| 'inquiryCore'
								| 'inquiryPostEvent'
								| 'inspectorCorrespondence'
								| 'interestedPartyComment'
								| 'localDevelopmentOrder'
								| 'lpaCaseCorrespondence'
								| 'lpaCostsApplication'
								| 'lpaCostsCorrespondence'
								| 'lpaCostsDecisionLetter'
								| 'lpaCostsWithdrawal'
								| 'lpaEnforcementNotice'
								| 'lpaEnforcementNoticePlan'
								| 'lpaEnforcementNoticeWithdrawal'
								| 'lpaFinalComment'
								| 'lpaProofOfEvidence'
								| 'lpaQuestionnaire'
								| 'lpaStatement'
								| 'lpaWitnessesEvidence'
								| 'mainPartyCorrespondence'
								| 'newPlansDrawings'
								| 'noticeWithdrawal'
								| 'originalApplicationForm'
								| 'otherNewDocuments'
								| 'otherPartyRepresentations'
								| 'otherRelevantMatters'
								| 'otherRelevantPolicies'
								| 'ownershipCertificate'
								| 'planShowingExtentOfOrder'
								| 'planningContraventionNotice'
								| 'planningObligation'
								| 'planningOfficerReport'
								| 'planningPermission'
								| 'plansDrawings'
								| 'plansDrawingsLPA'
								| 'priorCorrespondenceWithPINS'
								| 'relatedApplications'
								| 'rule6ProofOfEvidence'
								| 'rule6Statement'
								| 'rule6WitnessesEvidence'
								| 'statementCommonGround'
								| 'stopNotice'
								| 'supplementaryPlanning'
								| 'treePreservationPlan'
								| 'uncategorised'
								| 'whoNotified'
								| 'whoNotifiedLetterToNeighbours'
								| 'whoNotifiedPressAdvert'
								| 'whoNotifiedSiteNotice';
							stage?:
								| 'appeal-decision'
								| 'appellant-case'
								| 'cancellation'
								| 'costs'
								| 'evidence'
								| 'final-comments'
								| 'internal'
								| 'lpa-questionnaire'
								| 'statements'
								| 'third-party-comments'
								| 'witnesses';
							documentURI: string;
							isLateEntry?: boolean;
							isDeleted?: boolean;
							versionAudit?:
								| {
										/** @format date-time */
										loggedAt: string;
										/** @format uuid */
										user: string;
										action: string;
										details: string;
								  }[]
								| null;
						} | null;
						allVersions?:
							| {
									/** @format uuid */
									id: string;
									version: number;
									fileName?: string;
									originalFileName?: string;
									size?: number;
									mime?: string;
									/** @format date-time */
									createdAt?: string;
									/** @format date-time */
									dateReceived?: string;
									redactionStatus: 'no_redaction_required' | 'not_redacted' | 'redacted';
									virusCheckStatus: 'affected' | 'not_scanned' | 'scanned';
									documentType?:
										| 'additionalDocumentsLPA'
										| 'appealNotification'
										| 'appellantCase'
										| 'appellantCaseCorrespondence'
										| 'appellantCaseWithdrawalLetter'
										| 'appellantCostsApplication'
										| 'appellantCostsCorrespondence'
										| 'appellantCostsDecisionLetter'
										| 'appellantCostsWithdrawal'
										| 'appellantFinalComment'
										| 'appellantProofOfEvidence'
										| 'appellantStatement'
										| 'appellantWitnessesEvidence'
										| 'applicationDecisionLetter'
										| 'article4Direction'
										| 'caseDecisionLetter'
										| 'changedDescription'
										| 'communityInfrastructureLevy'
										| 'conservationDocuments'
										| 'conservationMap'
										| 'consultationResponses'
										| 'crossTeamCorrespondence'
										| 'definitiveMapAndStatementExtract'
										| 'definitiveMapStatement'
										| 'delegatedReport'
										| 'designAccessStatement'
										| 'designAccessStatementLPA'
										| 'developmentPlanPolicies'
										| 'discontinuanceNotice'
										| 'eiaEnvironmentalStatement'
										| 'eiaEnvironmentalStatementAppellant'
										| 'eiaScopingOpinion'
										| 'eiaScreeningDirection'
										| 'eiaScreeningOpinion'
										| 'emergingPlan'
										| 'enforcementList'
										| 'enforcementNotice'
										| 'enforcementNoticePlan'
										| 'environmentalAssessment'
										| 'generalSupporting'
										| 'groundAFeeReceipt'
										| 'groundASupporting'
										| 'groundBSupporting'
										| 'groundCSupporting'
										| 'groundDSupporting'
										| 'groundESupporting'
										| 'groundFSupporting'
										| 'groundGSupporting'
										| 'groundHSupporting'
										| 'groundISupporting'
										| 'groundJSupporting'
										| 'groundKSupporting'
										| 'hearingProcess'
										| 'historicEnglandConsultation'
										| 'inquiryCore'
										| 'inquiryPostEvent'
										| 'inspectorCorrespondence'
										| 'interestedPartyComment'
										| 'localDevelopmentOrder'
										| 'lpaCaseCorrespondence'
										| 'lpaCostsApplication'
										| 'lpaCostsCorrespondence'
										| 'lpaCostsDecisionLetter'
										| 'lpaCostsWithdrawal'
										| 'lpaEnforcementNotice'
										| 'lpaEnforcementNoticePlan'
										| 'lpaEnforcementNoticeWithdrawal'
										| 'lpaFinalComment'
										| 'lpaProofOfEvidence'
										| 'lpaQuestionnaire'
										| 'lpaStatement'
										| 'lpaWitnessesEvidence'
										| 'mainPartyCorrespondence'
										| 'newPlansDrawings'
										| 'noticeWithdrawal'
										| 'originalApplicationForm'
										| 'otherNewDocuments'
										| 'otherPartyRepresentations'
										| 'otherRelevantMatters'
										| 'otherRelevantPolicies'
										| 'ownershipCertificate'
										| 'planShowingExtentOfOrder'
										| 'planningContraventionNotice'
										| 'planningObligation'
										| 'planningOfficerReport'
										| 'planningPermission'
										| 'plansDrawings'
										| 'plansDrawingsLPA'
										| 'priorCorrespondenceWithPINS'
										| 'relatedApplications'
										| 'rule6ProofOfEvidence'
										| 'rule6Statement'
										| 'rule6WitnessesEvidence'
										| 'statementCommonGround'
										| 'stopNotice'
										| 'supplementaryPlanning'
										| 'treePreservationPlan'
										| 'uncategorised'
										| 'whoNotified'
										| 'whoNotifiedLetterToNeighbours'
										| 'whoNotifiedPressAdvert'
										| 'whoNotifiedSiteNotice';
									stage?:
										| 'appeal-decision'
										| 'appellant-case'
										| 'cancellation'
										| 'costs'
										| 'evidence'
										| 'final-comments'
										| 'internal'
										| 'lpa-questionnaire'
										| 'statements'
										| 'third-party-comments'
										| 'witnesses';
									documentURI: string;
									isLateEntry?: boolean;
									isDeleted?: boolean;
									versionAudit?:
										| {
												/** @format date-time */
												loggedAt: string;
												/** @format uuid */
												user: string;
												action: string;
												details: string;
										  }[]
										| null;
							  }[]
							| null;
				  }[]
				| null;
		};
		plansDrawingsLpa?: {
			caseId: number;
			folderId: number;
			path: string;
			documents:
				| {
						/** @format uuid */
						id: string;
						caseId?: number;
						folderId?: number;
						name: string;
						/** @format date-time */
						createdAt?: string;
						latestDocumentVersion?: {
							/** @format uuid */
							id: string;
							version: number;
							fileName?: string;
							originalFileName?: string;
							size?: number;
							mime?: string;
							/** @format date-time */
							createdAt?: string;
							/** @format date-time */
							dateReceived?: string;
							redactionStatus: 'no_redaction_required' | 'not_redacted' | 'redacted';
							virusCheckStatus: 'affected' | 'not_scanned' | 'scanned';
							documentType?:
								| 'additionalDocumentsLPA'
								| 'appealNotification'
								| 'appellantCase'
								| 'appellantCaseCorrespondence'
								| 'appellantCaseWithdrawalLetter'
								| 'appellantCostsApplication'
								| 'appellantCostsCorrespondence'
								| 'appellantCostsDecisionLetter'
								| 'appellantCostsWithdrawal'
								| 'appellantFinalComment'
								| 'appellantProofOfEvidence'
								| 'appellantStatement'
								| 'appellantWitnessesEvidence'
								| 'applicationDecisionLetter'
								| 'article4Direction'
								| 'caseDecisionLetter'
								| 'changedDescription'
								| 'communityInfrastructureLevy'
								| 'conservationDocuments'
								| 'conservationMap'
								| 'consultationResponses'
								| 'crossTeamCorrespondence'
								| 'definitiveMapAndStatementExtract'
								| 'definitiveMapStatement'
								| 'delegatedReport'
								| 'designAccessStatement'
								| 'designAccessStatementLPA'
								| 'developmentPlanPolicies'
								| 'discontinuanceNotice'
								| 'eiaEnvironmentalStatement'
								| 'eiaEnvironmentalStatementAppellant'
								| 'eiaScopingOpinion'
								| 'eiaScreeningDirection'
								| 'eiaScreeningOpinion'
								| 'emergingPlan'
								| 'enforcementList'
								| 'enforcementNotice'
								| 'enforcementNoticePlan'
								| 'environmentalAssessment'
								| 'generalSupporting'
								| 'groundAFeeReceipt'
								| 'groundASupporting'
								| 'groundBSupporting'
								| 'groundCSupporting'
								| 'groundDSupporting'
								| 'groundESupporting'
								| 'groundFSupporting'
								| 'groundGSupporting'
								| 'groundHSupporting'
								| 'groundISupporting'
								| 'groundJSupporting'
								| 'groundKSupporting'
								| 'hearingProcess'
								| 'historicEnglandConsultation'
								| 'inquiryCore'
								| 'inquiryPostEvent'
								| 'inspectorCorrespondence'
								| 'interestedPartyComment'
								| 'localDevelopmentOrder'
								| 'lpaCaseCorrespondence'
								| 'lpaCostsApplication'
								| 'lpaCostsCorrespondence'
								| 'lpaCostsDecisionLetter'
								| 'lpaCostsWithdrawal'
								| 'lpaEnforcementNotice'
								| 'lpaEnforcementNoticePlan'
								| 'lpaEnforcementNoticeWithdrawal'
								| 'lpaFinalComment'
								| 'lpaProofOfEvidence'
								| 'lpaQuestionnaire'
								| 'lpaStatement'
								| 'lpaWitnessesEvidence'
								| 'mainPartyCorrespondence'
								| 'newPlansDrawings'
								| 'noticeWithdrawal'
								| 'originalApplicationForm'
								| 'otherNewDocuments'
								| 'otherPartyRepresentations'
								| 'otherRelevantMatters'
								| 'otherRelevantPolicies'
								| 'ownershipCertificate'
								| 'planShowingExtentOfOrder'
								| 'planningContraventionNotice'
								| 'planningObligation'
								| 'planningOfficerReport'
								| 'planningPermission'
								| 'plansDrawings'
								| 'plansDrawingsLPA'
								| 'priorCorrespondenceWithPINS'
								| 'relatedApplications'
								| 'rule6ProofOfEvidence'
								| 'rule6Statement'
								| 'rule6WitnessesEvidence'
								| 'statementCommonGround'
								| 'stopNotice'
								| 'supplementaryPlanning'
								| 'treePreservationPlan'
								| 'uncategorised'
								| 'whoNotified'
								| 'whoNotifiedLetterToNeighbours'
								| 'whoNotifiedPressAdvert'
								| 'whoNotifiedSiteNotice';
							stage?:
								| 'appeal-decision'
								| 'appellant-case'
								| 'cancellation'
								| 'costs'
								| 'evidence'
								| 'final-comments'
								| 'internal'
								| 'lpa-questionnaire'
								| 'statements'
								| 'third-party-comments'
								| 'witnesses';
							documentURI: string;
							isLateEntry?: boolean;
							isDeleted?: boolean;
							versionAudit?:
								| {
										/** @format date-time */
										loggedAt: string;
										/** @format uuid */
										user: string;
										action: string;
										details: string;
								  }[]
								| null;
						} | null;
						allVersions?:
							| {
									/** @format uuid */
									id: string;
									version: number;
									fileName?: string;
									originalFileName?: string;
									size?: number;
									mime?: string;
									/** @format date-time */
									createdAt?: string;
									/** @format date-time */
									dateReceived?: string;
									redactionStatus: 'no_redaction_required' | 'not_redacted' | 'redacted';
									virusCheckStatus: 'affected' | 'not_scanned' | 'scanned';
									documentType?:
										| 'additionalDocumentsLPA'
										| 'appealNotification'
										| 'appellantCase'
										| 'appellantCaseCorrespondence'
										| 'appellantCaseWithdrawalLetter'
										| 'appellantCostsApplication'
										| 'appellantCostsCorrespondence'
										| 'appellantCostsDecisionLetter'
										| 'appellantCostsWithdrawal'
										| 'appellantFinalComment'
										| 'appellantProofOfEvidence'
										| 'appellantStatement'
										| 'appellantWitnessesEvidence'
										| 'applicationDecisionLetter'
										| 'article4Direction'
										| 'caseDecisionLetter'
										| 'changedDescription'
										| 'communityInfrastructureLevy'
										| 'conservationDocuments'
										| 'conservationMap'
										| 'consultationResponses'
										| 'crossTeamCorrespondence'
										| 'definitiveMapAndStatementExtract'
										| 'definitiveMapStatement'
										| 'delegatedReport'
										| 'designAccessStatement'
										| 'designAccessStatementLPA'
										| 'developmentPlanPolicies'
										| 'discontinuanceNotice'
										| 'eiaEnvironmentalStatement'
										| 'eiaEnvironmentalStatementAppellant'
										| 'eiaScopingOpinion'
										| 'eiaScreeningDirection'
										| 'eiaScreeningOpinion'
										| 'emergingPlan'
										| 'enforcementList'
										| 'enforcementNotice'
										| 'enforcementNoticePlan'
										| 'environmentalAssessment'
										| 'generalSupporting'
										| 'groundAFeeReceipt'
										| 'groundASupporting'
										| 'groundBSupporting'
										| 'groundCSupporting'
										| 'groundDSupporting'
										| 'groundESupporting'
										| 'groundFSupporting'
										| 'groundGSupporting'
										| 'groundHSupporting'
										| 'groundISupporting'
										| 'groundJSupporting'
										| 'groundKSupporting'
										| 'hearingProcess'
										| 'historicEnglandConsultation'
										| 'inquiryCore'
										| 'inquiryPostEvent'
										| 'inspectorCorrespondence'
										| 'interestedPartyComment'
										| 'localDevelopmentOrder'
										| 'lpaCaseCorrespondence'
										| 'lpaCostsApplication'
										| 'lpaCostsCorrespondence'
										| 'lpaCostsDecisionLetter'
										| 'lpaCostsWithdrawal'
										| 'lpaEnforcementNotice'
										| 'lpaEnforcementNoticePlan'
										| 'lpaEnforcementNoticeWithdrawal'
										| 'lpaFinalComment'
										| 'lpaProofOfEvidence'
										| 'lpaQuestionnaire'
										| 'lpaStatement'
										| 'lpaWitnessesEvidence'
										| 'mainPartyCorrespondence'
										| 'newPlansDrawings'
										| 'noticeWithdrawal'
										| 'originalApplicationForm'
										| 'otherNewDocuments'
										| 'otherPartyRepresentations'
										| 'otherRelevantMatters'
										| 'otherRelevantPolicies'
										| 'ownershipCertificate'
										| 'planShowingExtentOfOrder'
										| 'planningContraventionNotice'
										| 'planningObligation'
										| 'planningOfficerReport'
										| 'planningPermission'
										| 'plansDrawings'
										| 'plansDrawingsLPA'
										| 'priorCorrespondenceWithPINS'
										| 'relatedApplications'
										| 'rule6ProofOfEvidence'
										| 'rule6Statement'
										| 'rule6WitnessesEvidence'
										| 'statementCommonGround'
										| 'stopNotice'
										| 'supplementaryPlanning'
										| 'treePreservationPlan'
										| 'uncategorised'
										| 'whoNotified'
										| 'whoNotifiedLetterToNeighbours'
										| 'whoNotifiedPressAdvert'
										| 'whoNotifiedSiteNotice';
									stage?:
										| 'appeal-decision'
										| 'appellant-case'
										| 'cancellation'
										| 'costs'
										| 'evidence'
										| 'final-comments'
										| 'internal'
										| 'lpa-questionnaire'
										| 'statements'
										| 'third-party-comments'
										| 'witnesses';
									documentURI: string;
									isLateEntry?: boolean;
									isDeleted?: boolean;
									versionAudit?:
										| {
												/** @format date-time */
												loggedAt: string;
												/** @format uuid */
												user: string;
												action: string;
												details: string;
										  }[]
										| null;
							  }[]
							| null;
				  }[]
				| null;
		};
		additionalDocumentsLpa?: {
			caseId: number;
			folderId: number;
			path: string;
			documents:
				| {
						/** @format uuid */
						id: string;
						caseId?: number;
						folderId?: number;
						name: string;
						/** @format date-time */
						createdAt?: string;
						latestDocumentVersion?: {
							/** @format uuid */
							id: string;
							version: number;
							fileName?: string;
							originalFileName?: string;
							size?: number;
							mime?: string;
							/** @format date-time */
							createdAt?: string;
							/** @format date-time */
							dateReceived?: string;
							redactionStatus: 'no_redaction_required' | 'not_redacted' | 'redacted';
							virusCheckStatus: 'affected' | 'not_scanned' | 'scanned';
							documentType?:
								| 'additionalDocumentsLPA'
								| 'appealNotification'
								| 'appellantCase'
								| 'appellantCaseCorrespondence'
								| 'appellantCaseWithdrawalLetter'
								| 'appellantCostsApplication'
								| 'appellantCostsCorrespondence'
								| 'appellantCostsDecisionLetter'
								| 'appellantCostsWithdrawal'
								| 'appellantFinalComment'
								| 'appellantProofOfEvidence'
								| 'appellantStatement'
								| 'appellantWitnessesEvidence'
								| 'applicationDecisionLetter'
								| 'article4Direction'
								| 'caseDecisionLetter'
								| 'changedDescription'
								| 'communityInfrastructureLevy'
								| 'conservationDocuments'
								| 'conservationMap'
								| 'consultationResponses'
								| 'crossTeamCorrespondence'
								| 'definitiveMapAndStatementExtract'
								| 'definitiveMapStatement'
								| 'delegatedReport'
								| 'designAccessStatement'
								| 'designAccessStatementLPA'
								| 'developmentPlanPolicies'
								| 'discontinuanceNotice'
								| 'eiaEnvironmentalStatement'
								| 'eiaEnvironmentalStatementAppellant'
								| 'eiaScopingOpinion'
								| 'eiaScreeningDirection'
								| 'eiaScreeningOpinion'
								| 'emergingPlan'
								| 'enforcementList'
								| 'enforcementNotice'
								| 'enforcementNoticePlan'
								| 'environmentalAssessment'
								| 'generalSupporting'
								| 'groundAFeeReceipt'
								| 'groundASupporting'
								| 'groundBSupporting'
								| 'groundCSupporting'
								| 'groundDSupporting'
								| 'groundESupporting'
								| 'groundFSupporting'
								| 'groundGSupporting'
								| 'groundHSupporting'
								| 'groundISupporting'
								| 'groundJSupporting'
								| 'groundKSupporting'
								| 'hearingProcess'
								| 'historicEnglandConsultation'
								| 'inquiryCore'
								| 'inquiryPostEvent'
								| 'inspectorCorrespondence'
								| 'interestedPartyComment'
								| 'localDevelopmentOrder'
								| 'lpaCaseCorrespondence'
								| 'lpaCostsApplication'
								| 'lpaCostsCorrespondence'
								| 'lpaCostsDecisionLetter'
								| 'lpaCostsWithdrawal'
								| 'lpaEnforcementNotice'
								| 'lpaEnforcementNoticePlan'
								| 'lpaEnforcementNoticeWithdrawal'
								| 'lpaFinalComment'
								| 'lpaProofOfEvidence'
								| 'lpaQuestionnaire'
								| 'lpaStatement'
								| 'lpaWitnessesEvidence'
								| 'mainPartyCorrespondence'
								| 'newPlansDrawings'
								| 'noticeWithdrawal'
								| 'originalApplicationForm'
								| 'otherNewDocuments'
								| 'otherPartyRepresentations'
								| 'otherRelevantMatters'
								| 'otherRelevantPolicies'
								| 'ownershipCertificate'
								| 'planShowingExtentOfOrder'
								| 'planningContraventionNotice'
								| 'planningObligation'
								| 'planningOfficerReport'
								| 'planningPermission'
								| 'plansDrawings'
								| 'plansDrawingsLPA'
								| 'priorCorrespondenceWithPINS'
								| 'relatedApplications'
								| 'rule6ProofOfEvidence'
								| 'rule6Statement'
								| 'rule6WitnessesEvidence'
								| 'statementCommonGround'
								| 'stopNotice'
								| 'supplementaryPlanning'
								| 'treePreservationPlan'
								| 'uncategorised'
								| 'whoNotified'
								| 'whoNotifiedLetterToNeighbours'
								| 'whoNotifiedPressAdvert'
								| 'whoNotifiedSiteNotice';
							stage?:
								| 'appeal-decision'
								| 'appellant-case'
								| 'cancellation'
								| 'costs'
								| 'evidence'
								| 'final-comments'
								| 'internal'
								| 'lpa-questionnaire'
								| 'statements'
								| 'third-party-comments'
								| 'witnesses';
							documentURI: string;
							isLateEntry?: boolean;
							isDeleted?: boolean;
							versionAudit?:
								| {
										/** @format date-time */
										loggedAt: string;
										/** @format uuid */
										user: string;
										action: string;
										details: string;
								  }[]
								| null;
						} | null;
						allVersions?:
							| {
									/** @format uuid */
									id: string;
									version: number;
									fileName?: string;
									originalFileName?: string;
									size?: number;
									mime?: string;
									/** @format date-time */
									createdAt?: string;
									/** @format date-time */
									dateReceived?: string;
									redactionStatus: 'no_redaction_required' | 'not_redacted' | 'redacted';
									virusCheckStatus: 'affected' | 'not_scanned' | 'scanned';
									documentType?:
										| 'additionalDocumentsLPA'
										| 'appealNotification'
										| 'appellantCase'
										| 'appellantCaseCorrespondence'
										| 'appellantCaseWithdrawalLetter'
										| 'appellantCostsApplication'
										| 'appellantCostsCorrespondence'
										| 'appellantCostsDecisionLetter'
										| 'appellantCostsWithdrawal'
										| 'appellantFinalComment'
										| 'appellantProofOfEvidence'
										| 'appellantStatement'
										| 'appellantWitnessesEvidence'
										| 'applicationDecisionLetter'
										| 'article4Direction'
										| 'caseDecisionLetter'
										| 'changedDescription'
										| 'communityInfrastructureLevy'
										| 'conservationDocuments'
										| 'conservationMap'
										| 'consultationResponses'
										| 'crossTeamCorrespondence'
										| 'definitiveMapAndStatementExtract'
										| 'definitiveMapStatement'
										| 'delegatedReport'
										| 'designAccessStatement'
										| 'designAccessStatementLPA'
										| 'developmentPlanPolicies'
										| 'discontinuanceNotice'
										| 'eiaEnvironmentalStatement'
										| 'eiaEnvironmentalStatementAppellant'
										| 'eiaScopingOpinion'
										| 'eiaScreeningDirection'
										| 'eiaScreeningOpinion'
										| 'emergingPlan'
										| 'enforcementList'
										| 'enforcementNotice'
										| 'enforcementNoticePlan'
										| 'environmentalAssessment'
										| 'generalSupporting'
										| 'groundAFeeReceipt'
										| 'groundASupporting'
										| 'groundBSupporting'
										| 'groundCSupporting'
										| 'groundDSupporting'
										| 'groundESupporting'
										| 'groundFSupporting'
										| 'groundGSupporting'
										| 'groundHSupporting'
										| 'groundISupporting'
										| 'groundJSupporting'
										| 'groundKSupporting'
										| 'hearingProcess'
										| 'historicEnglandConsultation'
										| 'inquiryCore'
										| 'inquiryPostEvent'
										| 'inspectorCorrespondence'
										| 'interestedPartyComment'
										| 'localDevelopmentOrder'
										| 'lpaCaseCorrespondence'
										| 'lpaCostsApplication'
										| 'lpaCostsCorrespondence'
										| 'lpaCostsDecisionLetter'
										| 'lpaCostsWithdrawal'
										| 'lpaEnforcementNotice'
										| 'lpaEnforcementNoticePlan'
										| 'lpaEnforcementNoticeWithdrawal'
										| 'lpaFinalComment'
										| 'lpaProofOfEvidence'
										| 'lpaQuestionnaire'
										| 'lpaStatement'
										| 'lpaWitnessesEvidence'
										| 'mainPartyCorrespondence'
										| 'newPlansDrawings'
										| 'noticeWithdrawal'
										| 'originalApplicationForm'
										| 'otherNewDocuments'
										| 'otherPartyRepresentations'
										| 'otherRelevantMatters'
										| 'otherRelevantPolicies'
										| 'ownershipCertificate'
										| 'planShowingExtentOfOrder'
										| 'planningContraventionNotice'
										| 'planningObligation'
										| 'planningOfficerReport'
										| 'planningPermission'
										| 'plansDrawings'
										| 'plansDrawingsLPA'
										| 'priorCorrespondenceWithPINS'
										| 'relatedApplications'
										| 'rule6ProofOfEvidence'
										| 'rule6Statement'
										| 'rule6WitnessesEvidence'
										| 'statementCommonGround'
										| 'stopNotice'
										| 'supplementaryPlanning'
										| 'treePreservationPlan'
										| 'uncategorised'
										| 'whoNotified'
										| 'whoNotifiedLetterToNeighbours'
										| 'whoNotifiedPressAdvert'
										| 'whoNotifiedSiteNotice';
									stage?:
										| 'appeal-decision'
										| 'appellant-case'
										| 'cancellation'
										| 'costs'
										| 'evidence'
										| 'final-comments'
										| 'internal'
										| 'lpa-questionnaire'
										| 'statements'
										| 'third-party-comments'
										| 'witnesses';
									documentURI: string;
									isLateEntry?: boolean;
									isDeleted?: boolean;
									versionAudit?:
										| {
												/** @format date-time */
												loggedAt: string;
												/** @format uuid */
												user: string;
												action: string;
												details: string;
										  }[]
										| null;
							  }[]
							| null;
				  }[]
				| null;
		};
	} | null;
} | null;

export interface ServiceUser {
	serviceUserId: number;
	firstName: string;
	lastName: string;
	organisationName?: string | null;
	email: string | null;
	phoneNumber?: string | null;
}

export interface InvalidIncompleteReason {
	name?: {
		id?: number | null;
		name?: string;
		hasText?: boolean;
	};
	text?: string[] | null;
}

export interface ListedBuilding {
	id?: number;
	listEntry?: string;
	affectsListedBuilding?: boolean;
	name?: string | null;
	grade?: string | null;
}

export interface DesignatedSiteName {
	id: number;
	key?: string;
	name: string;
}

export interface Appeal {
	appealId: number;
	appealReference: string;
	appealSite?: {
		addressId?: number;
		addressLine1: string;
		addressLine2?: string | null;
		addressTown?: string | null;
		addressCounty?: string | null;
		postCode: string;
	};
	appealType?: string;
	caseSubType?: string | null;
	environmentalPermitSubtypes?: string | null;
	/** @format date-time */
	createdAt?: string;
	/** @format date-time */
	validAt?: string | null;
	/** @format date-time */
	startedAt?: string | null;
	planningApplicationReference?: string | null;
	localPlanningDepartment?: string;
	procedureType?: string | null;
	appellant?: {
		serviceUserId: number;
		firstName: string;
		lastName: string;
		organisationName?: string | null;
		email: string | null;
		phoneNumber?: string | null;
	};
	agent?: {
		serviceUserId: number;
		firstName: string;
		lastName: string;
		organisationName?: string | null;
		email: string | null;
		phoneNumber?: string | null;
	} | null;
	isS78Expedited?: boolean;
	/** @format uuid */
	caseOfficer?: string | null;
	/** @format uuid */
	inspector?: string | null;
	padsInspector?: string | null;
	assignedTeamId?: number | null;
	assignedTeam?: {
		id?: number | null;
		name?: string | null;
		/** @format email */
		email?: string | null;
	};
	allocation?: {
		level: string;
		band: number;
		specialisms: string[];
	} | null;
	timetable?: {
		appealTimetableId: number | null;
		/** @format date-time */
		lpaQuestionnaireDueDate?: string | null;
		/** @format date-time */
		caseResubmissionDueDate?: string | null;
		/** @format date-time */
		ipCommentsDueDate?: string | null;
		/** @format date-time */
		lpaStatementDueDate?: string | null;
		/** @format date-time */
		finalCommentsDueDate?: string | null;
		/** @format date-time */
		s106ObligationDueDate?: string | null;
		/** @format date-time */
		statementOfCommonGroundDueDate?: string | null;
		/** @format date-time */
		planningObligationDueDate?: string | null;
	} | null;
	transferStatus?: {
		transferredAppealType: string;
		transferredAppealReference: string;
	} | null;
	neighbouringSites?: {
		siteId?: number;
		source?: string;
		address?: {
			addressId?: number;
			addressLine1: string;
			addressLine2?: string | null;
			addressTown?: string | null;
			addressCounty?: string | null;
			postCode: string;
		};
	}[];
	appellantCaseId?: string | null;
	lpaQuestionnaireId?: string | null;
	inspectorAccess?: any;
	healthAndSafety?: any;
	linkedAppeals?: {
		relationshipId: number;
		appealId: number | null;
		appealReference: string;
		appealType?: string | null;
		isParentAppeal: boolean | null;
		/** @format date-time */
		linkingDate: string;
		externalSource?: boolean | null;
		externalId?: string | null;
		externalAppealType?: string | null;
	}[];
	otherAppeals?: {
		relationshipId: number;
		appealId: number | null;
		appealReference: string;
		appealType?: string | null;
		isParentAppeal: boolean | null;
		/** @format date-time */
		linkingDate: string;
		externalSource?: boolean | null;
		externalId?: string | null;
		externalAppealType?: string | null;
	}[];
	isParentAppeal?: boolean;
	isChildAppeal?: boolean;
	decision?: {
		caseId?: number;
		folderId?: number;
		path?: string;
		documents?:
			| {
					/** @format uuid */
					id: string;
					caseId?: number;
					folderId?: number;
					name: string;
					/** @format date-time */
					createdAt?: string;
					latestDocumentVersion?: {
						/** @format uuid */
						id: string;
						version: number;
						fileName?: string;
						originalFileName?: string;
						size?: number;
						mime?: string;
						/** @format date-time */
						createdAt?: string;
						/** @format date-time */
						dateReceived?: string;
						redactionStatus: 'no_redaction_required' | 'not_redacted' | 'redacted';
						virusCheckStatus: 'affected' | 'not_scanned' | 'scanned';
						documentType?:
							| 'additionalDocumentsLPA'
							| 'appealNotification'
							| 'appellantCase'
							| 'appellantCaseCorrespondence'
							| 'appellantCaseWithdrawalLetter'
							| 'appellantCostsApplication'
							| 'appellantCostsCorrespondence'
							| 'appellantCostsDecisionLetter'
							| 'appellantCostsWithdrawal'
							| 'appellantFinalComment'
							| 'appellantProofOfEvidence'
							| 'appellantStatement'
							| 'appellantWitnessesEvidence'
							| 'applicationDecisionLetter'
							| 'article4Direction'
							| 'caseDecisionLetter'
							| 'changedDescription'
							| 'communityInfrastructureLevy'
							| 'conservationDocuments'
							| 'conservationMap'
							| 'consultationResponses'
							| 'crossTeamCorrespondence'
							| 'definitiveMapAndStatementExtract'
							| 'definitiveMapStatement'
							| 'delegatedReport'
							| 'designAccessStatement'
							| 'designAccessStatementLPA'
							| 'developmentPlanPolicies'
							| 'discontinuanceNotice'
							| 'eiaEnvironmentalStatement'
							| 'eiaEnvironmentalStatementAppellant'
							| 'eiaScopingOpinion'
							| 'eiaScreeningDirection'
							| 'eiaScreeningOpinion'
							| 'emergingPlan'
							| 'enforcementList'
							| 'enforcementNotice'
							| 'enforcementNoticePlan'
							| 'environmentalAssessment'
							| 'generalSupporting'
							| 'groundAFeeReceipt'
							| 'groundASupporting'
							| 'groundBSupporting'
							| 'groundCSupporting'
							| 'groundDSupporting'
							| 'groundESupporting'
							| 'groundFSupporting'
							| 'groundGSupporting'
							| 'groundHSupporting'
							| 'groundISupporting'
							| 'groundJSupporting'
							| 'groundKSupporting'
							| 'hearingProcess'
							| 'historicEnglandConsultation'
							| 'inquiryCore'
							| 'inquiryPostEvent'
							| 'inspectorCorrespondence'
							| 'interestedPartyComment'
							| 'localDevelopmentOrder'
							| 'lpaCaseCorrespondence'
							| 'lpaCostsApplication'
							| 'lpaCostsCorrespondence'
							| 'lpaCostsDecisionLetter'
							| 'lpaCostsWithdrawal'
							| 'lpaEnforcementNotice'
							| 'lpaEnforcementNoticePlan'
							| 'lpaEnforcementNoticeWithdrawal'
							| 'lpaFinalComment'
							| 'lpaProofOfEvidence'
							| 'lpaQuestionnaire'
							| 'lpaStatement'
							| 'lpaWitnessesEvidence'
							| 'mainPartyCorrespondence'
							| 'newPlansDrawings'
							| 'noticeWithdrawal'
							| 'originalApplicationForm'
							| 'otherNewDocuments'
							| 'otherPartyRepresentations'
							| 'otherRelevantMatters'
							| 'otherRelevantPolicies'
							| 'ownershipCertificate'
							| 'planShowingExtentOfOrder'
							| 'planningContraventionNotice'
							| 'planningObligation'
							| 'planningOfficerReport'
							| 'planningPermission'
							| 'plansDrawings'
							| 'plansDrawingsLPA'
							| 'priorCorrespondenceWithPINS'
							| 'relatedApplications'
							| 'rule6ProofOfEvidence'
							| 'rule6Statement'
							| 'rule6WitnessesEvidence'
							| 'statementCommonGround'
							| 'stopNotice'
							| 'supplementaryPlanning'
							| 'treePreservationPlan'
							| 'uncategorised'
							| 'whoNotified'
							| 'whoNotifiedLetterToNeighbours'
							| 'whoNotifiedPressAdvert'
							| 'whoNotifiedSiteNotice';
						stage?:
							| 'appeal-decision'
							| 'appellant-case'
							| 'cancellation'
							| 'costs'
							| 'evidence'
							| 'final-comments'
							| 'internal'
							| 'lpa-questionnaire'
							| 'statements'
							| 'third-party-comments'
							| 'witnesses';
						documentURI: string;
						isLateEntry?: boolean;
						isDeleted?: boolean;
						versionAudit?:
							| {
									/** @format date-time */
									loggedAt: string;
									/** @format uuid */
									user: string;
									action: string;
									details: string;
							  }[]
							| null;
					} | null;
					allVersions?:
						| {
								/** @format uuid */
								id: string;
								version: number;
								fileName?: string;
								originalFileName?: string;
								size?: number;
								mime?: string;
								/** @format date-time */
								createdAt?: string;
								/** @format date-time */
								dateReceived?: string;
								redactionStatus: 'no_redaction_required' | 'not_redacted' | 'redacted';
								virusCheckStatus: 'affected' | 'not_scanned' | 'scanned';
								documentType?:
									| 'additionalDocumentsLPA'
									| 'appealNotification'
									| 'appellantCase'
									| 'appellantCaseCorrespondence'
									| 'appellantCaseWithdrawalLetter'
									| 'appellantCostsApplication'
									| 'appellantCostsCorrespondence'
									| 'appellantCostsDecisionLetter'
									| 'appellantCostsWithdrawal'
									| 'appellantFinalComment'
									| 'appellantProofOfEvidence'
									| 'appellantStatement'
									| 'appellantWitnessesEvidence'
									| 'applicationDecisionLetter'
									| 'article4Direction'
									| 'caseDecisionLetter'
									| 'changedDescription'
									| 'communityInfrastructureLevy'
									| 'conservationDocuments'
									| 'conservationMap'
									| 'consultationResponses'
									| 'crossTeamCorrespondence'
									| 'definitiveMapAndStatementExtract'
									| 'definitiveMapStatement'
									| 'delegatedReport'
									| 'designAccessStatement'
									| 'designAccessStatementLPA'
									| 'developmentPlanPolicies'
									| 'discontinuanceNotice'
									| 'eiaEnvironmentalStatement'
									| 'eiaEnvironmentalStatementAppellant'
									| 'eiaScopingOpinion'
									| 'eiaScreeningDirection'
									| 'eiaScreeningOpinion'
									| 'emergingPlan'
									| 'enforcementList'
									| 'enforcementNotice'
									| 'enforcementNoticePlan'
									| 'environmentalAssessment'
									| 'generalSupporting'
									| 'groundAFeeReceipt'
									| 'groundASupporting'
									| 'groundBSupporting'
									| 'groundCSupporting'
									| 'groundDSupporting'
									| 'groundESupporting'
									| 'groundFSupporting'
									| 'groundGSupporting'
									| 'groundHSupporting'
									| 'groundISupporting'
									| 'groundJSupporting'
									| 'groundKSupporting'
									| 'hearingProcess'
									| 'historicEnglandConsultation'
									| 'inquiryCore'
									| 'inquiryPostEvent'
									| 'inspectorCorrespondence'
									| 'interestedPartyComment'
									| 'localDevelopmentOrder'
									| 'lpaCaseCorrespondence'
									| 'lpaCostsApplication'
									| 'lpaCostsCorrespondence'
									| 'lpaCostsDecisionLetter'
									| 'lpaCostsWithdrawal'
									| 'lpaEnforcementNotice'
									| 'lpaEnforcementNoticePlan'
									| 'lpaEnforcementNoticeWithdrawal'
									| 'lpaFinalComment'
									| 'lpaProofOfEvidence'
									| 'lpaQuestionnaire'
									| 'lpaStatement'
									| 'lpaWitnessesEvidence'
									| 'mainPartyCorrespondence'
									| 'newPlansDrawings'
									| 'noticeWithdrawal'
									| 'originalApplicationForm'
									| 'otherNewDocuments'
									| 'otherPartyRepresentations'
									| 'otherRelevantMatters'
									| 'otherRelevantPolicies'
									| 'ownershipCertificate'
									| 'planShowingExtentOfOrder'
									| 'planningContraventionNotice'
									| 'planningObligation'
									| 'planningOfficerReport'
									| 'planningPermission'
									| 'plansDrawings'
									| 'plansDrawingsLPA'
									| 'priorCorrespondenceWithPINS'
									| 'relatedApplications'
									| 'rule6ProofOfEvidence'
									| 'rule6Statement'
									| 'rule6WitnessesEvidence'
									| 'statementCommonGround'
									| 'stopNotice'
									| 'supplementaryPlanning'
									| 'treePreservationPlan'
									| 'uncategorised'
									| 'whoNotified'
									| 'whoNotifiedLetterToNeighbours'
									| 'whoNotifiedPressAdvert'
									| 'whoNotifiedSiteNotice';
								stage?:
									| 'appeal-decision'
									| 'appellant-case'
									| 'cancellation'
									| 'costs'
									| 'evidence'
									| 'final-comments'
									| 'internal'
									| 'lpa-questionnaire'
									| 'statements'
									| 'third-party-comments'
									| 'witnesses';
								documentURI: string;
								isLateEntry?: boolean;
								isDeleted?: boolean;
								versionAudit?:
									| {
											/** @format date-time */
											loggedAt: string;
											/** @format uuid */
											user: string;
											action: string;
											details: string;
									  }[]
									| null;
						  }[]
						| null;
			  }[]
			| null;
		/** @format uuid */
		documentId?: string | null;
		documentName?: string | null;
		/** @format date-time */
		letterDate?: string | null;
		invalidReason?: string | null;
		virusCheckStatus?: 'affected' | 'not_scanned' | 'scanned';
		outcome?:
			| 'allowed'
			| 'dismissed'
			| 'invalid'
			| 'notice_quashed'
			| 'notice_upheld'
			| 'notice_varied_and_upheld'
			| 'planning_permission_granted'
			| 'quashed_on_legal_grounds'
			| 'split_decision';
	};
	costs?: any;
	internalCorrespondence?: any;
	environmentalAssessment?: {
		caseId?: number;
		folderId?: number;
		path?: string;
		documents?:
			| {
					/** @format uuid */
					id: string;
					caseId?: number;
					folderId?: number;
					name: string;
					/** @format date-time */
					createdAt?: string;
					latestDocumentVersion?: {
						/** @format uuid */
						id: string;
						version: number;
						fileName?: string;
						originalFileName?: string;
						size?: number;
						mime?: string;
						/** @format date-time */
						createdAt?: string;
						/** @format date-time */
						dateReceived?: string;
						redactionStatus: 'no_redaction_required' | 'not_redacted' | 'redacted';
						virusCheckStatus: 'affected' | 'not_scanned' | 'scanned';
						documentType?:
							| 'additionalDocumentsLPA'
							| 'appealNotification'
							| 'appellantCase'
							| 'appellantCaseCorrespondence'
							| 'appellantCaseWithdrawalLetter'
							| 'appellantCostsApplication'
							| 'appellantCostsCorrespondence'
							| 'appellantCostsDecisionLetter'
							| 'appellantCostsWithdrawal'
							| 'appellantFinalComment'
							| 'appellantProofOfEvidence'
							| 'appellantStatement'
							| 'appellantWitnessesEvidence'
							| 'applicationDecisionLetter'
							| 'article4Direction'
							| 'caseDecisionLetter'
							| 'changedDescription'
							| 'communityInfrastructureLevy'
							| 'conservationDocuments'
							| 'conservationMap'
							| 'consultationResponses'
							| 'crossTeamCorrespondence'
							| 'definitiveMapAndStatementExtract'
							| 'definitiveMapStatement'
							| 'delegatedReport'
							| 'designAccessStatement'
							| 'designAccessStatementLPA'
							| 'developmentPlanPolicies'
							| 'discontinuanceNotice'
							| 'eiaEnvironmentalStatement'
							| 'eiaEnvironmentalStatementAppellant'
							| 'eiaScopingOpinion'
							| 'eiaScreeningDirection'
							| 'eiaScreeningOpinion'
							| 'emergingPlan'
							| 'enforcementList'
							| 'enforcementNotice'
							| 'enforcementNoticePlan'
							| 'environmentalAssessment'
							| 'generalSupporting'
							| 'groundAFeeReceipt'
							| 'groundASupporting'
							| 'groundBSupporting'
							| 'groundCSupporting'
							| 'groundDSupporting'
							| 'groundESupporting'
							| 'groundFSupporting'
							| 'groundGSupporting'
							| 'groundHSupporting'
							| 'groundISupporting'
							| 'groundJSupporting'
							| 'groundKSupporting'
							| 'hearingProcess'
							| 'historicEnglandConsultation'
							| 'inquiryCore'
							| 'inquiryPostEvent'
							| 'inspectorCorrespondence'
							| 'interestedPartyComment'
							| 'localDevelopmentOrder'
							| 'lpaCaseCorrespondence'
							| 'lpaCostsApplication'
							| 'lpaCostsCorrespondence'
							| 'lpaCostsDecisionLetter'
							| 'lpaCostsWithdrawal'
							| 'lpaEnforcementNotice'
							| 'lpaEnforcementNoticePlan'
							| 'lpaEnforcementNoticeWithdrawal'
							| 'lpaFinalComment'
							| 'lpaProofOfEvidence'
							| 'lpaQuestionnaire'
							| 'lpaStatement'
							| 'lpaWitnessesEvidence'
							| 'mainPartyCorrespondence'
							| 'newPlansDrawings'
							| 'noticeWithdrawal'
							| 'originalApplicationForm'
							| 'otherNewDocuments'
							| 'otherPartyRepresentations'
							| 'otherRelevantMatters'
							| 'otherRelevantPolicies'
							| 'ownershipCertificate'
							| 'planShowingExtentOfOrder'
							| 'planningContraventionNotice'
							| 'planningObligation'
							| 'planningOfficerReport'
							| 'planningPermission'
							| 'plansDrawings'
							| 'plansDrawingsLPA'
							| 'priorCorrespondenceWithPINS'
							| 'relatedApplications'
							| 'rule6ProofOfEvidence'
							| 'rule6Statement'
							| 'rule6WitnessesEvidence'
							| 'statementCommonGround'
							| 'stopNotice'
							| 'supplementaryPlanning'
							| 'treePreservationPlan'
							| 'uncategorised'
							| 'whoNotified'
							| 'whoNotifiedLetterToNeighbours'
							| 'whoNotifiedPressAdvert'
							| 'whoNotifiedSiteNotice';
						stage?:
							| 'appeal-decision'
							| 'appellant-case'
							| 'cancellation'
							| 'costs'
							| 'evidence'
							| 'final-comments'
							| 'internal'
							| 'lpa-questionnaire'
							| 'statements'
							| 'third-party-comments'
							| 'witnesses';
						documentURI: string;
						isLateEntry?: boolean;
						isDeleted?: boolean;
						versionAudit?:
							| {
									/** @format date-time */
									loggedAt: string;
									/** @format uuid */
									user: string;
									action: string;
									details: string;
							  }[]
							| null;
					} | null;
					allVersions?:
						| {
								/** @format uuid */
								id: string;
								version: number;
								fileName?: string;
								originalFileName?: string;
								size?: number;
								mime?: string;
								/** @format date-time */
								createdAt?: string;
								/** @format date-time */
								dateReceived?: string;
								redactionStatus: 'no_redaction_required' | 'not_redacted' | 'redacted';
								virusCheckStatus: 'affected' | 'not_scanned' | 'scanned';
								documentType?:
									| 'additionalDocumentsLPA'
									| 'appealNotification'
									| 'appellantCase'
									| 'appellantCaseCorrespondence'
									| 'appellantCaseWithdrawalLetter'
									| 'appellantCostsApplication'
									| 'appellantCostsCorrespondence'
									| 'appellantCostsDecisionLetter'
									| 'appellantCostsWithdrawal'
									| 'appellantFinalComment'
									| 'appellantProofOfEvidence'
									| 'appellantStatement'
									| 'appellantWitnessesEvidence'
									| 'applicationDecisionLetter'
									| 'article4Direction'
									| 'caseDecisionLetter'
									| 'changedDescription'
									| 'communityInfrastructureLevy'
									| 'conservationDocuments'
									| 'conservationMap'
									| 'consultationResponses'
									| 'crossTeamCorrespondence'
									| 'definitiveMapAndStatementExtract'
									| 'definitiveMapStatement'
									| 'delegatedReport'
									| 'designAccessStatement'
									| 'designAccessStatementLPA'
									| 'developmentPlanPolicies'
									| 'discontinuanceNotice'
									| 'eiaEnvironmentalStatement'
									| 'eiaEnvironmentalStatementAppellant'
									| 'eiaScopingOpinion'
									| 'eiaScreeningDirection'
									| 'eiaScreeningOpinion'
									| 'emergingPlan'
									| 'enforcementList'
									| 'enforcementNotice'
									| 'enforcementNoticePlan'
									| 'environmentalAssessment'
									| 'generalSupporting'
									| 'groundAFeeReceipt'
									| 'groundASupporting'
									| 'groundBSupporting'
									| 'groundCSupporting'
									| 'groundDSupporting'
									| 'groundESupporting'
									| 'groundFSupporting'
									| 'groundGSupporting'
									| 'groundHSupporting'
									| 'groundISupporting'
									| 'groundJSupporting'
									| 'groundKSupporting'
									| 'hearingProcess'
									| 'historicEnglandConsultation'
									| 'inquiryCore'
									| 'inquiryPostEvent'
									| 'inspectorCorrespondence'
									| 'interestedPartyComment'
									| 'localDevelopmentOrder'
									| 'lpaCaseCorrespondence'
									| 'lpaCostsApplication'
									| 'lpaCostsCorrespondence'
									| 'lpaCostsDecisionLetter'
									| 'lpaCostsWithdrawal'
									| 'lpaEnforcementNotice'
									| 'lpaEnforcementNoticePlan'
									| 'lpaEnforcementNoticeWithdrawal'
									| 'lpaFinalComment'
									| 'lpaProofOfEvidence'
									| 'lpaQuestionnaire'
									| 'lpaStatement'
									| 'lpaWitnessesEvidence'
									| 'mainPartyCorrespondence'
									| 'newPlansDrawings'
									| 'noticeWithdrawal'
									| 'originalApplicationForm'
									| 'otherNewDocuments'
									| 'otherPartyRepresentations'
									| 'otherRelevantMatters'
									| 'otherRelevantPolicies'
									| 'ownershipCertificate'
									| 'planShowingExtentOfOrder'
									| 'planningContraventionNotice'
									| 'planningObligation'
									| 'planningOfficerReport'
									| 'planningPermission'
									| 'plansDrawings'
									| 'plansDrawingsLPA'
									| 'priorCorrespondenceWithPINS'
									| 'relatedApplications'
									| 'rule6ProofOfEvidence'
									| 'rule6Statement'
									| 'rule6WitnessesEvidence'
									| 'statementCommonGround'
									| 'stopNotice'
									| 'supplementaryPlanning'
									| 'treePreservationPlan'
									| 'uncategorised'
									| 'whoNotified'
									| 'whoNotifiedLetterToNeighbours'
									| 'whoNotifiedPressAdvert'
									| 'whoNotifiedSiteNotice';
								stage?:
									| 'appeal-decision'
									| 'appellant-case'
									| 'cancellation'
									| 'costs'
									| 'evidence'
									| 'final-comments'
									| 'internal'
									| 'lpa-questionnaire'
									| 'statements'
									| 'third-party-comments'
									| 'witnesses';
								documentURI: string;
								isLateEntry?: boolean;
								isDeleted?: boolean;
								versionAudit?:
									| {
											/** @format date-time */
											loggedAt: string;
											/** @format uuid */
											user: string;
											action: string;
											details: string;
									  }[]
									| null;
						  }[]
						| null;
			  }[]
			| null;
	} | null;
	supportingDocuments?: {
		caseId?: number;
		folderId?: number;
		path?: string;
		documents?:
			| {
					/** @format uuid */
					id: string;
					caseId?: number;
					folderId?: number;
					name: string;
					/** @format date-time */
					createdAt?: string;
					latestDocumentVersion?: {
						/** @format uuid */
						id: string;
						version: number;
						fileName?: string;
						originalFileName?: string;
						size?: number;
						mime?: string;
						/** @format date-time */
						createdAt?: string;
						/** @format date-time */
						dateReceived?: string;
						redactionStatus: 'no_redaction_required' | 'not_redacted' | 'redacted';
						virusCheckStatus: 'affected' | 'not_scanned' | 'scanned';
						documentType?:
							| 'additionalDocumentsLPA'
							| 'appealNotification'
							| 'appellantCase'
							| 'appellantCaseCorrespondence'
							| 'appellantCaseWithdrawalLetter'
							| 'appellantCostsApplication'
							| 'appellantCostsCorrespondence'
							| 'appellantCostsDecisionLetter'
							| 'appellantCostsWithdrawal'
							| 'appellantFinalComment'
							| 'appellantProofOfEvidence'
							| 'appellantStatement'
							| 'appellantWitnessesEvidence'
							| 'applicationDecisionLetter'
							| 'article4Direction'
							| 'caseDecisionLetter'
							| 'changedDescription'
							| 'communityInfrastructureLevy'
							| 'conservationDocuments'
							| 'conservationMap'
							| 'consultationResponses'
							| 'crossTeamCorrespondence'
							| 'definitiveMapAndStatementExtract'
							| 'definitiveMapStatement'
							| 'delegatedReport'
							| 'designAccessStatement'
							| 'designAccessStatementLPA'
							| 'developmentPlanPolicies'
							| 'discontinuanceNotice'
							| 'eiaEnvironmentalStatement'
							| 'eiaEnvironmentalStatementAppellant'
							| 'eiaScopingOpinion'
							| 'eiaScreeningDirection'
							| 'eiaScreeningOpinion'
							| 'emergingPlan'
							| 'enforcementList'
							| 'enforcementNotice'
							| 'enforcementNoticePlan'
							| 'environmentalAssessment'
							| 'generalSupporting'
							| 'groundAFeeReceipt'
							| 'groundASupporting'
							| 'groundBSupporting'
							| 'groundCSupporting'
							| 'groundDSupporting'
							| 'groundESupporting'
							| 'groundFSupporting'
							| 'groundGSupporting'
							| 'groundHSupporting'
							| 'groundISupporting'
							| 'groundJSupporting'
							| 'groundKSupporting'
							| 'hearingProcess'
							| 'historicEnglandConsultation'
							| 'inquiryCore'
							| 'inquiryPostEvent'
							| 'inspectorCorrespondence'
							| 'interestedPartyComment'
							| 'localDevelopmentOrder'
							| 'lpaCaseCorrespondence'
							| 'lpaCostsApplication'
							| 'lpaCostsCorrespondence'
							| 'lpaCostsDecisionLetter'
							| 'lpaCostsWithdrawal'
							| 'lpaEnforcementNotice'
							| 'lpaEnforcementNoticePlan'
							| 'lpaEnforcementNoticeWithdrawal'
							| 'lpaFinalComment'
							| 'lpaProofOfEvidence'
							| 'lpaQuestionnaire'
							| 'lpaStatement'
							| 'lpaWitnessesEvidence'
							| 'mainPartyCorrespondence'
							| 'newPlansDrawings'
							| 'noticeWithdrawal'
							| 'originalApplicationForm'
							| 'otherNewDocuments'
							| 'otherPartyRepresentations'
							| 'otherRelevantMatters'
							| 'otherRelevantPolicies'
							| 'ownershipCertificate'
							| 'planShowingExtentOfOrder'
							| 'planningContraventionNotice'
							| 'planningObligation'
							| 'planningOfficerReport'
							| 'planningPermission'
							| 'plansDrawings'
							| 'plansDrawingsLPA'
							| 'priorCorrespondenceWithPINS'
							| 'relatedApplications'
							| 'rule6ProofOfEvidence'
							| 'rule6Statement'
							| 'rule6WitnessesEvidence'
							| 'statementCommonGround'
							| 'stopNotice'
							| 'supplementaryPlanning'
							| 'treePreservationPlan'
							| 'uncategorised'
							| 'whoNotified'
							| 'whoNotifiedLetterToNeighbours'
							| 'whoNotifiedPressAdvert'
							| 'whoNotifiedSiteNotice';
						stage?:
							| 'appeal-decision'
							| 'appellant-case'
							| 'cancellation'
							| 'costs'
							| 'evidence'
							| 'final-comments'
							| 'internal'
							| 'lpa-questionnaire'
							| 'statements'
							| 'third-party-comments'
							| 'witnesses';
						documentURI: string;
						isLateEntry?: boolean;
						isDeleted?: boolean;
						versionAudit?:
							| {
									/** @format date-time */
									loggedAt: string;
									/** @format uuid */
									user: string;
									action: string;
									details: string;
							  }[]
							| null;
					} | null;
					allVersions?:
						| {
								/** @format uuid */
								id: string;
								version: number;
								fileName?: string;
								originalFileName?: string;
								size?: number;
								mime?: string;
								/** @format date-time */
								createdAt?: string;
								/** @format date-time */
								dateReceived?: string;
								redactionStatus: 'no_redaction_required' | 'not_redacted' | 'redacted';
								virusCheckStatus: 'affected' | 'not_scanned' | 'scanned';
								documentType?:
									| 'additionalDocumentsLPA'
									| 'appealNotification'
									| 'appellantCase'
									| 'appellantCaseCorrespondence'
									| 'appellantCaseWithdrawalLetter'
									| 'appellantCostsApplication'
									| 'appellantCostsCorrespondence'
									| 'appellantCostsDecisionLetter'
									| 'appellantCostsWithdrawal'
									| 'appellantFinalComment'
									| 'appellantProofOfEvidence'
									| 'appellantStatement'
									| 'appellantWitnessesEvidence'
									| 'applicationDecisionLetter'
									| 'article4Direction'
									| 'caseDecisionLetter'
									| 'changedDescription'
									| 'communityInfrastructureLevy'
									| 'conservationDocuments'
									| 'conservationMap'
									| 'consultationResponses'
									| 'crossTeamCorrespondence'
									| 'definitiveMapAndStatementExtract'
									| 'definitiveMapStatement'
									| 'delegatedReport'
									| 'designAccessStatement'
									| 'designAccessStatementLPA'
									| 'developmentPlanPolicies'
									| 'discontinuanceNotice'
									| 'eiaEnvironmentalStatement'
									| 'eiaEnvironmentalStatementAppellant'
									| 'eiaScopingOpinion'
									| 'eiaScreeningDirection'
									| 'eiaScreeningOpinion'
									| 'emergingPlan'
									| 'enforcementList'
									| 'enforcementNotice'
									| 'enforcementNoticePlan'
									| 'environmentalAssessment'
									| 'generalSupporting'
									| 'groundAFeeReceipt'
									| 'groundASupporting'
									| 'groundBSupporting'
									| 'groundCSupporting'
									| 'groundDSupporting'
									| 'groundESupporting'
									| 'groundFSupporting'
									| 'groundGSupporting'
									| 'groundHSupporting'
									| 'groundISupporting'
									| 'groundJSupporting'
									| 'groundKSupporting'
									| 'hearingProcess'
									| 'historicEnglandConsultation'
									| 'inquiryCore'
									| 'inquiryPostEvent'
									| 'inspectorCorrespondence'
									| 'interestedPartyComment'
									| 'localDevelopmentOrder'
									| 'lpaCaseCorrespondence'
									| 'lpaCostsApplication'
									| 'lpaCostsCorrespondence'
									| 'lpaCostsDecisionLetter'
									| 'lpaCostsWithdrawal'
									| 'lpaEnforcementNotice'
									| 'lpaEnforcementNoticePlan'
									| 'lpaEnforcementNoticeWithdrawal'
									| 'lpaFinalComment'
									| 'lpaProofOfEvidence'
									| 'lpaQuestionnaire'
									| 'lpaStatement'
									| 'lpaWitnessesEvidence'
									| 'mainPartyCorrespondence'
									| 'newPlansDrawings'
									| 'noticeWithdrawal'
									| 'originalApplicationForm'
									| 'otherNewDocuments'
									| 'otherPartyRepresentations'
									| 'otherRelevantMatters'
									| 'otherRelevantPolicies'
									| 'ownershipCertificate'
									| 'planShowingExtentOfOrder'
									| 'planningContraventionNotice'
									| 'planningObligation'
									| 'planningOfficerReport'
									| 'planningPermission'
									| 'plansDrawings'
									| 'plansDrawingsLPA'
									| 'priorCorrespondenceWithPINS'
									| 'relatedApplications'
									| 'rule6ProofOfEvidence'
									| 'rule6Statement'
									| 'rule6WitnessesEvidence'
									| 'statementCommonGround'
									| 'stopNotice'
									| 'supplementaryPlanning'
									| 'treePreservationPlan'
									| 'uncategorised'
									| 'whoNotified'
									| 'whoNotifiedLetterToNeighbours'
									| 'whoNotifiedPressAdvert'
									| 'whoNotifiedSiteNotice';
								stage?:
									| 'appeal-decision'
									| 'appellant-case'
									| 'cancellation'
									| 'costs'
									| 'evidence'
									| 'final-comments'
									| 'internal'
									| 'lpa-questionnaire'
									| 'statements'
									| 'third-party-comments'
									| 'witnesses';
								documentURI: string;
								isLateEntry?: boolean;
								isDeleted?: boolean;
								versionAudit?:
									| {
											/** @format date-time */
											loggedAt: string;
											/** @format uuid */
											user: string;
											action: string;
											details: string;
									  }[]
									| null;
						  }[]
						| null;
			  }[]
			| null;
	} | null;
	inquiryDocuments?: {
		caseId?: number;
		folderId?: number;
		path?: string;
		documents?:
			| {
					/** @format uuid */
					id: string;
					caseId?: number;
					folderId?: number;
					name: string;
					/** @format date-time */
					createdAt?: string;
					latestDocumentVersion?: {
						/** @format uuid */
						id: string;
						version: number;
						fileName?: string;
						originalFileName?: string;
						size?: number;
						mime?: string;
						/** @format date-time */
						createdAt?: string;
						/** @format date-time */
						dateReceived?: string;
						redactionStatus: 'no_redaction_required' | 'not_redacted' | 'redacted';
						virusCheckStatus: 'affected' | 'not_scanned' | 'scanned';
						documentType?:
							| 'additionalDocumentsLPA'
							| 'appealNotification'
							| 'appellantCase'
							| 'appellantCaseCorrespondence'
							| 'appellantCaseWithdrawalLetter'
							| 'appellantCostsApplication'
							| 'appellantCostsCorrespondence'
							| 'appellantCostsDecisionLetter'
							| 'appellantCostsWithdrawal'
							| 'appellantFinalComment'
							| 'appellantProofOfEvidence'
							| 'appellantStatement'
							| 'appellantWitnessesEvidence'
							| 'applicationDecisionLetter'
							| 'article4Direction'
							| 'caseDecisionLetter'
							| 'changedDescription'
							| 'communityInfrastructureLevy'
							| 'conservationDocuments'
							| 'conservationMap'
							| 'consultationResponses'
							| 'crossTeamCorrespondence'
							| 'definitiveMapAndStatementExtract'
							| 'definitiveMapStatement'
							| 'delegatedReport'
							| 'designAccessStatement'
							| 'designAccessStatementLPA'
							| 'developmentPlanPolicies'
							| 'discontinuanceNotice'
							| 'eiaEnvironmentalStatement'
							| 'eiaEnvironmentalStatementAppellant'
							| 'eiaScopingOpinion'
							| 'eiaScreeningDirection'
							| 'eiaScreeningOpinion'
							| 'emergingPlan'
							| 'enforcementList'
							| 'enforcementNotice'
							| 'enforcementNoticePlan'
							| 'environmentalAssessment'
							| 'generalSupporting'
							| 'groundAFeeReceipt'
							| 'groundASupporting'
							| 'groundBSupporting'
							| 'groundCSupporting'
							| 'groundDSupporting'
							| 'groundESupporting'
							| 'groundFSupporting'
							| 'groundGSupporting'
							| 'groundHSupporting'
							| 'groundISupporting'
							| 'groundJSupporting'
							| 'groundKSupporting'
							| 'hearingProcess'
							| 'historicEnglandConsultation'
							| 'inquiryCore'
							| 'inquiryPostEvent'
							| 'inspectorCorrespondence'
							| 'interestedPartyComment'
							| 'localDevelopmentOrder'
							| 'lpaCaseCorrespondence'
							| 'lpaCostsApplication'
							| 'lpaCostsCorrespondence'
							| 'lpaCostsDecisionLetter'
							| 'lpaCostsWithdrawal'
							| 'lpaEnforcementNotice'
							| 'lpaEnforcementNoticePlan'
							| 'lpaEnforcementNoticeWithdrawal'
							| 'lpaFinalComment'
							| 'lpaProofOfEvidence'
							| 'lpaQuestionnaire'
							| 'lpaStatement'
							| 'lpaWitnessesEvidence'
							| 'mainPartyCorrespondence'
							| 'newPlansDrawings'
							| 'noticeWithdrawal'
							| 'originalApplicationForm'
							| 'otherNewDocuments'
							| 'otherPartyRepresentations'
							| 'otherRelevantMatters'
							| 'otherRelevantPolicies'
							| 'ownershipCertificate'
							| 'planShowingExtentOfOrder'
							| 'planningContraventionNotice'
							| 'planningObligation'
							| 'planningOfficerReport'
							| 'planningPermission'
							| 'plansDrawings'
							| 'plansDrawingsLPA'
							| 'priorCorrespondenceWithPINS'
							| 'relatedApplications'
							| 'rule6ProofOfEvidence'
							| 'rule6Statement'
							| 'rule6WitnessesEvidence'
							| 'statementCommonGround'
							| 'stopNotice'
							| 'supplementaryPlanning'
							| 'treePreservationPlan'
							| 'uncategorised'
							| 'whoNotified'
							| 'whoNotifiedLetterToNeighbours'
							| 'whoNotifiedPressAdvert'
							| 'whoNotifiedSiteNotice';
						stage?:
							| 'appeal-decision'
							| 'appellant-case'
							| 'cancellation'
							| 'costs'
							| 'evidence'
							| 'final-comments'
							| 'internal'
							| 'lpa-questionnaire'
							| 'statements'
							| 'third-party-comments'
							| 'witnesses';
						documentURI: string;
						isLateEntry?: boolean;
						isDeleted?: boolean;
						versionAudit?:
							| {
									/** @format date-time */
									loggedAt: string;
									/** @format uuid */
									user: string;
									action: string;
									details: string;
							  }[]
							| null;
					} | null;
					allVersions?:
						| {
								/** @format uuid */
								id: string;
								version: number;
								fileName?: string;
								originalFileName?: string;
								size?: number;
								mime?: string;
								/** @format date-time */
								createdAt?: string;
								/** @format date-time */
								dateReceived?: string;
								redactionStatus: 'no_redaction_required' | 'not_redacted' | 'redacted';
								virusCheckStatus: 'affected' | 'not_scanned' | 'scanned';
								documentType?:
									| 'additionalDocumentsLPA'
									| 'appealNotification'
									| 'appellantCase'
									| 'appellantCaseCorrespondence'
									| 'appellantCaseWithdrawalLetter'
									| 'appellantCostsApplication'
									| 'appellantCostsCorrespondence'
									| 'appellantCostsDecisionLetter'
									| 'appellantCostsWithdrawal'
									| 'appellantFinalComment'
									| 'appellantProofOfEvidence'
									| 'appellantStatement'
									| 'appellantWitnessesEvidence'
									| 'applicationDecisionLetter'
									| 'article4Direction'
									| 'caseDecisionLetter'
									| 'changedDescription'
									| 'communityInfrastructureLevy'
									| 'conservationDocuments'
									| 'conservationMap'
									| 'consultationResponses'
									| 'crossTeamCorrespondence'
									| 'definitiveMapAndStatementExtract'
									| 'definitiveMapStatement'
									| 'delegatedReport'
									| 'designAccessStatement'
									| 'designAccessStatementLPA'
									| 'developmentPlanPolicies'
									| 'discontinuanceNotice'
									| 'eiaEnvironmentalStatement'
									| 'eiaEnvironmentalStatementAppellant'
									| 'eiaScopingOpinion'
									| 'eiaScreeningDirection'
									| 'eiaScreeningOpinion'
									| 'emergingPlan'
									| 'enforcementList'
									| 'enforcementNotice'
									| 'enforcementNoticePlan'
									| 'environmentalAssessment'
									| 'generalSupporting'
									| 'groundAFeeReceipt'
									| 'groundASupporting'
									| 'groundBSupporting'
									| 'groundCSupporting'
									| 'groundDSupporting'
									| 'groundESupporting'
									| 'groundFSupporting'
									| 'groundGSupporting'
									| 'groundHSupporting'
									| 'groundISupporting'
									| 'groundJSupporting'
									| 'groundKSupporting'
									| 'hearingProcess'
									| 'historicEnglandConsultation'
									| 'inquiryCore'
									| 'inquiryPostEvent'
									| 'inspectorCorrespondence'
									| 'interestedPartyComment'
									| 'localDevelopmentOrder'
									| 'lpaCaseCorrespondence'
									| 'lpaCostsApplication'
									| 'lpaCostsCorrespondence'
									| 'lpaCostsDecisionLetter'
									| 'lpaCostsWithdrawal'
									| 'lpaEnforcementNotice'
									| 'lpaEnforcementNoticePlan'
									| 'lpaEnforcementNoticeWithdrawal'
									| 'lpaFinalComment'
									| 'lpaProofOfEvidence'
									| 'lpaQuestionnaire'
									| 'lpaStatement'
									| 'lpaWitnessesEvidence'
									| 'mainPartyCorrespondence'
									| 'newPlansDrawings'
									| 'noticeWithdrawal'
									| 'originalApplicationForm'
									| 'otherNewDocuments'
									| 'otherPartyRepresentations'
									| 'otherRelevantMatters'
									| 'otherRelevantPolicies'
									| 'ownershipCertificate'
									| 'planShowingExtentOfOrder'
									| 'planningContraventionNotice'
									| 'planningObligation'
									| 'planningOfficerReport'
									| 'planningPermission'
									| 'plansDrawings'
									| 'plansDrawingsLPA'
									| 'priorCorrespondenceWithPINS'
									| 'relatedApplications'
									| 'rule6ProofOfEvidence'
									| 'rule6Statement'
									| 'rule6WitnessesEvidence'
									| 'statementCommonGround'
									| 'stopNotice'
									| 'supplementaryPlanning'
									| 'treePreservationPlan'
									| 'uncategorised'
									| 'whoNotified'
									| 'whoNotifiedLetterToNeighbours'
									| 'whoNotifiedPressAdvert'
									| 'whoNotifiedSiteNotice';
								stage?:
									| 'appeal-decision'
									| 'appellant-case'
									| 'cancellation'
									| 'costs'
									| 'evidence'
									| 'final-comments'
									| 'internal'
									| 'lpa-questionnaire'
									| 'statements'
									| 'third-party-comments'
									| 'witnesses';
								documentURI: string;
								isLateEntry?: boolean;
								isDeleted?: boolean;
								versionAudit?:
									| {
											/** @format date-time */
											loggedAt: string;
											/** @format uuid */
											user: string;
											action: string;
											details: string;
									  }[]
									| null;
						  }[]
						| null;
			  }[]
			| null;
	} | null;
	inquiryEventDocuments?: {
		caseId?: number;
		folderId?: number;
		path?: string;
		documents?:
			| {
					/** @format uuid */
					id: string;
					caseId?: number;
					folderId?: number;
					name: string;
					/** @format date-time */
					createdAt?: string;
					latestDocumentVersion?: {
						/** @format uuid */
						id: string;
						version: number;
						fileName?: string;
						originalFileName?: string;
						size?: number;
						mime?: string;
						/** @format date-time */
						createdAt?: string;
						/** @format date-time */
						dateReceived?: string;
						redactionStatus: 'no_redaction_required' | 'not_redacted' | 'redacted';
						virusCheckStatus: 'affected' | 'not_scanned' | 'scanned';
						documentType?:
							| 'additionalDocumentsLPA'
							| 'appealNotification'
							| 'appellantCase'
							| 'appellantCaseCorrespondence'
							| 'appellantCaseWithdrawalLetter'
							| 'appellantCostsApplication'
							| 'appellantCostsCorrespondence'
							| 'appellantCostsDecisionLetter'
							| 'appellantCostsWithdrawal'
							| 'appellantFinalComment'
							| 'appellantProofOfEvidence'
							| 'appellantStatement'
							| 'appellantWitnessesEvidence'
							| 'applicationDecisionLetter'
							| 'article4Direction'
							| 'caseDecisionLetter'
							| 'changedDescription'
							| 'communityInfrastructureLevy'
							| 'conservationDocuments'
							| 'conservationMap'
							| 'consultationResponses'
							| 'crossTeamCorrespondence'
							| 'definitiveMapAndStatementExtract'
							| 'definitiveMapStatement'
							| 'delegatedReport'
							| 'designAccessStatement'
							| 'designAccessStatementLPA'
							| 'developmentPlanPolicies'
							| 'discontinuanceNotice'
							| 'eiaEnvironmentalStatement'
							| 'eiaEnvironmentalStatementAppellant'
							| 'eiaScopingOpinion'
							| 'eiaScreeningDirection'
							| 'eiaScreeningOpinion'
							| 'emergingPlan'
							| 'enforcementList'
							| 'enforcementNotice'
							| 'enforcementNoticePlan'
							| 'environmentalAssessment'
							| 'generalSupporting'
							| 'groundAFeeReceipt'
							| 'groundASupporting'
							| 'groundBSupporting'
							| 'groundCSupporting'
							| 'groundDSupporting'
							| 'groundESupporting'
							| 'groundFSupporting'
							| 'groundGSupporting'
							| 'groundHSupporting'
							| 'groundISupporting'
							| 'groundJSupporting'
							| 'groundKSupporting'
							| 'hearingProcess'
							| 'historicEnglandConsultation'
							| 'inquiryCore'
							| 'inquiryPostEvent'
							| 'inspectorCorrespondence'
							| 'interestedPartyComment'
							| 'localDevelopmentOrder'
							| 'lpaCaseCorrespondence'
							| 'lpaCostsApplication'
							| 'lpaCostsCorrespondence'
							| 'lpaCostsDecisionLetter'
							| 'lpaCostsWithdrawal'
							| 'lpaEnforcementNotice'
							| 'lpaEnforcementNoticePlan'
							| 'lpaEnforcementNoticeWithdrawal'
							| 'lpaFinalComment'
							| 'lpaProofOfEvidence'
							| 'lpaQuestionnaire'
							| 'lpaStatement'
							| 'lpaWitnessesEvidence'
							| 'mainPartyCorrespondence'
							| 'newPlansDrawings'
							| 'noticeWithdrawal'
							| 'originalApplicationForm'
							| 'otherNewDocuments'
							| 'otherPartyRepresentations'
							| 'otherRelevantMatters'
							| 'otherRelevantPolicies'
							| 'ownershipCertificate'
							| 'planShowingExtentOfOrder'
							| 'planningContraventionNotice'
							| 'planningObligation'
							| 'planningOfficerReport'
							| 'planningPermission'
							| 'plansDrawings'
							| 'plansDrawingsLPA'
							| 'priorCorrespondenceWithPINS'
							| 'relatedApplications'
							| 'rule6ProofOfEvidence'
							| 'rule6Statement'
							| 'rule6WitnessesEvidence'
							| 'statementCommonGround'
							| 'stopNotice'
							| 'supplementaryPlanning'
							| 'treePreservationPlan'
							| 'uncategorised'
							| 'whoNotified'
							| 'whoNotifiedLetterToNeighbours'
							| 'whoNotifiedPressAdvert'
							| 'whoNotifiedSiteNotice';
						stage?:
							| 'appeal-decision'
							| 'appellant-case'
							| 'cancellation'
							| 'costs'
							| 'evidence'
							| 'final-comments'
							| 'internal'
							| 'lpa-questionnaire'
							| 'statements'
							| 'third-party-comments'
							| 'witnesses';
						documentURI: string;
						isLateEntry?: boolean;
						isDeleted?: boolean;
						versionAudit?:
							| {
									/** @format date-time */
									loggedAt: string;
									/** @format uuid */
									user: string;
									action: string;
									details: string;
							  }[]
							| null;
					} | null;
					allVersions?:
						| {
								/** @format uuid */
								id: string;
								version: number;
								fileName?: string;
								originalFileName?: string;
								size?: number;
								mime?: string;
								/** @format date-time */
								createdAt?: string;
								/** @format date-time */
								dateReceived?: string;
								redactionStatus: 'no_redaction_required' | 'not_redacted' | 'redacted';
								virusCheckStatus: 'affected' | 'not_scanned' | 'scanned';
								documentType?:
									| 'additionalDocumentsLPA'
									| 'appealNotification'
									| 'appellantCase'
									| 'appellantCaseCorrespondence'
									| 'appellantCaseWithdrawalLetter'
									| 'appellantCostsApplication'
									| 'appellantCostsCorrespondence'
									| 'appellantCostsDecisionLetter'
									| 'appellantCostsWithdrawal'
									| 'appellantFinalComment'
									| 'appellantProofOfEvidence'
									| 'appellantStatement'
									| 'appellantWitnessesEvidence'
									| 'applicationDecisionLetter'
									| 'article4Direction'
									| 'caseDecisionLetter'
									| 'changedDescription'
									| 'communityInfrastructureLevy'
									| 'conservationDocuments'
									| 'conservationMap'
									| 'consultationResponses'
									| 'crossTeamCorrespondence'
									| 'definitiveMapAndStatementExtract'
									| 'definitiveMapStatement'
									| 'delegatedReport'
									| 'designAccessStatement'
									| 'designAccessStatementLPA'
									| 'developmentPlanPolicies'
									| 'discontinuanceNotice'
									| 'eiaEnvironmentalStatement'
									| 'eiaEnvironmentalStatementAppellant'
									| 'eiaScopingOpinion'
									| 'eiaScreeningDirection'
									| 'eiaScreeningOpinion'
									| 'emergingPlan'
									| 'enforcementList'
									| 'enforcementNotice'
									| 'enforcementNoticePlan'
									| 'environmentalAssessment'
									| 'generalSupporting'
									| 'groundAFeeReceipt'
									| 'groundASupporting'
									| 'groundBSupporting'
									| 'groundCSupporting'
									| 'groundDSupporting'
									| 'groundESupporting'
									| 'groundFSupporting'
									| 'groundGSupporting'
									| 'groundHSupporting'
									| 'groundISupporting'
									| 'groundJSupporting'
									| 'groundKSupporting'
									| 'hearingProcess'
									| 'historicEnglandConsultation'
									| 'inquiryCore'
									| 'inquiryPostEvent'
									| 'inspectorCorrespondence'
									| 'interestedPartyComment'
									| 'localDevelopmentOrder'
									| 'lpaCaseCorrespondence'
									| 'lpaCostsApplication'
									| 'lpaCostsCorrespondence'
									| 'lpaCostsDecisionLetter'
									| 'lpaCostsWithdrawal'
									| 'lpaEnforcementNotice'
									| 'lpaEnforcementNoticePlan'
									| 'lpaEnforcementNoticeWithdrawal'
									| 'lpaFinalComment'
									| 'lpaProofOfEvidence'
									| 'lpaQuestionnaire'
									| 'lpaStatement'
									| 'lpaWitnessesEvidence'
									| 'mainPartyCorrespondence'
									| 'newPlansDrawings'
									| 'noticeWithdrawal'
									| 'originalApplicationForm'
									| 'otherNewDocuments'
									| 'otherPartyRepresentations'
									| 'otherRelevantMatters'
									| 'otherRelevantPolicies'
									| 'ownershipCertificate'
									| 'planShowingExtentOfOrder'
									| 'planningContraventionNotice'
									| 'planningObligation'
									| 'planningOfficerReport'
									| 'planningPermission'
									| 'plansDrawings'
									| 'plansDrawingsLPA'
									| 'priorCorrespondenceWithPINS'
									| 'relatedApplications'
									| 'rule6ProofOfEvidence'
									| 'rule6Statement'
									| 'rule6WitnessesEvidence'
									| 'statementCommonGround'
									| 'stopNotice'
									| 'supplementaryPlanning'
									| 'treePreservationPlan'
									| 'uncategorised'
									| 'whoNotified'
									| 'whoNotifiedLetterToNeighbours'
									| 'whoNotifiedPressAdvert'
									| 'whoNotifiedSiteNotice';
								stage?:
									| 'appeal-decision'
									| 'appellant-case'
									| 'cancellation'
									| 'costs'
									| 'evidence'
									| 'final-comments'
									| 'internal'
									| 'lpa-questionnaire'
									| 'statements'
									| 'third-party-comments'
									| 'witnesses';
								documentURI: string;
								isLateEntry?: boolean;
								isDeleted?: boolean;
								versionAudit?:
									| {
											/** @format date-time */
											loggedAt: string;
											/** @format uuid */
											user: string;
											action: string;
											details: string;
									  }[]
									| null;
						  }[]
						| null;
			  }[]
			| null;
	} | null;
	hearingDocuments?: {
		caseId?: number;
		folderId?: number;
		path?: string;
		documents?:
			| {
					/** @format uuid */
					id: string;
					caseId?: number;
					folderId?: number;
					name: string;
					/** @format date-time */
					createdAt?: string;
					latestDocumentVersion?: {
						/** @format uuid */
						id: string;
						version: number;
						fileName?: string;
						originalFileName?: string;
						size?: number;
						mime?: string;
						/** @format date-time */
						createdAt?: string;
						/** @format date-time */
						dateReceived?: string;
						redactionStatus: 'no_redaction_required' | 'not_redacted' | 'redacted';
						virusCheckStatus: 'affected' | 'not_scanned' | 'scanned';
						documentType?:
							| 'additionalDocumentsLPA'
							| 'appealNotification'
							| 'appellantCase'
							| 'appellantCaseCorrespondence'
							| 'appellantCaseWithdrawalLetter'
							| 'appellantCostsApplication'
							| 'appellantCostsCorrespondence'
							| 'appellantCostsDecisionLetter'
							| 'appellantCostsWithdrawal'
							| 'appellantFinalComment'
							| 'appellantProofOfEvidence'
							| 'appellantStatement'
							| 'appellantWitnessesEvidence'
							| 'applicationDecisionLetter'
							| 'article4Direction'
							| 'caseDecisionLetter'
							| 'changedDescription'
							| 'communityInfrastructureLevy'
							| 'conservationDocuments'
							| 'conservationMap'
							| 'consultationResponses'
							| 'crossTeamCorrespondence'
							| 'definitiveMapAndStatementExtract'
							| 'definitiveMapStatement'
							| 'delegatedReport'
							| 'designAccessStatement'
							| 'designAccessStatementLPA'
							| 'developmentPlanPolicies'
							| 'discontinuanceNotice'
							| 'eiaEnvironmentalStatement'
							| 'eiaEnvironmentalStatementAppellant'
							| 'eiaScopingOpinion'
							| 'eiaScreeningDirection'
							| 'eiaScreeningOpinion'
							| 'emergingPlan'
							| 'enforcementList'
							| 'enforcementNotice'
							| 'enforcementNoticePlan'
							| 'environmentalAssessment'
							| 'generalSupporting'
							| 'groundAFeeReceipt'
							| 'groundASupporting'
							| 'groundBSupporting'
							| 'groundCSupporting'
							| 'groundDSupporting'
							| 'groundESupporting'
							| 'groundFSupporting'
							| 'groundGSupporting'
							| 'groundHSupporting'
							| 'groundISupporting'
							| 'groundJSupporting'
							| 'groundKSupporting'
							| 'hearingProcess'
							| 'historicEnglandConsultation'
							| 'inquiryCore'
							| 'inquiryPostEvent'
							| 'inspectorCorrespondence'
							| 'interestedPartyComment'
							| 'localDevelopmentOrder'
							| 'lpaCaseCorrespondence'
							| 'lpaCostsApplication'
							| 'lpaCostsCorrespondence'
							| 'lpaCostsDecisionLetter'
							| 'lpaCostsWithdrawal'
							| 'lpaEnforcementNotice'
							| 'lpaEnforcementNoticePlan'
							| 'lpaEnforcementNoticeWithdrawal'
							| 'lpaFinalComment'
							| 'lpaProofOfEvidence'
							| 'lpaQuestionnaire'
							| 'lpaStatement'
							| 'lpaWitnessesEvidence'
							| 'mainPartyCorrespondence'
							| 'newPlansDrawings'
							| 'noticeWithdrawal'
							| 'originalApplicationForm'
							| 'otherNewDocuments'
							| 'otherPartyRepresentations'
							| 'otherRelevantMatters'
							| 'otherRelevantPolicies'
							| 'ownershipCertificate'
							| 'planShowingExtentOfOrder'
							| 'planningContraventionNotice'
							| 'planningObligation'
							| 'planningOfficerReport'
							| 'planningPermission'
							| 'plansDrawings'
							| 'plansDrawingsLPA'
							| 'priorCorrespondenceWithPINS'
							| 'relatedApplications'
							| 'rule6ProofOfEvidence'
							| 'rule6Statement'
							| 'rule6WitnessesEvidence'
							| 'statementCommonGround'
							| 'stopNotice'
							| 'supplementaryPlanning'
							| 'treePreservationPlan'
							| 'uncategorised'
							| 'whoNotified'
							| 'whoNotifiedLetterToNeighbours'
							| 'whoNotifiedPressAdvert'
							| 'whoNotifiedSiteNotice';
						stage?:
							| 'appeal-decision'
							| 'appellant-case'
							| 'cancellation'
							| 'costs'
							| 'evidence'
							| 'final-comments'
							| 'internal'
							| 'lpa-questionnaire'
							| 'statements'
							| 'third-party-comments'
							| 'witnesses';
						documentURI: string;
						isLateEntry?: boolean;
						isDeleted?: boolean;
						versionAudit?:
							| {
									/** @format date-time */
									loggedAt: string;
									/** @format uuid */
									user: string;
									action: string;
									details: string;
							  }[]
							| null;
					} | null;
					allVersions?:
						| {
								/** @format uuid */
								id: string;
								version: number;
								fileName?: string;
								originalFileName?: string;
								size?: number;
								mime?: string;
								/** @format date-time */
								createdAt?: string;
								/** @format date-time */
								dateReceived?: string;
								redactionStatus: 'no_redaction_required' | 'not_redacted' | 'redacted';
								virusCheckStatus: 'affected' | 'not_scanned' | 'scanned';
								documentType?:
									| 'additionalDocumentsLPA'
									| 'appealNotification'
									| 'appellantCase'
									| 'appellantCaseCorrespondence'
									| 'appellantCaseWithdrawalLetter'
									| 'appellantCostsApplication'
									| 'appellantCostsCorrespondence'
									| 'appellantCostsDecisionLetter'
									| 'appellantCostsWithdrawal'
									| 'appellantFinalComment'
									| 'appellantProofOfEvidence'
									| 'appellantStatement'
									| 'appellantWitnessesEvidence'
									| 'applicationDecisionLetter'
									| 'article4Direction'
									| 'caseDecisionLetter'
									| 'changedDescription'
									| 'communityInfrastructureLevy'
									| 'conservationDocuments'
									| 'conservationMap'
									| 'consultationResponses'
									| 'crossTeamCorrespondence'
									| 'definitiveMapAndStatementExtract'
									| 'definitiveMapStatement'
									| 'delegatedReport'
									| 'designAccessStatement'
									| 'designAccessStatementLPA'
									| 'developmentPlanPolicies'
									| 'discontinuanceNotice'
									| 'eiaEnvironmentalStatement'
									| 'eiaEnvironmentalStatementAppellant'
									| 'eiaScopingOpinion'
									| 'eiaScreeningDirection'
									| 'eiaScreeningOpinion'
									| 'emergingPlan'
									| 'enforcementList'
									| 'enforcementNotice'
									| 'enforcementNoticePlan'
									| 'environmentalAssessment'
									| 'generalSupporting'
									| 'groundAFeeReceipt'
									| 'groundASupporting'
									| 'groundBSupporting'
									| 'groundCSupporting'
									| 'groundDSupporting'
									| 'groundESupporting'
									| 'groundFSupporting'
									| 'groundGSupporting'
									| 'groundHSupporting'
									| 'groundISupporting'
									| 'groundJSupporting'
									| 'groundKSupporting'
									| 'hearingProcess'
									| 'historicEnglandConsultation'
									| 'inquiryCore'
									| 'inquiryPostEvent'
									| 'inspectorCorrespondence'
									| 'interestedPartyComment'
									| 'localDevelopmentOrder'
									| 'lpaCaseCorrespondence'
									| 'lpaCostsApplication'
									| 'lpaCostsCorrespondence'
									| 'lpaCostsDecisionLetter'
									| 'lpaCostsWithdrawal'
									| 'lpaEnforcementNotice'
									| 'lpaEnforcementNoticePlan'
									| 'lpaEnforcementNoticeWithdrawal'
									| 'lpaFinalComment'
									| 'lpaProofOfEvidence'
									| 'lpaQuestionnaire'
									| 'lpaStatement'
									| 'lpaWitnessesEvidence'
									| 'mainPartyCorrespondence'
									| 'newPlansDrawings'
									| 'noticeWithdrawal'
									| 'originalApplicationForm'
									| 'otherNewDocuments'
									| 'otherPartyRepresentations'
									| 'otherRelevantMatters'
									| 'otherRelevantPolicies'
									| 'ownershipCertificate'
									| 'planShowingExtentOfOrder'
									| 'planningContraventionNotice'
									| 'planningObligation'
									| 'planningOfficerReport'
									| 'planningPermission'
									| 'plansDrawings'
									| 'plansDrawingsLPA'
									| 'priorCorrespondenceWithPINS'
									| 'relatedApplications'
									| 'rule6ProofOfEvidence'
									| 'rule6Statement'
									| 'rule6WitnessesEvidence'
									| 'statementCommonGround'
									| 'stopNotice'
									| 'supplementaryPlanning'
									| 'treePreservationPlan'
									| 'uncategorised'
									| 'whoNotified'
									| 'whoNotifiedLetterToNeighbours'
									| 'whoNotifiedPressAdvert'
									| 'whoNotifiedSiteNotice';
								stage?:
									| 'appeal-decision'
									| 'appellant-case'
									| 'cancellation'
									| 'costs'
									| 'evidence'
									| 'final-comments'
									| 'internal'
									| 'lpa-questionnaire'
									| 'statements'
									| 'third-party-comments'
									| 'witnesses';
								documentURI: string;
								isLateEntry?: boolean;
								isDeleted?: boolean;
								versionAudit?:
									| {
											/** @format date-time */
											loggedAt: string;
											/** @format uuid */
											user: string;
											action: string;
											details: string;
									  }[]
									| null;
						  }[]
						| null;
			  }[]
			| null;
	} | null;
}

export interface AppellantCaseUpdateRequest {
	appealId?: number;
	/** @format date-time */
	applicationDate?: string | null;
	/** @format date-time */
	applicationDecisionDate?: string | null;
	applicationDecision?: string | null;
	appellantCostsAppliedFor?: boolean | null;
	hasAdvertisedAppeal?: boolean | null;
	ownsAllLand?: boolean | null;
	ownsSomeLand?: boolean | null;
	siteAreaSquareMetres?: number | null;
	floorSpaceSquareMetres?: number | null;
	enforcementNotice?: boolean | null;
	enforcementNoticeListedBuilding?: boolean | null;
	enforcementReference?: string | null;
	/** @format date-time */
	enforcementIssueDate?: string | null;
	/** @format date-time */
	enforcementEffectiveDate?: string | null;
	/** @format date-time */
	contactPlanningInspectorateDate?: string | null;
	/** @format date-time */
	appealDecisionDate?: string | null;
	interestInLand?: string | null;
	writtenOrVerbalPermission?: string | null;
	descriptionOfAllegedBreach?: string | null;
	applicationMadeAndFeePaid?: boolean | null;
	retrospectiveApplication?: boolean | null;
	groundAFeePaid?: boolean | null;
	applicationDevelopmentAllOrPart?: string | null;
	contactAddress?: {
		addressId?: number;
		addressLine1: string;
		addressLine2?: string | null;
		addressTown?: string | null;
		addressCounty?: string | null;
		postCode: string;
	};
	applicationDecisionAppealed?: boolean | null;
	isGreenBelt?: boolean | null;
	planningObligation?: boolean | null;
	statusPlanningObligation?: string | null;
	agriculturalHolding?: boolean | null;
	tenantAgriculturalHolding?: boolean | null;
	otherTenantsAgriculturalHolding?: boolean | null;
	appellantProcedurePreference?: string | null;
	appellantProcedurePreferenceDetails?: string | null;
	appellantProcedurePreferenceDuration?: number | null;
	appellantProcedurePreferenceWitnessCount?: number | null;
	reasonForAppealAppellant?: string | null;
	anySignificantChanges?: string | null;
	anySignificantChanges_otherSignificantChanges?: string | null;
	anySignificantChanges_localPlanSignificantChanges?: string | null;
	anySignificantChanges_nationalPolicySignificantChanges?: string | null;
	anySignificantChanges_courtJudgementSignificantChanges?: string | null;
	developmentDescription?: {
		details?: string | null;
		isChanged?: boolean;
	};
	developmentType?:
		| 'change-of-use'
		| 'householder'
		| 'major-dwellings'
		| 'major-industry-storage'
		| 'major-offices'
		| 'major-retail-services'
		| 'major-traveller-caravan'
		| 'mineral-workings'
		| 'minor-dwellings'
		| 'minor-industry-storage'
		| 'minor-offices'
		| 'minor-retail-services'
		| 'minor-traveller-caravan'
		| 'other-major'
		| 'other-minor'
		| null;
	typeOfPlanningApplication?:
		| 'advertisement'
		| 'community-infrastructure-levy'
		| 'discontinuance-notice'
		| 'environmental'
		| 'full-appeal'
		| 'hedgerows-appeal'
		| 'high-hedge-appeal'
		| 'householder-planning'
		| 'lawful-development-certificate'
		| 'listed-building'
		| 'minor-commercial-development'
		| 'outline-planning'
		| 'permission-in-principle'
		| 'planning-obligation'
		| 'prior-approval'
		| 'removal-or-variation-of-conditions'
		| 'reserved-matters'
		| 'tree-preservation-order'
		| 'tree-replacement-notice'
		| null;
	highwayLand?: boolean | null;
	advertInPosition?: boolean | null;
	landownerPermission?: boolean | null;
	siteGridReferenceEasting?: string | null;
	siteGridReferenceNorthing?: string | null;
	siteUseAtTimeOfApplication?: string | null;
	applicationMadeUnderActSection?:
		| 'existing-development'
		| 'proposed-changes-to-a-listed-building'
		| 'proposed-use-of-a-development'
		| null;
	screeningOpinionIndicatesEiaRequired?: boolean | null;
	ownershipCertificate?: boolean | null;
	appellantCaseValidationOutcomeId?: number | null;
	validationOutcome?: {
		id?: number;
		name?: string;
	} | null;
	incompleteReasons?:
		| {
				id: number;
				text?: string[];
		  }[]
		| null;
	invalidReasons?:
		| {
				id: number;
				text?: string[];
		  }[]
		| null;
	timetable?: {
		/** @format date-time */
		appealDueDate?: string;
	} | null;
	siteAccessDetails?: string | null;
	siteSafetyDetails?: string | null;
	applicantFirstName?: string | null;
	applicantSurname?: string | null;
	areAllOwnersKnown?: string | null;
	knowsOtherOwners?: string | null;
	originalDevelopmentDescription?: string | null;
	changedDevelopmentDescription?: string | null;
	numberOfResidencesNetChange?: number | null;
}

export interface LpaQuestionnaireUpdateRequest {
	appealId?: number;
	isCorrectAppealType?: boolean | null;
	isGreenBelt?: boolean | null;
	isConservationArea?: boolean | null;
	lpaProcedurePreference?: string | null;
	lpaProcedurePreferenceDetails?: string | null;
	lpaProcedurePreferenceDuration?: number | null;
	lpaStatement?: string | null;
	extraConditions?: string | null;
	hasExtraConditions?: boolean | null;
	affectsScheduledMonument?: boolean | null;
	hasProtectedSpecies?: boolean | null;
	isAonbNationalLandscape?: boolean | null;
	isGypsyOrTravellerSite?: boolean | null;
	hasInfrastructureLevy?: boolean | null;
	isInfrastructureLevyFormallyAdopted?: boolean | null;
	/** @format date-time */
	infrastructureLevyAdoptedDate?: string | null;
	/** @format date-time */
	infrastructureLevyExpectedDate?: string | null;
	eiaColumnTwoThreshold?: boolean | null;
	eiaRequiresEnvironmentalStatement?: boolean | null;
	eiaEnvironmentalImpactSchedule?: string | null;
	eiaDevelopmentDescription?: string | null;
	eiaSensitiveAreaDetails?: string | null;
	consultedBodiesDetails?: string | null;
	reasonForNeighbourVisits?: string | null;
	preserveGrantLoan?: boolean | null;
	isSiteInAreaOfSpecialControlAdverts?: boolean | null;
	wasApplicationRefusedDueToHighwayOrTraffic?: boolean | null;
	didAppellantSubmitCompletePhotosAndPlans?: boolean | null;
	designatedSiteNames?:
		| {
				id: number;
				key?: string;
				name: string;
		  }[]
		| null;
	appealUnderActSection?:
		| 'existing-development'
		| 'proposed-changes-to-a-listed-building'
		| 'proposed-use-of-a-development'
		| null;
	lpaConsiderAppealInvalid?: boolean | null;
	lpaAppealInvalidReasons?: string | null;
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
	anySignificantChangesLpa?: string | null;
	anySignificantChangesLpa_otherSignificantChanges?: string | null;
	anySignificantChangesLpa_localPlanSignificantChanges?: string | null;
	anySignificantChangesLpa_nationalPolicySignificantChanges?: string | null;
	anySignificantChangesLpa_courtJudgementSignificantChanges?: string | null;
	listOfDocumentsBeforeDecision?: string | null;
	validationOutcomeId?: number | null;
	validationOutcome?: {
		id?: number;
		name?: string;
	} | null;
	incompleteReasons?:
		| {
				id: number;
				text?: string[];
		  }[]
		| null;
	timetable?: {
		/** @format date-time */
		lpaQuestionnaireDueDate?: string;
	} | null;
	siteAccessDetails?: string | null;
	siteSafetyDetails?: string | null;
	lpaNotificationMethods?:
		| {
				id?: number;
		  }[]
		| null;
	lpaCostsAppliedFor?: boolean | null;
	designatedSiteNameCustom?: string | null;
}

export type Notifications = {
	caseReference: string;
	recipient: string;
	template: string;
	subject: string;
	message: string;
	dateCreated: string;
	success: boolean;
}[];

export type AuditNotifications = {
	recipient: string;
	renderedContent: string;
	renderedSubject: string;
	subject?: string;
	dateCreated: string;
	sender?: string;
}[];
