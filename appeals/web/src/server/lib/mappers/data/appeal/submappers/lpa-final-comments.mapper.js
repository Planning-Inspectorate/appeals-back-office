import { actionsHtml, documentationFolderTableItem } from '#lib/mappers/index.js';
import { mapRepresentationDocumentSummaryActionLink } from '#lib/representation-utilities.js';
import { addBackLinkQueryToUrl } from '#lib/url-utilities.js';
import { isGenericAppealType } from '@pins/appeals/utils/appeal-type-checks.js';
import { displayFinalComments } from '@pins/appeals/utils/business-rules.js';
import {
	documentCountText,
	finalCommentsReceivedText,
	finalCommentsStatusText
} from '../common.js';

/** @typedef {import('#appeals/appeal-details/appeal-details.types.d.ts').WebDocumentationSummaryEntry} WebDocumentationSummaryEntry */

/** @type {import('../mapper.js').SubMapper} */
export const mapLPAFinalComments = ({ appealDetails, currentRoute, request }) => {
	if (
		!displayFinalComments(
			appealDetails.appealType ?? undefined,
			appealDetails.procedureType ?? undefined
		)
	) {
		const id = 'start-case-date';
		return { id, display: {} };
	}

	const isGenericAppeal = isGenericAppealType(appealDetails.appealType);
	const id = 'lpa-final-comments';
	const summary = /** @type {Partial<WebDocumentationSummaryEntry>} */ (
		appealDetails.documentationSummary?.lpaFinalComments ?? {}
	);

	const statusText = isGenericAppeal
		? documentCountText(summary.documentCount ?? 0)
		: finalCommentsStatusText(appealDetails, summary);

	const receivedText = isGenericAppeal
		? undefined
		: finalCommentsReceivedText(appealDetails, summary);

	const basePath = `${currentRoute}/final-comments/lpa`;
	const hasDocuments = appealDetails.documentationSummary?.lpaFinalComments?.status === 'received';
	const actionHtml = isGenericAppeal
		? actionsHtml({
				id: 'lpa-final-comments',
				text: 'LPA final comments',
				hasDocuments,
				link: basePath,
				editable: true,
				manageLink: addBackLinkQueryToUrl(request, `${basePath}/manage-documents`),
				addLink: addBackLinkQueryToUrl(request, `${basePath}/add-document`)
			})
		: mapRepresentationDocumentSummaryActionLink(
				currentRoute,
				summary.status,
				summary.representationStatus,
				id,
				request,
				undefined,
				appealDetails.appealTimetable?.finalCommentsDueDate || ''
			);
	return documentationFolderTableItem({
		id,
		text: 'LPA final comments',
		statusText,
		receivedText,
		actionHtml
	});
};
