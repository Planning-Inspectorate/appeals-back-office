import { documentCountText } from '#lib/mappers/data/appeal/common.js';
import { actionsHtml, documentationFolderTableItem } from '#lib/mappers/index.js';
import { isGenericAppealType } from '@pins/appeals/utils/appeal-type-checks.js';

/** @type {import('../mapper.js').SubMapper} */
export const mapInquiryEventDocuments = ({ appealDetails, currentRoute }) => {
	const id = 'inquiry-event-documents';
	const folderInfo = appealDetails.inquiryEventDocuments;
	const folderId = folderInfo?.folderId;
	const documentCount = folderInfo?.documentCount ?? 0;
	const hasDocuments = documentCount > 0;

	const isGenericAppeal = isGenericAppealType(appealDetails.appealType);

	const statusText = documentCountText(documentCount);
	const receivedText = isGenericAppeal ? undefined : 'Not applicable';

	const actionHtml = actionsHtml({
		id,
		text: 'Inquiry event documents',
		hasDocuments,
		link: `${currentRoute}/${id}`,
		editable: true,
		folderId
	});

	return documentationFolderTableItem({
		id,
		text: 'Inquiry event documents',
		statusText,
		receivedText,
		actionHtml,
		actionHtmlClasses: 'govuk-!-width-one-quarter'
	});
};
