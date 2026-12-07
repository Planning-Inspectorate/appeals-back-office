import { validationErrorHandler } from '#middleware/error-handler.js';
import {
	ENVIRONMENTAL_APPEAL_TYPES,
	ENVIRONMENTAL_PERMITTING_TYPES,
	GENERIC_APPEAL_TYPES
} from '@pins/appeals/constants/common.js';
import {
	ERROR_LENGTH_BETWEEN_MIN_AND_MAX_CHARACTERS,
	ERROR_MUST_BE_CORRECT_DATE_FORMAT,
	ERROR_MUST_BE_GREATER_THAN_ZERO,
	ERROR_MUST_BE_NUMBER,
	ERROR_MUST_BE_STRING,
	ERROR_PAGENUMBER_AND_PAGESIZE_ARE_REQUIRED
} from '@pins/appeals/constants/support.js';
import { composeMiddleware } from '@pins/express';
import { APPEAL_CASE_SUB_TYPE, APPEAL_CASE_TYPE } from '@planning-inspectorate/data-model';
import { body, query } from 'express-validator';

/** @typedef {import('express-validator').ValidationChain} ValidationChain */
/** @typedef {import('express').Request} Request */

/**
 * @param {string} value
 * @returns {boolean}
 */
const hasValue = (value) => !!value;

/**
 * @param {string} value
 * @returns {boolean}
 */
const isGreaterThanZero = (value) => Number(value) >= 1;

/**
 * @param {string} pageNumber
 * @param {string} pageSize
 * @returns {boolean}
 */
const hasPageNumberAndPageSize = (pageNumber, pageSize) => !!(pageNumber && pageSize);

/**
 * @param {string} parameterName
 * @returns {ValidationChain}
 */
const validatePaginationParameter = (parameterName) =>
	query(parameterName)
		.if(hasValue)
		.isInt()
		.withMessage(ERROR_MUST_BE_NUMBER)
		.custom(isGreaterThanZero)
		.withMessage(ERROR_MUST_BE_GREATER_THAN_ZERO)
		.custom((value, { req }) =>
			hasPageNumberAndPageSize(req.query?.pageNumber, req.query?.pageSize)
		)
		.withMessage(ERROR_PAGENUMBER_AND_PAGESIZE_ARE_REQUIRED);

const getAppealsValidator = composeMiddleware(
	validatePaginationParameter('pageNumber'),
	validatePaginationParameter('pageSize'),
	query('searchTerm')
		.optional()
		.isString()
		.isLength({ min: 2, max: 50 })
		.withMessage(ERROR_LENGTH_BETWEEN_MIN_AND_MAX_CHARACTERS('2', '50')),
	validationErrorHandler
);

const validCaseTypes = [
	...Object.values(GENERIC_APPEAL_TYPES),
	APPEAL_CASE_TYPE.G,
	APPEAL_CASE_TYPE.L,
	APPEAL_CASE_TYPE.Q,
	APPEAL_CASE_TYPE.TPO,
	APPEAL_CASE_TYPE.TRN,
	APPEAL_CASE_TYPE.HH,
	APPEAL_CASE_TYPE.HR,
	APPEAL_CASE_TYPE.ENV
];

/**
 * @param {any} _value
 * @param {{ req: any }} meta
 * @returns {boolean}
 */
const isEnvironmentalCaseType = (_value, { req }) => req.body?.caseType === APPEAL_CASE_TYPE.ENV;

/**
 * @param {any} _value
 * @param {{ req: any }} meta
 * @returns {boolean}
 */
const isEnvironmentalPermittingRequest = (_value, { req }) =>
	isEnvironmentalCaseType(_value, { req }) &&
	req.body?.caseSubType === APPEAL_CASE_SUB_TYPE.ENVIRONMENTAL_PERMITTING;

const createAppealValidator = composeMiddleware(
	body('caseType')
		.isString()
		.withMessage(ERROR_MUST_BE_STRING)
		.isIn(validCaseTypes)
		.withMessage('Must be a valid generic appeal type'),
	body('caseSubType')
		.if(isEnvironmentalCaseType)
		.isString()
		.withMessage(ERROR_MUST_BE_STRING)
		.isIn(Object.keys(ENVIRONMENTAL_APPEAL_TYPES))
		.withMessage('Must be a valid environmental appeal type'),
	body('environmentalPermitSubtypes')
		.if(isEnvironmentalPermittingRequest)
		.isString()
		.withMessage(ERROR_MUST_BE_STRING)
		.isIn(Object.keys(ENVIRONMENTAL_PERMITTING_TYPES))
		.withMessage('Must be a valid environmental permitting type'),
	body('submissionDate').isISO8601().withMessage(ERROR_MUST_BE_CORRECT_DATE_FORMAT),
	validationErrorHandler
);

export { createAppealValidator, getAppealsValidator };
