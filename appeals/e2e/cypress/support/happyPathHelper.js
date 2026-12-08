// @ts-nocheck

import { users } from '../fixtures/users';
import { Page } from '../page_objects/basePage.js';
import { CaseDetailsPage } from '../page_objects/caseDetailsPage.js';
import { CYASection } from '../page_objects/cyaSection.js';
import { DateTimeSection } from '../page_objects/dateTimeSection';
import { FileDateAndRedactionStatusComponent } from '../page_objects/fileDateAndRedactionStatusComponent.js';
import { ListCasesPage } from '../page_objects/listCasesPage';
import { ProcedureTypePage } from '../page_objects/procedureTypePage';
import { FileUploader } from '../page_objects/shared.js';
import { BANNER_TYPES, ELIGIBLE_COSTS, HEADINGS, SUCCESS_MESSAGES } from './consts.js';
import { FLOWS, STATUSES } from './flows';
import { urlPaths } from './urlPaths.js';
import { formatDateAndTime } from './utils/format.js';

// import type definitions for use as parameter types for better autocompletion and type checking
/** @typedef {import("./typeDefinitions.js").RepresentationUploadOptions} RepresentationUploadOptions */
/** @typedef {import("./typeDefinitions.js").Status} Status */
/** @typedef {import("./typeDefinitions.js").AppealType} AppealType */
/** @typedef {import("./typeDefinitions.js").ProcedureType} ProcedureType */

const basePage = new Page();
const caseDetailsPage = new CaseDetailsPage();
const dateTimeSection = new DateTimeSection();
const listCasesPage = new ListCasesPage();
const fileUploader = new FileUploader();
const procedureTypePage = new ProcedureTypePage();
const fileDateAndRedactionStatusComponent = new FileDateAndRedactionStatusComponent();
const cyaSection = new CYASection();

let sampleFiles = fileUploader.sampleFiles;
let pdf = sampleFiles.pdf;

const defaultHearingProperties = {
	date: null,
	setDate: true, // As CO user will normally enter a date (even if estimate), default to true
	setEstimatedDays: false,
	estimatedDays: 1,
	startCase: true
};

export const happyPathHelper = {
	viewCaseDetails(caseObj) {
		cy.visit(`${urlPaths.caseDetails}/${caseObj.id}`);
	},
	assignCaseOfficer(caseObj) {
		cy.visit(`${urlPaths.caseDetails}/${caseObj.id}`);
		caseDetailsPage.clickAssignCaseOfficer();
		caseDetailsPage.searchForCaseOfficer('case');
		caseDetailsPage.chooseSummaryListValue(users.appeals.caseAdmin.email);
		caseDetailsPage.clickButtonByText('Assign case officer');
		caseDetailsPage.validateBannerMessage('Success', 'Case officer assigned');
		caseDetailsPage.verifyAnswerSummaryValue(users.appeals.caseAdmin.email);
	},
	reviewAppellantCase(caseObj) {
		cy.visit(`${urlPaths.caseDetails}/${caseObj.id}`);
		caseDetailsPage.clickReviewAppellantCase();
		caseDetailsPage.selectRadioButtonByValue('Valid');
		caseDetailsPage.clickButtonByText('Continue');
		cy.intercept('POST', '**/appellant-case/valid/date').as('confirmValidDate');
		caseDetailsPage.clickButtonByText('Confirm');
		cy.wait('@confirmValidDate');
	},
	reviewEnforcementAppellantCase(caseObj) {
		cy.writeLog(`** Reviewing enforcement appellant case for case ID: ${caseObj.id}`);
		let dueDate = new Date();

		cy.visit(`${urlPaths.caseDetails}/${caseObj.id}`);
		caseDetailsPage.clickReviewAppellantCase();
		caseDetailsPage.selectRadioButtonByValue('Valid');
		caseDetailsPage.clickButtonByText('Continue');

		caseDetailsPage.selectRadioButtonByValue('Yes');
		caseDetailsPage.clickButtonByText('Continue');

		//Do you want to add any other information?
		cy.waitForPage('/enforcement/other-information', 'Do you want to add any other information?');

		caseDetailsPage.selectRadioButtonByValue('No');
		caseDetailsPage.clickButtonByText('Continue');

		/*caseDetailsPage.selectRadioButtonByValue('No');
		caseDetailsPage.clickButtonByText('Continue');*/

		dateTimeSection.enterValidDate(dueDate);
		caseDetailsPage.clickButtonByText('Continue');
		caseDetailsPage.clickButtonByText('Mark appeal as valid');
	},

	reviewLpaq(caseObj, state = 'Complete') {
		cy.visit(`${urlPaths.caseDetails}/${caseObj.id}`);
		caseDetailsPage.clickReviewLpaq();
		caseDetailsPage.selectRadioButtonByValue(state);
		caseDetailsPage.clickButtonByText('Confirm');
	},
	reviewS78Lpaq(caseObj, state = 'Complete') {
		cy.visit(`${urlPaths.caseDetails}/${caseObj.id}`);
		caseDetailsPage.clickReviewLpaq();
		caseDetailsPage.selectRadioButtonByValue(state);
		caseDetailsPage.clickButtonByText('Confirm');
		caseDetailsPage.selectRadioButtonByValue('Yes');
		caseDetailsPage.clickButtonByText('Continue');
	},

	startCase(caseObj) {
		cy.visit(`${urlPaths.caseDetails}/${caseObj.id}`);
		caseDetailsPage.clickReadyToStartCase();
		caseDetailsPage.clickButtonByText('Confirm');
	},

	startCaseWithProcedureType(caseObj, procedureType, linkedCase = false) {
		if (procedureType === 'hearing') {
			return happyPathHelper.startS78HearingCase(caseObj, procedureType);
		} else if (procedureType === 'inquiry') {
			return happyPathHelper.startS78InquiryCase(caseObj, procedureType);
		} else if (procedureType === 'part 1') {
			return happyPathHelper.startS78Part1Case(caseObj, procedureType);
		}
		happyPathHelper.viewCaseDetails(caseObj);
		cy.visit(`${urlPaths.caseDetails}/${caseObj.id}`);
		caseDetailsPage.clickReadyToStartCase();
		procedureTypePage.verifyNoProcedureTypeSelected(
			procedureType !== 'written',
			procedureType.toLowerCase() === 'part 1',
			true
		);
		caseDetailsPage.selectRadioButtonByValue(procedureType);
		caseDetailsPage.clickButtonByText('Continue');
		caseDetailsPage.clickButtonByText('Start case');
	},

	startS78HearingCase(
		caseObj,
		procedureType,
		hearingProperties = {
			date: null,
			setDate: true,
			setEstimatedDays: false,
			estimatedDays: 1,
			startCase: true
		}
	) {
		// merge hearingProperties with defaultHearingProperties to get default values plus any overrides
		hearingProperties = {
			...defaultHearingProperties,
			...hearingProperties
		};

		cy.writeLog(`Starting S78 hearing case with properties: ${JSON.stringify(hearingProperties)}`);

		// proceed to setup hearing
		happyPathHelper.viewCaseDetails(caseObj);
		caseDetailsPage.clickReadyToStartCase();
		caseDetailsPage.selectRadioButtonByValue(procedureType);
		caseDetailsPage.clickButtonByText('Continue');

		// select whether the date and time of the hearing is known or not based on the hearingProperties
		const dateTimeKnown = hearingProperties.setDate ? 'yes' : 'no';
		caseDetailsPage.selectRadioButtonByValue(dateTimeKnown);
		caseDetailsPage.clickButtonByText('Continue');

		// set date if set to true in hearing properties, otherwise skip to estimated days question
		// if hearing date is provided in the properties, use it, otherwise calculate a date 2 business days in the future and use that
		// we wrap either the provided date or the calculated date in a Cypress promise to ensure that the rest of the code waits for the date
		// to be available before proceeding
		if (hearingProperties.setDate) {
			const datePromise = hearingProperties.date
				? cy.wrap(hearingProperties.date)
				: cy.getBusinessActualDate(new Date(), 2);

			// set hearing date and time
			datePromise.then((date) => {
				dateTimeSection.enterHearingDate(date);
				dateTimeSection.enterHearingTime(date.getHours(), date.getMinutes());
				caseDetailsPage.clickButtonByText('Continue');
			});
		}

		// check if estimated hearing days is known and if so enter estimated hearing days
		const knowEstimatedDays = hearingProperties.setEstimatedDays ? 'Yes' : 'No';
		caseDetailsPage.selectRadioButtonByValue(knowEstimatedDays);
		if (hearingProperties.setEstimatedDays) {
			cy.get('#hearing-estimation-days').clear().type(hearingProperties.estimatedDays.toString());
		}
		caseDetailsPage.clickButtonByText('Continue');

		// check if should start case as part of hearing setup
		if (hearingProperties.startCase) {
			caseDetailsPage.clickButtonByText('Start case');
		}
	},

	startS78InquiryCase(caseObj, procedureType) {
		cy.visit(`${urlPaths.caseDetails}/${caseObj.id}`);
		caseDetailsPage.clickReadyToStartCase();
		caseDetailsPage.selectRadioButtonByValue(procedureType);
		caseDetailsPage.clickButtonByText('Continue');
		//dateTimeSection.enterDueDate();
		//caseDetailsPage.clickButtonByText('Continue');
		//caseDetailsPage.selectRadioButtonByValue('Yes');
		//caseDetailsPage.clickButtonByText('Continue');
	},

	startS78Part1Case(caseObj, procedureType) {
		cy.visit(`${urlPaths.caseDetails}/${caseObj.id}`);
		caseDetailsPage.clickReadyToStartCase();
		caseDetailsPage.selectRadioButtonByValue(procedureType);
		caseDetailsPage.clickButtonByText('Continue');
		caseDetailsPage.clickButtonByText('Start case');
	},
	reviewLPaStatement(caseObj, reviewProperties = { progressText: 'Progress case' }) {
		happyPathHelper.reviewS78Lpaq(caseObj);
		caseDetailsPage.checkStatusOfCase('Statements', 0);
		happyPathHelper.addThirdPartyComment(caseObj, true);
		caseDetailsPage.clickBackLink();
		happyPathHelper.addThirdPartyComment(caseObj, false);
		caseDetailsPage.clickBackLink();
		happyPathHelper.addLpaStatement(caseObj);
		cy.simulateStatementsDeadlineElapsed(caseObj);
		cy.reload();
		caseDetailsPage.basePageElements.bannerLink().click();
		caseDetailsPage.clickButtonByText(reviewProperties.progressText);
		caseDetailsPage.validateBannerMessage('Success', 'Comments and statements shared');
	},

	relateAppeals(caseObj, caseObjToLink) {
		caseDetailsPage.clickAddRelatedAppeals();
		caseDetailsPage.fillInput(caseObjToLink.reference);
		caseDetailsPage.clickButtonByText('Continue');
		caseDetailsPage.selectRadioButtonByValue('Yes, relate this appeal to ' + caseObj.reference);
		caseDetailsPage.clickButtonByText('Continue');
		caseDetailsPage.validateBannerMessage('Success', 'Related appeal added');
	},

	validateBackNavigationFlow(navigationConfig) {
		cy.writeLog(`Validating back navigation flow with config: ${JSON.stringify(navigationConfig)}`);

		// if clickBackFirst is true, it means we need to click back before checking the first header, otherwise we check the first header immediately
		if (navigationConfig.clickBackFirst) {
			caseDetailsPage.clickBackLink();
		}

		navigationConfig?.headers?.forEach((header, index) => {
			const isLast = index === navigationConfig.headers.length - 1;

			caseDetailsPage.checkHeading(header);

			// if it's not the last header, we click back to navigate to the next header. If it is the last header, we only click back if clickBackLast is true
			if (!isLast || navigationConfig.clickBackLast) {
				caseDetailsPage.clickBackLink();
			}
		});
	},

	/**
	 * Uploads a representation document with the specified options.
	 * @param {RepresentationUploadOptions} - The options for uploading a representation document.
	 */
	uploadRepresentation({
		fileName = sampleFiles.document,
		fileDate = new Date(),
		redactionStatus = 'redacted',
		cyaHeading = 'Check your answers',
		cyaCTAText = 'Confirm',
		cyaFileNameField = cyaSection.cyaSectionFields.file
	} = {}) {
		cy.writeLog(
			`Uploading representation with:
			file: ${fileName}
			date: ${fileDate}
			redaction status: ${redactionStatus}
			CYA heading: ${cyaHeading}
			CYA file name field: ${cyaFileNameField}
			CYA CTA text: ${cyaCTAText}`
		);

		// get date and redaction status values to use for verification on the CYA page
		const formattedFileDate = formatDateAndTime(fileDate);
		const redactionStatusLabel =
			fileDateAndRedactionStatusComponent.getRedactionStatusLabel(redactionStatus);

		// upload the file and click continue to go to the date and redaction status page
		fileUploader.uploadFiles(fileName);
		fileDateAndRedactionStatusComponent.clickButtonByText('Continue');

		// check that the date field is pre-populated with the current date and time, and select redaction status
		// then proceed to the CYA page
		fileDateAndRedactionStatusComponent.checkDateIsPopulated(fileDate);
		fileDateAndRedactionStatusComponent.selectRedactionOption(redactionStatus);
		fileDateAndRedactionStatusComponent.clickButtonByText('Confirm');

		// verify heading on cya page
		cyaSection.checkHeading(cyaHeading);

		/* verify the file name, date received and redaction status on the CYA page
		The file name field is passed in as a parameter to allow for different field names
		depending on the type of representation being uploaded */
		cyaSection.verifyAnswerUpdated({
			field: cyaFileNameField,
			value: fileName
		});
		cyaSection.verifyAnswerUpdated({
			field: cyaSection.cyaSectionFields.dateReceived,
			value: formattedFileDate.date
		});
		cyaSection.verifyAnswerUpdated({
			field: cyaSection.cyaSectionFields.redactionStatus,
			value: redactionStatusLabel
		});

		// click the confirm button on the CYA page to complete the upload
		cyaSection.clickButtonByText(cyaCTAText);
	},

	changeStartDate(caseObj) {
		caseDetailsPage.clickChangeStartDate();
		caseDetailsPage.clickButtonByText('Confirm');
	},

	validVisitDate() {
		let visitDate = new Date();
		visitDate.setMonth(visitDate.getMonth() + 10); // TODO What is a suitable dynamic date to use here?
		return visitDate;
	},

	getYesterday() {
		const date = new Date();
		date.setDate(date.getDate() - 1);
		return date;
	},

	uploadDocAppellantCase(caseObj, document = sampleFiles.document) {
		cy.visit(`${urlPaths.caseDetails}/${caseObj.id}`);
		happyPathHelper.assignCaseOfficer(caseObj);
		caseDetailsPage.clickReviewAppellantCase();
		caseDetailsPage.clickAddAgreementToChangeDescriptionEvidence();
		fileUploader.uploadFiles(document);
		caseDetailsPage.clickButtonByText('Continue');
		caseDetailsPage.clickButtonByText('Confirm');
		caseDetailsPage.clickButtonByText('Confirm');
		caseDetailsPage.validateBannerMessage(
			'Success',
			'Agreement to change description evidence added'
		);
		caseDetailsPage.verifyAnswerSummaryValue(document);
	},

	manageDocsAppellantCase(caseObj) {
		cy.visit(`${urlPaths.caseDetails}/${caseObj.id}`);
		happyPathHelper.uploadDocAppellantCase(caseObj);
		cy.simulateDocumentsScanComplete(caseObj);
		cy.reloadUntilVirusCheckComplete();
		caseDetailsPage.clickManageAgreementToChangeDescriptionEvidence();
		caseDetailsPage.clickLinkByText('View and edit');
		caseDetailsPage.clickButtonByText('upload a new version');
		fileUploader.uploadFiles(sampleFiles.document2);
		caseDetailsPage.clickButtonByText('Continue');
		caseDetailsPage.clickButtonByText('Confirm');
		caseDetailsPage.clickButtonByText('Confirm');
		caseDetailsPage.validateBannerMessage(
			'Success',
			'Agreement to change description evidence updated'
		);
	},

	uploadDocsLpaq(bannerMessage = 'Document added') {
		caseDetailsPage.clickReviewLpaq();
		caseDetailsPage.clickAddNotifyingParties();
		fileUploader.uploadFiles(sampleFiles.document);
		caseDetailsPage.clickButtonByText('Continue');
		caseDetailsPage.clickButtonByText('Confirm');
		caseDetailsPage.clickButtonByText('Confirm');
		caseDetailsPage.validateConfirmationPanelMessage(
			'Success',
			'Who was notified about the application added'
		);
	},

	uploadDocVersionLpaq(caseObj) {
		caseDetailsPage.clickManageNotifyingParties();

		// Simulate the completion of the documents scan
		cy.simulateDocumentsScanComplete(caseObj);

		caseDetailsPage.clickLinkByText('View and edit');
		caseDetailsPage.clickButtonByText('Upload a new version');
		fileUploader.uploadFiles(sampleFiles.document2);
		caseDetailsPage.clickButtonByText('Continue');
		caseDetailsPage.clickButtonByText('Confirm');
		caseDetailsPage.clickButtonByText('Confirm');
		caseDetailsPage.validateConfirmationPanelMessage(
			'Success',
			'Who was notified about the application updated'
		);
	},

	removeDocLpaq(caseObj) {
		caseDetailsPage.clickManageNotifyingParties();

		// Simulate the completion of the documents scan
		cy.simulateDocumentsScanComplete(caseObj);

		caseDetailsPage.clickLinkByText('View and edit');
		caseDetailsPage.clickButtonByText('Remove current version');
		caseDetailsPage.selectRadioButtonByValue('Yes');
		caseDetailsPage.clickButtonByText('Continue');
		caseDetailsPage.validateBannerMessage(
			'Success',
			'Who was notified about the application removed'
		);
	},

	addThirdPartyComment(caseObj, state) {
		cy.addRepresentation(caseObj, 'interestedPartyComment', null).then((caseObj) => {
			cy.reload();
			caseDetailsPage.reviewIpComments(state);
			cy.waitForPage(urlPaths.interestedPartyComments, HEADINGS.interestedPartyComments);

			const message = state ? SUCCESS_MESSAGES.commmentAccepted : SUCCESS_MESSAGES.commentRejected;
			caseDetailsPage.validateBannerMessage(BANNER_TYPES.success, message);
		});
	},

	addLpaStatement(caseObj, isAllocationPageExist = true) {
		cy.addRepresentation(caseObj, 'lpaStatement', null).then((caseObj) => {
			cy.reload();
			caseDetailsPage.reviewLpaStatement(isAllocationPageExist);
		});
	},

	addLpaFinalComment(caseObj) {
		cy.addRepresentation(caseObj, 'lpaFinalComment', null).then((caseObj) => {
			cy.reload();
			caseDetailsPage.reviewFinalComment('LPA');
		});
	},

	addAppellantFinalComment(caseObj, serviceUserId) {
		cy.addRepresentation(caseObj, 'appellantFinalComment', serviceUserId).then((caseObj) => {
			cy.reload();
			caseDetailsPage.reviewFinalComment('appellant');
		});
	},

	shareFinalComments(caseObj) {
		caseDetailsPage.basePageElements.bannerLink().click();
		caseDetailsPage.clickButtonByText('Share final comments');
		caseDetailsPage.checkStatusOfCase('Site visit ready to set up', 0);
	},

	progressSiteVisit(caseObj) {
		caseDetailsPage.clickSetUpSiteVisitType();
		caseDetailsPage.selectRadioButtonByValue(caseDetailsPage.exactMatch('Accompanied'));
		caseDetailsPage.clickButtonByText('Continue');
		caseDetailsPage.selectRadioButtonByValue(caseDetailsPage.exactMatch('Yes'));
		caseDetailsPage.clickButtonByText('Continue');
		dateTimeSection.enterVisitDate(happyPathHelper.validVisitDate());
		dateTimeSection.enterVisitStartTime('08', '00');
		dateTimeSection.enterVisitEndTime('12', '00');
		caseDetailsPage.clickButtonByText('Continue');
		caseDetailsPage.clickButtonByText('Set up site visit');
		caseDetailsPage.validateBannerMessage('Success', 'Site visit set up');
		cy.simulateSiteVisit(caseObj).then((caseObj) => {
			cy.reload();
		});
	},

	setupSiteVisitFromBanner(caseObj) {
		caseDetailsPage.clickSiteVisitBanner();
		caseDetailsPage.selectRadioButtonByValue(caseDetailsPage.exactMatch('Accompanied'));
		caseDetailsPage.clickButtonByText('Continue');
		dateTimeSection.enterVisitDate(happyPathHelper.validVisitDate());
		dateTimeSection.enterVisitStartTime('08', '00');
		dateTimeSection.enterVisitEndTime('12', '00');
		caseDetailsPage.clickButtonByText('Continue');
		caseDetailsPage.clickButtonByText('Set up site visit');
		caseDetailsPage.validateBannerMessage('Success', 'Site visit set up');
	},

	/**
	 * Verifies the preview email details for the given element.
	 * The element would typically be a <details> element that contains the email subject and body, for example a preview email section in the case history.
	 * It checks if the email subject and body are present in the preview email section, and also checks for any appeal details if provided.
	 * @param {HTMLElement} element - the HTML element representing the email preview.
	 * @param {string} emailSubject - the expected email subject.
	 * @param {string} emailBody - the expected email body.
	 * @param {Object} appealDetails - an object containing optional appeal details to check, for example timeable details for an inquiry or hearing.
	 */
	verifyPreviewEmail(element, emailSubject, emailBody, appealDetails = null) {
		// Initial state of the element should be collapsed
		cy.wrap(element).should('not.have.attr', 'open');

		// Expand and verify that the details section is visible
		cy.wrap(element).find('span').click();
		cy.wrap(element).should('have.attr', 'open');
		cy.wrap(element).find('.govuk-details__text').should('be.visible');

		// check email subject if provided
		if (emailSubject) {
			//cy.wrap(element).find('.govuk-details__text').should('contain', emailSubject);
			cy.wrap(element)
				.find('.govuk-details__text')
				.invoke('text')
				.then((text) => {
					expect(text.toLowerCase()).to.contain(emailSubject.toLowerCase());
				});
		}

		// check email body if provided
		if (emailBody) {
			cy.wrap(element)
				.find('.govuk-details__text')
				.invoke('text')
				.then((text) => {
					expect(text.toLowerCase()).to.contain(emailBody.toLowerCase());
				});
		}

		// are there appeal details to check (e.g. for inquiry or hearing)
		if (appealDetails) {
			Object.keys(appealDetails).forEach((key) => {
				const appealValue = `${formatCamelCaseToWords(key)}: ${appealDetails[key]}`;
				cy.wrap(element).find('.govuk-details__text').should('contain', appealValue);
			});
		}

		// Collapse and verify that the details section is no longer visible
		cy.wrap(element).find('span').click();
		cy.wrap(element).should('not.have.attr', 'open');
	},

	/**
	 * Issues a decision on the case with the specified parameters.
	 * @param {*} param0 object containing the decision parameters:
	 * @param {string} decision - The decision to issue (default: 'Allowed').
	 * @param {string} costs - The costs to issue (default: 'both costs').
	 * @param {boolean} proceedToIssueDecision - Whether to proceed to issue the decision (default: true).
	 * @param {boolean} appellantCostsBool - Whether to issue appellant costs (default: true).
	 * @param {boolean} lpaCostsBool - Whether to issue LPA costs (default: true).
	 */
	issueDecision({
		decision = 'Allowed',
		costs = 'both costs',
		proceedToIssueDecision = true,
		appellantCostsBool = true,
		lpaCostsBool = true
	} = {}) {
		if (proceedToIssueDecision) {
			caseDetailsPage.clickIssueDecision();
			caseDetailsPage.selectRadioButtonByValue(caseDetailsPage.exactMatch(decision));
			caseDetailsPage.clickButtonByText('Continue');
		}

		fileUploader.uploadFiles(sampleFiles.pdf);
		caseDetailsPage.clickButtonByText('Continue');

		const issueCosts = (bool) => {
			if (bool) {
				basePage.selectRadioButtonByValue('Yes');
				basePage.clickButtonByText('Continue');
				fileUploader.uploadFiles(sampleFiles.pdf);
				fileUploader.clickButtonByText('Continue');
			} else {
				basePage.selectRadioButtonByValue('No');
				basePage.clickButtonByText('Continue');
			}
		};

		if (costs === ELIGIBLE_COSTS.both || costs === ELIGIBLE_COSTS.appellantOnly) {
			issueCosts(appellantCostsBool);
		}

		if (costs === ELIGIBLE_COSTS.both || costs === ELIGIBLE_COSTS.lpaOnly) {
			issueCosts(lpaCostsBool);
		}

		// if are not any costs and are not withdrawn then proceed through default flow
		if (costs === ELIGIBLE_COSTS.noCostsNotWithdrawn) {
			// appellant costs decision
			cy.waitForPage(urlPaths.appellantCostDecision, HEADINGS.appellantCostDecision);
			caseDetailsPage.selectRadioButtonByValue('No');
			caseDetailsPage.clickButtonByText('Continue');

			// lpa costs decision
			cy.waitForPage(urlPaths.lpaCostDecision, HEADINGS.lpaCostDecision);
			caseDetailsPage.selectRadioButtonByValue('No');
			caseDetailsPage.clickButtonByText('Continue');
		}

		//CYA
		caseDetailsPage.clickButtonByText('Issue decision');

		//Banner
		caseDetailsPage.validateBannerMessage('Success', 'Decision issued');
		caseDetailsPage.checkStatusOfCase('Complete', 0);
	},

	issueInvalidDecision(decisionLetter, costs, appellantCostsBool = true, lpaCostsBool = true) {
		caseDetailsPage.clickIssueDecision();
		caseDetailsPage.selectRadioButtonByValue(caseDetailsPage.exactMatch('Invalid'));
		caseDetailsPage.clickButtonByText('Continue');

		const issueCosts = (bool) => {
			if (bool) {
				basePage.selectRadioButtonByValue('Yes');
				basePage.clickButtonByText('Continue');
				fileUploader.uploadFiles(sampleFiles.pdf);
				fileUploader.clickButtonByText('Continue');
			} else {
				basePage.selectRadioButtonByValue('No');
				basePage.clickButtonByText('Continue');
			}
		};

		if (decisionLetter) {
			caseDetailsPage.selectRadioButtonByValue('Yes');
			caseDetailsPage.clickButtonByText('Continue');
			fileUploader.uploadFiles(sampleFiles.pdf);
			caseDetailsPage.clickButtonByText('Continue');
		} else {
			//skips letter upload
			issueCosts(false);
			caseDetailsPage.fillTextArea('The appeal is invalid because of X reason', 0);
			caseDetailsPage.clickButtonByText('Continue');
		}

		//this is not for which costs are issued but which costs are eligible to be issued
		const eligibleCosts = {
			both: 'both costs',
			appellantOnly: 'appellant only',
			lpaOnly: 'lpa only',
			noCosts: 'no costs'
		};

		if (costs === eligibleCosts.both || costs === eligibleCosts.appellantOnly) {
			issueCosts(appellantCostsBool);
		}

		if (costs === eligibleCosts.both || costs === eligibleCosts.lpaOnly) {
			issueCosts(lpaCostsBool);
		}

		//CYA
		caseDetailsPage.clickButtonByText('Issue decision');

		//Banner
		decisionLetter
			? caseDetailsPage.validateBannerMessage('Success', 'Decision issued')
			: caseDetailsPage.validateBannerMessage('Success', 'Appeal marked as invalid');

		caseDetailsPage.checkStatusOfCase('Invalid', 0);
	},

	issueLinkedAppealDecisions(
		decision,
		numOfChildren,
		route,
		appellantCostsBool = true,
		lpaCostsBool = true
	) {
		const issueMainDecision = (numOfChildren, decision) => {
			caseDetailsPage.clickIssueDecision();
			for (let i = 0; i <= numOfChildren; i++) {
				basePage.selectRadioButtonByValue(basePage.exactMatch(decision));
				basePage.clickButtonByText('Continue');
			}

			fileUploader.uploadFiles(sampleFiles.pdf);
			fileUploader.clickButtonByText('Continue');
		};

		const issueCosts = (bool) => {
			if (bool) {
				basePage.selectRadioButtonByValue('Yes');
				basePage.clickButtonByText('Continue');
				fileUploader.uploadFiles(sampleFiles.pdf);
				fileUploader.clickButtonByText('Continue');
			} else {
				basePage.selectRadioButtonByValue('No');
				basePage.clickButtonByText('Continue');
			}
		};

		//this is not for which costs are issued but which costs are eligible to be issued
		const eligibleCosts = {
			both: 'both costs',
			appellantOnly: 'appellant only',
			lpaOnly: 'lpa only',
			noCosts: 'no costs'
		};

		issueMainDecision(numOfChildren, decision);

		if (route === eligibleCosts.both || route === eligibleCosts.appellantOnly) {
			issueCosts(appellantCostsBool);
		}

		if (route === eligibleCosts.both || route === eligibleCosts.lpaOnly) {
			issueCosts(lpaCostsBool);
		}

		//CYA
		basePage.clickButtonByText('Issue decision');

		//Banner & inset text
		caseDetailsPage.validateBannerMessage('Success', 'Decision issued');
		caseDetailsPage.checkStatusOfCase('Complete', 0);
	},

	issueAppellantCostsDecision() {
		caseDetailsPage.clickIssueAppellantCostsDecision();
		fileUploader.uploadFiles(sampleFiles.pdf);
		caseDetailsPage.clickButtonByText('Continue');
		caseDetailsPage.clickButtonByText('Issue appellant costs decision');
	},

	issueLpaCostsDecision() {
		caseDetailsPage.clickIssueLpaCostsDecision();
		fileUploader.uploadFiles(sampleFiles.pdf);
		caseDetailsPage.clickButtonByText('Continue');
		caseDetailsPage.clickButtonByText('Issue lpa costs decision');
	},

	addAppellantCostWithdrawal() {
		caseDetailsPage.clickAddAppellantWithdrawal();
		fileUploader.uploadFiles(pdf);
		fileUploader.clickButtonByText('Continue');
		fileUploader.clickButtonByText('Confirm');
		fileUploader.clickButtonByText('Confirm');
	},

	addLpaCostWithdrawal() {
		cy.intercept('POST', '**/costs/lpa/withdrawal/check-your-answers/**').as('submitWithdrawal');

		caseDetailsPage.clickAddLpaWithdrawal();
		fileUploader.uploadFiles(pdf);
		fileUploader.clickButtonByText('Continue');
		fileUploader.clickButtonByText('Confirm');
		cy.wait(5000);
		fileUploader.clickButtonByText('Confirm');
	},

	addLinkedAppeal(leadcaseObj, childcaseObj, firstLink = true) {
		caseDetailsPage.clickAddLinkedAppeal();
		basePage.fillInput(childcaseObj.reference);
		basePage.clickButtonByText('Continue');

		if (firstLink) {
			basePage.selectRadioButtonByValue(leadcaseObj.reference);
			basePage.clickButtonByText('Continue');
		} else {
			basePage.verifyRowExists('Which is the lead appeal?', false);
		}

		//CYA
		basePage.clickButtonByText('Add linked appeal');

		//case details
		caseDetailsPage.validateBannerMessage('Success', 'Linked appeal added');
	},

	changeAppealType(appealType) {
		caseDetailsPage.clickChangeAppealType();
		basePage.chooseRadioBtnByValue(basePage.exactMatch(appealType));
		basePage.clickButtonByText('Continue');
		cy.waitForPage('/resubmit', 'Does the appellant need to resubmit the appeal?');
		basePage.selectRadioButtonByValue('No');
		basePage.clickButtonByText('Continue');
		basePage.clickButtonByText('Update appeal type');
		caseDetailsPage.validateBannerMessage('Success', 'Appeal type updated');
	},

	changeAppealTypeResubmit(appealType) {
		caseDetailsPage.clickChangeAppealType();
		basePage.chooseRadioBtnByValue(basePage.exactMatch(appealType));
		basePage.clickButtonByText('Continue');
		cy.waitForPage('/resubmit', 'Does the appellant need to resubmit the appeal?');
		basePage.selectRadioButtonByValue('Yes');
		basePage.clickButtonByText('Continue');
		basePage.clickButtonByText('Continue');
		cy.getBusinessActualDate(new Date(), 28).then((futureDate) => {
			dateTimeSection.enterChangeAppealTypeResubmissionDate(futureDate);
		});
		basePage.clickButtonByText('Continue');
		basePage.clickButtonByText('Mark appeal as invalid');
		caseDetailsPage.validateBannerMessage('Success', 'Appeal marked as invalid');
	},

	addNetResidences(option, number) {
		caseDetailsPage.clickAddNetResidence();
		basePage.selectRadioButtonByValue(option);
		basePage.fillInput(number);
		basePage.clickButtonByText('Save and return');
		basePage.validateBannerMessage('Success', 'Number of residential units added');
	},

	unlinkLeadEnforcementAppeal(caseObj, childAppeal) {
		caseDetailsPage.clickManageLinkedAppeal();
		caseDetailsPage.clickUnlinkLeadAppeal(caseObj);
		caseDetailsPage.selectRadioButtonByValue(childAppeal);
		caseDetailsPage.clickButtonByText('Continue');
		caseDetailsPage.clickButtonByText('Unlink lead appeal');
		basePage.validateBannerMessage('Success', 'Appeal unlinked');
	},

	unlinkFirstChildEnforcementAppeal(childAppeal) {
		caseDetailsPage.clickManageLinkedAppeal();
		caseDetailsPage.clickUnlinkFirstChildAppeal(childAppeal);
		caseDetailsPage.clickButtonByText('Confirm');
		basePage.validateBannerMessage('Success', 'Appeal unlinked');
	},

	changeEnforcementLeadAppeal(caseObj) {
		caseDetailsPage.clickManageLinkedAppeal();
		caseDetailsPage.clickLinkByText('Change lead appeal');
		caseDetailsPage.selectRadioButtonByValue(caseObj);
		caseDetailsPage.clickButtonByText('Continue');
		caseDetailsPage.clickButtonByText('Update lead appeal');
		basePage.validateBannerMessage('Success', 'Lead appeal changed');
	},

	/**
	 * @param {*} caseObj
	 * @param {Status} currentStatus current status of the case
	 * @param {Status} targetStatus target status to advance the case to
	 * @param {AppealType} appealType type of appeal (e.g. 'HOUSEHOLDER', 'ENFORCEMENT', etc.) to determine the flow to use for advancing the case
	 * @param {ProcedureType} procedureType type of procedure (e.g. 'WRITTEN', 'HEARING', 'INQUIRY') to determine the flow to use for advancing the case
	 * @param {boolean} [loadCaseDetails=true] whether or not to load case details page after advancing to a status
	 */

	advanceTo(
		caseObj,
		currentStatus,
		targetStatus,
		appealType,
		procedureType = 'WRITTEN',
		loadCaseDetails = true
	) {
		cy.writeLog(`**Advancing case ${caseObj.id} from ${currentStatus} to ${targetStatus}`);

		// define the base actions for each status that can be used to advance the case to the next status in the flow.
		// These are the common actions that are used across different flows, but some flows might have additional actions
		// that are specific to that flow and those will be defined in the FLOWS object in the flows.js file
		const baseActions = {
			[STATUSES.ASSIGN_CASE_OFFICER]: (c) => cy.assignCaseOfficerViaApi(c),
			[STATUSES.VALIDATION]: (c) =>
				cy.getBusinessActualDate(new Date(), 0).then((date) => {
					cy.updateAppealDetailsViaApi(caseObj, {
						validationOutcome: 'valid',
						validAt: date
					});
				}),
			[STATUSES.READY_TO_START]: (c, appealType, procedureType) => {
				if (procedureType === 'HEARING') {
					cy.getBusinessActualDate(new Date(), 2).then((date) => {
						const estimatedDays = 6;

						happyPathHelper.startS78HearingCase(caseObj, 'hearing', {
							date,
							setEstimatedDays: true,
							estimatedDays,
							startCase: true
						});
					});
				} else if (procedureType === 'INQUIRY') {
					cy.getBusinessActualDate(new Date(), 28).then((inquiryDate) => {
						cy.addInquiryViaApi(caseObj, inquiryDate);
					});
				} else {
					cy.startAppeal(c);
				}
			},
			[STATUSES.LPA_QUESTIONNAIRE]: (c) => {
				cy.addLpaqSubmissionToCase(c);
				cy.reviewLpaqSubmission(c);
			},
			[STATUSES.STATEMENTS]: (c) => {
				cy.addRepresentation(c, 'lpaStatement', null);
				cy.reviewStatementViaApi(c);
				cy.simulateStatementsDeadlineElapsed(c);
				cy.shareCommentsAndStatementsViaApi(c);
			},
			[STATUSES.FINAL_COMMENTS]: (c) => {
				if (procedureType === 'HEARING' || procedureType === 'INQUIRY') {
					cy.log(`"${procedureType}" procedure — skipping final comments`);
					return;
				}
				cy.addRepresentation(c, 'lpaFinalComment', null);
				cy.reviewLpaFinalCommentsViaApi(c);
				cy.simulateFinalCommentsDeadlineElapsed(c);
				cy.shareCommentsAndStatementsViaApi(c);
			},
			[STATUSES.EVIDENCE]: (c, appealType, procedureType) => {
				if (procedureType !== 'INQUIRY') {
					cy.log('Skipping EVIDENCE stage because procedure type is not inquiry');
					return;
				}
				cy.addRepresentation(c, 'lpaProofOfEvidence', null);
			},
			[STATUSES.EVENT_READY_TO_SETUP]: (c) => {
				if (procedureType == 'HEARING') {
					// check if hearing already set up (i.e. as part of start case flow), if not set up hearing
					cy.getHearingDetails(c).then((hearingDetails) => {
						if (!hearingDetails) {
							cy.setupHearingViaApi(c);
						}
					});
				} else if (procedureType === 'INQUIRY') {
					cy.log('Inquiry procedure - skipping as inquiry already set up');
				} else {
					cy.setupSiteVisitViaAPI(c);
				}
			},
			[STATUSES.AWAITING_EVENT]: (c) => {
				if (procedureType == 'HEARING') {
					cy.simulateHearingElapsed(c);
				} else if (procedureType === 'INQUIRY') {
					//cy.simulateInquiryElapsed(c);
				} else {
					cy.simulateSiteVisit(c);
				}
			},
			[STATUSES.ISSUE_DECISION]: (c) => cy.issueDecisionViaApi(c)
		};

		// fetch the flow for the given appeal type and find the index of the current status and target status in that flow.
		// Then we can loop through the flow from the current status to the target status and execute the corresponding action
		// for each status using the baseActions object defined above.
		// If there is no action defined for a particular status, we log that information and continue with the next status.
		const flow = FLOWS[appealType];
		if (!flow) {
			throw new Error(
				`Unknown appealType "${appealType}". Valid types: ${Object.keys(FLOWS).join(', ')}`
			);
		}
		const fromIndex = flow.indexOf(currentStatus);
		const toIndex = flow.indexOf(targetStatus);

		for (let i = fromIndex; i < toIndex; i++) {
			const current = flow[i];
			const fn = baseActions[current];
			if (fn) fn(caseObj, appealType, procedureType);
			else cy.log(`No action defined for ${current}`);
		}

		// after advancing through the statuses, if loadCaseDetails is true, navigate to the case details page
		// in some scenarios we might want to advance the case to a certain status but not load the case details page, so we make this optional
		// for example if we want to validate some part of the page first (e.g. banner messages)
		if (loadCaseDetails) {
			this.viewCaseDetails(caseObj);
		}
	}
};
