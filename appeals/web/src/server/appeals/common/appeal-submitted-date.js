import { getExampleDateHint } from '#lib/dates.js';
import { dateInput } from '#lib/mappers/components/page-components/date.js';

export const appealSubmittedDateTitle = 'What date was the appeal submitted?';
export const errorMessageNoDateEntered = 'Enter the appeal submitted date';
export const errorMessageInvalidDate = 'The appeal submitted date must be a real date';

export const appealSubmittedDateHint = () => `For example, ${getExampleDateHint(3, false)}`;

/**
 * Overrides non-empty date validation errors with the appeal submitted date message.
 * @param {string} fieldNamePrefix
 * @returns {import('express').RequestHandler}
 */
export const createOverrideDateErrorMessage = (fieldNamePrefix) => (req, res, next) => {
	if (req.errors) {
		const dayKey = `${fieldNamePrefix}-day`;
		const monthKey = `${fieldNamePrefix}-month`;
		const yearKey = `${fieldNamePrefix}-year`;

		for (const key of [dayKey, monthKey, yearKey, fieldNamePrefix]) {
			if (req.errors[key]) {
				if (req.errors[key].msg === errorMessageNoDateEntered) {
					req.errors[key].msg = errorMessageNoDateEntered;
				} else {
					req.errors[key].msg = errorMessageInvalidDate;
				}
			}
		}
	}
	next();
};

/**
 * @param {object} params
 * @param {string} params.fieldName
 * @param {string} params.backLinkUrl
 * @param {string} params.preHeading
 * @param {{ day?: string, month?: string, year?: string } | undefined} params.submittedDate
 * @param {import('@pins/express').ValidationErrors | undefined} params.errors
 * @returns {PageContent}
 */
export function appealSubmittedDatePage({
	fieldName,
	backLinkUrl,
	preHeading,
	submittedDate,
	errors
}) {
	return {
		title: appealSubmittedDateTitle,
		backLinkUrl,
		preHeading,
		heading: appealSubmittedDateTitle,
		pageComponents: [
			dateInput({
				name: fieldName,
				id: fieldName,
				namePrefix: fieldName,
				value: {
					day: submittedDate?.day,
					month: submittedDate?.month,
					year: submittedDate?.year
				},
				hint: appealSubmittedDateHint(),
				errors
			})
		]
	};
}
