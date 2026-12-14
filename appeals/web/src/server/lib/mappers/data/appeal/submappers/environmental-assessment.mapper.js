import { dateISOStringToDisplayDate } from '#lib/dates.js';
import { documentCountText } from '#lib/mappers/data/appeal/common.js';
import { actionsHtml, documentationFolderTableItem } from '#lib/mappers/index.js';
import { isGenericAppealType } from '@pins/appeals/utils/appeal-type-checks.js';

/** @type {import('../mapper.js').SubMapper} */
export const mapEnvironmentalAssessment = (data) => {
	const { currentRoute, appealDetails } = data;
	const { eiaScreeningRequired, environmentalAssessment } = appealDetails;
	const screeningOpinionIndicatesEiaRequired =
		data.appellantCase?.screeningOpinionIndicatesEiaRequired;
	const isGeneric = isGenericAppealType(appealDetails.appealType);
	const id = 'environmental-assessment';
	if (
		!isGeneric &&
		(!environmentalAssessment || (!eiaScreeningRequired && !screeningOpinionIndicatesEiaRequired))
	) {
		return { id, display: {} };
	}

	const documents = environmentalAssessment?.documents?.filter(
		(doc) => !doc.latestDocumentVersion?.isDeleted
	);

	const latestReceivedDocument = documents?.reduce(
		(latestReceivedDocument, currentDocument) => {
			if (!latestReceivedDocument) {
				return currentDocument;
			}

			return latestReceivedDocument?.createdAt > currentDocument.createdAt
				? latestReceivedDocument
				: currentDocument;
		},
		{ createdAt: '' }
	);

	const text = 'Environmental services team review';
	const receivedText = isGeneric
		? undefined
		: documents?.length && latestReceivedDocument?.createdAt
			? dateISOStringToDisplayDate(latestReceivedDocument.createdAt)
			: 'Not applicable';

	const statusText = documentCountText(environmentalAssessment?.documentCount ?? 0);

	return documentationFolderTableItem({
		id,
		text,
		statusText,
		receivedText,
		actionHtml: actionsHtml({
			id,
			text,
			hasDocuments: !!documents?.length,
			link: `${currentRoute}/${id}`,
			editable: true,
			folderId: environmentalAssessment?.folderId
		}),
		actionHtmlClasses: 'govuk-!-width-one-quarter'
	});
};
