import { asyncHandler } from '@pins/express';
import { Router as createRouter } from 'express';
import * as controllers from './environmental-permitting-type.controller.js';
import * as validators from './environmental-permitting-type.validators.js';

const router = createRouter({ mergeParams: true });

router
	.route('/change')
	.get(asyncHandler(controllers.getChangeEnvironmentalPermittingType))
	.post(
		validators.validateChangeEnvironmentalPermittingType,
		asyncHandler(controllers.postChangeEnvironmentalPermittingType)
	);

export default router;
