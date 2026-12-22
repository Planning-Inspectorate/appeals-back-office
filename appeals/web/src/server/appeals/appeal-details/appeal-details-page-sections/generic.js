import { permissionNames } from '#environment/permissions.js';
import { isStatePassed } from '#lib/appeal-status.js';
import { userHasPermission } from '#lib/mappers/index.js';
import { isChildAppeal } from '#lib/mappers/utils/is-linked-appeal.js';
import { isDefined } from '#lib/ts-utilities.js';
import { APPEAL_CASE_PROCEDURE, APPEAL_CASE_STATUS } from '@planning-inspectorate/data-model';
import { getCaseContacts } from './common/case-contacts.js';
import { getCaseCosts } from './common/case-costs.js';
import { getCaseManagement } from './common/case-management.js';
import { getCaseOverview } from './common/case-overview.js';
import { getCaseTeam } from './common/case-team.js';
import { getSiteDetails } from './common/site-details.js';
import { getCaseHearing } from './s78/case-hearing.js';
import { getCaseInquiry } from './s78/case-inquiry.js';
import { removeAppealDetailsSectionComponentsActions } from './utils/index.js';

/**
 * @param {import('../appeal-details.types.js').WebAppeal} appealDetails
 * @param {{appeal: MappedInstructions}} mappedData
 * @param {import('express-session').Session & Partial<import('express-session').SessionData>} session
 * @returns {PageComponent[]}
 */
export function generateAppealDetailsPageComponents(appealDetails, mappedData, session) {
	const caseOverview = getCaseOverview(mappedData, appealDetails);

	const siteDetailsShouldBeHidden =
		isChildAppeal(appealDetails) ||
		!isStatePassed(appealDetails, APPEAL_CASE_STATUS.READY_TO_START) ||
		appealDetails.procedureType?.toLowerCase() === APPEAL_CASE_PROCEDURE.HEARING ||
		appealDetails.procedureType?.toLowerCase() === APPEAL_CASE_PROCEDURE.INQUIRY;

	const siteDetails = siteDetailsShouldBeHidden ? [] : getSiteDetails(mappedData, appealDetails);

	/** @type {PageComponent[]} */
	const caseTimetable = [
		{
			type: 'summary-list',
			parameters: {
				classes: 'appeal-case-timetable',
				rows: [
					mappedData.appeal.appealSubmittedDate?.display?.summaryListItem,
					mappedData.appeal.validAt?.display?.summaryListItem,
					mappedData.appeal.startedAt?.display?.summaryListItem,
					...(appealDetails.startedAt
						? [
								mappedData.appeal.lpaQuestionnaireDueDate?.display?.summaryListItem,
								mappedData.appeal.lpaStatementDueDate?.display?.summaryListItem,
								mappedData.appeal.ipCommentsDueDate?.display?.summaryListItem,
								mappedData.appeal.finalCommentDueDate?.display?.summaryListItem,
								mappedData.appeal.statementOfCommonGroundDueDate?.display?.summaryListItem,
								mappedData.appeal.planningObligationDueDate?.display?.summaryListItem,
								mappedData.appeal.proofOfEvidenceAndWitnessesDueDate?.display?.summaryListItem,
								mappedData.appeal.caseManagementConferenceDueDate?.display?.summaryListItem,
								mappedData.appeal.hearingDate?.display?.summaryListItem,
								mappedData.appeal.inquiryDate?.display?.summaryListItem
							]
						: [])
				].filter(isDefined)
			},
			wrapperHtml: {
				opening: '<h2 class="govuk-heading-l">Timetable</h2>',
				closing: ''
			}
		}
	];
	/** @type {PageComponent} */
	const caseDocumentation = {
		type: 'table',
		parameters: {
			head: [
				{ text: 'Documentation' },
				{ text: 'Status' },
				{ text: 'Action', classes: 'govuk-!-text-align-right' }
			],
			rows: [
				mappedData.appeal?.appellantStatement?.display.tableItem,
				mappedData.appeal?.lpaStatement.display?.tableItem,
				...(mappedData.appeal.rule6PartyStatements?.display?.tableItems || []),
				mappedData.appeal.ipComments.display.tableItem,
				mappedData.appeal.appellantFinalComments.display.tableItem,
				mappedData.appeal.lpaFinalComments.display.tableItem,
				mappedData.appeal.appellantProofOfEvidence.display.tableItem,
				mappedData.appeal.lpaProofOfEvidence.display.tableItem,
				...(mappedData.appeal.rule6PartyProofs?.display?.tableItems || []),
				mappedData.appeal?.hearingDocuments.display.tableItem,
				mappedData.appeal?.inquiryDocuments.display.tableItem,
				mappedData.appeal.inquiryEventDocuments.display.tableItem,
				mappedData.appeal?.supportingDocuments.display.tableItem,
				mappedData.appeal.environmentalAssessment.display.tableItem
			].filter(isDefined),
			firstCellIsHeader: true,
			attributes: {
				id: 'case-documentation-table'
			}
		},
		wrapperHtml: {
			opening: '<h2 class="govuk-heading-l">Documentation</h2>',
			closing: '',
			id: 'case-documentation'
		}
	};

	const caseCosts = !isChildAppeal(appealDetails) && getCaseCosts(mappedData);

	const caseContacts = getCaseContacts(mappedData);

	const caseTeam = !isChildAppeal(appealDetails) && getCaseTeam(mappedData);

	const caseManagement = getCaseManagement(mappedData);

	const caseHearing =
		!isChildAppeal(appealDetails) && getCaseHearing(mappedData, appealDetails, session);

	const caseInquiry =
		!isChildAppeal(appealDetails) && getCaseInquiry(mappedData, appealDetails, session);

	const pageComponents = [
		caseOverview,
		...(siteDetails ?? []),
		...(caseHearing ? [caseHearing] : []),
		...(caseInquiry ? [caseInquiry] : []),
		caseTimetable[0],
		caseDocumentation,
		...(caseCosts ? [caseCosts] : []),
		caseContacts,
		...(caseTeam ? [caseTeam] : []),
		caseManagement
	];

	if (
		!userHasPermission(permissionNames.viewCaseDetails, session) ||
		appealDetails.appealStatus === APPEAL_CASE_STATUS.AWAITING_TRANSFER
	) {
		removeAppealDetailsSectionComponentsActions(pageComponents);
	}

	return pageComponents;
}
