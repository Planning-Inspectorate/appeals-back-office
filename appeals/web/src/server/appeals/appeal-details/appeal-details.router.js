import { assertUserHasPermission } from '#app/auth/auth.guards.js';
import { validateCaseNoteTextArea } from '#appeals/appeal-details/appeals-details.validator.js';
import { postCaseNote } from '#appeals/appeal-details/case-notes/case-notes.controller.js';
import changeAppealProcedureTypeRouter from '#appeals/appeal-details/change-procedure-type/change-procedure-type.router.js';
import representationsRouter from '#appeals/appeal-details/representations/representations.router.js';
import { isFeatureActive } from '#common/feature-flags.js';
import { permissionNames } from '#environment/permissions.js';
import { clearSessionData } from '#lib/middleware/clear-session-data.js';
import { saveBackUrl } from '#lib/middleware/save-back-url.js';
import { FEATURE_FLAG_NAMES } from '@pins/appeals/constants/common.js';
import { asyncHandler } from '@pins/express';
import { Router as createRouter } from 'express';
import allocationDetailsRouter from './allocation-details/allocation-details.router.js';
import * as controller from './appeal-details.controller.js';
import {
	validateAppeal,
	validateAppealForAppealDetailsPage,
	validateAppealWithInclude
} from './appeal-details.middleware.js';
import appealSubmittedDateRouter from './appeal-submitted-date/appeal-submitted-date.router.js';
import siteAddressRouter from './appellant-case/address/address.router.js';
import appellantCaseRouter from './appellant-case/appellant-case.router.js';
import assignUserRouter from './assign-user/assign-user.router.js';
import { auditRouter } from './audit/audit.router.js';
import cancelAppealRouter from './cancel/cancel.router.js';
import changeAppealDetailsRouter from './change-appeal-details/change-appeal-details.router.js';
import appealTypeChangeRouter from './change-appeal-type/change-appeal-type.router.js';
import changeStatusRouter from './change-status/change-status.router.js';
import costsRouter from './costs/costs.router.js';
import environmentalAppealTypeRouter from './environmental-appeal-type/environmental-appeal-type.router.js';
import environmentalAssessmentRouter from './environmental-assessment/environmental-assessment.router.js';
import environmentalPermittingTypeRouter from './environmental-permitting-type/environmental-permitting-type.router.js';
import hearingDocumentsRouter from './hearing-documents/hearing-documents.router.js';
import hearingRouter from './hearing/hearing.router.js';
import inquiryEventDocumentsRouter from './inquiry/event-documents/inquiry-event-documents.router.js';
import inquiryRouter from './inquiry/inquiry.router.js';
import inspectorAccessRouter from './inspector-access/inspector-access.router.js';
import internalCorrespondenceRouter from './internal-correspondence/internal-correspondence.router.js';
import invalidAppealRouter from './invalid-appeal/invalid-appeal.router.js';
import issueDecisionRouter from './issue-decision/issue-decision.router.js';
import linkedAppealsRouter from './linked-appeals/linked-appeals.router.js';
import lpaQuestionnaireRouter from './lpa-questionnaire/lpa-questionnaire.router.js';
import lpaReferenceRouter from './lpa-reference/lpa-reference.router.js';
import neighbouringSitesRouter from './neighbouring-sites/neighbouring-sites.router.js';
import netResidenceRouter from './net-residence/net-residence.router.js';
import otherAppealsRouter from './other-appeals/other-appeals.router.js';
import finalCommentsRouter from './representations/final-comments/final-comments.router.js';
import interestedPartyCommentsRouter from './representations/interested-party-comments/interested-party-comments.router.js';
import proofOfEvidenceRouter from './representations/proof-of-evidence/proof-of-evidence.router.js';
import rule6PartiesRouter from './rule-6-parties/rule-6-parties.router.js';
import safetyRisksRouter from './safety-risks/safety-risks.router.js';
import serviceUserRouter from './service-user/service-user.router.js';
import siteVisitRouter from './site-visit/site-visit.router.js';
import startDateRouter from './start-case/start-case.router.js';
import supportingDocumentsRouter from './supporting-documents/supporting-documents.router.js';
import timetableRouter from './timetable/timetable.router.js';
import updateCaseTeamRouter from './update-case-team/update-case-team.router.js';
import updateDecisionLetterRouter from './update-decision-letter/update-decision-letter.router.js';
import withdrawalRouter from './withdrawal/withdrawal.router.js';

const router = createRouter();

router
	.route('/:appealId')
	.get(
		saveBackUrl('appeals-detail'),
		validateAppealForAppealDetailsPage,
		clearSessionData,
		assertUserHasPermission(
			permissionNames.viewCaseDetails,
			permissionNames.viewAssignedCaseDetails
		),
		asyncHandler(controller.viewAppealDetails)
	)
	.post(validateAppealForAppealDetailsPage, validateCaseNoteTextArea, asyncHandler(postCaseNote));

router.use(
	'/:appealId/start-case',
	validateAppeal,
	assertUserHasPermission(permissionNames.updateCase),
	startDateRouter
);
router.use('/:appealId/lpa-questionnaire', lpaQuestionnaireRouter);
router.use('/:appealId/allocation-details', allocationDetailsRouter);
router.use('/:appealId/timetable', timetableRouter);
router.use('/:appealId/appellant-case', appellantCaseRouter);
router.use('/:appealId/interested-party-comments', interestedPartyCommentsRouter);
router.use('/:appealId/final-comments', finalCommentsRouter);
router.use('/:appealId/proof-of-evidence', proofOfEvidenceRouter);
router.use(
	'/:appealId/site-visit',
	validateAppeal,
	assertUserHasPermission(permissionNames.viewCaseDetails),
	siteVisitRouter
);
router.use(
	'/:appealId/issue-decision',
	validateAppeal,
	assertUserHasPermission(permissionNames.viewCaseList),
	issueDecisionRouter
);
router.use(
	'/:appealId/change-appeal-type',
	validateAppealWithInclude(['appealType', 'appealStatus', 'appellantCase']),
	assertUserHasPermission(permissionNames.updateCase),
	appealTypeChangeRouter
);
router.use(
	'/:appealId/linked-appeals',
	validateAppeal,
	assertUserHasPermission(permissionNames.updateCase),
	linkedAppealsRouter
);
router.use(
	'/:appealId/other-appeals',
	validateAppeal,
	assertUserHasPermission(permissionNames.updateCase),
	otherAppealsRouter
);
router.use('/:appealId/audit', validateAppeal, auditRouter);

router.use(
	'/:appealId/neighbouring-sites',
	validateAppealWithInclude(['neighbouringSites']),
	assertUserHasPermission(permissionNames.updateCase),
	neighbouringSitesRouter
);
router.use(
	'/:appealId/costs',
	validateAppealWithInclude(['appellantCase', 'address', 'appealType']),
	assertUserHasPermission(permissionNames.viewCaseDetails, permissionNames.viewAssignedCaseDetails),
	costsRouter
);

if (isFeatureActive(FEATURE_FLAG_NAMES.SHARING_SUPPORTING_DOCUMENTS)) {
	router.use(
		'/:appealId/supporting-documents',
		validateAppealWithInclude(['appellantCase']),
		assertUserHasPermission(
			permissionNames.viewCaseDetails,
			permissionNames.viewAssignedCaseDetails
		),
		supportingDocumentsRouter
	);
}
if (isFeatureActive(FEATURE_FLAG_NAMES.SHARING_INQUIRY_EVENT_DOCUMENTS)) {
	router.use(
		'/:appealId/inquiry-event-documents',
		validateAppealWithInclude(['appellantCase']),
		assertUserHasPermission(
			permissionNames.viewCaseDetails,
			permissionNames.viewAssignedCaseDetails
		),
		inquiryEventDocumentsRouter
	);
}
if (isFeatureActive(FEATURE_FLAG_NAMES.SHARING_HEARING_DOCUMENTS)) {
	router.use(
		'/:appealId/hearing-documents',
		validateAppealWithInclude(['appellantCase']),
		assertUserHasPermission(
			permissionNames.viewCaseDetails,
			permissionNames.viewAssignedCaseDetails
		),
		hearingDocumentsRouter
	);
}

router.use(
	'/:appealId/appeal-submitted-date',
	validateAppeal,
	assertUserHasPermission(permissionNames.updateCase),
	appealSubmittedDateRouter
);

router.use(
	'/:appealId/environmental-appeal-type',
	validateAppeal,
	assertUserHasPermission(permissionNames.updateCase),
	environmentalAppealTypeRouter
);

router.use(
	'/:appealId/environmental-permitting-type',
	validateAppeal,
	assertUserHasPermission(permissionNames.updateCase),
	environmentalPermittingTypeRouter
);

router.use(
	'/:appealId/environmental-assessment',
	validateAppeal,
	assertUserHasPermission(permissionNames.viewCaseDetails, permissionNames.viewAssignedCaseDetails),
	environmentalAssessmentRouter
);

router.use(
	'/:appealId/service-user',
	validateAppeal,
	assertUserHasPermission(permissionNames.updateCase),
	serviceUserRouter
);
router.use(
	'/:appealId/lpa-reference',
	validateAppeal,
	assertUserHasPermission(permissionNames.updateCase),
	lpaReferenceRouter
);
router.use(
	'/:appealId/inspector-access',
	validateAppeal,
	assertUserHasPermission(permissionNames.updateCase),
	inspectorAccessRouter
);
router.use(
	'/:appealId/safety-risks',
	validateAppeal,
	assertUserHasPermission(permissionNames.updateCase),
	safetyRisksRouter
);
router.use(
	'/:appealId/internal-correspondence',
	assertUserHasPermission(permissionNames.viewCaseList),
	internalCorrespondenceRouter
);
router.use(
	'/:appealId/withdrawal',
	validateAppeal,
	assertUserHasPermission(permissionNames.updateCase),
	withdrawalRouter
);

router.use(
	'/:appealId/change-appeal-details',
	validateAppeal,
	assertUserHasPermission(permissionNames.updateCase),
	changeAppealDetailsRouter
);

router.use(
	'/:appealId/change-status',
	validateAppeal,
	assertUserHasPermission(permissionNames.updateCase),
	changeStatusRouter
);

router.use(
	'/:appealId/hearing',
	validateAppeal,
	assertUserHasPermission(permissionNames.updateCase),
	hearingRouter
);

router.use(
	'/:appealId/inquiry',
	validateAppeal,
	assertUserHasPermission(permissionNames.updateCase),
	inquiryRouter
);

router.use(
	'/:appealId/site-address',
	validateAppeal,
	assertUserHasPermission(permissionNames.updateCase),
	siteAddressRouter
);

router.use(
	'/:appealId/update-decision-letter',
	validateAppeal,
	assertUserHasPermission(permissionNames.updateCase),
	updateDecisionLetterRouter
);

router.use(
	'/:appealId/assign-case-officer',
	validateAppeal,
	assertUserHasPermission(permissionNames.updateCase),
	assignUserRouter
);

router.use(
	'/:appealId/assign-inspector',
	validateAppeal,
	assertUserHasPermission(permissionNames.updateCase),
	assignUserRouter
);
router.use(
	'/:appealId/residential-units',
	validateAppeal,
	assertUserHasPermission(permissionNames.updateCase),
	netResidenceRouter
);
router.use(
	'/:appealId/cancel',
	validateAppeal,
	assertUserHasPermission(permissionNames.updateCase),
	cancelAppealRouter
);
router.use(
	'/:appealId/invalid',
	validateAppeal,
	assertUserHasPermission(permissionNames.updateCase),
	invalidAppealRouter
);
router.use(
	'/:appealId/change-appeal-procedure-type',
	validateAppeal,
	assertUserHasPermission(permissionNames.updateCase),
	changeAppealProcedureTypeRouter
);
router.use(
	'/:appealId/case-team',
	validateAppeal,
	assertUserHasPermission(permissionNames.updateCase),
	updateCaseTeamRouter
);

router.use(
	'/:appealId/rule-6-parties',
	validateAppealWithInclude(['appealRule6Parties', 'appealType']),
	assertUserHasPermission(permissionNames.updateCase),
	rule6PartiesRouter
);
router.use('/:appealId', validateAppeal, representationsRouter);

export default router;
