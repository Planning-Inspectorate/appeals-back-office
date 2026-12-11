import { validateBooleanParameter } from '#common/validators/boolean-parameter.js';
import validateDateParameter from '#common/validators/date-parameter.js';
import validateIdParameter from '#common/validators/id-parameter.js';
import {
	validateStringParameter,
	validateStringParameterAllowingEmpty
} from '#common/validators/string-parameter.js';
import validateUuidParameter from '#common/validators/uuid-parameter.js';
import { validationErrorHandler } from '#middleware/error-handler.js';
import {
	ENVIRONMENTAL_APPEAL_TYPES,
	ENVIRONMENTAL_PERMITTING_TYPES
} from '@pins/appeals/constants/common.js';
import { isGenericAppealType } from '@pins/appeals/utils/appeal-type-checks.js';
import { composeMiddleware } from '@pins/express';
import { APPEAL_CASE_TYPE } from '@planning-inspectorate/data-model';
import { body } from 'express-validator';

export const getAppealValidator = composeMiddleware(
	validateIdParameter('appealId'),
	validationErrorHandler
);

export const getAppealRefValidator = composeMiddleware(
	validateStringParameter('caseReference'),
	validationErrorHandler
);

export const patchAppealValidator = composeMiddleware(
	validateIdParameter('appealId'),
	validateDateParameter({
		parameterName: 'createdAt',
		mustBeNotBeFutureDate: true,
		customFn: (_, { req }) => {
			if (!isGenericAppealType(req.appeal?.appealType?.key)) {
				throw new Error('createdAt can only be updated for generic appeals');
			}
			return true;
		}
	}),
	validateDateParameter({ parameterName: 'startedAt' }),
	validateDateParameter({ parameterName: 'validAt', mustBeNotBeFutureDate: true }),
	validateStringParameter('planningApplicationReference'),
	validateUuidParameter({
		parameterName: 'caseOfficerId',
		parameterType: body,
		isRequired: false,
		allowNull: true
	}),
	validateBooleanParameter('isGreenBelt'),
	validateUuidParameter({
		parameterName: 'inspectorId',
		parameterType: body,
		isRequired: false,
		allowNull: true
	}),
	validateStringParameterAllowingEmpty('padsInspectorId'),
	body('caseSubType')
		.optional()
		.custom((_, { req }) => {
			if (req.appeal?.appealType?.key !== APPEAL_CASE_TYPE.ENV) {
				throw new Error('caseSubType can only be set for environmental appeals');
			}
			return true;
		})
		.bail()
		.isString()
		.isIn(Object.keys(ENVIRONMENTAL_APPEAL_TYPES))
		.withMessage('Must be a valid environmental appeal type'),
	body('environmentalPermitSubtypes')
		.optional()
		.isString()
		.isIn(Object.keys(ENVIRONMENTAL_PERMITTING_TYPES))
		.withMessage('Must be a valid environmental permitting type'),
	validationErrorHandler
);
