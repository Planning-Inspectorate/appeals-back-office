import { APPEAL_CASE_PRE_STATEMENTS_STATUS } from '#appeals/appeal.constants.js';
import { isStatePassed } from '#lib/appeal-status.js';
import {
	dateISOStringToDayMonthYearHourMinute,
	dateISOStringToDisplayDate,
	dateIsInThePast
} from '#lib/dates.js';
import { actionsHtml } from '#lib/mappers/components/instructions/folder.js';
import { documentCountText } from '#lib/mappers/data/appeal/common.js';
import { documentationFolderTableItem } from '#lib/mappers/index.js';
import { addBackLinkQueryToUrl } from '#lib/url-utilities.js';
import { APPEAL_REPRESENTATION_STATUS } from '@pins/appeals/constants/common.js';
import { isGenericAppealType } from '@pins/appeals/utils/appeal-type-checks.js';
import { APPEAL_CASE_STATUS } from '@planning-inspectorate/data-model';

/** @typedef {import('#appeals/appeal-details/appeal-details.types.d.ts').WebDocumentationSummaryEntry} WebDocumentationSummaryEntry */

/** @type {import('../mapper.js').SubMapper} */
export const mapIpComments = ({ appealDetails, currentRoute, request }) => {
	const isGenericAppeal = isGenericAppealType(appealDetails.appealType);

	const statementsCompleted =
		!APPEAL_CASE_PRE_STATEMENTS_STATUS.includes(appealDetails?.appealStatus) ||
		isStatePassed(appealDetails, APPEAL_CASE_STATUS.STATEMENTS);

	const { status, counts, receivedAt, documentCount, folderId } =
		/** @type {Partial<WebDocumentationSummaryEntry>} */ (
			appealDetails?.documentationSummary?.ipComments ?? {}
		);

	const publishedCount = counts?.[APPEAL_REPRESENTATION_STATUS.PUBLISHED] ?? 0;
	const noPublishedCommentsAfterStatements =
		status === 'received' && statementsCompleted && publishedCount === 0;
	const actionText = (() => {
		if (noPublishedCommentsAfterStatements || status === 'not_received') {
			return 'Add';
		}

		if (counts?.[APPEAL_REPRESENTATION_STATUS.AWAITING_REVIEW] ?? 0 > 0) {
			return 'Review';
		}

		return 'View';
	})();

	const statusText = (() => {
		if (isGenericAppeal) {
			return documentCountText(documentCount ?? 0);
		}
		if (!appealDetails.startedAt) {
			return 'Awaiting start date';
		}

		if (status === 'not_received') {
			return appealDetails.appealTimetable?.ipCommentsDueDate &&
				dateIsInThePast(
					dateISOStringToDayMonthYearHourMinute(appealDetails.appealTimetable.ipCommentsDueDate)
				)
				? 'No interested party comments received'
				: 'Awaiting interested party comments';
		}

		if (noPublishedCommentsAfterStatements) {
			return 'No interested party comments';
		}

		if (counts?.[APPEAL_REPRESENTATION_STATUS.PUBLISHED] ?? 0 > 0) {
			return 'Shared';
		}

		if (counts?.[APPEAL_REPRESENTATION_STATUS.AWAITING_REVIEW] ?? 0 > 0) {
			return 'Ready to review';
		}

		const numComments = counts?.[APPEAL_REPRESENTATION_STATUS.VALID] ?? 0;

		return `${numComments} interested party comment${numComments !== 1 ? 's' : ''}`;
	})();

	const receivedText = (() => {
		if (isGenericAppeal) {
			return undefined;
		}
		if (!appealDetails.startedAt) {
			return 'Not applicable';
		}

		const { ipCommentsDueDate } = appealDetails.appealTimetable ?? {};

		if (dateIsInThePast(dateISOStringToDayMonthYearHourMinute(ipCommentsDueDate))) {
			return `Deadline on ${dateISOStringToDisplayDate(ipCommentsDueDate)}`;
		}

		if (status === 'not_received') {
			return `Due by ${dateISOStringToDisplayDate(
				appealDetails.appealTimetable?.ipCommentsDueDate
			)}`;
		}

		if (
			(counts?.[APPEAL_REPRESENTATION_STATUS.VALID] ?? 0) === 0 &&
			(counts?.[APPEAL_REPRESENTATION_STATUS.INVALID] ?? 0) === 0
		) {
			return dateISOStringToDisplayDate(receivedAt);
		}

		return 'Not applicable';
	})();

	const actionHtml = isGenericAppeal
		? actionsHtml({
				id: 'ip-comments',
				text: 'Interested party comments',
				hasDocuments: (documentCount ?? 0) > 0,
				link: `${currentRoute}/interested-party-comments`,
				manageLink: addBackLinkQueryToUrl(request, `${currentRoute}/interested-party-comments`),
				addLink: `${currentRoute}/interested-party-comments/add-document`,
				editable: true,
				folderId
			})
		: `<a href="${addBackLinkQueryToUrl(
				request,
				`${currentRoute}/interested-party-comments${
					noPublishedCommentsAfterStatements || status === 'not_received' ? '/add/ip-details' : ''
				}`
			)}" data-cy="review-ip-comments" class="govuk-link">${actionText}<span class="govuk-visually-hidden"> interested party comments</span></a>`;

	return documentationFolderTableItem({
		id: 'ip-comments',
		text: 'Interested party comments',
		statusText,
		receivedText,
		actionHtml
	});
};
