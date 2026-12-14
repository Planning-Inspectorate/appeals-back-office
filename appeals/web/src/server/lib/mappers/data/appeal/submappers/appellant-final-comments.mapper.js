import { actionsHtml } from '#lib/mappers/components/instructions/folder.js';
import {
	documentCountText,
	finalCommentsReceivedText,
	finalCommentsStatusText
} from '#lib/mappers/data/appeal/common.js';
import { documentationFolderTableItem } from '#lib/mappers/index.js';
import { mapRepresentationDocumentSummaryActionLink } from '#lib/representation-utilities.js';
import { addBackLinkQueryToUrl } from '#lib/url-utilities.js';
import { isGenericAppealType } from '@pins/appeals/utils/appeal-type-checks.js';
import { displayFinalComments } from '@pins/appeals/utils/business-rules.js';

/** @typedef {import('#appeals/appeal-details/appeal-details.types.d.ts').WebDocumentationSummaryEntry} WebDocumentationSummaryEntry */

/**
 * @typedef {import('#appeals/appeal-details/appeal-details.types.js').WebAppeal} WebAppeal
 */

/** @type {import('../mapper.js').SubMapper} */
export const mapAppellantFinalComments = ({ appealDetails, currentRoute, request }) => {
	if (
		!displayFinalComments(
			appealDetails.appealType ?? undefined,
			appealDetails.procedureType ?? undefined
		)
	) {
		const id = 'start-case-date';
		return { id, display: {} };
	}

	const summary = /** @type {Partial<WebDocumentationSummaryEntry>} */ (
		appealDetails.documentationSummary?.appellantFinalComments ?? {}
	);
	const isGenericAppeal = isGenericAppealType(appealDetails.appealType);

	const statusText = isGenericAppeal
		? documentCountText(summary.documentCount ?? 0)
		: finalCommentsStatusText(appealDetails, summary);
	const receivedText = isGenericAppeal
		? undefined
		: finalCommentsReceivedText(appealDetails, summary);

	const basePath = `${currentRoute}/final-comments/appellant`;
	const hasDocuments =
		appealDetails.documentationSummary?.appellantFinalComments?.status === 'received';
	const id = 'appellant-final-comments';
	const text = 'Appellant final comments';

	const actionHtml = isGenericAppeal
		? actionsHtml({
				id,
				text,
				hasDocuments,
				link: basePath,
				editable: true,
				manageLink: addBackLinkQueryToUrl(request, `${basePath}/manage-documents`),
				addLink: addBackLinkQueryToUrl(request, `${basePath}/add-document`)
			})
		: mapRepresentationDocumentSummaryActionLink(
				currentRoute,
				summary?.status,
				summary?.representationStatus,
				'appellant-final-comments',
				request,
				undefined,
				appealDetails.appealTimetable?.finalCommentsDueDate || ''
			);

	return documentationFolderTableItem({
		id: 'appellant-final-comments',
		text: 'Appellant final comments',
		statusText,
		receivedText,
		actionHtml
	});
};
