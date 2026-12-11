import { createOverrideDateErrorMessage } from '#appeals/common/appeal-submitted-date.js';
import { validateEnvironmentalAppealType } from '#appeals/common/environmental-appeal-type.js';
import { validateEnvironmentalPermittingType } from '#appeals/common/environmental-permitting-type.js';
import { createDateInputValidatorChain } from '#lib/validators/date-input.validator.js';
import { GENERIC_APPEAL_TYPES } from '@pins/appeals/constants/common.js';
import { createValidator } from '@pins/express';
import { body } from 'express-validator';
import {
	errorMessageSelectCaseType,
	fieldNameCaseType,
	fieldNameSubmissionDate
} from './create-case.constants.js';

export { validateEnvironmentalAppealType, validateEnvironmentalPermittingType };

export const validateCaseType = createValidator(
	body(fieldNameCaseType)
		.notEmpty()
		.withMessage(errorMessageSelectCaseType)
		.bail()
		.isIn(Object.keys(GENERIC_APPEAL_TYPES))
		.withMessage(errorMessageSelectCaseType)
);

export const validateSubmissionDate = [
	...createDateInputValidatorChain({
		fieldNamePrefix: fieldNameSubmissionDate,
		messageFieldNamePrefix: 'appeal submitted date',
		constraint: 'pastOrToday'
	}),
	createOverrideDateErrorMessage(fieldNameSubmissionDate)
];
