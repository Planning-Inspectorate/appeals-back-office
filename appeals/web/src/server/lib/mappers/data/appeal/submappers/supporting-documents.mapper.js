import { permissionNames } from '#environment/permissions.js';
import { documentCountText } from '#lib/mappers/data/appeal/common.js';
import {
	actionsHtml,
	documentationFolderTableItem,
	userHasPermission
} from '#lib/mappers/index.js';
import { isGenericAppealType } from '@pins/appeals/utils/appeal-type-checks.js';

/** @type {import('../mapper.js').SubMapper} */
export const mapSupportingDocuments = ({ appealDetails, currentRoute, session }) => {
	const id = 'supporting-documents';
	const folderInfo = appealDetails.supportingDocuments;
	const folderId = folderInfo?.folderId;
	const documentCount = folderInfo?.documentCount ?? 0;
	const hasDocuments = documentCount > 0;
	const isGenericAppeal = isGenericAppealType(appealDetails.appealType);

	const statusText = documentCountText(documentCount);
	const receivedText = isGenericAppeal ? undefined : 'Not applicable';

	const actionHtml = actionsHtml({
		id,
		text: 'Supporting documents',
		hasDocuments,
		link: `${currentRoute}/${id}`,
		editable: userHasPermission(permissionNames.updateCase, session),
		folderId
	});

	return documentationFolderTableItem({
		id,
		text: 'Supporting documents',
		statusText,
		receivedText,
		actionHtml,
		actionHtmlClasses: 'govuk-!-width-one-quarter'
	});
};
