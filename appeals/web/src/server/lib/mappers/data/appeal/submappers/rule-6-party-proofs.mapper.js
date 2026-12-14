import { actionsHtml, documentationFolderTableItem } from '#lib/mappers/index.js';
import {
	mapAddRepresentationSummaryActionLink,
	mapRepresentationDocumentSummaryActionLink
} from '#lib/representation-utilities.js';
import { isDefined } from '#lib/ts-utilities.js';
import { isGenericAppealType } from '@pins/appeals/utils/appeal-type-checks.js';
import { APPEAL_CASE_PROCEDURE } from '@planning-inspectorate/data-model';
import { capitalize } from 'lodash-es';
import { documentCountText, proofsReceivedText, proofsStatusText } from '../common.js';

/** @typedef {import('#appeals/appeal-details/appeal-details.types.d.ts').WebDocumentationSummaryEntry} WebDocumentationSummaryEntry */

/** @type {import('../mapper.js').SubMapper} */
export const mapRule6PartyProofs = ({ appealDetails, currentRoute, request }) => {
	const isGenericAppeal = isGenericAppealType(appealDetails.appealType);
	const shouldBeDisplayed =
		appealDetails.procedureType?.toLowerCase() === APPEAL_CASE_PROCEDURE.INQUIRY.toLowerCase() ||
		isGenericAppeal;
	const rule6Parties = appealDetails.appealRule6Parties;
	if (!shouldBeDisplayed || !rule6Parties || rule6Parties.length === 0) {
		return { id: 'rule-6-party-proofs', display: {} };
	}

	return {
		id: 'rule-6-party-proofs',
		display: {
			tableItems: rule6Parties
				.map((/** @type {Record<string, any>} */ rule6Party) => {
					const id = `rule-6-party-proof-${rule6Party.id}`;
					const text = `${rule6Party.serviceUser.organisationName} proof of evidence and witness`;
					const proof =
						appealDetails.documentationSummary?.rule6PartyProofs?.[rule6Party.serviceUserId];

					const { status, receivedAt, representationStatus, documentCount } =
						/** @type {Partial<WebDocumentationSummaryEntry>} */ (proof ?? {});
					const hasDocuments = (documentCount ?? 0) > 0;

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

					const actionId = 'rule-6-party-proofs-evidence';
					const proofBaseUrl = `${currentRoute}/proof-of-evidence/rule-6-party/${rule6Party.id}`;
					const hasProofs = (documentCount ?? 0) > 0;
					const actionHtml = isGenericAppeal
						? hasProofs
							? actionsHtml({
									id: actionId,
									text,
									hasDocuments,
									link: proofBaseUrl,
									editable: true,
									manageLink: `${proofBaseUrl}/manage-documents/${proof?.folderId}`,
									addLink: `${proofBaseUrl}/add-document`
								})
							: mapAddRepresentationSummaryActionLink(currentRoute, actionId, request, {
									id: rule6Party.id,
									serviceUser: rule6Party.serviceUser
								})
						: statusText !== 'Awaiting proof of evidence and witness'
							? mapRepresentationDocumentSummaryActionLink(
									currentRoute,
									status || undefined,
									representationStatus,
									actionId,
									request,
									{ id: rule6Party.id, serviceUser: rule6Party.serviceUser }
								)
							: mapAddRepresentationSummaryActionLink(currentRoute, actionId, request, {
									id: rule6Party.id,
									serviceUser: rule6Party.serviceUser
								});

					return documentationFolderTableItem({
						id,
						text,
						statusText: capitalize(statusText),
						receivedText,
						actionHtml
					}).display.tableItem;
				})
				.filter(isDefined)
		}
	};
};
