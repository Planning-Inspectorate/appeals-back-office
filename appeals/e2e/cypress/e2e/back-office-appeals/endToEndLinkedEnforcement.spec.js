// @ts-nocheck
/// <reference types="cypress"/>

import { appealsApiRequests } from '../../fixtures/appealsApiRequests.js';
import { users } from '../../fixtures/users';
import { HearingSectionPage } from '../../page_objects/caseDetails/hearingSectionPage';
import { CaseDetailsPage } from '../../page_objects/caseDetailsPage.js';
import { CaseHistoryPage } from '../../page_objects/caseHistory/caseHistoryPage.js';
import { DateTimeSection } from '../../page_objects/dateTimeSection';
import { ListCasesPage } from '../../page_objects/listCasesPage';
import { happyPathHelper } from '../../support/happyPathHelper.js';
import { getServiceUserId } from '../../support/utils/format.js';

const listCasesPage = new ListCasesPage();
const dateTimeSection = new DateTimeSection();
const caseDetailsPage = new CaseDetailsPage();
const caseHistoryPage = new CaseHistoryPage();
const hearingSectionPage = new HearingSectionPage();
const currentDate = new Date();

const originalAddress = {
	line1: 'e2e Hearing Test Address',
	line2: 'Hearing Street',
	town: 'Hearing Town',
	county: 'Somewhere',
	postcode: 'BS20 1BS'
};

const headers = {
	hearingEstimate: {
		checkDetails: 'Check details and add hearing estimates',
		estimateForm: 'Hearing estimates'
	},
	hearing: {
		checkDetails: 'Check details and set up hearing',
		estimationQuestion: 'Do you know the expected number of days to carry out the hearing?',
		addressQuestion: 'Do you know the address of where the hearing will take place?',
		addressForm: 'Address',
		dateTime: 'Date and time',
		confirmHearingCancellation: 'Confirm that you want to cancel the hearing'
	}
};

describe('Progress Enforcement Appeal to Decision', () => {
	beforeEach(() => {
		cy.login(users.appeals.caseAdmin);
	});

	let appeal;

	afterEach(() => {
		//cy.deleteAppeals(appeal);
	});

	it.only(`Completes a Linked Enforcement Appeal to decision`, () => {
		cy.createCase({
			...appealsApiRequests.enforcementLinkedSubmission.casedata
		}).then((caseObj) => {
			appeal = caseObj;

			const childAppeal = {
				reference: String(Number(appeal.reference) + 2),
				id: String(Number(appeal.id) + 2)
			};

			cy.addLpaqSubmissionToCase(caseObj);

			happyPathHelper.assignCaseOfficer(caseObj);
			caseDetailsPage.checkStatusOfCase('Validation', 0);

			caseDetailsPage.verifyAppealType('Enforcement notice appeal');

			happyPathHelper.reviewEnforcementAppellantCase(caseObj);
			caseDetailsPage.checkStatusOfCase('Ready to start', 0);

			happyPathHelper.startCaseWithProcedureType(caseObj, 'written');
			caseObj = childAppeal;

			happyPathHelper.changeEnforcementLeadAppeal(caseObj.reference);
			caseDetailsPage.checkLinkedStatusOfCase('Child', 1);
			happyPathHelper.viewCaseDetails(caseObj);
			caseDetailsPage.checkStatusOfCase('LPA questionnaire', 0);

			happyPathHelper.reviewS78Lpaq(caseObj);
			caseDetailsPage.checkStatusOfCase('Statements', 0);

			happyPathHelper.addThirdPartyComment(caseObj, true);
			caseDetailsPage.clickBackLink();
			happyPathHelper.addThirdPartyComment(caseObj, false);
			caseDetailsPage.clickBackLink();

			happyPathHelper.addLpaStatement(caseObj);
			cy.simulateStatementsDeadlineElapsed(caseObj);
			cy.reload();

			caseDetailsPage.shareCommentsAndStatements();
			caseDetailsPage.checkStatusOfCase('Final comments', 0);

			happyPathHelper.addLpaFinalComment(caseObj);
			cy.loadAppealDetails(caseObj).then((appealData) => {
				const serviceUserId = ((appealData?.appellant?.serviceUserId ?? 0) + 200000000).toString();
				happyPathHelper.addAppellantFinalComment(caseObj, serviceUserId);
			});
			cy.simulateFinalCommentsDeadlineElapsed(caseObj);
			cy.reload();
			caseDetailsPage.shareFinalComments();
			caseDetailsPage.checkStatusOfCase('Site visit ready to set up', 0);

			happyPathHelper.setupSiteVisitFromBanner(caseObj);
			cy.simulateSiteVisit(caseObj).then((caseObj) => {
				cy.reload();
			});
			caseDetailsPage.clickIssueDecision(caseObj);
			caseDetailsPage.selectRadioButtonByValue(caseDetailsPage.exactMatch('Split decision'));
			caseDetailsPage.clickButtonByText('Continue');
			caseDetailsPage.selectRadioButtonByValue(
				caseDetailsPage.exactMatch('Notice varied and upheld')
			);
			caseDetailsPage.clickButtonByText('Continue');
			caseDetailsPage.selectRadioButtonByValue(
				caseDetailsPage.exactMatch('Quashed on legal grounds')
			);
			caseDetailsPage.clickButtonByText('Continue');
			caseDetailsPage.selectRadioButtonByValue(caseDetailsPage.exactMatch('Split decision'));
			caseDetailsPage.clickButtonByText('Continue');

			caseDetailsPage.uploadSampleFile(caseDetailsPage.sampleFiles.pdf);
			caseDetailsPage.clickButtonByText('Continue');
			caseDetailsPage.selectRadioButtonByValue('No');
			caseDetailsPage.clickButtonByText('Continue');
			caseDetailsPage.selectRadioButtonByValue('No');
			caseDetailsPage.clickButtonByText('Continue');
			caseDetailsPage.clickButtonByText('Issue Decision');
			caseDetailsPage.validateBannerMessage('Success', 'Decision issued');
			caseDetailsPage.checkStatusOfCase('Complete', 0);
			caseHistoryPage.verifyCaseHistory('completedEnforcementSplit', caseObj.reference);
			caseDetailsPage.checkDecisionOutcome('Split decision');
			caseDetailsPage.viewDecisionLetter('View decision');
		});
	});

	it(`Completes an unLinked Enforcement Appeal to decision`, () => {
		cy.createCase({
			...appealsApiRequests.enforcementLinkedSubmission.casedata
		}).then((caseObj) => {
			appeal = caseObj;

			const childAppeal = {
				reference: String(Number(appeal.reference) + 2),
				id: String(Number(appeal.id) + 2)
			};

			cy.addLpaqSubmissionToCase(caseObj);
			happyPathHelper.assignCaseOfficer(caseObj);
			caseDetailsPage.checkStatusOfCase('Validation', 0);

			caseDetailsPage.verifyAppealType('Enforcement notice appeal');

			happyPathHelper.reviewEnforcementAppellantCase(caseObj);
			caseDetailsPage.checkStatusOfCase('Ready to start', 0);

			happyPathHelper.startCaseWithProcedureType(caseObj, 'written');
			caseDetailsPage.checkStatusOfCase('LPA questionnaire', 0);

			happyPathHelper.reviewS78Lpaq(caseObj);
			caseDetailsPage.checkStatusOfCase('Statements', 0);
			happyPathHelper.unlinkLeadEnforcementAppeal(caseObj.reference, childAppeal.reference);

			happyPathHelper.addThirdPartyComment(caseObj, true);
			caseDetailsPage.clickBackLink();
			happyPathHelper.addThirdPartyComment(caseObj, false);
			caseDetailsPage.clickBackLink();

			happyPathHelper.addLpaStatement(caseObj);
			cy.simulateStatementsDeadlineElapsed(caseObj);
			cy.reload();

			caseDetailsPage.shareCommentsAndStatements();
			caseDetailsPage.checkStatusOfCase('Final comments', 0);

			happyPathHelper.addLpaFinalComment(caseObj);
			cy.loadAppealDetails(caseObj).then((appealData) => {
				const serviceUserId = ((appealData?.appellant?.serviceUserId ?? 0) + 200000000).toString();
				happyPathHelper.addAppellantFinalComment(caseObj, serviceUserId);
			});
			cy.simulateFinalCommentsDeadlineElapsed(caseObj);
			cy.reload();
			caseDetailsPage.shareFinalComments();
			caseDetailsPage.checkStatusOfCase('Site visit ready to set up', 0);

			happyPathHelper.setupSiteVisitFromBanner(caseObj);
			cy.simulateSiteVisit(caseObj).then((caseObj) => {
				cy.reload();
			});
			caseDetailsPage.clickIssueDecision(caseObj);
			caseDetailsPage.selectRadioButtonByValue(caseDetailsPage.exactMatch('Split decision'));
			caseDetailsPage.clickButtonByText('Continue');
			caseDetailsPage.uploadSampleFile(caseDetailsPage.sampleFiles.pdf);
			caseDetailsPage.clickButtonByText('Continue');
			caseDetailsPage.selectRadioButtonByValue('No');
			caseDetailsPage.clickButtonByText('Continue');
			caseDetailsPage.selectRadioButtonByValue('No');
			caseDetailsPage.clickButtonByText('Continue');
			caseDetailsPage.clickButtonByText('Issue Decision');
			caseDetailsPage.validateBannerMessage('Success', 'Decision issued');
			caseDetailsPage.checkStatusOfCase('Complete', 0);
			caseDetailsPage.checkDecisionOutcome('Split decision');
			caseDetailsPage.viewDecisionLetter('View decision');
		});
	});

	it(`Completes a Linked Hearing Enforcement Appeal to decision`, () => {
		cy.createCase({
			...appealsApiRequests.enforcementLinkedSubmission.casedata
		}).then((caseObj) => {
			appeal = caseObj;

			const childAppeal = {
				reference: String(Number(appeal.reference) + 1),
				id: String(Number(appeal.id) + 1)
			};

			const childAppeal2 = {
				reference: String(Number(appeal.reference) + 3),
				id: String(Number(appeal.id) + 3)
			};

			cy.addLpaqSubmissionToCase(caseObj);

			happyPathHelper.assignCaseOfficer(caseObj);
			caseDetailsPage.checkStatusOfCase('Validation', 0);

			caseDetailsPage.verifyAppealType('Enforcement notice appeal');

			happyPathHelper.reviewEnforcementAppellantCase(caseObj);
			caseDetailsPage.checkStatusOfCase('Ready to start', 0);

			happyPathHelper.startCaseWithProcedureType(caseObj, 'hearing');
			caseObj = childAppeal;

			happyPathHelper.changeEnforcementLeadAppeal(caseObj.reference);
			caseDetailsPage.checkLinkedStatusOfCase('Child', 1);
			happyPathHelper.viewCaseDetails(caseObj);
			caseDetailsPage.checkStatusOfCase('LPA questionnaire', 0);
			hearingSectionPage.changeHearingAddress({ address: originalAddress });
			caseDetailsPage.clickButtonByText('Update hearing');

			happyPathHelper.reviewS78Lpaq(caseObj);
			caseDetailsPage.checkStatusOfCase('Statements', 0);

			happyPathHelper.addThirdPartyComment(caseObj, true);
			caseDetailsPage.clickBackLink();

			//wait for case details page to load before adding the next comment
			cy.waitForPage(`/appeal-details/${caseObj.id}`, 'Case details');

			happyPathHelper.addLpaStatement(caseObj);
			cy.waitForPage(`/appeal-details/${caseObj.id}`, 'Case details');
			cy.simulateStatementsDeadlineElapsed(caseObj);
			cy.reload();

			caseDetailsPage.shareCommentsAndStatements();
			caseDetailsPage.checkStatusOfCase('Final comments', 0);

			happyPathHelper.addLpaFinalComment(caseObj);
			cy.waitForPage(`/appeal-details/${caseObj.id}`, 'Case details');

			cy.loadAppealDetails(caseObj).then((appealData) => {
				cy.writeLog(`Linked hearing enforcement appeal details - ${JSON.stringify(appealData)}`); // Log the appeal data for debugging
				const serviceUserId = getServiceUserId(appealData); //((appealData?.appellant?.serviceUserId ?? 0) + 200000000).toString();
				happyPathHelper.addAppellantFinalComment(caseObj, serviceUserId);

				cy.waitForPage(`/appeal-details/${caseObj.id}`, 'Case details');
				cy.simulateFinalCommentsDeadlineElapsed(caseObj);
				cy.reload();
				caseDetailsPage.shareFinalComments();
				caseDetailsPage.checkStatusOfCase('Awaiting hearing', 0);

				caseObj = childAppeal2;
				happyPathHelper.changeEnforcementLeadAppeal(caseObj.reference);
				caseDetailsPage.checkLinkedStatusOfCase('Child', 1);
				caseDetailsPage.checkStatusOfCase('Awaiting hearing', 0);
				happyPathHelper.viewCaseDetails(caseObj);
				caseDetailsPage.checkStatusOfCase('Awaiting hearing', 0);

				happyPathHelper.advanceTo(
					caseObj,
					'AWAITING_EVENT',
					'ISSUE_DECISION',
					'ENFORCEMENT',
					'HEARING'
				);

				// issue decision for the lead appeal
				caseDetailsPage.clickIssueDecision(caseObj);
				caseDetailsPage.selectRadioButtonByValue(caseDetailsPage.exactMatch('Split decision'));
				caseDetailsPage.clickButtonByText('Continue');

				// need to load the appeal details again to get the updated linked appeals
				// can then use this to ensure are waiting for each of the linked appeals to be issued a decision before checking the case history
				cy.loadAppealDetails(caseObj).then((appealDataUpdated) => {
					// issue decision for the child appeals
					const decisionOptions = [
						'Notice varied and upheld',
						'Quashed on legal grounds',
						'Split decision'
					];

					appealDataUpdated.linkedAppeals.forEach((linkedAppeal, index) => {
						cy.waitForPage(
							`/issue-decision/${linkedAppeal.appealId}/decision`,
							`Decision for child appeal ${linkedAppeal.appealReference}`
						);

						caseDetailsPage.selectRadioButtonByValue(
							caseDetailsPage.exactMatch(decisionOptions[index])
						);

						caseDetailsPage.clickButtonByText('Continue');
					});
				});

				//issue decision as no costs not withdrawn
				happyPathHelper.issueDecision({
					costs: 'no costs not withdrawn',
					proceedToIssueDecision: false
				});

				// check the case history for the lead appeal to ensure that the decisions have been issued
				caseHistoryPage.verifyCaseHistory('completedEnforcementSplit', caseObj.reference);
				caseDetailsPage.checkDecisionOutcome('Split decision');
				caseDetailsPage.viewDecisionLetter('View decision');
			});
		});
	});
});
