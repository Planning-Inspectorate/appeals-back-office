import { dateISOStringToDisplayDate } from '#lib/dates.js';
import { textSummaryListItem } from '#lib/mappers/index.js';
import { isGenericAppealType } from '@pins/appeals/utils/appeal-type-checks.js';

/** @type {import('../mapper.js').SubMapper} */
export const mapAppealSubmittedDate = ({
	appealDetails,
	currentRoute,
	userHasUpdateCasePermission
}) => {
	const isGeneric = isGenericAppealType(appealDetails?.appealType);

	return textSummaryListItem({
		id: 'appeal-submitted-date',
		text: 'Appeal submitted date',
		value: dateISOStringToDisplayDate(appealDetails.createdAt, 'No date'),
		link: isGeneric ? `${currentRoute}/appeal-submitted-date/change` : '',
		editable: isGeneric && Boolean(userHasUpdateCasePermission),
		classes: 'appeal-submitted-date'
	});
};
