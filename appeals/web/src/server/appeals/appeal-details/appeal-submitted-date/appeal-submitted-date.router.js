import {
	appealSubmittedDateHint,
	appealSubmittedDateTitle,
	createOverrideDateErrorMessage
} from '#appeals/common/appeal-submitted-date.js';
import { createDateChangeRouter } from '#appeals/common/date-change-page.js';
import { assertValidNumericIds } from '#lib/validators/api-parameters.validator.js';

const fieldName = 'appeal-submitted-date';

export default createDateChangeRouter({
	fieldName,
	messageFieldNamePrefix: 'appeal submitted date',
	constraint: 'pastOrToday',
	title: appealSubmittedDateTitle,
	hint: appealSubmittedDateHint,
	getExistingDate: (req) => req.currentAppeal.createdAt,
	saveDate: (req, createdAt) => {
		const ids = assertValidNumericIds({ appealId: req.params.appealId });
		return req.apiClient.patch(`appeals/${ids.appealId}`, {
			json: { createdAt }
		});
	},
	postValidationMiddleware: [createOverrideDateErrorMessage(fieldName)],
	bannerDefinitionKey: 'appealSubmittedDateUpdated'
});
