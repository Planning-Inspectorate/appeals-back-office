import { documentCountText } from '#lib/mappers/data/appeal/common.js';
import { actionsHtml, documentationFolderTableItem } from '#lib/mappers/index.js';
import { mapRepresentationDocumentSummaryActionLink } from '#lib/representation-utilities.js';
import { isDefined } from '#lib/ts-utilities.js';
import { isGenericAppealType } from '@pins/appeals/utils/appeal-type-checks.js';
import { APPEAL_CASE_PROCEDURE } from '@planning-inspectorate/data-model';
import { statementReceivedText, statementStatusText } from '../common.js';

/** @typedef {import('#appeals/appeal-details/appeal-details.types.d.ts').WebDocumentationSummaryEntry} WebDocumentationSummaryEntry */

/** @type {import('../mapper.js').SubMapper} */
export const mapRule6PartyStatements = ({ appealDetails, currentRoute, request }) => {
	const isGenericAppeal = isGenericAppealType(appealDetails.appealType);
	const shouldBeDisplayed =
		appealDetails.procedureType?.toLowerCase() === APPEAL_CASE_PROCEDURE.INQUIRY.toLowerCase() ||
		isGenericAppeal;
	const rule6Parties = appealDetails.appealRule6Parties;
	if (!shouldBeDisplayed || !rule6Parties || rule6Parties.length === 0) {
		return { id: 'rule-6-party-statements', display: {} };
	}

	return {
		id: 'rule-6-party-statements',
		display: {
			tableItems: rule6Parties
				.map((/** @type {Record<string, any>} */ rule6Party) => {
					const id = `rule-6-party-statement-${rule6Party.id}`;
					const text = `${rule6Party.serviceUser.organisationName} statement`;
					const statement =
						appealDetails.documentationSummary?.rule6PartyStatements?.[rule6Party.serviceUserId];

					const { status, representationStatus, isRedacted, documentCount } =
						/** @type {Partial<WebDocumentationSummaryEntry>} */ (statement ?? {});
					const hasDocuments = (documentCount ?? 0) > 0;
					const statementBaseUrl = `${currentRoute}/rule-6-party-statement/${rule6Party.id}`;

					const statusText = isGenericAppeal
						? documentCountText(documentCount ?? 0)
						: statementStatusText(appealDetails, status, representationStatus, isRedacted);
					const receivedText = isGenericAppeal
						? undefined
						: statementReceivedText(appealDetails, statement);
					const actionId = 'rule-6-party-statement';
					const actionHtml = isGenericAppeal
						? actionsHtml({
								id: actionId,
								text,
								hasDocuments,
								link: statementBaseUrl,
								editable: true,
								folderId: statement?.folderId,
								manageLink: `${statementBaseUrl}/manage-documents/${statement?.folderId}`,
								addLink: `${statementBaseUrl}/add-document`
							})
						: mapRepresentationDocumentSummaryActionLink(
								currentRoute,
								appealDetails?.documentationSummary?.rule6PartyStatements?.[
									rule6Party.serviceUserId
								]?.status,
								appealDetails?.documentationSummary?.rule6PartyStatements?.[
									rule6Party.serviceUserId
								]?.representationStatus,
								actionId,
								request,
								{ id: rule6Party.id, serviceUser: rule6Party.serviceUser }
							);
					return documentationFolderTableItem({
						id,
						text,
						statusText,
						receivedText,
						actionHtml
					}).display.tableItem;
				})
				.filter(isDefined)
		}
	};
};
