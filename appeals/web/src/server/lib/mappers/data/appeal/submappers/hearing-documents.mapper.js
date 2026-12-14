import { documentCountText } from '#lib/mappers/data/appeal/common.js';
import { actionsHtml, documentationFolderTableItem } from '#lib/mappers/index.js';
import { isGenericAppealType } from '@pins/appeals/utils/appeal-type-checks.js';

/** @type {import('../mapper.js').SubMapper} */
export const mapHearingDocuments = ({ appealDetails, currentRoute }) => {
	const id = 'hearing-documents';
	const folderInfo = appealDetails.hearingDocuments;
	const folderId = folderInfo?.folderId;
	const documentCount = folderInfo?.documentCount ?? 0;
	const hasDocuments = documentCount > 0;
	const isGenericAppeal = isGenericAppealType(appealDetails.appealType);

	const statusText = documentCountText(documentCount);
	const receivedText = isGenericAppeal ? undefined : 'Not applicable';

	const actionHtml = actionsHtml({
		id,
		text: 'Hearing documents',
		hasDocuments,
		link: `${currentRoute}/${id}`,
		editable: true,
		folderId
	});

	return documentationFolderTableItem({
		id,
		text: 'Hearing documents',
		statusText,
		receivedText,
		actionHtml,
		actionHtmlClasses: 'govuk-!-width-one-quarter'
	});
};
