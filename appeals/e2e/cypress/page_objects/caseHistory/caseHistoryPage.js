// @ts-nocheck
import { HEADINGS } from '../../support/consts';
import { happyPathHelper } from '../../support/happyPathHelper.js';
import { urlPaths } from '../../support/urlPaths.js';
import { replacePlaceholders } from '../../support/utils/format.js';
import { Page } from '../basePage';
import { CaseDetailsPage } from '../caseDetailsPage.js';
import { CASE_HISTORY_STATES } from './caseHistoryStates';

let caseRef;
let states;
const caseDetailsPage = new CaseDetailsPage();

export class CaseHistoryPage extends Page {
	/********************************************************
	 ************************ Locators ***********************
	 *********************************************************/

	/********************************************************
	 ************************ Methods ***********************
	 *********************************************************/

	/**
	 * Updates the provided case history state by replacing placeholders with actual values.
	 * @param {Object} state state object containing the case history details with placeholders (e.g., {caseRef}).
	 * @param {Object} placeholderValues - An object containing values to replace placeholders in the state. For example, { caseRef: '12345' }.
	 * @returns {Object} The updated state with placeholders replaced by actual values.
	 */
	#updateState(state, placeholderValues) {
		return state.map((item) => {
			return Object.fromEntries(
				Object.entries(item).map(([key, value]) => [
					key,
					replacePlaceholders(value, placeholderValues)
				])
			);
		});
	}

	/**
	 * Verifies the case history against a set of expected values. For example, if the case history is expected to contain certain details,
	 * email subjects, and email bodies, this method will check for their presence in the case history table.
	 * if the expected values contain placeholders (e.g., {caseRef}), they will be replaced with the provided placeholderValues.
	 * @param {string} groupArray - The key in the CASE_HISTORY_STATES object that corresponds to the expected state of the case history.
	 * @param {Object} placeholderValues - An object containing values to replace placeholders in the expected state. For example, { caseRef: '12345' }.
	 */
	verifyCaseHistory(groupArray, placeholderValues = {}) {
		caseDetailsPage.clickViewCaseHistory();
		cy.waitForPage(urlPaths.audit, HEADINGS.caseHistory);

		// Get the expected state from CASE_HISTORY_STATES and update it with actual values
		const state = CASE_HISTORY_STATES[groupArray];
		const updatedState = this.#updateState(state, placeholderValues);

		updatedState.forEach((status, index) => {
			let found = false;

			// detail that should be present in the case history table
			let expectedDetail = status.detail.trim().toLowerCase();

			cy.get('.govuk-table__body')
				.children()
				.each(($row) => {
					const rowText = $row.text().trim().toLowerCase();

					// if the row contains the expected detail, check email subject and email body
					if (rowText.includes(expectedDetail)) {
						found = true;

						// if there is a preview email link, verify the email subject and body
						if (status.emailLink === 'yes') {
							happyPathHelper.verifyPreviewEmail(
								$row.find('.govuk-details'),
								status.emailSubject.trim().toLowerCase(),
								status.emailBody.trim().toLowerCase()
							);
						}
					}
				})
				.then(() => {
					expect(found, `Expected at least one row to contain "${expectedDetail}"`).to.be.true;
				});
		});
		caseDetailsPage.clickBackLink();
	}

	/**
	 * Verifies that a specific value is present in the case history table.
	 * @param {string} value - The value to check for presence in the case history.
	 */
	verifyCaseHistoryValue(value) {
		cy.waitForPage(urlPaths.audit, HEADINGS.caseHistory);
		const expectedText = value.toLocaleLowerCase();
		cy.writeLog(`Verifying case history value: ${expectedText}`); // Log the expected text for debugging

		let found = false;
		cy.get('.govuk-table__body')
			.children()
			.each(($row) => {
				const rowText = $row.text().trim().toLowerCase();
				cy.writeLog(`Row text: ${rowText}`); // Log the row text for debugging
				if (rowText.includes(expectedText)) {
					found = true;
				}
			})
			.then(() => {
				expect(found, `Expected at least one row to contain "${expectedText}"`).to.be.true;
			});
	}

	/**
	 * Verifies that specific values are present in the case history table.
	 * @param {string[]} values - An array of values to check for presence in the case history.
	 */
	verifyCaseHistoryValues(values) {
		values.forEach((value) => {
			this.verifyCaseHistoryValue(value);
		});
	}

	/**
	 * Verifies that a specific value is NOT present in the case history table.
	 * @param {string} value - The value to check for absence in the case history.
	 */
	verifyNotCaseHistoryValue(value) {
		cy.waitForPage(urlPaths.audit, HEADINGS.caseHistory);
		const expectedText = value.toLocaleLowerCase();
		cy.writeLog(`Verifying there is no case history value containing: ${expectedText}`); // Log the expected text for debugging

		let found = false;
		cy.get('.govuk-table__body')
			.children()
			.each(($row) => {
				const rowText = $row.text().trim().toLowerCase();
				cy.writeLog(`Row text: ${rowText}`); // Log the row text for debugging
				if (rowText.includes(expectedText)) {
					found = true;
				}
			})
			.then(() => {
				expect(found, `Expected no row to contain "${expectedText}"`).to.be.false;
			});
	}
}
