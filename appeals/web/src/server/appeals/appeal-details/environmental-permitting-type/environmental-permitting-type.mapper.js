import { environmentalPermittingTypeRadioPage } from '#appeals/common/environmental-permitting-type.js';
import { appealShortReference } from '#lib/appeals-formatter.js';

/**
 * @typedef {import('../appeal-details.types.js').WebAppeal} Appeal
 */

/**
 * @param {Appeal} appealData
 * @param {string | undefined} selectedEnvironmentalPermittingType
 * @param {string} origin
 * @param {import('@pins/express').ValidationErrors | undefined} errors
 * @returns {PageContent}
 */
export const changeEnvironmentalPermittingTypePage = (
	appealData,
	selectedEnvironmentalPermittingType,
	origin,
	errors
) =>
	environmentalPermittingTypeRadioPage({
		backLinkUrl: origin,
		preHeading: `Appeal ${appealShortReference(appealData.appealReference)}`,
		selectedEnvironmentalPermittingType,
		errors
	});
