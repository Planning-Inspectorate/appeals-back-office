import { radiosInput } from '#lib/mappers/components/page-components/radio.js';
import { ENVIRONMENTAL_APPEAL_TYPES } from '@pins/appeals/constants/common.js';
import { createValidator } from '@pins/express';
import { body } from 'express-validator';

export const fieldNameEnvironmentalAppealType = 'environmentalAppealType';
export const errorMessageSelectEnvironmentalAppealType = 'Select an environmental appeal type';

export const validateEnvironmentalAppealType = createValidator(
	body(fieldNameEnvironmentalAppealType)
		.notEmpty()
		.withMessage(errorMessageSelectEnvironmentalAppealType)
		.bail()
		.isIn(Object.keys(ENVIRONMENTAL_APPEAL_TYPES))
		.withMessage(errorMessageSelectEnvironmentalAppealType)
);

/**
 * @param {object} params
 * @param {string} params.backLinkUrl
 * @param {string} params.preHeading
 * @param {string | undefined} params.selectedEnvironmentalAppealType
 * @param {import('@pins/express').ValidationErrors | undefined} params.errors
 * @returns {PageContent}
 */
export function environmentalAppealTypeRadioPage({
	backLinkUrl,
	preHeading,
	selectedEnvironmentalAppealType,
	errors
}) {
	const items = Object.entries(ENVIRONMENTAL_APPEAL_TYPES).map(([key, type]) => ({
		value: key,
		text: type,
		checked: selectedEnvironmentalAppealType === key
	}));

	return {
		title: 'What is the environmental appeal type?',
		backLinkUrl,
		preHeading,
		heading: 'What is the environmental appeal type?',
		pageComponents: [
			radiosInput({
				name: fieldNameEnvironmentalAppealType,
				idPrefix: fieldNameEnvironmentalAppealType,
				items,
				value: selectedEnvironmentalAppealType,
				errorMessage: errors?.[fieldNameEnvironmentalAppealType]?.msg
			})
		]
	};
}
