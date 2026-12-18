import { validateInquiryDateTime } from '#appeals/appeal-details/inquiry/setup/set-up-inquiry-validators.js';
import { saveBodyToSession } from '#lib/middleware/save-body-to-session.js';
import { extractAndProcessDateErrors } from '#lib/validators/date-input.validator.js';
import { asyncHandler } from '@pins/express';
import { Router as createRouter } from 'express';
import * as controller from './inquiry.controller.js';
// import * as validators from './inquiry.validators.js';

const router = createRouter({ mergeParams: true });

// NOTE - this page will be used when the inquiry date becomes optional
// router
// 	.route('/')
// 	.get(asyncHandler(controller.getInquiryDateKnown))
// 	.post(
// 		validators.validateDateKnown,
// 		saveBodyToSession('startCaseAppealProcedure', { scopeToAppeal: true }),
// 		asyncHandler(controller.postInquiryDateKnown)
// 	);

router
	.route('/date')
	.get(asyncHandler(controller.getInquiryDate))
	.post(
		validateInquiryDateTime,
		extractAndProcessDateErrors({
			fieldNamePrefix: 'inquiry-date'
		}),
		saveBodyToSession('startCaseAppealProcedure', { scopeToAppeal: true }),
		asyncHandler(controller.postInquiryDate)
	);

router
	.route('/estimation')
	.get(asyncHandler(controller.getInquiryEstimation))
	.post(
		// validators.validateEstimationYesNo,
		// validators.validateEstimationDays,
		saveBodyToSession('startCaseAppealProcedure', { scopeToAppeal: true }),
		asyncHandler(controller.postInquiryEstimation)
	);

router
	.route('/address')
	.get(asyncHandler(controller.getInquiryEstimation))
	.post(
		// validators.validateEstimationYesNo,
		// validators.validateEstimationDays,
		saveBodyToSession('startCaseAppealProcedure', { scopeToAppeal: true }),
		asyncHandler(controller.postInquiryEstimation)
	);

router
	.route('/address-details')
	.get(asyncHandler(controller.getInquiryEstimation))
	.post(
		// validators.validateEstimationYesNo,
		// validators.validateEstimationDays,
		saveBodyToSession('startCaseAppealProcedure', { scopeToAppeal: true }),
		asyncHandler(controller.postInquiryEstimation)
	);

router
	.route('/timetable-due-dates')
	.get(asyncHandler(controller.getInquiryEstimation))
	.post(
		// validators.validateEstimationYesNo,
		// validators.validateEstimationDays,
		saveBodyToSession('startCaseAppealProcedure', { scopeToAppeal: true }),
		asyncHandler(controller.postInquiryEstimation)
	);

router
	.route('/confirm')
	.get(asyncHandler(controller.getInquiryConfirm))
	.post(asyncHandler(controller.postInquiryConfirm));

export default router;
