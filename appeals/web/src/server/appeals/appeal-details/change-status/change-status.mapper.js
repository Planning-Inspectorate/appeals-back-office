import { mapStatusFilterLabel, mapStatusText } from '#lib/appeal-status.js';
import { appealShortReference } from '#lib/appeals-formatter.js';
import { radiosInput } from '#lib/mappers/index.js';
import { APPEAL_CASE_STATUS } from '@planning-inspectorate/data-model';

/**
 * @typedef {import('#appeals/appeal-details/appeal-details.types.js').WebAppeal} WebAppeal
 */

export const MANUAL_CASE_STATUS_STAGES = [
	APPEAL_CASE_STATUS.ASSIGN_CASE_OFFICER,
	APPEAL_CASE_STATUS.VALIDATION,
	APPEAL_CASE_STATUS.READY_TO_START,
	APPEAL_CASE_STATUS.LPA_QUESTIONNAIRE,
	APPEAL_CASE_STATUS.STATEMENTS,
	APPEAL_CASE_STATUS.FINAL_COMMENTS,
	APPEAL_CASE_STATUS.EVIDENCE,
	APPEAL_CASE_STATUS.EVENT,
	APPEAL_CASE_STATUS.AWAITING_EVENT,
	APPEAL_CASE_STATUS.ISSUE_DETERMINATION,
	APPEAL_CASE_STATUS.COMPLETE
];

/**
 * @param {string} status
 * @param {WebAppeal} appealDetails
 * @returns {string}
 */
export const formatCaseStatusLabel = (status, appealDetails) => {
	const mapped = mapStatusText(
		status,
		appealDetails.appealType ?? undefined,
		appealDetails.procedureType ?? undefined
	);
	return mapStatusFilterLabel(mapped);
};

/**
 * @param {WebAppeal} appealDetails
 * @param {string} backLinkUrl
 * @param {string|undefined} [selectedStatus]
 * @param {string|undefined} [errorMessage]
 * @returns {PageContent}
 */
export const changeStatusPage = (appealDetails, backLinkUrl, selectedStatus, errorMessage) => {
	/** @type {RadioItem[]} */
	const radioItems = MANUAL_CASE_STATUS_STAGES.map((stage) => ({
		value: stage,
		text: formatCaseStatusLabel(stage, appealDetails),
		checked: selectedStatus === stage
	}));

	const shortRef = appealShortReference(appealDetails.appealReference);

	return {
		title: 'Choose the case status',
		backLinkUrl,
		backLinkText: 'Back',
		preHeading: `Appeal ${shortRef}`,
		pageComponents: [
			radiosInput({
				name: 'status',
				idPrefix: 'status',
				legendText: 'Choose the case status',
				legendIsPageHeading: true,
				items: radioItems,
				errorMessage
			})
		]
	};
};

/**
 * @param {WebAppeal} appealDetails
 * @param {string} selectedStatus
 * @param {string} backLinkUrl
 * @returns {PageContent}
 */
export const checkChangeStatusPage = (appealDetails, selectedStatus, backLinkUrl) => {
	const shortRef = appealShortReference(appealDetails.appealReference);
	const statusLabel = formatCaseStatusLabel(selectedStatus, appealDetails);
	const changeUrl = `/appeals-service/appeal-details/${appealDetails.appealId}/change-status`;

	return {
		title: 'Check details and change case status',
		backLinkUrl,
		backLinkText: 'Back',
		preHeading: `Appeal ${shortRef}`,
		heading: 'Check details and change case status',
		submitButtonProperties: {
			text: 'Change case status',
			type: 'submit',
			preventDoubleClick: true
		},
		pageComponents: [
			{
				type: 'summary-list',
				parameters: {
					rows: [
						{
							key: {
								text: 'Case status'
							},
							value: {
								text: statusLabel
							},
							actions: {
								items: [
									{
										text: 'Change',
										href: changeUrl,
										visuallyHiddenText: 'case status'
									}
								]
							}
						}
					]
				}
			}
		]
	};
};
