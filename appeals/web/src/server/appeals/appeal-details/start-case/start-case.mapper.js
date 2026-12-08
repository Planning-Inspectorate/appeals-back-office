import { getEnabledAppealTypes } from '#common/feature-flags-appeal-types.js';
import featureFlags from '#common/feature-flags.js';
import { getEnabledHearingAppealTypes } from '#common/hearing-appeal-types.js';
import { getEnabledInquiryAppealTypes } from '#common/inquiry-appeal-types.js';
import { addressToString } from '#lib/address-formatter.js';
import { appealShortReference } from '#lib/appeals-formatter.js';
import {
	dateISOStringToDisplayDate,
	dateISOStringToDisplayTime12hr,
	dayMonthYearHourMinuteToISOString
} from '#lib/dates.js';
import { editLink } from '#lib/edit-utilities.js';
import { detailsComponent } from '#lib/mappers/components/page-components/details.js';
import { radiosInput } from '#lib/mappers/components/page-components/radio.js';
import { simpleHtmlComponent, textSummaryListItem } from '#lib/mappers/index.js';
import { appealProcedureKeyToLabelText } from '#lib/procedure-type-display-name-formatter.js';
import { APPEAL_TYPE, FEATURE_FLAG_NAMES } from '@pins/appeals/constants/common.js';
import {
	isGenericAppealType,
	isPart2EligibleAppealType,
	isS78ExpeditedAppealType
} from '@pins/appeals/utils/appeal-type-checks.js';
import { APPEAL_CASE_PROCEDURE } from '@planning-inspectorate/data-model';
import { capitalize, pick } from 'lodash-es';
import {
	GENERIC_TIMETABLE_TYPES,
	getIdText,
	getTimetableTypeText
} from '../timetable/timetable.mapper.js';

/**
 * @param {number} appealId
 * @param {string} appealReference
 * @param {string} today
 * @param {string|undefined} backUrl
 * @returns {PageContent}
 */
export function startCasePage(appealId, appealReference, today, backUrl) {
	/** @type {PageContent} */
	const pageContent = {
		title: 'Start case',
		backLinkUrl: backUrl || `/appeals-service/appeal-details/${appealId}`,
		preHeading: `Appeal ${appealShortReference(appealReference)}`,
		heading: 'Start case',
		pageComponents: [
			{
				type: 'warning-text',
				wrapperHtml: {
					opening: '<div class="govuk-grid-row"><div class="govuk-grid-column-two-thirds">',
					closing: '</div></div>'
				},
				parameters: {
					text: `Confirming will activate the timetable on ${today}. Start letters will be sent to the relevant parties.`
				}
			},
			{
				type: 'button',
				wrapperHtml: {
					opening:
						'<div class="govuk-grid-row"><div class="govuk-grid-column-two-thirds"><form action="" method="POST" novalidate>',
					closing: '</form></div></div>'
				},
				parameters: {
					text: 'Confirm',
					type: 'submit'
				}
			}
		]
	};

	return pageContent;
}

/**
 * @param {number} appealId
 * @param {string} appealReference
 * @param {string} today
 * @returns {PageContent}
 */
export function changeDatePage(appealId, appealReference, today) {
	/** @type {PageContent} */
	const pageContent = {
		title: 'Change start date',
		backLinkUrl: `/appeals-service/appeal-details/${appealId}`,
		preHeading: `Appeal ${appealShortReference(appealReference)}`,
		heading: 'Change start date',
		pageComponents: [
			{
				type: 'warning-text',
				parameters: {
					text: `Confirming will change the start day to ${today} and update the case timetable. New start letters will be sent to relevant parties.`
				}
			},
			{
				type: 'button',
				wrapperHtml: {
					opening: '<form action="" method="POST" novalidate>',
					closing: '</form>'
				},
				parameters: {
					text: 'Confirm',
					type: 'submit'
				}
			}
		]
	};

	return pageContent;
}

/**
 * @param {string} appealReference
 * @param {string} appealType
 * @param {boolean} isLinkedAppeal
 * @param {string} backLinkUrl
 * @param {{appealProcedure: string}} [storedSessionData]
 * @param {import('@pins/appeals.api').Appeals.SingleAppellantCaseResponse} [appellantCase]
 * @param {string|undefined} errorMessage
 * @returns {PageContent}
 */
export function selectProcedurePage(
	appealReference,
	appealType,
	isLinkedAppeal,
	backLinkUrl,
	storedSessionData,
	appellantCase,
	errorMessage = undefined
) {
	const showPart1 =
		featureFlags.isFeatureActive(FEATURE_FLAG_NAMES.EXPEDITED_APPEALS_LPAQ) &&
		appellantCase &&
		isS78ExpeditedAppealType(
			appealType,
			appellantCase.applicationDate,
			appellantCase.applicationDecision,
			appellantCase.typeOfPlanningApplication
		);
	const isGeneric = isGenericAppealType(appealType);
	const part2AppealTypes = [
		APPEAL_TYPE.HOUSEHOLDER,
		APPEAL_TYPE.CAS_PLANNING,
		APPEAL_TYPE.CAS_ADVERTISEMENT,
		APPEAL_TYPE.PLANNED_LISTED_BUILDING,
		APPEAL_TYPE.S78,
		APPEAL_TYPE.ADVERTISEMENT
	];
	const showPart2 = isPart2EligibleAppealType(appealType);
	const dataMappers = [
		...(showPart1
			? [
					{
						case: APPEAL_CASE_PROCEDURE.WRITTEN_PART_1,
						featureFlag: FEATURE_FLAG_NAMES.EXPEDITED_APPEALS,
						appeals: [APPEAL_TYPE.S78]
					}
				]
			: []),
		...(showPart2
			? [
					{
						case: APPEAL_CASE_PROCEDURE.WRITTEN_PART_2,
						appeals: part2AppealTypes
					}
				]
			: []),
		{
			case: APPEAL_CASE_PROCEDURE.WRITTEN,
			appeals: getEnabledAppealTypes().filter(
				(/** @type {string} */ appealType) => !part2AppealTypes.includes(appealType)
			)
		},
		{
			case: APPEAL_CASE_PROCEDURE.HEARING,
			appeals: getEnabledHearingAppealTypes(isLinkedAppeal)
		},
		{
			case: APPEAL_CASE_PROCEDURE.INQUIRY,
			appeals: getEnabledInquiryAppealTypes(isLinkedAppeal)
		}
	];

	/** @type {RadioItem[]} */
	const radioItems = [];

	dataMappers.map((item) => {
		if (
			(!item.featureFlag || featureFlags.isFeatureActive(item.featureFlag)) &&
			(item.appeals.includes(appealType) || isGeneric)
		) {
			radioItems.push({
				value: item.case,
				text: appealProcedureKeyToLabelText(item.case, showPart1),
				checked:
					storedSessionData?.appealProcedure && storedSessionData?.appealProcedure === item.case
			});
		}
	});

	/** @type {PageContent} */
	const pageContent = {
		title: 'Appeal procedure',
		backLinkUrl,
		preHeading: `Appeal ${appealShortReference(appealReference)} - start case`,
		pageComponents: [
			radiosInput({
				name: 'appealProcedure',
				idPrefix: 'appeal-procedure',
				legendText: 'Appeal procedure',
				legendIsPageHeading: true,
				items: radioItems,
				errorMessage
			})
		]
	};

	return pageContent;
}

/**
 * @param {string|number} appealId
 * @param {Record<string, any>} [sessionValues]
 * @returns {any[]}
 */
function mapGenericHearingRows(appealId, sessionValues) {
	if (!sessionValues?.dateKnown && !sessionValues?.hearingEstimationYesNo) {
		return [];
	}

	const baseUrl = `/appeals-service/appeal-details/${appealId}/start-case`;
	const dateKnown = sessionValues.dateKnown === 'yes';
	const hearingStartTime = dayMonthYearHourMinuteToISOString({
		day: sessionValues['hearing-date-day'],
		month: sessionValues['hearing-date-month'],
		year: sessionValues['hearing-date-year'],
		hour: sessionValues['hearing-time-hour'],
		minute: sessionValues['hearing-time-minute']
	});

	/** @type {any[]} */
	const rows = [];

	if (sessionValues.dateKnown) {
		rows.push(
			textSummaryListItem({
				id: 'hearing-date-known',
				text: 'Do you know the date and time of the hearing?',
				value: dateKnown ? 'Yes' : 'No',
				link: editLink(baseUrl, 'hearing'),
				editable: true,
				cypressDataName: 'change-date-known'
			})?.display.summaryListItem
		);

		if (dateKnown) {
			rows.push(
				textSummaryListItem({
					id: 'hearing-date',
					text: 'Hearing date',
					value: dateISOStringToDisplayDate(hearingStartTime),
					link: editLink(baseUrl, 'hearing/date'),
					editable: true,
					cypressDataName: 'change-hearing-date'
				})?.display.summaryListItem,
				textSummaryListItem({
					id: 'hearing-time',
					text: 'Hearing time',
					value: dateISOStringToDisplayTime12hr(hearingStartTime),
					link: editLink(baseUrl, 'hearing/date'),
					editable: true,
					cypressDataName: 'change-hearing-time'
				})?.display.summaryListItem
			);
		}
	}

	if (sessionValues.hearingEstimationYesNo) {
		rows.push(
			textSummaryListItem({
				id: 'hearing-estimation-known',
				text: 'Do you know the expected number of days to carry out the hearing?',
				value: capitalize(sessionValues.hearingEstimationYesNo),
				link: editLink(baseUrl, 'hearing/estimation'),
				editable: true,
				cypressDataName: 'change-hearing-estimation-known'
			})?.display.summaryListItem
		);

		if (sessionValues.hearingEstimationYesNo === 'yes') {
			rows.push(
				textSummaryListItem({
					id: 'hearing-estimation-days',
					text: 'Expected number of days to carry out the hearing',
					value: sessionValues.hearingEstimationDays || '',
					link: editLink(baseUrl, 'hearing/estimation'),
					editable: true,
					cypressDataName: 'change-hearing-estimation-days'
				})?.display.summaryListItem
			);
		}
	}

	return rows;
}

/**
 * @param {string|number} appealId
 * @param {Record<string, any>} [values]
 * @returns {any[]}
 */
function mapGenericInquiryRows(appealId, values) {
	if (!values || Object.keys(values).length === 0) {
		return [];
	}

	const baseUrl = `/appeals-service/appeal-details/${appealId}/inquiry/setup`;
	const dateTime = dayMonthYearHourMinuteToISOString({
		day: values['inquiry-date-day'],
		month: values['inquiry-date-month'],
		year: values['inquiry-date-year'],
		hour: values['inquiry-time-hour'],
		minute: values['inquiry-time-minute']
	});
	const address = pick(values, ['addressLine1', 'addressLine2', 'town', 'county', 'postCode']);

	/** @type {any[]} */
	const rows = [
		textSummaryListItem({
			id: 'inquiry-date',
			text: 'Inquiry date',
			value: dateISOStringToDisplayDate(dateTime),
			link: editLink(`${baseUrl}/date`),
			editable: true
		})?.display.summaryListItem,
		textSummaryListItem({
			id: 'inquiry-time',
			text: 'Inquiry time',
			value: dateISOStringToDisplayTime12hr(dateTime),
			link: editLink(`${baseUrl}/date`),
			editable: true
		})?.display.summaryListItem,
		textSummaryListItem({
			id: 'inquiry-expected-number-of-days',
			text: 'Do you know the expected number of days to carry out the inquiry?',
			value: capitalize(values.inquiryEstimationYesNo),
			link: editLink(`${baseUrl}/estimation`),
			editable: true
		})?.display.summaryListItem
	];

	if (values.inquiryEstimationYesNo === 'yes') {
		rows.push(
			textSummaryListItem({
				id: 'expected-number-of-days',
				text: 'Expected number of days to carry out the inquiry',
				value: `${values.inquiryEstimationDays} days`,
				link: editLink(`${baseUrl}/estimation`),
				editable: true
			})?.display.summaryListItem
		);
	}

	rows.push(
		textSummaryListItem({
			id: 'inquiry-address-known',
			text: 'Do you know the address of where the inquiry will take place?',
			value: capitalize(values.addressKnown),
			link: editLink(`${baseUrl}/address`),
			editable: true
		})?.display.summaryListItem
	);

	if (values.addressKnown === 'yes' && Object.keys(address).length > 0) {
		rows.push(
			textSummaryListItem({
				id: 'inquiry-address',
				text: 'Address of where the inquiry will take place',
				value: { html: addressToString(address, '<br>') },
				link: editLink(`${baseUrl}/address-details`),
				editable: true
			})?.display.summaryListItem
		);
	}

	return rows;
}

/**
 * @param {string|number} appealId
 * @param {Record<string, string>} [timetable]
 * @returns {any[]}
 */
function mapGenericTimetableRows(appealId, timetable = {}) {
	const baseUrl = `/appeals-service/appeal-details/${appealId}/start-case`;

	return GENERIC_TIMETABLE_TYPES.map((timetableType) => {
		const idText = getIdText(timetableType);
		const dueDate = timetable?.[timetableType];

		return textSummaryListItem({
			id: `${idText}-due`,
			text: `${getTimetableTypeText(timetableType)} due`,
			value: dateISOStringToDisplayDate(dueDate, 'Not provided'),
			link: editLink(baseUrl, 'timetable'),
			editable: true,
			cypressDataName: `change-${idText}-due-date`
		})?.display.summaryListItem;
	});
}

/**
 * @param {string|number} appealId
 * @param {string} appealReference
 * @param {string} procedureType
 * @param {string} appealType
 * @param {{appellant: string, lpa: string}} [emailPreviews]
 * @param {Record<string, any>} [sessionValues]
 * @param {Record<string, any>} [inquirySessionValues]
 * @returns {PageContent}
 */
export function confirmProcedurePage(
	appealId,
	appealReference,
	procedureType,
	appealType,
	emailPreviews,
	sessionValues,
	inquirySessionValues
) {
	const isGeneric = isGenericAppealType(appealType);
	const emailPreviewComponents =
		!isGeneric && emailPreviews
			? [
					detailsComponent({
						summaryText: `Preview email to appellant`,
						html: emailPreviews.appellant
					}),
					detailsComponent({
						summaryText: `Preview email to LPA`,
						html: emailPreviews.lpa
					})
				]
			: [];

	const isEditable = ![
		APPEAL_TYPE.ENFORCEMENT_NOTICE,
		APPEAL_TYPE.ENFORCEMENT_LISTED_BUILDING
	].includes(appealType);

	const showPart1 = procedureType === APPEAL_CASE_PROCEDURE.WRITTEN_PART_1;

	/** @type {any[]} */
	const summaryListRows = [
		textSummaryListItem({
			id: 'appeal-procedure',
			text: 'Appeal procedure',
			value: appealProcedureKeyToLabelText(procedureType, showPart1) || 'No data',
			link: editLink(`/appeals-service/appeal-details/${appealId}/start-case/select-procedure`),
			editable: isEditable
		})?.display.summaryListItem
	];

	if (isGeneric) {
		if (procedureType === APPEAL_CASE_PROCEDURE.HEARING) {
			summaryListRows.push(...mapGenericHearingRows(appealId, sessionValues));
		} else if (procedureType === APPEAL_CASE_PROCEDURE.INQUIRY) {
			summaryListRows.push(...mapGenericInquiryRows(appealId, inquirySessionValues));
		}

		summaryListRows.push(...mapGenericTimetableRows(appealId, sessionValues?.timetable));
	}

	/** @type {PageContent} */
	const pageContent = {
		title: 'Check details and start case',
		backLinkUrl: isGeneric
			? `/appeals-service/appeal-details/${appealId}/start-case/timetable`
			: `/appeals-service/appeal-details/${appealId}/${isEditable ? `start-case/select-procedure` : ''}`,
		preHeading: `Appeal ${appealShortReference(appealReference)}`,
		heading: 'Check details and start case',
		pageComponents: [
			{
				type: 'summary-list',
				parameters: {
					rows: summaryListRows
				}
			},
			simpleHtmlComponent(
				'p',
				{
					class: 'govuk-body'
				},
				isGeneric
					? 'We’ll start the timetable now'
					: 'We’ll start the timetable now and send emails to the relevant parties.'
			),
			...emailPreviewComponents
		],
		submitButtonText: 'Start case'
	};

	return pageContent;
}
