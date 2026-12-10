import {
	APPEAL_CASE_SUB_TYPE,
	APPEAL_CASE_TYPE,
	APPEAL_ENVIRONMENTAL_PERMIT_SUBTYPES
} from '@planning-inspectorate/data-model';

export const ODW_SYSTEM_ID = 'back-office-appeals';
export const APPEAL_START_RANGE = 6000000;

export const EVENT_TYPE = Object.freeze({
	SITE_VISIT: 'siteVisit',
	HEARING: 'hearing',
	INQUIRY: 'inquiry'
});

export const FEATURE_FLAG_NAMES = Object.freeze({
	BACKGROUND_CASE_DOWNLOAD: 'featureFlagBackgroundCaseDownload',
	LINKED_APPEALS: 'featureFlagLinkedAppeals',
	LINKED_APPEALS_UNLINK: 'featureFlagLinkedAppealsUnlink',
	CHANGE_PROCEDURE_TYPE: 'featureFlagChangeProcedureType',
	HEARING_POST_MVP: 'featureFlagHearingPostMvp',
	ENFORCEMENT_LINKED: 'featureFlagEnforcementLinked',
	ENFORCEMENT_CANCEL: 'featureFlagEnforcementCancel',
	INVALID_DECISION_LETTER: 'featureFlagInvalidDecisionLetter',
	EXPEDITED_APPEALS: 'featureFlagExpeditedAppeals',
	EXPEDITED_APPEALS_LPAQ: 'featureFlagExpeditedAppealsLpaq',
	EXPEDITED_APPEALS_CHANGE_PROCEDURE: 'featureFlagExpeditedAppealsChangeProcedure',
	APPELLANT_STATEMENT: 'featureFlagAppellantStatement',
	S20_INQUIRY: 'featureFlagS20Inquiry',
	ENFORCEMENT_HEARING: 'featureFlagEnforcementNoticeHearing',
	ENFORCEMENT_INQUIRY: 'featureFlagEnforcementNoticeInquiry',
	LDC_HEARING: 'featureFlagLdcHearing',
	LDC_INQUIRY: 'featureFlagLdcInquiry',
	ELB_HEARING: 'featureFlagElbHearing',
	ELB_INQUIRY: 'featureFlagElbInquiry',
	ENFORCEMENT_HEARING_LINKED: 'featureFlagEnforcementHearingLinked',
	ENFORCEMENT_INQUIRY_LINKED: 'featureFlagEnforcementInquiryLinked',
	ENFORCEMENT_CHANGE_PROCEDURE_LINKED: 'featureFlagEnforcementChangeProcedureLinked',
	SHARE_COSTS: 'featureFlagShareCosts',
	ENFORCEMENT_CHANGE_PROCEDURE: 'featureFlagEnforcementChangeProcedure',
	SHARING_SUPPORTING_DOCUMENTS: 'featureFlagSharingSupportingDocuments',
	FEATURE_FLAG_SHARING_INQUIRY_DOCUMENTS: 'featureFlagSharingInquiryDocuments',
	SHARING_INQUIRY_EVENT_DOCUMENTS: 'featureFlagSharingInquiryEventDocuments',
	SHARING_HEARING_DOCUMENTS: 'featureFlagSharingHearingDocuments',
	SHARE_MULTIPLE_DOCS: 'featureFlagShareMultipleDocs',
	GENERIC_CASE: 'featureFlagGenericCase',
	SHARE_MULTIPLE_COST_DOCS: 'featureFlagShareMultipleCostDocs',
	CHANGE_OF_PROCEDURE_PART2: 'featureFlagChangeOfProcedurePart2',
	RELEVANT_AUTHORITY: 'featureFlagRelevantAuthority'
});

export const APPEAL_TYPE = Object.freeze({
	HOUSEHOLDER: 'Householder',
	S78: 'Planning appeal',
	ENFORCEMENT_NOTICE: 'Enforcement notice appeal',
	ENFORCEMENT_LISTED_BUILDING: 'Enforcement listed building and conservation area appeal',
	DISCONTINUANCE_NOTICE: 'Discontinuance notice',
	ADVERTISEMENT: 'Advertisement',
	COMMUNITY_INFRASTRUCTURE_LEVY: 'Community infrastructure levy',
	PLANNING_OBLIGATION: 'Section 106 agreement',
	AFFORDABLE_HOUSING_OBLIGATION: 'Affordable housing obligation appeal',
	CALL_IN_APPLICATION: 'Call-in application',
	LAWFUL_DEVELOPMENT_CERTIFICATE: 'Lawful development certificate appeal',
	PLANNED_LISTED_BUILDING: 'Planning listed building and conservation area appeal',
	CAS_PLANNING: 'CAS planning',
	CAS_ADVERTISEMENT: 'CAS advert',
	S78_EXPEDITED: 'S78 expedited',
	TREE_PRESERVATION_ORDER: 'Tree preservation order',
	TREE_REPLACEMENT_NOTICE: 'Tree replacement notice',
	HIGH_HEDGES: 'High hedges appeal',
	HEDGEROWS: 'Hedgerows appeal',
	ENVIRONMENTAL: 'Environmental appeal'
});

export const APPEAL_TYPE_CHANGE_APPEALS = Object.freeze({
	HOUSEHOLDER: 'Householder',
	S78: 'Planning',
	ENFORCEMENT_NOTICE: 'Enforcement notice',
	ENFORCEMENT_LISTED_BUILDING: 'Enforcement listed building and conservation area',
	DISCONTINUANCE_NOTICE: 'Discontinuance notice',
	ADVERTISEMENT: 'Advertisement',
	COMMUNITY_INFRASTRUCTURE_LEVY: 'Community infrastructure levy',
	PLANNING_OBLIGATION: 'Section 106 agreement',
	AFFORDABLE_HOUSING_OBLIGATION: 'Affordable housing obligation',
	CALL_IN_APPLICATION: 'Call-in application',
	LAWFUL_DEVELOPMENT_CERTIFICATE: 'Lawful development certificate',
	PLANNED_LISTED_BUILDING: 'Planning listed building and conservation area',
	CAS_PLANNING: 'Commercial planning (CAS)',
	CAS_ADVERTISEMENT: 'Commercial advertisement (CAS)',
	TREE_PRESERVATION_ORDER: 'Tree preservation order',
	TREE_REPLACEMENT_NOTICE: 'Tree replacement notice',
	HIGH_HEDGES: 'High hedges',
	HEDGEROWS: 'Hedgerows',
	ENVIRONMENTAL: 'Environmental'
});

export const GENERIC_APPEAL_TYPES = Object.freeze({
	[APPEAL_CASE_TYPE.TPO]: 'Tree preservation order',
	[APPEAL_CASE_TYPE.TRN]: 'Tree replacement notice',
	[APPEAL_CASE_TYPE.HH]: 'High hedges appeal',
	[APPEAL_CASE_TYPE.HR]: 'Hedgerows appeal',
	[APPEAL_CASE_TYPE.G]: 'Discontinuance notice',
	[APPEAL_CASE_TYPE.L]: 'Community infrastructure levy',
	[APPEAL_CASE_TYPE.Q]: 'Section 106 agreement',
	[APPEAL_CASE_TYPE.ENV]: 'Environmental appeal'
});

export const ENVIRONMENTAL_APPEAL_TYPES = Object.freeze({
	[APPEAL_CASE_SUB_TYPE.ANTI_POLLUTION_WORKS_NOTICE]: 'Anti-pollution works notice',
	[APPEAL_CASE_SUB_TYPE.CONTAMINATED_LAND]: 'Contaminated land',
	[APPEAL_CASE_SUB_TYPE.ENVIRONMENTAL_LIABILITY]: 'Environmental liability',
	[APPEAL_CASE_SUB_TYPE.ENVIRONMENTAL_PERMITTING]: 'Environmental permitting',
	[APPEAL_CASE_SUB_TYPE.HAZARDOUS_SUBSTANCES]: 'Hazardous substances',
	[APPEAL_CASE_SUB_TYPE.MARINE_LICENSING]: 'Marine licensing',
	[APPEAL_CASE_SUB_TYPE.S_78_MINERALS]: 'S78 minerals',
	[APPEAL_CASE_SUB_TYPE.SILAGE_AND_SLURRY]: 'Silage and slurry',
	[APPEAL_CASE_SUB_TYPE.SSSI]: 'Sites of special scientific interest (SSSI)',
	[APPEAL_CASE_SUB_TYPE.WASTE_CARRIERS]: 'Waste carriers',
	[APPEAL_CASE_SUB_TYPE.WATER_ABSTRACTION]: 'Water abstraction'
});

export const ENVIRONMENTAL_PERMITTING_TYPES = Object.freeze({
	[APPEAL_ENVIRONMENTAL_PERMIT_SUBTYPES.CLOSURE_NOTICE]: 'Closure notice',
	[APPEAL_ENVIRONMENTAL_PERMIT_SUBTYPES.CONDITIONS_ATTACHED_TO_A_PERMIT]:
		'Conditions attached to a permit',
	[APPEAL_ENVIRONMENTAL_PERMIT_SUBTYPES.DECISION_TO_IMPOSE_CONDITIONS_BY_REGULATOR]:
		'Decision to impose conditions by the regulator on an existing permit or as a result of a partial transfer, revocation or surrender',
	[APPEAL_ENVIRONMENTAL_PERMIT_SUBTYPES.DEEMED_REFUSAL]: 'Deemed refusal',
	[APPEAL_ENVIRONMENTAL_PERMIT_SUBTYPES.DEEMED_WITHDRAWAL]: 'Deemed withdrawal',
	[APPEAL_ENVIRONMENTAL_PERMIT_SUBTYPES.ENFORCEMENT_NOTICE]: 'Enforcement notice',
	[APPEAL_ENVIRONMENTAL_PERMIT_SUBTYPES.FLOOD_RISK_ACTIVITY]: 'Flood risk activity',
	[APPEAL_ENVIRONMENTAL_PERMIT_SUBTYPES.PROHIBITION_NOTICE]: 'Prohibition notice',
	[APPEAL_ENVIRONMENTAL_PERMIT_SUBTYPES.REFUSAL_OF_A_PERMIT]: 'Refusal of a permit',
	[APPEAL_ENVIRONMENTAL_PERMIT_SUBTYPES.REVOCATION_NOTICE]: 'Revocation notice',
	[APPEAL_ENVIRONMENTAL_PERMIT_SUBTYPES.SUSPENSION_NOTICE]: 'Suspension notice'
});

/** @type {Object<string, string>} */
export const PROCEDURE_TYPE_MAP = Object.freeze({
	written: 'written representations',
	writtenPart1: 'written representations (Part 1)',
	writtenPart2: 'written representations (Part 2)',
	hearing: 'a hearing',
	inquiry: 'an inquiry'
});

export const PROCEDURE_TYPE_KEY = Object.freeze({
	WRITTEN_PART_2: 'writtenPart2',
	WRITTEN_PART_1: 'writtenPart1',
	WRITTEN: 'written',
	HEARING: 'hearing',
	INQUIRY: 'inquiry'
});

export const PROCEDURE_TYPE_NAME = Object.freeze({
	WRITTEN_PART_2: 'Written Part 2',
	WRITTEN_PART_1: 'Part 1',
	WRITTEN: 'Written',
	HEARING: 'Hearing',
	INQUIRY: 'Inquiry'
});

export const PROCEDURE_TYPE_LABEL = Object.freeze({
	WRITTEN_PART_2: 'Written representations (part 2)',
	WRITTEN_PART_1: 'Written representations (part 1)',
	WRITTEN: 'Written representations',
	HEARING: 'Hearing',
	INQUIRY: 'Inquiry'
});

export const PROCEDURE_TYPE_ID_MAP = Object.freeze({
	hearing: 1,
	inquiry: 2,
	written: 3,
	writtenPart1: 4,
	writtenPart2: 5
});

export const APPEAL_REPRESENTATION_TYPE = Object.freeze({
	LPA_STATEMENT: 'lpa_statement',
	APPELLANT_STATEMENT: 'appellant_statement',
	RULE_6_PARTY_STATEMENT: 'rule_6_party_statement',
	COMMENT: 'comment',
	LPA_FINAL_COMMENT: 'lpa_final_comment',
	APPELLANT_FINAL_COMMENT: 'appellant_final_comment',
	LPA_PROOFS_EVIDENCE: 'lpa_proofs_evidence',
	APPELLANT_PROOFS_EVIDENCE: 'appellant_proofs_evidence',
	RULE_6_PARTY_PROOFS_EVIDENCE: 'rule_6_party_proofs_evidence'
});

export const APPEAL_REPRESENTATION_TYPES_PATHS = Object.freeze({
	LPA_STATEMENT: 'lpa-statement',
	APPELLANT_STATEMENT: 'appellant-statement',
	RULE_6_PARTY_STATEMENT: 'rule-6-party-statement',
	COMMENT: 'comment',
	LPA_FINAL_COMMENTS: 'lpa-final-comments',
	APPELLANT_FINAL_COMMENTS: 'appellant-final-comments',
	LPA_PROOFS_EVIDENCE: 'lpa-proofs-evidence',
	APPELLANT_PROOFS_EVIDENCE: 'appellant-proofs-evidence',
	RULE_6_PARTY_PROOFS_EVIDENCE: 'rule-6-party-proofs-evidence'
});

export const APPEAL_PROOF_OF_EVIDENCE_STATUS = Object.freeze({
	AWAITING: 'awaiting',
	RECEIVED: 'received',
	VALID: 'valid',
	INVALID: 'invalid'
});

export const APPEAL_REPRESENTATION_STATUS = Object.freeze({
	AWAITING_REVIEW: 'awaiting_review',
	VALID: 'valid',
	INVALID: 'invalid',
	PUBLISHED: 'published',
	WITHDRAWN: 'withdrawn',
	INCOMPLETE: 'incomplete'
});

export const COMMENT_STATUS = Object.freeze({
	AWAITING_REVIEW: 'awaiting_review',
	VALID: 'valid',
	INVALID: 'invalid',
	VALID_REQUIRES_REDACTION: 'valid_requires_redaction',
	INCOMPLETE: 'incomplete'
});

export const TEAM_NAME_MAP = Object.freeze({
	MAJOR_CASEWORK: 'Major Casework Officer',
	ENFORCEMENT_APPEALS_TEAM: 'Enforcement Appeals Team'
});

export const REVERT_BUTTON_TEXT = Object.freeze({
	LPA_STATEMENT: 'Revert to original LPA statement',
	APPELLANT_STATEMENT: 'Revert to original appellant statement',
	LPA_FINAL_COMMENT: 'Revert to original LPA final comments',
	APPELLANT_FINAL_COMMENT: 'Revert to original appellant final comments',
	DEFAULT_TEXT: 'Revert to original comment'
});

export const FEEDBACK_FORM_LINKS = Object.freeze({
	ALL: 'https://forms.office.com/Pages/ResponsePage.aspx?id=mN94WIhvq0iTIpmM5VcIjYt1ax_BPvtOqhVjfvzyJN5UOUlNRkhaQjNXTDQyNEhSRExNOFVGSkNJTS4u',

	S78: 'https://forms.office.com/Pages/ResponsePage.aspx?id=mN94WIhvq0iTIpmM5VcIjYt1ax_BPvtOqhVjfvzyJN5UQzg1SlNPQjA3V0FDNUFJTldHMlEzMDdMRS4u',

	HAS: 'https://forms.office.com/Pages/ResponsePage.aspx?id=mN94WIhvq0iTIpmM5VcIjYt1ax_BPvtOqhVjfvzyJN5UQ0wyTE9UVDIyWlVaQlBBTEM0TFYyU01YVC4u',

	S20: 'https://forms.office.com/Pages/ResponsePage.aspx?id=mN94WIhvq0iTIpmM5VcIjYt1ax_BPvtOqhVjfvzyJN5UQjI0R09ONVRVNVJZVk9XMzBYTFo2RDlQUy4u',

	CAS_PLANNING:
		'https://forms.cloud.microsoft/Pages/ResponsePage.aspx?id=mN94WIhvq0iTIpmM5VcIjYt1ax_BPvtOqhVjfvzyJN5URE1RMzFNSVQzUjBWRlQ2VFFPUTI3TkVSVC4u',

	CAS_ADVERTS:
		'https://forms.cloud.microsoft/Pages/ResponsePage.aspx?id=mN94WIhvq0iTIpmM5VcIjYt1ax_BPvtOqhVjfvzyJN5UOVZRWTJSOUdWUDk3T0owQTVFNExTUzlVSC4u',

	FULL_ADVERTS:
		'https://forms.cloud.microsoft/Pages/ResponsePage.aspx?id=mN94WIhvq0iTIpmM5VcIjYt1ax_BPvtOqhVjfvzyJN5UREdSMUZXUFhUMUdBUERBUFFGVkRQVEFBTS4u',

	LPA: 'https://forms.office.com.mcas.ms/Pages/ResponsePage.aspx?id=mN94WIhvq0iTIpmM5VcIjYt1ax_BPvtOqhVjfvzyJN5UNzVFTElMSEJIWlhXWkZFM1E1WDg3RTFPUy4u',

	ENFORCEMENT_NOTICE:
		'https://forms.cloud.microsoft/pages/responsepage.aspx?id=mN94WIhvq0iTIpmM5VcIjYt1ax_BPvtOqhVjfvzyJN5UQVRSQlBKOUJVR05TOE1URElSSUVZUjVDMS4u&route=shorturl',

	LAWFUL_DEVELOPMENT_CERTIFICATE: 'https://forms.cloud.microsoft/e/J5EwyG3e0e',

	COMMENT_ON_APPEAL:
		'https://forms.office.com/pages/responsepage.aspx?id=mN94WIhvq0iTIpmM5VcIjYt1ax_BPvtOqhVjfvzyJN5UQVU3UkdCT0FPVlYwQUsxUDYySDA1V1NXWC4u',

	ENFORCEMENT_LISTED_BUILDING:
		'https://forms.cloud.microsoft/pages/responsepage.aspx?id=mN94WIhvq0iTIpmM5VcIjYt1ax_BPvtOqhVjfvzyJN5UNDJFTjBCRTlFV1pYVjVWRkhKQVBYTVRKUC4u&route=shorturl'
});

export const REPRESENTATION_ADDED_AS_DOCUMENT = 'Added as a document';

export const MAX_VISIBLE_DOCUMENTS_IN_SUMMARY = 5;
export const DOCUMENTS_PAGE_SIZE = 100;

export const FRONT_OFFICE_DASHBOARD_PATH_STUBS = Object.freeze({
	APPELLANT: 'appeals',
	LPA: 'manage-appeals',
	RULE_6_PARTY: 'rule-6',
	INTERESTED_PARTY: 'comment-planning-appeal/appeals'
});
