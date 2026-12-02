import {
	checkAppealExistsByCaseReferenceAndAddToRequest,
	checkAppealExistsById,
	checkAppealExistsByIdAndAddPartialToRequest,
	checkAppealExistsByIdForPageDisplayAndAddToRequest
} from '#middleware/check-appeal-exists-and-add-to-request.js';
import { asyncHandler } from '@pins/express';
import { Router as createRouter } from 'express';
import { controller } from './appeal-details.controller.js';
import {
	getAppealRefValidator,
	getAppealValidator,
	patchAppealValidator
} from './appeal-details.validators.js';

const router = createRouter();

router.get(
	'/:appealId/exists',
	/*
		#swagger.tags = ['Appeal Details']
		#swagger.path = '/appeals/{appealId}/exists'
		#swagger.description = Checks if an appeal exists by ID
		#swagger.parameters['azureAdUserId'] = {
			in: 'header',
			required: true,
			example: '434bff4e-8191-4ce0-9a0a-91e5d6cdd882'
		}
		#swagger.responses[200] = {
			description: '200 if appeal exists',
			schema: { $ref: '#/components/schemas/AppealExistsResponse' }
		}
		#swagger.responses[400] = {}
		#swagger.responses[404] = {}
	 */
	getAppealValidator,
	asyncHandler(checkAppealExistsById),
	/** @type {import("express").RequestHandler} */
	(req, res) => {
		return res.status(200).send({
			id: Number(req.params.appealId),
			appealId: Number(req.params.appealId),
			appealReference: req.appeal.reference
		});
	}
);

router.get(
	'/:appealId',
	/*
		#swagger.tags = ['Appeal Details']
		#swagger.path = '/appeals/{appealId}'
		#swagger.description = Gets a single appeal by ID
		#swagger.parameters['include'] = {
			in: 'query',
			type: 'string',
			description: 'Comma-separated relations to include. Folders require folderStage or folderPaths; representations require representationTypes.'
		}
		#swagger.parameters['folderStage'] = {
			in: 'query',
			type: 'string',
			description: 'Folder path prefix. Combined with folderPaths using OR.',
			example: 'costs'
		}
		#swagger.parameters['representationTypes'] = {
			in: 'query',
			type: 'string',
			description: 'Comma-separated representation types. Required when including representations.',
			example: 'lpa_statement,comment'
		}
		#swagger.parameters['folderPaths'] = {
			in: 'query',
			type: 'string',
			description: 'Comma-separated folder path prefixes. Combined with folderStage using OR.',
			example: 'appeal-decision/caseDecision'
		}
		#swagger.parameters['azureAdUserId'] = {
			in: 'header',
			required: true,
			example: '434bff4e-8191-4ce0-9a0a-91e5d6cdd882'
		}
		#swagger.responses[200] = {
			description: 'Gets a single appeal by ID',
			schema: { $ref: '#/components/schemas/Appeal' }
		}
		#swagger.responses[400] = {}
		#swagger.responses[404] = {}
	 */
	getAppealValidator,
	asyncHandler(checkAppealExistsByIdAndAddPartialToRequest([])),
	asyncHandler(controller.getAppeal)
);

router.get(
	'/:appealId/page-details',
	/*
		#swagger.tags = ['Appeal Details']
		#swagger.path = '/appeals/{appealId}/page-details'
		#swagger.description = Gets a single appeal by ID with optimized includes for the page display
		#swagger.parameters['azureAdUserId'] = {
			in: 'header',
			required: true,
			example: '434bff4e-8191-4ce0-9a0a-91e5d6cdd882'
		}
		#swagger.responses[200] = {
			description: 'Gets a single appeal by ID optimized for page display',
			schema: { $ref: '#/components/schemas/Appeal' }
		}
		#swagger.responses[400] = {}
		#swagger.responses[404] = {}
	 */
	getAppealValidator,
	asyncHandler(checkAppealExistsByIdForPageDisplayAndAddToRequest),
	asyncHandler(controller.getAppeal)
);

router.get(
	'/case-reference/:caseReference',
	/*
		#swagger.tags = ['Appeal Details']
		#swagger.path = '/appeals/case-reference/{caseReference}'
		#swagger.description = Gets a single appeal by case reference
		#swagger.parameters['azureAdUserId'] = {
			in: 'header',
			required: true,
			example: '434bff4e-8191-4ce0-9a0a-91e5d6cdd882'
		}
		#swagger.responses[200] = {
			description: 'Gets a single appeal by id',
			schema: { $ref: '#/components/schemas/SingleAppealResponse' }
		}
		#swagger.responses[400] = {}
		#swagger.responses[404] = {}
	 */
	getAppealRefValidator,
	asyncHandler(checkAppealExistsByCaseReferenceAndAddToRequest),
	asyncHandler(controller.getAppeal)
);

router.patch(
	'/:appealId',
	/*
		#swagger.tags = ['Appeal Details']
		#swagger.path = '/appeals/{appealId}'
		#swagger.description = 'Updates case team members for a single appeal'
		#swagger.parameters['azureAdUserId'] = {
			in: 'header',
			required: false,
			type: 'string',
			nullable: true
		}
		#swagger.requestBody = {
			in: 'body',
			description: 'Appeal details to update',
			schema: { $ref: '#/components/schemas/UpdateCaseTeamRequest' },
			required: true
		}
		#swagger.responses[200] = {
			description: 'Updates a single appeal by id',
			schema: { $ref: '#/components/schemas/UpdateCaseTeamResponse' }
		}
		#swagger.responses[400] = {}
		#swagger.responses[500] = {}
	 */
	getAppealValidator,
	asyncHandler(
		checkAppealExistsByIdAndAddPartialToRequest([
			'address',
			'agent',
			'appealType',
			'appellant',
			'appellantCase',
			'childAppeals',
			'inspector',
			'lpa',
			'parentAppeals'
		])
	),
	patchAppealValidator,
	asyncHandler(controller.updateAppealById)
);

export default router;
