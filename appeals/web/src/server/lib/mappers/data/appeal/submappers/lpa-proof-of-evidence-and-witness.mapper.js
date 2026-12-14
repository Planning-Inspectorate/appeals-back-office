import { actionsHtml, documentationFolderTableItem } from '#lib/mappers/index.js';
import {
	mapAddRepresentationSummaryActionLink,
	mapRepresentationDocumentSummaryActionLink
} from '#lib/representation-utilities.js';
import { isGenericAppealType } from '@pins/appeals/utils/appeal-type-checks.js';
import { APPEAL_CASE_PROCEDURE } from '@planning-inspectorate/data-model';
import { capitalize } from 'lodash-es';
import { documentCountText, proofsReceivedText, proofsStatusText } from '../common.js';

/** @typedef {import('#appeals/appeal-details/appeal-details.types.d.ts').WebDocumentationSummaryEntry} WebDocumentationSummaryEntry */

/** @type {import('../mapper.js').SubMapper} */
export const mapLPAProofOfEvidence = ({ appealDetails, currentRoute, request }) => {
	const id = 'lpa-proofs-evidence';
	const text = 'LPA proof of evidence and witness';
	const isGenericAppeal = isGenericAppealType(appealDetails.appealType);

	if (
		!isGenericAppeal &&
		appealDetails.procedureType?.toLowerCase() !== APPEAL_CASE_PROCEDURE.INQUIRY
	) {
		return { id, display: {} };
	}

	const { status, receivedAt, representationStatus, documentCount, folderId } =
		/** @type {Partial<WebDocumentationSummaryEntry>} */ (
			appealDetails.documentationSummary?.lpaProofOfEvidence ?? {}
		);

	const statusText = isGenericAppeal
		? documentCountText(documentCount ?? 0)
		: proofsStatusText(status, representationStatus);

	const receivedText = isGenericAppeal
		? undefined
		: proofsReceivedText(
				statusText,
				receivedAt,
				appealDetails.appealTimetable?.proofOfEvidenceAndWitnessesDueDate
			);

	const proofBaseUrl = `${currentRoute}/proof-of-evidence/lpa`;
	const actionHtml = isGenericAppeal
		? actionsHtml({
				id,
				text,
				hasDocuments: (documentCount ?? 0) > 0,
				link: proofBaseUrl,
				editable: true,
				folderId,
				manageLink: `${proofBaseUrl}/manage-documents/${folderId}`,
				addLink: `${proofBaseUrl}/add-document`
			})
		: statusText !== 'Awaiting proof of evidence and witness'
			? mapRepresentationDocumentSummaryActionLink(
					currentRoute,
					status || undefined,
					representationStatus,
					'lpa-proofs-evidence',
					request
				)
			: mapAddRepresentationSummaryActionLink(currentRoute, 'lpa-proofs-evidence', request);

	return documentationFolderTableItem({
		id,
		text,
		statusText: capitalize(statusText),
		receivedText,
		actionHtml
	});
};
