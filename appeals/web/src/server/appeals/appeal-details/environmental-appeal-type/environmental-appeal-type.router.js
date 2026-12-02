import { asyncHandler } from '@pins/express';
import { Router as createRouter } from 'express';
import * as controllers from './environmental-appeal-type.controller.js';
import * as validators from './environmental-appeal-type.validators.js';

const router = createRouter({ mergeParams: true });

router
	.route('/change')
	.get(asyncHandler(controllers.getChangeEnvironmentalAppealType))
	.post(
		validators.validateChangeEnvironmentalAppealType,
		asyncHandler(controllers.postChangeEnvironmentalAppealType)
	);

export default router;
