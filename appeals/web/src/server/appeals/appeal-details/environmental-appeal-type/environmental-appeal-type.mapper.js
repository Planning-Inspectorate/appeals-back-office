import { environmentalAppealTypeRadioPage } from '#appeals/common/environmental-appeal-type.js';
import { appealShortReference } from '#lib/appeals-formatter.js';

/**
 * @typedef {import('../appeal-details.types.js').WebAppeal} Appeal
 */

/**
 * @param {Appeal} appealData
 * @param {string | undefined} selectedEnvironmentalAppealType
 * @param {string} origin
 * @param {import('@pins/express').ValidationErrors | undefined} errors
 * @returns {PageContent}
 */
export const changeEnvironmentalAppealTypePage = (
	appealData,
	selectedEnvironmentalAppealType,
	origin,
	errors
) =>
	environmentalAppealTypeRadioPage({
		backLinkUrl: origin,
		preHeading: `Appeal ${appealShortReference(appealData.appealReference)}`,
		selectedEnvironmentalAppealType,
		errors
	});
