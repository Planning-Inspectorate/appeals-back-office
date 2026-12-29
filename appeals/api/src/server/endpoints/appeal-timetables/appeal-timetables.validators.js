import validateDateParameter from '#common/validators/date-parameter.js';
import validateIdParameter from '#common/validators/id-parameter.js';
import { validationErrorHandler } from '#middleware/error-handler.js';
import stringTokenReplacement from '#utils/string-token-replacement.js';
import {
	ERROR_MUST_BE_CORRECT_UTC_DATE_FORMAT,
	ERROR_MUST_NOT_HAVE_TIMETABLE_DATE
} from '@pins/appeals/constants/support.js';
import {
	isExpeditedAppealType,
	isGenericAppealType
} from '@pins/appeals/utils/appeal-type-checks.js';
import { composeMiddleware } from '@pins/express';

/** @typedef {import('@pins/appeals.api').Schema.Appeal} Appeal */

/**
 * @param {{ appeal?: Appeal }} req
 * @returns {boolean}
 */
const isNotGenericAppealType = (req) => !isGenericAppealType(req.appeal?.appealType?.key);

/**
 * @param {string} value
 * @param {{ req: { appeal: Appeal}}} param1
 * @returns {Error | boolean}
 */
const validateFPATimetableDate = (value, { req }) => {
	const appealTypeKey = req.appeal?.appealType?.key || '';

	if (isExpeditedAppealType(appealTypeKey)) {
		throw new Error(stringTokenReplacement(ERROR_MUST_NOT_HAVE_TIMETABLE_DATE, [appealTypeKey]));
	}
	return true;
};

/** @type {import('express').RequestHandler} */
const rejectNullStatementOfCommonGroundForNonInquiry = (req, res, next) => {
	if (
		req.body?.statementOfCommonGroundDueDate === null &&
		req.appeal?.procedureType?.key !== 'inquiry'
	) {
		return res.status(400).send({
			errors: { statementOfCommonGroundDueDate: ERROR_MUST_BE_CORRECT_UTC_DATE_FORMAT }
		});
	}
	return next();
};

const createAppealTimetableValidator = composeMiddleware(
	validateIdParameter('appealId'),
	validationErrorHandler
);

const patchAppealTimetableValidator = composeMiddleware(
	validateIdParameter('appealId'),
	validateIdParameter('appealTimetableId'),
	validateDateParameter({
		parameterName: 'ipCommentsDueDate',
		mustBeFutureDate: isNotGenericAppealType,
		mustBeBusinessDay: true,
		customFn: validateFPATimetableDate
	}),
	validateDateParameter({
		parameterName: 'lpaStatementDueDate',
		mustBeFutureDate: isNotGenericAppealType,
		mustBeBusinessDay: true,
		customFn: validateFPATimetableDate
	}),
	validateDateParameter({
		parameterName: 'finalCommentsDueDate',
		mustBeFutureDate: isNotGenericAppealType,
		mustBeBusinessDay: true,
		customFn: validateFPATimetableDate
	}),
	validateDateParameter({
		parameterName: 'issueDeterminationDate',
		mustBeFutureDate: isNotGenericAppealType,
		mustBeBusinessDay: true
	}),
	validateDateParameter({
		parameterName: 'lpaQuestionnaireDueDate',
		mustBeFutureDate: isNotGenericAppealType,
		mustBeBusinessDay: true
	}),
	rejectNullStatementOfCommonGroundForNonInquiry,
	validateDateParameter({
		parameterName: 'statementOfCommonGroundDueDate',
		mustBeFutureDate: isNotGenericAppealType,
		mustBeBusinessDay: true,
		allowNull: true
	}),
	validateDateParameter({
		parameterName: 'planningObligationDueDate',
		mustBeFutureDate: isNotGenericAppealType,
		mustBeBusinessDay: true
	}),
	validationErrorHandler
);

export { createAppealTimetableValidator, patchAppealTimetableValidator };
