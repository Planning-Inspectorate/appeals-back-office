import config from '#environment/config.js';
import { documentationFolderTableItem } from '#lib/mappers/components/index.js';
import { actionsHtml } from '#lib/mappers/components/instructions/folder.js';
import { mapRepresentationDocumentSummaryActionLink } from '#lib/representation-utilities.js';
import { addBackLinkQueryToUrl } from '#lib/url-utilities.js';
import { isGenericAppealType } from '@pins/appeals/utils/appeal-type-checks.js';
import isAppellantStatementAppealType from '@pins/appeals/utils/is-appellant-statement-appeal-type.js';
import { documentCountText, statementReceivedText, statementStatusText } from '../common.js';

/** @typedef {import('#appeals/appeal-details/appeal-details.types.d.ts').WebDocumentationSummaryEntry} WebDocumentationSummaryEntry */

/** @type {import('../mapper.js').SubMapper} */
export const mapAppellantStatement = ({ appealDetails, currentRoute, request }) => {
	const shouldBeDisplayed =
		config.featureFlags.featureFlagAppellantStatement &&
		isAppellantStatementAppealType(appealDetails.appealType);
	const isGenericAppeal = isGenericAppealType(appealDetails.appealType);

	if (!shouldBeDisplayed) {
		return { id: 'appellant-statement', display: {} };
	}

	const { status, representationStatus, isRedacted, documentCount } =
		/** @type {Partial<WebDocumentationSummaryEntry>} */ (
			appealDetails.documentationSummary?.appellantStatement ?? {}
		);

	const statusText = isGenericAppeal
		? documentCountText(documentCount ?? 0)
		: statementStatusText(appealDetails, status, representationStatus, isRedacted);

	const receivedText = isGenericAppeal
		? undefined
		: statementReceivedText(appealDetails, appealDetails?.documentationSummary?.appellantStatement);

	const id = 'appellant-statement';
	const text = 'Appellant statement';
	const basePath = `${currentRoute}/appellant-statement`;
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
				appealDetails?.documentationSummary?.appellantStatement?.status,
				appealDetails?.documentationSummary?.appellantStatement?.representationStatus,
				'appellant-statement',
				request,
				undefined,
				appealDetails.appealTimetable?.lpaStatementDueDate || ''
			);

	return documentationFolderTableItem({
		id,
		text,
		statusText,
		receivedText,
		actionHtml
	});
};
