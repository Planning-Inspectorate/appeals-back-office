import { textSummaryListItem } from '#lib/mappers/index.js';
import { ENVIRONMENTAL_PERMITTING_TYPES } from '@pins/appeals/constants/common.js';

/** @type {import('../mapper.js').SubMapper} */
export const mapEnvironmentalPermittingType = ({
	appealDetails,
	currentRoute,
	userHasUpdateCasePermission
}) => {
	const permitSubtypes =
		'environmentalPermitSubtypes' in appealDetails
			? appealDetails.environmentalPermitSubtypes
			: undefined;
	const value =
		(permitSubtypes && ENVIRONMENTAL_PERMITTING_TYPES[permitSubtypes]) || permitSubtypes || '';

	return textSummaryListItem({
		id: 'environmental-permitting-type',
		text: 'Environmental permitting type',
		value,
		link: `${currentRoute}/environmental-permitting-type/change`,
		editable: userHasUpdateCasePermission,
		classes: 'appeal-environmental-permitting-type'
	});
};
