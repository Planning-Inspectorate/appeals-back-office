import featureFlags from '#common/feature-flags.js';
import config from '#environment/config.js';
import { isStatePassed } from '#lib/appeal-status.js';
import { dateIsInThePast, dateISOStringToDayMonthYearHourMinute } from '#lib/dates.js';
import { isAwaitingLinkedAppeal, isChildAppeal } from '#lib/mappers/utils/is-linked-appeal.js';
import {
	APPEAL_PROOF_OF_EVIDENCE_STATUS,
	APPEAL_REPRESENTATION_STATUS,
	APPEAL_TYPE,
	FEATURE_FLAG_NAMES,
	PROCEDURE_TYPE_NAME
} from '@pins/appeals/constants/common.js';
import {
	DOCUMENT_STATUS_NOT_RECEIVED,
	DOCUMENT_STATUS_RECEIVED,
	SITE_VISIT_TYPE_ACCESS_REQUIRED,
	SITE_VISIT_TYPE_ACCOMPANIED,
	VALIDATION_OUTCOME_INCOMPLETE
} from '@pins/appeals/constants/support.js';
import {
	isAnyEnforcementAppealType,
	isGenericAppealType,
	isNetResidencesAppealType
} from '@pins/appeals/utils/appeal-type-checks.js';
import isAppellantStatementAppealType from '@pins/appeals/utils/is-appellant-statement-appeal-type.js';
import { normaliseProcedureType } from '@pins/appeals/utils/procedure-type.js';
import { APPEAL_CASE_PROCEDURE, APPEAL_CASE_STATUS } from '@planning-inspectorate/data-model';

/** @typedef {'addHorizonReference'|'awaitingEvent'|'appellantCaseOverdue'|'arrangeSiteVisit'|'assignCaseOfficer'|'awaitingAppellantUpdate'|'awaitingFinalComments'|'awaitingIpComments'|'awaitingLpaQuestionnaire'|'awaitingLpaStatement'|'awaitingLpaUpdate'|'awaitingLinkedAppeal'|'issueDecision'|'issueAppellantCostsDecision'|'issueLpaCostsDecision'|'lpaQuestionnaireOverdue'|'progressFromFinalComments' | 'progressHearingCaseWithNoRepsFromStatements' | 'progressHearingCaseWithNoRepsAndHearingSetUpFromStatements' |'progressFromStatements'|'reviewAppellantCase'|'reviewAppellantFinalComments'|'reviewIpComments'|'reviewLpaFinalComments'|'reviewLpaQuestionnaire'|'reviewLpaStatement'|'shareFinalComments'|'shareIpComments'|'shareStatements'|'shareCommentsAndStatements'|'startAppeal'|'updateLpaStatement'|'addHearingAddress'|'setupHearing'|'addResidencesNetChange'|'reviewLpaProofOfEvidence'|'reviewAppellantProofOfEvidence'|'progressToProofOfEvidenceAndWitnesses'|'awaitingProofOfEvidenceAndWitnesses'|'progressToInquiry'|'setupInquiry'|'addInquiryAddress'|'awaitingLpaProofOfEvidenceAndWitnesses'|'awaitingAppellantProofOfEvidenceAndWitnesses'|'awaitingAppellantStatement'|'appellantStatementAwaitingReview'|'awaitingRule6PartyStatement'|'reviewRule6PartyStatement'|'awaitingRule6PartyProofOfEvidence'|'reviewRule6PartyProofOfEvidence'|'addSiteVisitDateTime'|'addSiteVisitTime'|'enforcementNoticeAppealIncomplete'|'enforcementListedAppealIncomplete'|'updateAppellantStatement'|'appealValidated'|'procedureTypeChangedAwaitingDocuments'} AppealRequiredAction */

/** @typedef {import('@pins/appeals').CostsDecision} CostsDecision */
/** @typedef {import('#appeals/appeal-details/appeal-details.types.js').WebAppeal} WebAppeal */
/** @typedef {import('#appeals/personal-list/personal-list.mapper').PersonalListItem} PersonalListItem */

/**
 * @param {PersonalListItem | WebAppeal} appeal
 * @return {boolean}
 */
export function canDisplayAction(appeal) {
	if (!isChildAppeal(appeal)) {
		return true;
	}
	switch (appeal.appealStatus) {
		case APPEAL_CASE_STATUS.VALIDATION:
			return appeal.appealType !== APPEAL_TYPE.ENFORCEMENT_NOTICE;
		case APPEAL_CASE_STATUS.AWAITING_TRANSFER:
			return true;
		case APPEAL_CASE_STATUS.LPA_QUESTIONNAIRE:
			return appeal.appealType !== APPEAL_TYPE.ENFORCEMENT_NOTICE;
		case APPEAL_CASE_STATUS.EVENT:
			return false; // one site visit, hearing or inquiry event recorded against lead appeal
		default:
			return false;
	}
}

/**
 * This logic is documented in `docs/reference/appeal-action-required-logic.md`. Please ensure this document is kept updated to reflect any changes made in this function.
 * @param {WebAppeal|PersonalListItem} appealDetails
 * @param { 'summary'|'detail' } view
 * @returns {AppealRequiredAction[]}
 */
export function getRequiredActionsForAppeal(appealDetails, view) {
	/** @type {AppealRequiredAction[]} */
	const actions = [];

	if (isGenericAppealType(appealDetails.appealType)) {
		const hasDecision = 'decision' in appealDetails && Boolean(appealDetails.decision?.outcome);
		const isTerminalStatus = /** @type {string[]} */ ([
			APPEAL_CASE_STATUS.COMPLETE,
			APPEAL_CASE_STATUS.INVALID,
			APPEAL_CASE_STATUS.WITHDRAWN,
			APPEAL_CASE_STATUS.CLOSED,
			APPEAL_CASE_STATUS.TRANSFERRED
		]).includes(appealDetails.appealStatus);

		if (!isTerminalStatus && !hasDecision) {
			if (appealDetails.appealStatus === APPEAL_CASE_STATUS.READY_TO_START) {
				actions.push('startAppeal');
			}
			actions.push('issueDecision');
		}
		return actions;
	}

	const procedureType = normaliseProcedureType(appealDetails.procedureType);

	switch (appealDetails.appealStatus) {
		case APPEAL_CASE_STATUS.ASSIGN_CASE_OFFICER:
			actions.push('assignCaseOfficer');
			break;
		case APPEAL_CASE_STATUS.READY_TO_START:
			if (
				appealDetails.isS78Expedited &&
				!featureFlags.isFeatureActive(FEATURE_FLAG_NAMES.EXPEDITED_APPEALS_LPAQ)
			) {
				actions.push('appealValidated');
				break;
			}
			if (isAwaitingLinkedAppeal(appealDetails)) {
				actions.push('awaitingLinkedAppeal');
				break;
			}
			actions.push('startAppeal');
			break;
		case APPEAL_CASE_STATUS.AWAITING_TRANSFER:
			actions.push('addHorizonReference');
			break;
		case APPEAL_CASE_STATUS.AWAITING_EVENT:
			actions.push('awaitingEvent');
			break;
		case APPEAL_CASE_STATUS.EVENT:
			// appeal types that can't have hearings/inquiries have no procedure type set
			// i.e. HAS is null, S20 before feature flag is turned on is null etc.
			if (
				!procedureType ||
				procedureType?.toLowerCase() === APPEAL_CASE_PROCEDURE.WRITTEN.toLowerCase()
			) {
				// @ts-ignore
				if (!appealDetails.siteVisit?.visitType) {
					actions.push('arrangeSiteVisit');
				}
				break;
			}

			if (procedureType?.toLowerCase() === APPEAL_CASE_PROCEDURE.HEARING.toLowerCase()) {
				if (
					// @ts-ignore
					(view === 'detail' && !appealDetails.hearing) ||
					// @ts-ignore
					(view === 'summary' && !appealDetails.isHearingSetup)
				) {
					actions.push('setupHearing');
					break;
				}

				if (
					(view === 'detail' &&
						// @ts-ignore
						appealDetails.hearing &&
						// @ts-ignore
						!appealDetails.hearing?.addressId &&
						// @ts-ignore
						!appealDetails.hearing?.address) ||
					// @ts-ignore
					(view === 'summary' && !appealDetails.hasHearingAddress)
				) {
					actions.push('addHearingAddress');
					break;
				}
			}

			if (procedureType?.toLowerCase() === APPEAL_CASE_PROCEDURE.INQUIRY.toLowerCase()) {
				if (
					// @ts-ignore
					(view === 'detail' && !appealDetails.inquiry) ||
					// @ts-ignore
					(view === 'summary' && !appealDetails.isInquirySetup)
				) {
					actions.push('setupInquiry');
					break;
				}

				if (
					(view === 'detail' &&
						// @ts-ignore
						appealDetails.inquiry &&
						// @ts-ignore
						!appealDetails.inquiry?.addressId &&
						// @ts-ignore
						!appealDetails.inquiry?.address) ||
					// @ts-ignore
					(view === 'summary' && !appealDetails.hasInquiryAddress)
				) {
					actions.push('addInquiryAddress');
				}
			}
			break;
		case APPEAL_CASE_STATUS.ISSUE_DETERMINATION:
			actions.push('issueDecision');
			break;
		case APPEAL_CASE_STATUS.VALIDATION: {
			if (isAwaitingLinkedAppeal(appealDetails)) {
				actions.push('awaitingLinkedAppeal');
				break;
			}

			const appellantCaseOverdue =
				appealDetails.documentationSummary.appellantCase?.dueDate &&
				dateIsInThePast(
					dateISOStringToDayMonthYearHourMinute(
						appealDetails.documentationSummary.appellantCase?.dueDate
					)
				);
			const appellantCaseIncomplete =
				appealDetails.documentationSummary.appellantCase?.status === VALIDATION_OUTCOME_INCOMPLETE;
			const appellantCaseReceived =
				appealDetails.documentationSummary.appellantCase?.status === DOCUMENT_STATUS_RECEIVED;

			// This check determines whether procedureType has been changed to written rep (part 2) via the appellant case route
			// In this scenario a procedureType will only be present during validation if set via the /change-to-part-2 route
			// If procedureType value is present during validation we display the 'procedureTypeChangedAwaitingDocuments' banner

			const procedureChangedViaPart2Route = Boolean(
				appealDetails.procedureType === PROCEDURE_TYPE_NAME.WRITTEN_PART_2 && view === 'detail'
			);
			// if (procedureChangedViaPart2Route) {
			// 	actions.push('procedureTypeChangedAwaitingDocuments');
			// 	break;
			// }

			console.log('*****getRequiredActionsForAppeal*****');
			console.log('appellantCaseOverdue: ', appellantCaseOverdue);
			console.log('appellantCaseIncomplete: ', appellantCaseIncomplete);
			console.log('appellantCaseReceived: ', appellantCaseReceived);
			console.log('procedureChangedViaPart2Route: ', procedureChangedViaPart2Route);
			console.log('');

			if (appellantCaseOverdue) {
				actions.push('appellantCaseOverdue');
			} else if (appellantCaseIncomplete) {
				if (
					isAnyEnforcementAppealType(appealDetails.appealType) &&
					// @ts-ignore
					(appealDetails.enforcementNoticeInvalid === 'yes' ||
						// @ts-ignore
						appealDetails.enforcementNotice?.appealOutcome?.enforcementNoticeInvalid)
				) {
					const banner =
						appealDetails.appealType === APPEAL_TYPE.ENFORCEMENT_LISTED_BUILDING
							? 'enforcementListedAppealIncomplete'
							: 'enforcementNoticeAppealIncomplete';
					actions.push(banner);
				} else {
					actions.push('awaitingAppellantUpdate');
				}
			} else if (appellantCaseReceived) {
				if (procedureChangedViaPart2Route) {
					actions.push('procedureTypeChangedAwaitingDocuments');
					actions.push('awaitingAppellantUpdate');
				} else {
					actions.push('reviewAppellantCase');
				}
			}

			console.log('actions: ', actions);

			break;
		}
		case APPEAL_CASE_STATUS.LPA_QUESTIONNAIRE: {
			// @ts-ignore
			if (isAwaitingLinkedAppeal(appealDetails)) {
				actions.push('awaitingLinkedAppeal');
				break;
			}
			const lpaQuestionnaireStatus = appealDetails.documentationSummary.lpaQuestionnaire?.status;

			if (lpaQuestionnaireStatus && lpaQuestionnaireStatus === DOCUMENT_STATUS_NOT_RECEIVED) {
				const lpaQuestionnaireDueDate =
					appealDetails.documentationSummary.lpaQuestionnaire?.dueDate;
				const lpaQuestionnaireOverdue =
					lpaQuestionnaireDueDate &&
					dateIsInThePast(dateISOStringToDayMonthYearHourMinute(lpaQuestionnaireDueDate));

				if (lpaQuestionnaireOverdue) {
					actions.push('lpaQuestionnaireOverdue');
				} else {
					actions.push('awaitingLpaQuestionnaire');
				}
			} else {
				const lpaQuestionnaireIncomplete =
					lpaQuestionnaireStatus && lpaQuestionnaireStatus === VALIDATION_OUTCOME_INCOMPLETE;

				if (lpaQuestionnaireIncomplete) {
					actions.push('awaitingLpaUpdate');
				} else {
					actions.push('reviewLpaQuestionnaire');
				}
			}
			break;
		}
		case APPEAL_CASE_STATUS.STATEMENTS: {
			const ipCommentsCounts = appealDetails.documentationSummary.ipComments?.counts;
			const ipCommentsAwaitingReviewCount =
				ipCommentsCounts?.[APPEAL_REPRESENTATION_STATUS.AWAITING_REVIEW];
			const ipCommentsDueDate = appealDetails?.appealTimetable?.ipCommentsDueDate;
			const ipCommentsAwaitingReview =
				ipCommentsAwaitingReviewCount && ipCommentsAwaitingReviewCount > 0;
			const ipCommentsDueDatePassed =
				!ipCommentsDueDate ||
				dateIsInThePast(dateISOStringToDayMonthYearHourMinute(ipCommentsDueDate));

			const lpaStatementStatus = appealDetails.documentationSummary.lpaStatement?.status;
			const lpaStatementRepresentationStatus =
				appealDetails.documentationSummary.lpaStatement?.representationStatus;
			const lpaStatementNotReceived =
				!lpaStatementStatus || lpaStatementStatus === DOCUMENT_STATUS_NOT_RECEIVED;
			const lpaStatementAwaitingReview =
				lpaStatementRepresentationStatus &&
				lpaStatementRepresentationStatus === APPEAL_REPRESENTATION_STATUS.AWAITING_REVIEW;
			const lpaStatementIncomplete =
				lpaStatementRepresentationStatus &&
				lpaStatementRepresentationStatus === APPEAL_REPRESENTATION_STATUS.INCOMPLETE;
			const statementsDueDate = appealDetails?.appealTimetable?.lpaStatementDueDate;
			const statementsDueDatePassed =
				!statementsDueDate ||
				dateIsInThePast(dateISOStringToDayMonthYearHourMinute(statementsDueDate));

			const appellantStatementStatus =
				appealDetails.documentationSummary.appellantStatement?.status;
			const appellantStatementRepresentationStatus =
				appealDetails.documentationSummary.appellantStatement?.representationStatus;
			const appellantStatementNotReceived =
				!appellantStatementStatus || appellantStatementStatus === DOCUMENT_STATUS_NOT_RECEIVED;
			const appellantStatementAwaitingReview =
				appellantStatementRepresentationStatus &&
				appellantStatementRepresentationStatus === APPEAL_REPRESENTATION_STATUS.AWAITING_REVIEW;
			const appellantStatementIncomplete =
				appellantStatementRepresentationStatus &&
				appellantStatementRepresentationStatus === APPEAL_REPRESENTATION_STATUS.INCOMPLETE;

			const appellantStatementEnabled =
				config.featureFlags.featureFlagAppellantStatement &&
				isAppellantStatementAppealType(appealDetails.appealType);
			const rule6PartyStatements = appealDetails.documentationSummary.rule6PartyStatements || {};
			const rule6StatementRepresentationStatuses = Object.values(rule6PartyStatements).map(
				(statement) => statement.representationStatus
			);
			const rule6StatementAwaitingReview = rule6StatementRepresentationStatuses.some(
				(status) => status === APPEAL_REPRESENTATION_STATUS.AWAITING_REVIEW
			);
			const rule6StatementNotReceived = Object.values(rule6PartyStatements).some(
				(item) => item.status === DOCUMENT_STATUS_NOT_RECEIVED
			);

			const allReviewsCompleted =
				!ipCommentsAwaitingReview &&
				!lpaStatementAwaitingReview &&
				(!appellantStatementEnabled || !appellantStatementAwaitingReview) &&
				!rule6StatementAwaitingReview;
			const hasIPComments = Boolean(ipCommentsCounts?.valid && ipCommentsCounts?.valid > 0);
			const hasStatements =
				lpaStatementRepresentationStatus === APPEAL_REPRESENTATION_STATUS.VALID ||
				lpaStatementRepresentationStatus === APPEAL_REPRESENTATION_STATUS.INCOMPLETE ||
				(appellantStatementEnabled &&
					(appellantStatementRepresentationStatus === APPEAL_REPRESENTATION_STATUS.VALID ||
						appellantStatementRepresentationStatus === APPEAL_REPRESENTATION_STATUS.INCOMPLETE)) ||
				rule6StatementRepresentationStatuses.some(
					(status) =>
						status === APPEAL_REPRESENTATION_STATUS.VALID ||
						status === APPEAL_REPRESENTATION_STATUS.INCOMPLETE
				);

			if (ipCommentsDueDatePassed && statementsDueDatePassed && allReviewsCompleted) {
				if (hasIPComments && hasStatements) {
					actions.push('shareCommentsAndStatements');
				} else if (hasIPComments) {
					actions.push('shareIpComments');
				} else if (hasStatements) {
					actions.push('shareStatements');
				} else {
					actions.push('progressFromStatements');
				}

				if (lpaStatementIncomplete) {
					actions.push('updateLpaStatement');
				}
			} else {
				if (ipCommentsAwaitingReview) {
					actions.push('reviewIpComments');
				} else if (!ipCommentsDueDatePassed) {
					actions.push('awaitingIpComments');
				}

				if (lpaStatementNotReceived) {
					actions.push('awaitingLpaStatement');
				} else if (lpaStatementAwaitingReview) {
					actions.push('reviewLpaStatement');
				} else if (lpaStatementIncomplete) {
					actions.push('updateLpaStatement');
				}

				if (appellantStatementEnabled) {
					if (appellantStatementNotReceived && statementsDueDate) {
						actions.push('awaitingAppellantStatement');
					} else if (appellantStatementAwaitingReview) {
						actions.push('appellantStatementAwaitingReview');
					} else if (appellantStatementIncomplete) {
						actions.push('updateAppellantStatement');
					}
				}

				if (rule6StatementNotReceived) {
					actions.push('awaitingRule6PartyStatement');
				}
				if (rule6StatementAwaitingReview) {
					actions.push('reviewRule6PartyStatement');
				}
			}

			break;
		}
		case APPEAL_CASE_STATUS.FINAL_COMMENTS: {
			const finalCommentsDueDate = appealDetails?.appealTimetable?.finalCommentsDueDate;
			const finalCommentsDueDatePassed =
				!finalCommentsDueDate ||
				dateIsInThePast(dateISOStringToDayMonthYearHourMinute(finalCommentsDueDate));

			const appellantFinalCommentsStatus =
				appealDetails.documentationSummary.appellantFinalComments?.status;
			const appellantFinalCommentsRepresentationStatus =
				appealDetails.documentationSummary.appellantFinalComments?.representationStatus;
			const appellantFinalCommentsReceived =
				appellantFinalCommentsStatus === DOCUMENT_STATUS_RECEIVED;
			const appellantFinalCommentsAwaitingReview =
				appellantFinalCommentsReceived &&
				appellantFinalCommentsRepresentationStatus === APPEAL_REPRESENTATION_STATUS.AWAITING_REVIEW;
			const appellantFinalCommentsToShare =
				appellantFinalCommentsRepresentationStatus === APPEAL_REPRESENTATION_STATUS.VALID;

			const lpaFinalCommentsStatus = appealDetails.documentationSummary.lpaFinalComments?.status;
			const lpaFinalCommentsRepresentationStatus =
				appealDetails.documentationSummary.lpaFinalComments?.representationStatus;
			const lpaFinalCommentsReceived = lpaFinalCommentsStatus === DOCUMENT_STATUS_RECEIVED;
			const lpaFinalCommentsAwaitingReview =
				lpaFinalCommentsReceived &&
				lpaFinalCommentsRepresentationStatus === APPEAL_REPRESENTATION_STATUS.AWAITING_REVIEW;
			const lpaFinalCommentsToShare =
				lpaFinalCommentsRepresentationStatus === APPEAL_REPRESENTATION_STATUS.VALID;

			if (!appellantFinalCommentsAwaitingReview && !lpaFinalCommentsAwaitingReview) {
				if (finalCommentsDueDatePassed) {
					if (appellantFinalCommentsToShare || lpaFinalCommentsToShare) {
						actions.push('shareFinalComments');
					} else {
						actions.push('progressFromFinalComments');
					}
				} else {
					actions.push('awaitingFinalComments');
				}
			} else {
				if (appellantFinalCommentsAwaitingReview) {
					actions.push('reviewAppellantFinalComments');
				}
				if (lpaFinalCommentsAwaitingReview) {
					actions.push('reviewLpaFinalComments');
				}
			}
			break;
		}
		case APPEAL_CASE_STATUS.COMPLETE:
		case APPEAL_CASE_STATUS.WITHDRAWN: {
			if (appealDetails.costsDecision?.awaitingAppellantCostsDecision) {
				actions.push('issueAppellantCostsDecision');
			}
			if (appealDetails.costsDecision?.awaitingLpaCostsDecision) {
				actions.push('issueLpaCostsDecision');
			}
			break;
		}
		case APPEAL_CASE_STATUS.EVIDENCE: {
			const proofOfEvidenceDueDate =
				appealDetails?.appealTimetable?.proofOfEvidenceAndWitnessesDueDate;
			const proofOfEvidenceDueDatePassed =
				!proofOfEvidenceDueDate ||
				dateIsInThePast(dateISOStringToDayMonthYearHourMinute(proofOfEvidenceDueDate));
			const lpaProofOfEvidenceDone = [
				APPEAL_REPRESENTATION_STATUS.VALID,
				APPEAL_REPRESENTATION_STATUS.INCOMPLETE
			].includes(appealDetails.documentationSummary?.lpaProofOfEvidence?.representationStatus);
			const appellantProofOfEvidenceDone = [
				APPEAL_REPRESENTATION_STATUS.VALID,
				APPEAL_REPRESENTATION_STATUS.INCOMPLETE
			].includes(
				appealDetails.documentationSummary?.appellantProofOfEvidence?.representationStatus
			);
			const lpaProofOfEvidenceReceived =
				appealDetails.documentationSummary?.lpaProofOfEvidence?.status ===
				APPEAL_PROOF_OF_EVIDENCE_STATUS.RECEIVED;
			const appellantProofOfEvidenceReceived =
				appealDetails.documentationSummary?.appellantProofOfEvidence?.status ===
				APPEAL_PROOF_OF_EVIDENCE_STATUS.RECEIVED;
			const lpaProofOfEvidenceAwaitingReview =
				lpaProofOfEvidenceReceived && !lpaProofOfEvidenceDone;
			const appellantProofOfEvidenceAwaitingReview =
				appellantProofOfEvidenceReceived && !appellantProofOfEvidenceDone;

			const rule6PartyProofOfEvidence = appealDetails.documentationSummary.rule6PartyProofs || {};
			const rule6ProofOfEvidenceRepresentationStatuses = Object.values(
				rule6PartyProofOfEvidence
			).map((poe) => poe.representationStatus);
			const rule6ProofOfEvidenceAwaitingReview = rule6ProofOfEvidenceRepresentationStatuses.some(
				(status) => status === APPEAL_REPRESENTATION_STATUS.AWAITING_REVIEW
			);
			const rule6ProofOfEvidenceNotReceived = Object.values(rule6PartyProofOfEvidence).some(
				(item) => item.status === DOCUMENT_STATUS_NOT_RECEIVED
			);

			if (!appellantProofOfEvidenceDone && appellantProofOfEvidenceReceived) {
				actions.push('reviewAppellantProofOfEvidence');
			}
			if (!lpaProofOfEvidenceDone && lpaProofOfEvidenceReceived) {
				actions.push('reviewLpaProofOfEvidence');
			}

			const hasPendingProofReviews =
				lpaProofOfEvidenceAwaitingReview ||
				appellantProofOfEvidenceAwaitingReview ||
				rule6ProofOfEvidenceAwaitingReview;

			if (proofOfEvidenceDueDatePassed) {
				if (!hasPendingProofReviews) {
					actions.push('progressToInquiry');
				}
			} else if (!lpaProofOfEvidenceReceived && !appellantProofOfEvidenceReceived) {
				actions.push('awaitingProofOfEvidenceAndWitnesses');
			} else if (!lpaProofOfEvidenceReceived) {
				actions.push('awaitingLpaProofOfEvidenceAndWitnesses');
			} else if (!appellantProofOfEvidenceReceived) {
				actions.push('awaitingAppellantProofOfEvidenceAndWitnesses');
			}

			if (rule6ProofOfEvidenceNotReceived) {
				actions.push('awaitingRule6PartyProofOfEvidence');
			}
			if (rule6ProofOfEvidenceAwaitingReview) {
				actions.push('reviewRule6PartyProofOfEvidence');
			}

			break;
		}
		default:
			break;
	}

	if (
		isStatePassed(appealDetails, APPEAL_CASE_STATUS.LPA_QUESTIONNAIRE) &&
		isNetResidencesAppealType(appealDetails.appealType) &&
		appealDetails.numberOfResidencesNetChange === null &&
		!isChildAppeal(appealDetails) &&
		appealDetails.appealStatus &&
		![
			APPEAL_CASE_STATUS.INVALID,
			APPEAL_CASE_STATUS.WITHDRAWN,
			APPEAL_CASE_STATUS.TRANSFERRED
			// @ts-ignore
		].includes(appealDetails.appealStatus)
	) {
		actions.push('addResidencesNetChange');
	}

	// @ts-ignore
	const siteVisit = appealDetails?.siteVisit;
	if (siteVisit && siteVisit.visitType) {
		if (!siteVisit.visitDate) {
			actions.push('addSiteVisitDateTime');
		} else if (
			(siteVisit.visitType === SITE_VISIT_TYPE_ACCOMPANIED ||
				siteVisit.visitType === SITE_VISIT_TYPE_ACCESS_REQUIRED) &&
			!siteVisit.visitStartTime
		) {
			actions.push('addSiteVisitTime');
		}
	}

	return actions;
}
