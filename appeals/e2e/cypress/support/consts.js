export const APPLICATION_DECISIONS = {
	GRANTED: 'granted',
	REFUSED: 'refused',
	NOT_RECEIVED: 'not_received'
};

export const PLANNING_APPLICATION_TYPES = {
	FULL: 'full-appeal',
	OUTLINE: 'outline-planning',
	RESERVED_MATTERS: 'reserved-matters',
	PRIOR_APPROVAL: 'prior-approval',
	PERMISSION_IN_PRINCIPLE: 'permission-in-principle',
	REMOVAL_OR_VARIATION_OF_CONDITIONS: 'removal-or-variation-of-conditions',
	MINOR_COMMERCIAL: 'minor-commercial-development',
	ADVERTISEMENT: 'advertisement',
	HOUSEHOLDER_PLANNING: 'householder-planning'
};

export const APPEAL_PAYLOAD_TYPES = {
	FULL_APPEAL_SUBMISSION: 'S78FullAppealSubmission',
	OUTLINE_PLANNING_APPEAL_SUBMISSION: 'S78OutlinePlanningAppealSubmission',
	RESERVED_MATTERS_APPEAL_SUBMISSION: 'S78ReservedMattersAppealSubmission',
	PRIOR_APPROVAL_APPEAL_SUBMISSION: 'S78PriorApprovalAppealSubmission',
	PERMISSION_IN_PRINCIPLE_APPEAL_SUBMISSION: 'S78PermissionInPrincipleAppealSubmission',
	REMOVAL_OR_VARIATION_OF_CONDITIONS_APPEAL_SUBMISSION:
		'S78RemovalOrVariationOfConditionsAppealSubmission'
};

export const DOCUMENT_TYPES = {
	costsApplication: 'appellantCostsApplication',
	groundASupporting: 'groundASupporting',
	groundBSupporting: 'groundBSupporting',
	groundCSupporting: 'groundCSupporting',
	groundDSupporting: 'groundDSupporting',
	groundESupporting: 'groundESupporting',
	groundFSupporting: 'groundFSupporting',
	groundGSupporting: 'groundGSupporting'
};

export const CTA_TEXT = {
	documents: {
		viewEdit: 'View and edit',
		manageShare: 'Manage and share',
		addComment: 'Add comment'
	},
	caseProgression: {
		progressToProofOfEvidence: 'Progress to proof of evidence and witnesses'
	},
	share: {
		shareCommentsAndStatements: 'Share comments and statements'
	}
};

export const HEADINGS = {
	cya: {
		ipComment: 'Check details and add interested party comment'
	},
	lpaCostDecision: "Do you want to issue the LPA's costs decision?",
	appellantCostDecision: "Do you want to issue the appellant's costs decision?",
	caseHistory: 'Case history',
	interestedPartyComments: 'Interested party comments'
};

export const PROCEDURE_TYPES = {
	hearing: 'Hearing',
	inquiry: 'Inquiry',
	written: 'Written representations',
	writtenPart2: 'Written representations (part 2)'
};

export const REDACTION_STATUSES = {
	redacted: 'redacted',
	noRedactionRequired: 'noRedactionRequired',
	unredacted: 'unredacted'
};

export const BANNER_TYPES = {
	success: 'Success',
	important: 'Important'
};

export const SUCCESS_MESSAGES = {
	filenameUpdated: 'Document filename updated',
	appealStarted: 'Appeal started',
	appealValidated: 'Appeal validated',
	appealValid: 'Appeal valid',
	appealUpdated: 'Appeal updated',
	commmentAccepted: 'Comment accepted',
	commentRejected: 'Comment rejected'
};

export const ERROR_MESSAGES = {
	invalidFileName:
		'File name must only include letters a to z, numbers 0 to 9, spaces and special characters such as hyphens, underscores, and parentheses'
};

export const SAMPLE_FILES = {
	document: 'sample-file.doc',
	document2: 'sample-file-2.doc',
	document3: 'sample-file-3.doc',
	documentWithSpaces: 'sample file.doc',
	documentWithBrackets: 'sample-file(1).doc',
	image: 'sample-img.jpeg',
	pdf: 'test.pdf',
	pdf2: 'test-2.pdf'
};

export const DEFAULT_OVERVIEW_DETAILS = {
	appealType: 'Planning appeal',
	applicationReference: '123',
	allocationLevel: 'No allocation',
	linkedAppeals: 'No linked appeals',
	relatedAppeals: '1000000',
	netGainResidential: 'Not provided'
};

export const PROOF_OF_EVIDENCE_STATUSES = [
	'Awaiting proof of evidence and witness',
	'Received',
	'Completed'
];

export const ELIGIBLE_COSTS = {
	both: 'both costs',
	appellantOnly: 'appellant only',
	lpaOnly: 'lpa only',
	noCosts: 'no costs',
	noCostsNotWithdrawn: 'no costs not withdrawn'
};

export const EMAIL_BODY_TEMPLATES = {
	complete: {
		lpa: 'We have made a decision on this appeal.',
		agent: 'We have made a decision on your appeal.',
		lpaLinked: 'We have made a decision on the following appeals:',
		agentLinked: 'We have made a decision on the following appeals:'
	}
};

export const validFileNameVariants = [
	{
		name: 'newFile',
		type: 'upper and lower case letters'
	},
	{
		name: 'newFile123',
		type: 'letters and numbers'
	},
	{
		name: 'new_File',
		type: 'underscores'
	},
	{
		name: 'new-File',
		type: 'hyphens'
	},
	{
		name: 'new File',
		type: 'spaces'
	},
	{
		name: 'newFile (1)',
		type: 'brackets'
	}
];

export const invalidFileNameVariants = [
	{
		name: 'newFile<',
		type: 'less than'
	},
	{
		name: 'newFile>',
		type: 'greater than'
	},
	{
		name: 'newFile:',
		type: 'colon'
	},
	{
		name: 'newFile"',
		type: 'quotation marks'
	},
	{
		name: 'newFile/',
		type: 'forward slash'
	},
	{
		name: 'newFile\\',
		type: 'back slash'
	},
	{
		name: 'newFile|',
		type: 'pipe'
	},
	{
		name: 'newFile?',
		type: 'question mark'
	},
	{
		name: 'newFile*',
		type: 'asterisk'
	}
];
