import { radiosInput } from '#lib/mappers/components/page-components/radio.js';
import { ENVIRONMENTAL_PERMITTING_TYPES } from '@pins/appeals/constants/common.js';
import { createValidator } from '@pins/express';
import { body } from 'express-validator';

export const fieldNameEnvironmentalPermittingType = 'environmentalPermittingType';
export const errorMessageSelectEnvironmentalPermittingType =
	'Select an environmental permitting type';

export const validateEnvironmentalPermittingType = createValidator(
	body(fieldNameEnvironmentalPermittingType)
		.notEmpty()
		.withMessage(errorMessageSelectEnvironmentalPermittingType)
		.bail()
		.isIn(Object.keys(ENVIRONMENTAL_PERMITTING_TYPES))
		.withMessage(errorMessageSelectEnvironmentalPermittingType)
);

/**
 * @param {object} params
 * @param {string} params.backLinkUrl
 * @param {string} params.preHeading
 * @param {string | undefined} params.selectedEnvironmentalPermittingType
 * @param {import('@pins/express').ValidationErrors | undefined} params.errors
 * @returns {PageContent}
 */
export function environmentalPermittingTypeRadioPage({
	backLinkUrl,
	preHeading,
	selectedEnvironmentalPermittingType,
	errors
}) {
	const items = Object.entries(ENVIRONMENTAL_PERMITTING_TYPES).map(([key, type]) => ({
		value: key,
		text: type,
		checked: selectedEnvironmentalPermittingType === key
	}));

	return {
		title: 'What is the environmental permitting type?',
		backLinkUrl,
		preHeading,
		heading: 'What is the environmental permitting type?',
		pageComponents: [
			radiosInput({
				name: fieldNameEnvironmentalPermittingType,
				idPrefix: fieldNameEnvironmentalPermittingType,
				items,
				value: selectedEnvironmentalPermittingType,
				errorMessage: errors?.[fieldNameEnvironmentalPermittingType]?.msg
			})
		]
	};
}
