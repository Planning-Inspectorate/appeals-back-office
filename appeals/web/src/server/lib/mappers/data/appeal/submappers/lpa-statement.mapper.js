import { actionsHtml } from '#lib/mappers/components/instructions/folder.js';
import { documentationFolderTableItem } from '#lib/mappers/index.js';
import { mapRepresentationDocumentSummaryActionLink } from '#lib/representation-utilities.js';
import { addBackLinkQueryToUrl } from '#lib/url-utilities.js';
import { isGenericAppealType } from '@pins/appeals/utils/appeal-type-checks.js';
import { documentCountText, statementReceivedText, statementStatusText } from '../common.js';

/** @type {import('../mapper.js').SubMapper} */
export const mapLpaStatement = ({ appealDetails, currentRoute, request }) => {
	const { status, representationStatus, isRedacted, documentCount } =
		appealDetails.documentationSummary?.lpaStatement ?? {};

	const isGenericAppeal = isGenericAppealType(appealDetails.appealType);
	const count = appealDetails.documentationSummary?.lpaStatement?.documentCount ?? 0;

	const statusText = isGenericAppeal
		? documentCountText(count)
		: statementStatusText(appealDetails, status, representationStatus, isRedacted);

	const receivedText = isGenericAppeal
		? undefined
		: statementReceivedText(appealDetails, appealDetails?.documentationSummary?.lpaStatement);
	const id = 'lpa-statement';
	const text = 'LPA statement';
	const basePath = `${currentRoute}/lpa-statement`;
	const actionHtml = isGenericAppeal
		? actionsHtml({
				id,
				text,
				hasDocuments: (documentCount ?? 0) > 0,
				link: basePath,
				editable: true,
				manageLink: addBackLinkQueryToUrl(request, `${basePath}/manage-documents`),
				addLink: addBackLinkQueryToUrl(request, `${basePath}/add-document`)
			})
		: mapRepresentationDocumentSummaryActionLink(
				currentRoute,
				appealDetails?.documentationSummary?.lpaStatement?.status,
				appealDetails?.documentationSummary?.lpaStatement?.representationStatus,
				'lpa-statement',
				request,
				undefined,
				appealDetails.appealTimetable?.lpaStatementDueDate || ''
			);
	return documentationFolderTableItem({
		id: 'lpa-statement',
		text: 'LPA statement',
		statusText,
		receivedText,
		actionHtml
	});
};
