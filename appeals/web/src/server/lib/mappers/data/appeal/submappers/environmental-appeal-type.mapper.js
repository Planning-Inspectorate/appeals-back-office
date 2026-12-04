import { textSummaryListItem } from '#lib/mappers/index.js';
import { ENVIRONMENTAL_APPEAL_TYPES } from '@pins/appeals/constants/common.js';

/** @type {import('../mapper.js').SubMapper} */
export const mapEnvironmentalAppealType = ({
	appealDetails,
	currentRoute,
	userHasUpdateCasePermission
}) => {
	const caseSubType = 'caseSubType' in appealDetails ? appealDetails.caseSubType : undefined;
	const value = (caseSubType && ENVIRONMENTAL_APPEAL_TYPES[caseSubType]) || caseSubType || '';

	return textSummaryListItem({
		id: 'environmental-appeal-type',
		text: 'Environmental appeal type',
		value,
		link: `${currentRoute}/environmental-appeal-type/change`,
		editable: userHasUpdateCasePermission,
		classes: 'appeal-environmental-appeal-type'
	});
};
