import { assertUserHasPermission } from '#app/auth/auth.guards.js';
import allegedBreachDescriptionRouter from '#appeals/appeal-details/appellant-case/alleged-breach-description/alleged-breach-description.router.js';
import appealDecisionDateRouter from '#appeals/appeal-details/appellant-case/appeal-decision-date/appeal-decision-date.router.js';
import applicationDevelopmentPartOrFullRouter from '#appeals/appeal-details/appellant-case/application-development-all-or-part/application-development-all-or-part.router.js';
import contactPlanningInspectorateDateRouter from '#appeals/appeal-details/appellant-case/contact-planning-inspectorate-date/contact-planning-inspectorate-date.router.js';
import enforcementEffectiveDateRouter from '#appeals/appeal-details/appellant-case/enforcement-effective-date/enforcement-effective-date.router.js';
import enforcementIssueDateRouter from '#appeals/appeal-details/appellant-case/enforcement-issue-date/enforcement-issue-date.router.js';
import enforcementReferenceRouter from '#appeals/appeal-details/appellant-case/enforcement-reference/enforcement-reference.router.js';
import groundsForAppealRouter from '#appeals/appeal-details/appellant-case/grounds-for-appeal/grounds-for-appeal.router.js';
import changeProcedureTypeRouter from '#appeals/appeal-details/change-procedure-type/change-procedure-type.router.js';
import { isFeatureActive } from '#common/feature-flags.js';
import { permissionNames } from '#environment/permissions.js';
import { extractAndProcessDocumentDateErrors } from '#lib/validators/date-input.validator.js';
import { FEATURE_FLAG_NAMES } from '@pins/appeals/constants/common.js';
import { asyncHandler } from '@pins/express';
import { Router as createRouter } from 'express';
import {
	clearUncommittedFilesFromSession,
	validateCaseDocumentId,
	validateCaseFolderId
} from '../../appeal-documents/appeal-documents.middleware.js';
import * as documentsValidators from '../../appeal-documents/appeal-documents.validators.js';
import {
	validateAppeal,
	validateAppealExists,
	validateAppealWithInclude
} from '../appeal-details.middleware.js';
import changeLpaRouter from '../change-appeal-details/local-planning-authority/local-planning-authority.router.js';
import * as genericDocsController from '../generic-documents/generic-documents.controller.js';
import { routeByAppealType } from '../generic-documents/generic-documents.controller.js';
import greenBeltRouter from '../green-belt/green-belt.router.js';
import inspectorAccessRouter from '../inspector-access/inspector-access.router.js';
import outcomeInvalidRouter from '../invalid-appeal/invalid-appeal.router.js';
import lpaReferenceRouter from '../lpa-reference/lpa-reference.router.js';
import otherAppealsRouter from '../other-appeals/other-appeals.router.js';
import safetyRisksRouter from '../safety-risks/safety-risks.router.js';
import serviceUserRouter from '../service-user/service-user.router.js';
import siteAddressRouter from './address/address.router.js';
import advertisementDescriptionRouter from './advertisement-description/advertisement-description.router.js';
import advertisementInPositionRouter from './advertisement-in-position/advertisement-in-position.router.js';
import agriculturalHoldingRouter from './agricultural-holding/agricultural-holding.router.js';
import significantChangesRouter from './any-significant-changes/any-significant-changes.router.js';
import * as controller from './appellant-case.controller.js';
import * as validators from './appellant-case.validators.js';
import applicationDecisionDateRouter from './application-decision-date/application-decision-date.router.js';
import applicationDevelopmentTypeRouter from './application-development-type/application-development-type.router.js';
import applicationOutcomeRouter from './application-outcome/application-outcome.router.js';
import applicationSubmissionDateRouter from './application-submission-date/application-submission-date.router.js';
import contactAddressRouter from './contact-address/contact-address.router.js';
import developmentDescriptionRouter from './development-description/development-description.router.js';
import eiaScreeningRouter from './eia-screening/eia-screening.router.js';
import factsForGroundRouter from './facts-for-ground/facts-for-ground.router.js';
import gridReferenceRouter from './grid-reference/grid-reference.router.js';
import highwayLandRouter from './highway-land/highway-land.router.js';
import interestInLandRouter from './interest-in-land/interest-in-land.router.js';
import landownerPermissionRouter from './landowner-permission/landowner-permission.router.js';
import applicationMadeUnderActSectionRouter from './ldc-type/ldc-type.router.js';
import outcomeIncompleteRouter from './outcome-incomplete/outcome-incomplete.router.js';
import outcomeValidRouter from './outcome-valid/outcome-valid.router.js';
import ownersKnownRouter from './owners-known/owners-known.router.js';
import planningObligationRouter from './planning-obligation/planning-obligation.router.js';
import procedurePreferenceRouter from './procedure-preference/procedure-preference.router.js';
import reasonForAppealRouter from './reason-for-appeal/reason-for-appeal.router.js';
import retrospectiveApplicationRouter from './retrospective-application/retrospective-application.router.js';
import siteAreaRouter from './site-area/site-area.router.js';
import siteOwnershipRouter from './site-ownership/site-ownership.router.js';
import siteUseAtTimeOfApplicationRouter from './site-use-at-time-of-application/site-use-at-time-of-application.router.js';
import writtenOrVerbalPermissionRouter from './written-or-verbal-permission/written-or-verbal-permission.router.js';

const router = createRouter({ mergeParams: true });
const changeToPart2Router = createRouter({ mergeParams: true });

changeToPart2Router.use('/incomplete', outcomeIncompleteRouter);
changeToPart2Router
	.route('/check-your-answers')
	.get(asyncHandler(controller.getChangeToPart2CheckAndConfirm))
	.post(asyncHandler(controller.postChangeToPart2CheckAndConfirm));
changeToPart2Router.use(changeProcedureTypeRouter);

router.use(
	'/valid',
	validateAppealWithInclude(['appellantCase', 'appealType']),
	assertUserHasPermission(permissionNames.updateCase),
	outcomeValidRouter
);
router.use(
	'/invalid',
	validateAppeal,
	assertUserHasPermission(permissionNames.updateCase),
	outcomeInvalidRouter
);
router.use(
	'/incomplete',
	validateAppeal,
	assertUserHasPermission(permissionNames.updateCase),
	outcomeIncompleteRouter
);
router.use(
	'/lpa-reference',
	validateAppeal,
	assertUserHasPermission(permissionNames.updateCase),
	lpaReferenceRouter
);
router.use(
	'/inspector-access',
	validateAppeal,
	assertUserHasPermission(permissionNames.updateCase),
	inspectorAccessRouter
);
router.use(
	'/landowner-permission',
	validateAppeal,
	assertUserHasPermission(permissionNames.updateCase),
	landownerPermissionRouter
);
router.use(
	'/safety-risks',
	validateAppeal,
	assertUserHasPermission(permissionNames.updateCase),
	safetyRisksRouter
);
router.use(
	'/service-user',
	validateAppeal,
	assertUserHasPermission(permissionNames.updateCase),
	serviceUserRouter
);
router.use(
	'/site-address',
	validateAppeal,
	assertUserHasPermission(permissionNames.updateCase),
	siteAddressRouter
);
router.use(
	'/grid-reference',
	validateAppeal,
	assertUserHasPermission(permissionNames.updateCase),
	gridReferenceRouter
);
router.use(
	'/advertisement-in-position',
	validateAppeal,
	assertUserHasPermission(permissionNames.updateCase),
	advertisementInPositionRouter
);
router.use(
	'/site-ownership',
	validateAppeal,
	assertUserHasPermission(permissionNames.updateCase),
	siteOwnershipRouter
);
router.use(
	'/owners-known',
	validateAppeal,
	assertUserHasPermission(permissionNames.updateCase),
	ownersKnownRouter
);
router.use(
	'/planning-obligation',
	validateAppeal,
	assertUserHasPermission(permissionNames.updateCase),
	planningObligationRouter
);
router.use(
	'/agricultural-holding',
	validateAppeal,
	assertUserHasPermission(permissionNames.updateCase),
	agriculturalHoldingRouter
);
router.use(
	'/other-appeals',
	validateAppeal,
	assertUserHasPermission(permissionNames.updateCase),
	otherAppealsRouter
);
router.use(
	'/site-area',
	validateAppeal,
	assertUserHasPermission(permissionNames.updateCase),
	siteAreaRouter
);
router.use(
	'/application-date',
	validateAppeal,
	assertUserHasPermission(permissionNames.updateCase),
	applicationSubmissionDateRouter
);
router.use(
	'/application-decision-date',
	validateAppeal,
	assertUserHasPermission(permissionNames.updateCase),
	applicationDecisionDateRouter
);
router.use(
	'/green-belt',
	validateAppeal,
	assertUserHasPermission(permissionNames.updateCase),
	greenBeltRouter
);
router.use(
	'/development-description',
	validateAppeal,
	assertUserHasPermission(permissionNames.updateCase),
	developmentDescriptionRouter
);
router.use(
	'/application-outcome',
	validateAppeal,
	assertUserHasPermission(permissionNames.updateCase),
	applicationOutcomeRouter
);
router.use(
	'/procedure-preference',
	validateAppeal,
	assertUserHasPermission(permissionNames.updateCase),
	procedurePreferenceRouter
);
router.use(
	'/application-development-type',
	validateAppeal,
	assertUserHasPermission(permissionNames.updateCase),
	applicationDevelopmentTypeRouter
);

router.use(
	'/advertisement-description',
	validateAppeal,
	assertUserHasPermission(permissionNames.updateCase),
	advertisementDescriptionRouter
);

router.use(
	'/change-appeal-details/local-planning-authority',
	validateAppeal,
	assertUserHasPermission(permissionNames.updateCase),
	changeLpaRouter
);

router.use(
	'/change-appeal-procedure-type/change-selected-procedure-type',
	validateAppeal,
	assertUserHasPermission(permissionNames.updateCase),
	changeProcedureTypeRouter
);

router.use(
	'/highway-land',
	validateAppeal,
	assertUserHasPermission(permissionNames.updateCase),
	highwayLandRouter
);

router.use(
	'/enforcement-issue-date',
	validateAppealWithInclude(['appellantCase']),
	assertUserHasPermission(permissionNames.updateCase),
	enforcementIssueDateRouter
);
router.use(
	'/enforcement-effective-date',
	validateAppealWithInclude(['appellantCase']),
	assertUserHasPermission(permissionNames.updateCase),
	enforcementEffectiveDateRouter
);
router.use(
	'/contact-planning-inspectorate-date',
	validateAppealWithInclude(['appellantCase']),
	assertUserHasPermission(permissionNames.updateCase),
	contactPlanningInspectorateDateRouter
);

router.use(
	'/enforcement-reference',
	validateAppealWithInclude(['appellantCase']),
	assertUserHasPermission(permissionNames.updateCase),
	enforcementReferenceRouter
);

router.use(
	'/alleged-breach-description',
	validateAppealWithInclude(['appellantCase']),
	assertUserHasPermission(permissionNames.updateCase),
	allegedBreachDescriptionRouter
);

router.use(
	'/grounds-for-appeal',
	validateAppealWithInclude(['appellantCase', 'appealGrounds', 'appealType']),
	assertUserHasPermission(permissionNames.updateCase),
	groundsForAppealRouter
);

router.use(
	'/facts-for-ground',
	validateAppealWithInclude(['appellantCase', 'appealGrounds', 'appealType']),
	assertUserHasPermission(permissionNames.updateCase),
	factsForGroundRouter
);

router.use(
	'/interest-in-land',
	validateAppealWithInclude(['appellantCase']),
	assertUserHasPermission(permissionNames.updateCase),
	interestInLandRouter
);

router.use(
	'/retrospective-application',
	validateAppealWithInclude(['appellantCase']),
	assertUserHasPermission(permissionNames.updateCase),
	retrospectiveApplicationRouter
);

router.use(
	'/written-or-verbal-permission',
	validateAppealWithInclude(['appellantCase']),
	assertUserHasPermission(permissionNames.updateCase),
	writtenOrVerbalPermissionRouter
);

router.use(
	'/application-development-all-or-part',
	validateAppealWithInclude(['appellantCase']),
	applicationDevelopmentPartOrFullRouter
);

router.use(
	'/appeal-decision-date',
	validateAppealWithInclude(['appellantCase']),
	appealDecisionDateRouter
);

router.use(
	'/site-use-at-time-of-application',
	validateAppealWithInclude(['appellantCase']),
	siteUseAtTimeOfApplicationRouter
);

router.use(
	'/application-made-under-act-section',
	validateAppealWithInclude(['appellantCase']),
	applicationMadeUnderActSectionRouter
);

router.use(
	'/any-significant-changes',
	validateAppealWithInclude(['appellantCase']),
	significantChangesRouter
);

router.use(
	'/reason-for-appeal',
	validateAppealWithInclude(['appellantCase']),
	reasonForAppealRouter
);

router.use(
	'/eia-screening',
	(req, res, next) => {
		if (isFeatureActive(FEATURE_FLAG_NAMES.EXPEDITED_APPEALS)) {
			return next();
		}
		return res.status(404).render('app/404.njk');
	},
	validateAppealWithInclude(['appellantCase']),
	assertUserHasPermission(permissionNames.updateCase),
	eiaScreeningRouter
);

router
	.route('/')
	.get(
		validateAppealExists,
		clearUncommittedFilesFromSession,
		asyncHandler(controller.getAppellantCase)
	)
	.post(
		validateAppeal,
		assertUserHasPermission(permissionNames.updateCase),
		validators.validateReviewOutcome,
		asyncHandler(controller.postAppellantCase)
	);

router
	.route('/check-your-answers')
	.get(
		validateAppeal,
		assertUserHasPermission(permissionNames.updateCase),
		asyncHandler(controller.getCheckAndConfirm)
	)
	.post(
		validateAppeal,
		assertUserHasPermission(permissionNames.updateCase),
		asyncHandler(controller.postCheckAndConfirm)
	);

router
	.route('/add-documents/:folderId')
	.get(
		validateAppealWithInclude(['appealType', 'appellantCase']),
		assertUserHasPermission(permissionNames.updateCase),
		validateCaseFolderId,
		asyncHandler(
			routeByAppealType(genericDocsController.getAddDocuments, controller.getAddDocuments)
		)
	)
	.post(
		validateAppealExists,
		validateCaseFolderId,
		asyncHandler(
			routeByAppealType(genericDocsController.postAddDocuments, controller.postAddDocuments)
		)
	);

router
	.route('/add-documents/:folderId/check-your-answers')
	.get(
		validateAppealExists,
		validateCaseFolderId,
		asyncHandler(
			routeByAppealType(
				genericDocsController.getAddDocumentsCheckAndConfirm,
				controller.getAddDocumentsCheckAndConfirm
			)
		)
	)
	.post(
		validateAppealWithInclude(['appellantCase']),
		validateCaseFolderId,
		asyncHandler(
			routeByAppealType(
				genericDocsController.postAddDocumentsCheckAndConfirm,
				controller.postAddDocumentsCheckAndConfirm
			)
		)
	);

router
	.route('/add-documents/:folderId/:documentId')
	.get(
		validateAppealWithInclude(['appealType', 'appellantCase']),
		assertUserHasPermission(permissionNames.updateCase),
		validateCaseFolderId,
		validateCaseDocumentId,
		asyncHandler(
			routeByAppealType(
				genericDocsController.getAddDocumentVersion,
				controller.getAddDocumentVersion
			)
		)
	)
	.post(
		validateAppealExists,
		validateCaseFolderId,
		asyncHandler(
			routeByAppealType(
				genericDocsController.postAddDocumentVersion,
				controller.postAddDocumentVersion
			)
		)
	);

router
	.route('/add-documents/:folderId/:documentId/check-your-answers')
	.get(
		validateAppealExists,
		validateCaseFolderId,
		asyncHandler(
			routeByAppealType(
				genericDocsController.getAddDocumentsCheckAndConfirm,
				controller.getAddDocumentsCheckAndConfirm
			)
		)
	)
	.post(
		validateAppealExists,
		validateCaseFolderId,
		asyncHandler(
			routeByAppealType(
				genericDocsController.postAddDocumentVersionCheckAndConfirm,
				controller.postAddDocumentVersionCheckAndConfirm
			)
		)
	);

router
	.route('/add-document-details/:folderId')
	.get(
		validateAppealWithInclude(['appealType', 'appellantCase']),
		assertUserHasPermission(permissionNames.updateCase),
		validateCaseFolderId,
		asyncHandler(
			routeByAppealType(
				genericDocsController.getAddDocumentDetails,
				controller.getAddDocumentDetails
			)
		)
	)
	.post(
		validateAppealWithInclude(['appealType']),
		assertUserHasPermission(permissionNames.updateCase),
		validateCaseFolderId,
		documentsValidators.validateDocumentDetailsBodyFormat,
		documentsValidators.validateDocumentDetailsReceivedDatesFields,
		documentsValidators.validateDocumentDetailsReceivedDateValid,
		documentsValidators.validateDocumentDetailsReceivedDateIsNotFutureDate,
		documentsValidators.validateDocumentDetailsRedactionStatuses,
		extractAndProcessDocumentDateErrors(),
		asyncHandler(
			routeByAppealType(
				genericDocsController.postAddDocumentDetails,
				controller.postAddDocumentDetails
			)
		)
	);

router
	.route('/add-document-details/:folderId/:documentId')
	.get(
		validateAppealWithInclude(['appealType', 'appellantCase']),
		assertUserHasPermission(permissionNames.updateCase),
		validateCaseFolderId,
		asyncHandler(
			routeByAppealType(
				genericDocsController.getAddDocumentVersionDetails,
				controller.getAddDocumentVersionDetails
			)
		)
	)
	.post(
		validateAppealWithInclude(['appealType']),
		assertUserHasPermission(permissionNames.updateCase),
		validateCaseFolderId,
		documentsValidators.validateDocumentDetailsBodyFormat,
		documentsValidators.validateDocumentDetailsReceivedDatesFields,
		documentsValidators.validateDocumentDetailsReceivedDateValid,
		documentsValidators.validateDocumentDetailsReceivedDateIsNotFutureDate,
		documentsValidators.validateDocumentDetailsRedactionStatuses,
		extractAndProcessDocumentDateErrors(),
		asyncHandler(
			routeByAppealType(
				genericDocsController.postDocumentVersionDetails,
				controller.postDocumentVersionDetails
			)
		)
	);

router
	.route(['/manage-documents/:folderId', '/manage-documents/:folderId/'])
	.get(
		validateAppealWithInclude(['appealType']),
		assertUserHasPermission(permissionNames.viewCaseDetails),
		validateCaseFolderId,
		asyncHandler(
			routeByAppealType(genericDocsController.getManageFolder, controller.getManageFolder)
		)
	);

router
	.route('/manage-documents/:folderId/:documentId')
	.get(
		validateAppealWithInclude(['appealType']),
		assertUserHasPermission(permissionNames.updateCase),
		validateCaseFolderId,
		validateCaseDocumentId,
		asyncHandler(
			routeByAppealType(genericDocsController.getManageDocument, controller.getManageDocument)
		)
	);

router
	.route('/change-document-name/:folderId/:documentId')
	.get(
		validateAppealExists,
		assertUserHasPermission(permissionNames.updateCase),
		validateCaseFolderId,
		asyncHandler(
			routeByAppealType(
				genericDocsController.getChangeDocumentFileNameDetails,
				controller.getChangeDocumentFileNameDetails
			)
		)
	)
	.post(
		validateAppealExists,
		assertUserHasPermission(permissionNames.updateCase),
		validateCaseFolderId,
		documentsValidators.validateDocumentNameBodyFormat,
		documentsValidators.validateDocumentName,
		asyncHandler(
			routeByAppealType(
				genericDocsController.postChangeDocumentFileNameDetails,
				controller.postChangeDocumentFileNameDetails
			)
		)
	);

router
	.route('/change-document-details/:folderId/:documentId')
	.get(
		validateAppealExists,
		assertUserHasPermission(permissionNames.updateCase),
		validateCaseFolderId,
		asyncHandler(
			routeByAppealType(
				genericDocsController.getChangeDocumentVersionDetails,
				controller.getChangeDocumentVersionDetails
			)
		)
	)
	.post(
		validateAppealExists,
		assertUserHasPermission(permissionNames.updateCase),
		validateCaseFolderId,
		documentsValidators.validateDocumentDetailsBodyFormat,
		documentsValidators.validateDocumentDetailsReceivedDatesFields,
		documentsValidators.validateDocumentDetailsReceivedDateValid,
		documentsValidators.validateDocumentDetailsReceivedDateIsNotFutureDate,
		documentsValidators.validateDocumentDetailsRedactionStatuses,
		extractAndProcessDocumentDateErrors(),
		asyncHandler(
			routeByAppealType(
				genericDocsController.postChangeDocumentVersionDetails,
				controller.postChangeDocumentVersionDetails
			)
		)
	);

router
	.route('/manage-documents/:folderId/:documentId/:versionId/delete')
	.get(
		validateAppealWithInclude(['appealType']),
		assertUserHasPermission(permissionNames.updateCase),
		validateCaseFolderId,
		validateCaseDocumentId,
		asyncHandler(
			routeByAppealType(genericDocsController.getDeleteDocument, controller.getDeleteDocument)
		)
	)
	.post(
		validateAppealWithInclude(['appealType']),
		assertUserHasPermission(permissionNames.updateCase),
		validateCaseFolderId,
		validateCaseDocumentId,
		documentsValidators.validateDocumentDeleteAnswer,
		asyncHandler(
			routeByAppealType(
				genericDocsController.postDeleteDocumentPage,
				controller.postDeleteDocumentPage
			)
		)
	);

router.use(
	'/contact-address',
	assertUserHasPermission(permissionNames.updateCase),
	contactAddressRouter
);

router.use(
	'/change-to-part-2',
	(req, res, next) => {
		if (isFeatureActive(FEATURE_FLAG_NAMES.CHANGE_OF_PROCEDURE_PART2)) {
			return next();
		}
		return res.status(404).render('app/404.njk');
	},
	validateAppealWithInclude(['appealType', 'appellantCase']),
	assertUserHasPermission(permissionNames.updateCase),
	changeToPart2Router
);

export default router;
