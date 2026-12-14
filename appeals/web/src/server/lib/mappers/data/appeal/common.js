import {
	mapDocumentDownloadUrl,
	mapVirusCheckStatus
} from '#appeals/appeal-documents/appeal-documents.mapper.js';
import { APPEAL_CASE_PRE_STATEMENTS_STATUS } from '#appeals/appeal.constants.js';
import { isStatePassed } from '#lib/appeal-status.js';
import {
	dateIsInThePast,
	dateISOStringToDayMonthYearHourMinute,
	dateISOStringToDisplayDate
} from '#lib/dates.js';
import {
	APPEAL_PROOF_OF_EVIDENCE_STATUS,
	APPEAL_REPRESENTATION_STATUS
} from '@pins/appeals/constants/common.js';
import { APPEAL_CASE_STATUS, APPEAL_VIRUS_CHECK_STATUS } from '@planning-inspectorate/data-model';
import { mapFinalCommentRepresentationStatusToLabelText } from '../../../../lib/representation-utilities.js';
/**
 * @typedef {import('#appeals/appeal-details/appeal-details.types.js').WebAppeal} WebAppeal
 * @typedef {import('@pins/appeals.api').Appeals.SingleLPAQuestionnaireResponse} LPAQuestionnaireResponse
 */
/** @typedef {import('#appeals/appeal-details/appeal-details.types.d.ts').WebDocumentationSummaryEntry} WebDocumentationSummaryEntry */

/**
 * @typedef {{folderId: number, invalidReason?: string | null, documentId?: string | null,
 * documentName?: string | null, letterDate?: string | null, outcome?: string | null,
 * virusCheckStatus?: string | null}} Decision
 * */

/**
 * @param {WebAppeal} appealDetails
 * @param {string} [linkText]
 * @returns {string}
 */
export function generateDecisionDocumentDownloadHtml(appealDetails, linkText = 'View') {
	const virusCheckStatus = mapVirusCheckStatus(
		appealDetails.decision.virusCheckStatus || APPEAL_VIRUS_CHECK_STATUS.NOT_SCANNED
	);

	if (!virusCheckStatus.checked) {
		return '<strong class="govuk-tag govuk-tag--yellow">Virus scanning</strong>';
	}

	if (!virusCheckStatus.safe) {
		return '<strong class="govuk-tag govuk-tag--red">Virus detected</strong>';
	}

	return buildDecisionDocumentLinkHtml(appealDetails.appealId, appealDetails?.decision, linkText);
}

/**
 * @param {string | undefined} lpaQStatus
 * @returns {boolean}
 */
export const shouldDisplayChangeLinksForLPAQStatus = (lpaQStatus) =>
	!lpaQStatus || lpaQStatus !== 'not_received';

/**
 * @param {number} appealId
 * @param {Decision} decision
 * @param {string} linkText
 * @returns {string}
 */
export const buildDecisionDocumentLinkHtml = (appealId, decision, linkText) => {
	return `<a class="govuk-link" href="${
		decision?.documentId && decision?.documentName
			? mapDocumentDownloadUrl(appealId, decision.documentId, decision.documentName)
			: '#'
	}" target="_blank">${linkText}</a>`;
};

/**
 * @param {WebAppeal|LPAQuestionnaireResponse} appealDetails
 * @param {string} [status]
 * @param {string | null} [representationStatus]
 * @param {boolean} [isRedacted]
 * @returns {string}
 */
export const statementStatusText = (appealDetails, status, representationStatus, isRedacted) => {
	if (!appealDetails.startedAt) {
		return 'Awaiting start date';
	}

	if (status === 'not_received') {
		return appealDetails.appealTimetable?.lpaStatementDueDate &&
			dateIsInThePast(
				dateISOStringToDayMonthYearHourMinute(appealDetails.appealTimetable.lpaStatementDueDate)
			)
			? 'Overdue'
			: 'Awaiting statement';
	}

	switch (representationStatus?.toLowerCase()) {
		case 'awaiting_review':
			return 'Ready to review';
		case 'valid':
			return isRedacted ? 'Redacted and accepted' : 'Accepted';
		case 'incomplete':
			return 'Incomplete';
		case 'published':
			return 'Shared';
		default:
			return '';
	}
};

/**
 * @param {WebAppeal|LPAQuestionnaireResponse} appealDetails
 * @param {{status: string, receivedAt?: string | Date | null} | null | undefined} statement
 * @returns {string}
 */
export const statementReceivedText = (appealDetails, statement) => {
	if (!appealDetails.startedAt) {
		return 'Not applicable';
	}

	if (statement?.status === 'not_received') {
		return `Due by ${dateISOStringToDisplayDate(
			appealDetails.appealTimetable?.lpaStatementDueDate
		)}`;
	}

	const receivedAt =
		statement?.receivedAt instanceof Date
			? statement.receivedAt.toDateString()
			: statement?.receivedAt;

	return dateISOStringToDisplayDate(receivedAt);
};

/**
 * @param {string | undefined} status
 * @param {string | null | undefined} representationStatus
 * @returns {string}
 */
export const proofsStatusText = (status, representationStatus) => {
	switch (representationStatus?.toLowerCase()) {
		case APPEAL_REPRESENTATION_STATUS.VALID.toLowerCase():
			return 'Completed';
		case APPEAL_REPRESENTATION_STATUS.INCOMPLETE.toLowerCase():
			return 'Incomplete';
		case APPEAL_REPRESENTATION_STATUS.PUBLISHED.toLowerCase():
			return 'Shared';
		default:
			return status && status.toLowerCase() === APPEAL_PROOF_OF_EVIDENCE_STATUS.RECEIVED
				? APPEAL_PROOF_OF_EVIDENCE_STATUS.RECEIVED
				: 'Awaiting proof of evidence and witness';
	}
};

/**
 * @param {string} statusText
 * @param {string | Date | null | undefined} receivedAt
 * @param {string | null | undefined} dueDate
 * @returns {string}
 */
export const proofsReceivedText = (statusText, receivedAt, dueDate) => {
	if (statusText === 'Awaiting proof of evidence and witness') {
		return dueDate ? `Due by ${dateISOStringToDisplayDate(dueDate)}` : '';
	}

	return dateISOStringToDisplayDate(
		receivedAt instanceof Date ? receivedAt.toDateString() : receivedAt
	);
};

export const documentCountText = (count = 0) =>
	count ? `${count} document${count === 1 ? '' : 's'}` : 'No documents';

/**
 * @param {WebAppeal|LPAQuestionnaireResponse} appealDetails
 * @param {Partial<WebDocumentationSummaryEntry>} [summary]
 * @returns {boolean}
 */
export const noPublishedCommentsAfterStatements = (appealDetails, summary = {}) => {
	const statementsCompleted =
		!APPEAL_CASE_PRE_STATEMENTS_STATUS.includes(appealDetails?.appealStatus) ||
		isStatePassed(appealDetails, APPEAL_CASE_STATUS.STATEMENTS);
	return (
		summary.status === 'received' &&
		statementsCompleted &&
		(summary.counts?.[APPEAL_REPRESENTATION_STATUS.PUBLISHED] ?? 0) === 0
	);
};

/**
 * @param {WebAppeal|LPAQuestionnaireResponse} appealDetails
 * @param {Partial<WebDocumentationSummaryEntry>} [summary]
 * @returns {string}
 */
export const ipCommentsStatusText = (appealDetails, summary = {}) => {
	const { status, counts } = summary;
	if (!appealDetails.startedAt) return 'Awaiting start date';
	if (status === 'not_received') {
		const dueDate = appealDetails.appealTimetable?.ipCommentsDueDate;
		return dueDate && dateIsInThePast(dateISOStringToDayMonthYearHourMinute(dueDate))
			? 'No interested party comments received'
			: 'Awaiting interested party comments';
	}
	if (noPublishedCommentsAfterStatements(appealDetails, summary))
		return 'No interested party comments';
	if ((counts?.[APPEAL_REPRESENTATION_STATUS.PUBLISHED] ?? 0) > 0) return 'Shared';
	if ((counts?.[APPEAL_REPRESENTATION_STATUS.AWAITING_REVIEW] ?? 0) > 0) return 'Ready to review';
	const numComments = counts?.[APPEAL_REPRESENTATION_STATUS.VALID] ?? 0;
	return `${numComments} interested party comment${numComments !== 1 ? 's' : ''}`;
};

/**
 * @param {WebAppeal|LPAQuestionnaireResponse} appealDetails
 * @param {Partial<WebDocumentationSummaryEntry>} [summary]
 * @returns {string}
 */
export const ipCommentsReceivedText = (appealDetails, summary = {}) => {
	const { status, counts, receivedAt } = summary;
	if (!appealDetails.startedAt) return 'Not applicable';
	const { ipCommentsDueDate } = appealDetails.appealTimetable ?? {};
	if (dateIsInThePast(dateISOStringToDayMonthYearHourMinute(ipCommentsDueDate))) {
		return `Deadline on ${dateISOStringToDisplayDate(ipCommentsDueDate)}`;
	}
	if (status === 'not_received') return `Due by ${dateISOStringToDisplayDate(ipCommentsDueDate)}`;
	if (
		(counts?.[APPEAL_REPRESENTATION_STATUS.VALID] ?? 0) === 0 &&
		(counts?.[APPEAL_REPRESENTATION_STATUS.INVALID] ?? 0) === 0
	) {
		return dateISOStringToDisplayDate(receivedAt);
	}
	return 'Not applicable';
};

/**
 * @param {WebAppeal|LPAQuestionnaireResponse} appealDetails
 * @param {Partial<WebDocumentationSummaryEntry>} [summary]
 * @returns {string}
 */
export const finalCommentsStatusText = (appealDetails, summary = {}) => {
	if (!appealDetails.startedAt) return 'Awaiting start date';
	if (summary.status === 'not_received') {
		const due = appealDetails.appealTimetable?.finalCommentsDueDate;
		return due && dateIsInThePast(dateISOStringToDayMonthYearHourMinute(due))
			? 'No final comments'
			: 'Awaiting final comments';
	}
	return mapFinalCommentRepresentationStatusToLabelText(
		summary.representationStatus,
		summary.isRedacted
	);
};

/**
 * @param {WebAppeal|LPAQuestionnaireResponse} appealDetails
 * @param {Partial<WebDocumentationSummaryEntry>} [summary]
 * @returns {string}
 */
export const finalCommentsReceivedText = (appealDetails, summary = {}) => {
	if (!appealDetails.startedAt) return 'Not applicable';
	if (
		summary.status === 'not_received' ||
		summary.representationStatus === APPEAL_REPRESENTATION_STATUS.AWAITING_REVIEW
	) {
		return `Due by ${dateISOStringToDisplayDate(appealDetails.appealTimetable?.finalCommentsDueDate)}`;
	}
	return dateISOStringToDisplayDate(summary.receivedAt);
};
