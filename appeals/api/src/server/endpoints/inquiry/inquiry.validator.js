import validateDateParameter from '#common/validators/date-parameter.js';
import validateIdParameter from '#common/validators/id-parameter.js';
import validateRegex from '#common/validators/regex-parameter.js';
import {
	validateRequiredStringParameter,
	validateStringParameter,
	validateStringParameterAllowingEmpty
} from '#common/validators/string-parameter.js';
import { validationErrorHandler } from '#middleware/error-handler.js';
import { dateIsAfterDate } from '#utils/date-comparison.js';
import {
	ERROR_INVALID_POSTCODE,
	ERROR_MUST_BE_IN_FUTURE,
	ERROR_MUST_BE_NUMBER,
	LENGTH_250,
	LENGTH_8,
	UK_POSTCODE_REGEX
} from '@pins/appeals/constants/support.js';
import { isGenericAppealType } from '@pins/appeals/utils/appeal-type-checks.js';
import { composeMiddleware } from '@pins/express';
import { body, check } from 'express-validator';

/**
 * @param {any} value
 * @param {{ req: any }} meta
 * @returns {boolean}
 */
const shouldValidateStartCaseDueDate = (value, { req }) => {
	const isGeneric = isGenericAppealType(req.appeal?.appealType?.type);
	if (isGeneric) {
		return Boolean(value);
	}
	return Boolean(req.body.isStartCase);
};

export const postInquiryParamsValidator = composeMiddleware(
	validateIdParameter('appealId'),
	validationErrorHandler
);

export const getInquiryValidator = composeMiddleware(
	validateIdParameter('appealId'),
	validateIdParameter('inquiryId'),
	validationErrorHandler
);

export const postInquiryValidator = composeMiddleware(
	validateIdParameter('appealId'),
	validateDateParameter({ parameterName: 'inquiryStartTime', isRequired: true }),
	validateDateParameter({ parameterName: 'inquiryEndTime' }),
	body('startDate')
		.if((_, { req }) => req.body.isStartCase)
		.isISO8601()
		.withMessage('startDate must be a valid date'),
	body('lpaQuestionnaireDueDate')
		.if(shouldValidateStartCaseDueDate)
		.isISO8601()
		.withMessage('lpaQuestionnaireDueDate must be a valid date'),
	body('statementDueDate')
		.if(shouldValidateStartCaseDueDate)
		.isISO8601()
		.withMessage('statementDueDate must be a valid date'),
	body('ipCommentsDueDate')
		.if(shouldValidateStartCaseDueDate)
		.isISO8601()
		.withMessage('ipCommentsDueDate must be a valid date'),
	body('statementOfCommonGroundDueDate')
		.optional({ checkFalsy: true })
		.if(shouldValidateStartCaseDueDate)
		.isISO8601()
		.withMessage('statementOfCommonGroundDueDate must be a valid date'),
	body('proofOfEvidenceAndWitnessesDueDate')
		.if(shouldValidateStartCaseDueDate)
		.isISO8601()
		.withMessage('proofOfEvidenceAndWitnessesDueDate must be a valid date'),
	body('caseManagementConferenceDueDate')
		.optional({ checkFalsy: true })
		.if(shouldValidateStartCaseDueDate)
		.isISO8601()
		.withMessage('caseManagementConferenceDueDate must be a valid date'),
	body('finalCommentsDueDate')
		.optional({ checkFalsy: true })
		.custom(() =>
			validateDateParameter({
				parameterName: 'finalCommentsDueDate',
				isRequired: false
			})
		)
		.withMessage('finalCommentsDueDate must be a valid date'),
	body('planningObligationDueDate')
		.optional({ checkFalsy: true })
		.custom(() =>
			validateDateParameter({
				parameterName: 'planningObligationDueDate',
				isRequired: false
			})
		)
		.withMessage('planningObligationDueDate must be a valid date'),
	body('address').optional(),
	body('estimatedDays').optional().isNumeric().withMessage(ERROR_MUST_BE_NUMBER),
	validateRequiredStringParameter('address.addressLine1', LENGTH_250, 'address'),
	validateStringParameterAllowingEmpty('address.addressLine2', LENGTH_250),
	validateRequiredStringParameter('address.town', LENGTH_250, 'address'),
	validateStringParameter('address.country', LENGTH_250),
	validateStringParameterAllowingEmpty('address.county', LENGTH_250),
	validateRequiredStringParameter('address.postcode', LENGTH_8, 'address'),
	validateRegex('address.postcode', UK_POSTCODE_REGEX, 'address').withMessage(
		ERROR_INVALID_POSTCODE
	),
	validationErrorHandler
);

export const patchInquiryValidator = composeMiddleware(
	validateIdParameter('appealId'),
	validateIdParameter('inquiryId'),
	validateDateParameter({ parameterName: 'inquiryStartTime', isRequired: true }),
	body('address').optional(),
	body('addressId').optional(),
	body('estimatedDays').optional(),
	validateRequiredStringParameter('address.addressLine1', LENGTH_250, 'address'),
	validateStringParameterAllowingEmpty('address.addressLine2', LENGTH_250),
	validateRequiredStringParameter('address.town', LENGTH_250, 'address'),
	validateStringParameter('address.country', LENGTH_250),
	validateStringParameterAllowingEmpty('address.county', LENGTH_250),
	validateRequiredStringParameter('address.postcode', LENGTH_8, 'address'),
	validateRegex('address.postcode', UK_POSTCODE_REGEX, 'address').withMessage(
		ERROR_INVALID_POSTCODE
	),
	validationErrorHandler
);

export const deleteInquiryParamsValidator = composeMiddleware(
	validateIdParameter('appealId'),
	validateIdParameter('inquiryId'),
	validationErrorHandler
);

export const deleteInquiryDateValidator = composeMiddleware(
	check('inquiryStartTime').custom(async (_value, { req }) => {
		const { inquiryStartTime } = req.appeal.inquiry;
		if (!dateIsAfterDate(inquiryStartTime, new Date())) {
			throw new Error(ERROR_MUST_BE_IN_FUTURE);
		}
	}),
	validationErrorHandler
);
