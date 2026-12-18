import { appealShortReference } from '#lib/appeals-formatter.js';
// import { yesNoInput } from '#lib/mappers/index.js';
import { renderPageComponentsToHtml } from '#lib/nunjucks-template-builders/page-component-rendering.js';

// /**
//  * @param {import('../../appeal-details.types.js').WebAppeal} appealDetails
//  * @param {string} backLinkUrl
//  * @param {Record<string, string>} [values]
//  * @returns {PageContent}
//  */
// export const dateKnownPage = (appealDetails, backLinkUrl, values) => {
// 	const shortAppealReference = appealShortReference(appealDetails.appealReference);

// 	const dateKnownComponent = yesNoInput({
// 		name: 'dateKnown',
// 		id: 'date-known',
// 		legendText: 'Do you know the date and time of the inquiry?',
// 		legendIsPageHeading: true,
// 		legendTextSize: 'l',
// 		value: values?.dateKnown
// 	});

// 	/** @type {PageContent} */
// 	const pageContent = {
// 		title: `Appeal ${shortAppealReference} - start case`,
// 		backLinkUrl,
// 		preHeading: `Appeal ${shortAppealReference} - start case`,
// 		pageComponents: [dateKnownComponent],
// 		submitButtonProperties: {
// 			text: 'Continue',
// 			id: 'continue'
// 		}
// 	};

// 	return pageContent;
// };

/**
 * @param {import('../../appeal-details.types.js').WebAppeal} appealDetails
 * @param {string} backLinkUrl
 * @param {import("@pins/express").ValidationErrors | undefined} errors
 * @param {Record<string, string>} [values]
 * @returns {PageContent}
 */
export const estimationPage = (appealDetails, backLinkUrl, errors, values) => {
	const shortAppealReference = appealShortReference(appealDetails.appealReference);

	/** @type {PageComponent} */
	const inquiryEstimationComponent = {
		type: 'radios',
		parameters: {
			idPrefix: 'inquiry-estimation-yes-no',
			name: 'inquiryEstimationYesNo',
			fieldset: {
				legend: {
					text: 'Do you know the expected number of days to carry out the inquiry?',
					isPageHeading: true,
					classes: 'govuk-fieldset__legend--l'
				}
			},
			items: [
				{
					value: 'yes',
					text: 'Yes',
					checked: values?.inquiryEstimationYesNo === 'yes',
					conditional: {
						html: renderPageComponentsToHtml([
							{
								type: 'input',
								parameters: {
									id: 'inquiry-estimation-days',
									name: 'inquiryEstimationDays',
									value: values?.inquiryEstimationDays,
									...(errors && { errorMessage: { text: errors.msg } }),
									label: {
										text: 'Expected number of days to carry out the inquiry',
										classes: 'govuk-label--s'
									},
									suffix: {
										text: 'Days'
									},
									classes: 'govuk-input--width-3'
								}
							}
						])
					}
				},
				{
					value: 'no',
					text: 'No',
					checked: values?.inquiryEstimationYesNo === 'no'
				}
			]
		}
	};

	return {
		title: `Appeal ${shortAppealReference} - start case`,
		backLinkUrl,
		preHeading: `Appeal ${shortAppealReference} - start case`,
		// @ts-ignore
		pageComponents: [inquiryEstimationComponent, errors],
		submitButtonProperties: {
			text: 'Continue',
			id: 'continue'
		}
	};
};
