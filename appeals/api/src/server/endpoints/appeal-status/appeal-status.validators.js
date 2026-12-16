import validateEnumParameter, {
	validateEnumParameterPath
} from '#common/validators/enum-parameter.js';
import validateIdParameter from '#common/validators/id-parameter.js';
import { validateRequiredStringParameter } from '#common/validators/string-parameter.js';
import { validationErrorHandler } from '#middleware/error-handler.js';
import { isGenericAppealType } from '@pins/appeals/utils/appeal-type-checks.js';
import { composeMiddleware } from '@pins/express';
import { APPEAL_CASE_STATUS } from '@planning-inspectorate/data-model';

export const validateAppealStatusRollBackRequest = composeMiddleware(
	validateIdParameter('appealId'),
	validateRequiredStringParameter('status'),
	validationErrorHandler
);

export const getAppealStatusDateValidator = composeMiddleware(
	validateIdParameter('appealId'),
	validateEnumParameterPath('status', Object.values(APPEAL_CASE_STATUS), false),
	validationErrorHandler
);

/**
 * @type {import('express').RequestHandler}
 */
export const validateManualStatusChangeAllowed = (req, res, next) => {
	// @ts-ignore
	const appeal = req.appeal;
	if (!appeal || !isGenericAppealType(appeal.appealType?.key || appeal.appealType?.type)) {
		return res
			.status(400)
			.json({ error: 'Manual status change only permitted for generic appeals' });
	}

	if (!appeal.caseStartedDate) {
		return res
			.status(400)
			.json({ error: 'Manual status change only permitted after case has started' });
	}

	return next();
};

export const validateUpdateAppealStatusRequest = composeMiddleware(
	validateIdParameter('appealId'),
	validateRequiredStringParameter('status'),
	validateEnumParameter('status', Object.values(APPEAL_CASE_STATUS)),
	validationErrorHandler,
	validateManualStatusChangeAllowed
);
