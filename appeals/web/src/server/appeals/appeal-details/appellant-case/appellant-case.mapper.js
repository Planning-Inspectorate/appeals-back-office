import featureFlags, { isFeatureActive } from '#common/feature-flags.js';
import config from '#environment/config.js';
import { permissionNames } from '#environment/permissions.js';
import { appealShortReference } from '#lib/appeals-formatter.js';
import { ensureArray } from '#lib/array-utilities.js';
import {
	dateISOStringToDayMonthYearHourMinute,
	dateISOStringToDisplayDate,
	dayMonthYearHourMinuteToDisplayDate,
	dayMonthYearHourMinuteToISOString,
	getExampleDateHint
} from '#lib/dates.js';
import { detailsComponent } from '#lib/mappers/components/page-components/details.js';
import { initialiseAndMapAppealData } from '#lib/mappers/data/appeal/mapper.js';
import { initialiseAndMapData } from '#lib/mappers/data/appellant-case/mapper.js';
import {
	createNotificationBanner,
	dateInput,
	inputInstructionIsRadiosInputInstruction,
	mapNotificationBannersFromSession,
	removeSummaryListActions,
	sortNotificationBanners,
	userHasPermission
} from '#lib/mappers/index.js';
import { generateCaseSummary } from '#lib/mappers/utils/generate-case-summary.js';
import { preRenderPageComponents } from '#lib/nunjucks-template-builders/page-component-rendering.js';
import { buildHtmlList } from '#lib/nunjucks-template-builders/tag-builders.js';
import { objectContainsAllValues } from '#lib/object-utilities.js';
import { mapReasonsToReasonsListHtml } from '#lib/reasons-formatter.js';
import { mapReasonOptionsToCheckboxItemParameters } from '#lib/validation-outcome-reasons-formatter.js';
import {
	APPEAL_TYPE,
	FEATURE_FLAG_NAMES,
	PROCEDURE_TYPE_NAME
} from '@pins/appeals/constants/common.js';
import { DEADLINE_HOUR, DEADLINE_MINUTE } from '@pins/appeals/constants/dates.js';
import { isAnyEnforcementAppealType } from '@pins/appeals/utils/appeal-type-checks.js';
import {
	APPEAL_CASE_STATUS,
	APPEAL_DOCUMENT_TYPE,
	APPEAL_VIRUS_CHECK_STATUS
} from '@planning-inspectorate/data-model';
import { capitalize } from 'lodash-es';
import { generateAdvertComponents } from './page-components/adverts.mapper.js';
import { generateCASAdvertComponents } from './page-components/cas-advert.mapper.js';
import { generateCASComponents } from './page-components/cas.mapper.js';
import { generateEnforcementListedComponents } from './page-components/enforcement-listed.mapper.js';
import { generateEnforcementNoticeComponents } from './page-components/enforcement-notice.mapper.js';
import { generateHASComponents } from './page-components/has.mapper.js';
import { generateLdcComponents } from './page-components/ldc.mapper.js';
import { generateS20Components } from './page-components/s20.mapper.js';
import { generateS78ExpeditedComponents } from './page-components/s78-expedited.mapper.js';
import { generateS78Components } from './page-components/s78.mapper.js';

import { isS78ExpeditedAppealType } from '@pins/appeals/utils/appeal-type-checks.js';
import { appealProcedureToLabelText } from '../change-procedure-type/change-procedure-check-and-confirm/change-procedure-check-and-confirm.mapper.js';

/**
 * @typedef {import('../../appeals.types.js').DayMonthYearHourMinute} DayMonthYearHourMinute
 * @typedef {import('@pins/appeals.api').Appeals.ReasonOption} ReasonOption
 * @typedef {import('@pins/appeals.api').Appeals.IncompleteInvalidReasonsResponse} IncompleteInvalidReasonsResponse
 * @typedef {import('../appeal-details.types.js').BodyValidationOutcome} BodyValidationOutcome
 * @typedef {import('@pins/appeals.api').Appeals.SingleAppellantCaseResponse} SingleAppellantCaseResponse
 * @typedef {import('./appellant-case.types.js').AppellantCaseValidationOutcome} AppellantCaseValidationOutcome
 * @typedef {import('./appellant-case.types.js').AppellantCaseSessionValidationOutcome} AppellantCaseSessionValidationOutcome
 * @typedef {import('@pins/appeals.api').Appeals.FolderInfo} FolderInfo
 * @typedef {import('@pins/appeals.api').Appeals.DocumentInfo} DocumentInfo
 * @typedef {import('../appeal-details.types.js').WebAppeal} Appeal
 */

/**
 *
 * @param {SingleAppellantCaseResponse} appellantCaseData
 * @param {Appeal} appealDetails
 * @param {string} currentRoute
 * @param {string|undefined} backUrl
 * @param {import("express-session").Session & Partial<import("express-session").SessionData>} session
 * @param {string|undefined} errorMessage
 * @param {import('@pins/express/types/express.js').Request} request
 * @returns {Promise<PageContent>}
 */
export async function appellantCasePage(
	appellantCaseData,
	appealDetails,
	currentRoute,
	backUrl,
	session,
	errorMessage = undefined,
	request
) {
	const baseAppealRoute = `/appeals-service/appeal-details/${appealDetails.appealId}`;

	const mappedAppealDetails = await initialiseAndMapAppealData(
		appealDetails,
		baseAppealRoute,
		session,
		request,
		false
	);

	const appellantCaseSummary = generateCaseSummary(mappedAppealDetails);

	const mappedAppellantCaseData = initialiseAndMapData(
		appellantCaseData,
		appealDetails,
		currentRoute,
		session,
		request
	);

	const userHasUpdateCase = userHasPermission(permissionNames.updateCase, session);
	const appealTypeSpecificComponents = generateCaseTypeSpecificComponents(
		appealDetails,
		appellantCaseData,
		mappedAppellantCaseData,
		userHasUpdateCase
	);

	// Remove empty rows
	appealTypeSpecificComponents.forEach((component) => {
		// @ts-ignore
		component.parameters.rows = component.parameters.rows.filter((row) => !!row);
	});

	const reviewOutcomeRadiosInputInstruction =
		mappedAppellantCaseData.reviewOutcome.input?.instructions.find(
			inputInstructionIsRadiosInputInstruction
		);

	/** @type {PageComponent[]} */
	const reviewOutcomeComponents = [];

	/** @type {PageComponent | null} */
	const documentsWarningComponent = appellantCaseData.isEnforcementChild
		? null
		: {
				type: 'warning-text',
				wrapperHtml: {
					opening: '<div class="govuk-grid-row"><div class="govuk-grid-column-two-thirds">',
					closing: '</div></div>'
				},
				parameters: {
					text: appellantCaseData.isEnforcementParent
						? 'Do not select an outcome until you have reviewed all of the supporting documents and redacted any sensitive information for each linked appeal.'
						: 'Do not select an outcome until you have reviewed all of the supporting documents and redacted any sensitive information.'
				}
			};
	if (
		reviewOutcomeRadiosInputInstruction &&
		appealDetails?.appealStatus === APPEAL_CASE_STATUS.VALIDATION &&
		appealDetails?.documentationSummary?.appellantCase?.status?.toLowerCase() !== 'valid' &&
		userHasPermission(permissionNames.setStageOutcome, session)
	) {
		if (!appellantCaseData.isEnforcementChild) {
			if (session.webAppellantCaseReviewOutcome?.validationOutcome) {
				reviewOutcomeRadiosInputInstruction.properties.items =
					// @ts-ignore
					reviewOutcomeRadiosInputInstruction.properties.items.map((item) => {
						return {
							...item,
							checked: item.value === session.webAppellantCaseReviewOutcome?.validationOutcome
						};
					});
			}

			reviewOutcomeComponents.push({
				type: 'radios',
				parameters: {
					...reviewOutcomeRadiosInputInstruction.properties,
					errorMessage: errorMessage ? { text: errorMessage } : undefined
				}
			});

			if (documentsWarningComponent) {
				reviewOutcomeComponents.push(documentsWarningComponent);
			}
		}
	}

	/** @type {PageComponent[]} */
	const errorSummaryPageComponents = [];

	if (
		getDocumentsForVirusStatus(appellantCaseData, APPEAL_VIRUS_CHECK_STATUS.AFFECTED).length > 0
	) {
		errorSummaryPageComponents.push({
			type: 'error-summary',
			parameters: {
				titleText: 'There is a problem',
				errorList: [
					{
						text: 'One or more documents in this appellant case contains a virus. Upload a different version of each document that contains a virus.',
						href: '#appeal-summary'
					}
				]
			}
		});
	}

	const existingValidationOutcome = getValidationOutcomeFromAppellantCase(appellantCaseData);
	const notificationBanners = mapAppellantCaseNotificationBanners(
		appellantCaseData,
		session,
		existingValidationOutcome,
		existingValidationOutcome === 'invalid'
			? appellantCaseData.validation?.invalidReasons || []
			: appellantCaseData.validation?.incompleteReasons || [],
		appealDetails?.appealId,
		appealDetails?.documentationSummary?.appellantCase?.dueDate,
		appealDetails?.appealStatus
	);

	const shortAppealReference = appealShortReference(appealDetails.appealReference);

	const validAppealTypeComponents = appealTypeSpecificComponents.filter(
		/** @type {(c: PageComponent|null) => c is PageComponent} */
		(c) => Boolean(c)
	);

	// Add section numbers to the start of each card title other than before you start and additional documents
	validAppealTypeComponents.forEach((component, index) => {
		const { title } = component.parameters?.card || {};
		switch (component.parameters.attributes.id) {
			case 'before-you-start':
				break;
			case 'additional-documents':
				break;
			default:
				title.text = `${index}. ${title.text}`;
		}
	});
	const showContinuePart2 =
		featureFlags.isFeatureActive(FEATURE_FLAG_NAMES.CHANGE_OF_PROCEDURE_PART2) &&
		appellantCaseData &&
		isS78ExpeditedAppealType(
			appealDetails.appealType,
			appellantCaseData.applicationDate,
			appellantCaseData.applicationDecision,
			appellantCaseData.typeOfPlanningApplication
		);

	/** @type {PageContent} */
	const pageContent = {
		title: `Appellant case - ${shortAppealReference}`,
		backLinkUrl: backUrl || `/appeals-service/appeal-details/${appealDetails.appealId}`,
		preHeading: `Appeal ${shortAppealReference}`,
		heading: 'Appellant case',
		headingClasses: 'govuk-heading-l govuk-!-margin-bottom-3',
		submitButtonText: appellantCaseData.isEnforcementChild ? 'Confirm' : 'Continue',
		secondaryButtonText: showContinuePart2 ? 'Change to part 2' : undefined,
		secondaryButtonUrl: showContinuePart2
			? `/appeals-service/appeal-details/${appealDetails.appealId}/appellant-case/change-to-part-2/change-selected-procedure-type?backUrl=/appeals-service/appeal-details/${appealDetails.appealId}/appellant-case`
			: undefined,
		pageComponents: [
			...errorSummaryPageComponents,
			...notificationBanners,
			appellantCaseSummary,
			...validAppealTypeComponents,

			...reviewOutcomeComponents
		]
	};

	if (!userHasPermission(permissionNames.updateCase, session)) {
		pageContent.pageComponents?.forEach((component) => {
			if ('rows' in component.parameters && Array.isArray(component.parameters.rows)) {
				component.parameters.rows = component.parameters.rows.map((row) =>
					removeSummaryListActions(row)
				);
			}
		});
	}

	if (pageContent.pageComponents) {
		preRenderPageComponents(pageContent.pageComponents);
	}

	return pageContent;
}

/**
 * @param {string|undefined} outcomeString
 * @returns {outcomeString is AppellantCaseValidationOutcome}
 */
export function stringIsAppellantCaseValidationOutcome(outcomeString) {
	return (
		outcomeString !== undefined &&
		(outcomeString === 'valid' || outcomeString === 'invalid' || outcomeString === 'incomplete')
	);
}

/**
 * @param {SingleAppellantCaseResponse} appellantCaseData
 * @returns {AppellantCaseValidationOutcome|undefined}
 */
export function getValidationOutcomeFromAppellantCase(appellantCaseData) {
	const existingValidationOutcomeString = appellantCaseData.validation?.outcome?.toLowerCase();

	return stringIsAppellantCaseValidationOutcome(existingValidationOutcomeString)
		? existingValidationOutcomeString
		: undefined;
}

/**
 * @param {Appeal} appealData
 * @param {string} backLinkUrl
 * @param {number | string} [dueDateDay]
 * @param {number | string} [dueDateMonth]
 * @param {number | string} [dueDateYear]
 * @param {import('@pins/express').ValidationErrors | undefined} errors
 * @param {boolean} [errorsOnPage]
 * @param {boolean} [changeToPart2Flow]
 * @returns {PageContent}
 */
export function updateDueDatePage(
	appealData,
	backLinkUrl,
	errors,
	dueDateDay,
	dueDateMonth,
	dueDateYear,
	errorsOnPage,
	changeToPart2Flow = false
) {
	let existingDueDateDayMonthYear = {
		day: dueDateDay,
		month: dueDateMonth,
		year: dueDateYear
	};

	if (
		!errorsOnPage &&
		!objectContainsAllValues(existingDueDateDayMonthYear) &&
		appealData.documentationSummary.appellantCase?.dueDate
	) {
		const existingDueDate = dateISOStringToDayMonthYearHourMinute(
			appealData.documentationSummary.appellantCase?.dueDate
		);
		existingDueDateDayMonthYear.day = existingDueDate.day;
		existingDueDateDayMonthYear.month = existingDueDate.month;
		existingDueDateDayMonthYear.year = existingDueDate.year;
	}

	/** @type {PageContent} */
	const pageContent = {
		title: 'Check answers',
		backLinkUrl,
		preHeading: `Appeal ${appealShortReference(appealData.appealReference)}`,
		submitButtonProperties: {
			text:
				appealData.appealType === APPEAL_TYPE.ENFORCEMENT_NOTICE || changeToPart2Flow
					? 'Continue'
					: 'Save and continue',
			type: 'submit'
		},
		pageComponents: [
			dateInput({
				name: 'due-date',
				id: 'due-date',
				namePrefix: 'due-date',
				hint: `For example, ${getExampleDateHint(27)}`,
				value: {
					day: existingDueDateDayMonthYear.day,
					month: existingDueDateDayMonthYear.month,
					year: existingDueDateDayMonthYear.year
				},
				legendText: 'Update appeal due date',
				legendIsPageHeading: true,
				errors: errors
			})
		]
	};

	return pageContent;
}

/**
 * @typedef {Object} CheckAndConfirmOptions
 * @property {number} appealId
 * @property {string} appealReference
 * @property {ReasonOption[]} reasonOptions
 * @property {AppellantCaseValidationOutcome} validationOutcome
 * @property {import("express-session").Session & Partial<import("express-session").SessionData>} session
 * @property {string|string[]} [invalidOrIncompleteReasons]
 * @property {Object<string, string[]>} [invalidOrIncompleteReasonsText]
 * @property {DayMonthYearHourMinute} [updatedDueDate]
 * @property {string} [enforcementNoticeInvalid]
 * @property {string} [otherLiveAppeals]
 * @property {{appellant: string, lpa: string}} [emailPreviews]
 */

/**
 * @param {CheckAndConfirmOptions} options
 * @returns {PageContent}
 */
export function checkAndConfirmPage({
	appealId,
	appealReference,
	reasonOptions,
	validationOutcome,
	session,
	invalidOrIncompleteReasons,
	invalidOrIncompleteReasonsText,
	updatedDueDate,
	enforcementNoticeInvalid,
	otherLiveAppeals,
	emailPreviews
}) {
	if (
		(validationOutcome === 'invalid' || validationOutcome === 'incomplete') &&
		!invalidOrIncompleteReasons
	) {
		throw new Error(`validationOutcome "${validationOutcome}" requires invalidOrIncompleteReasons`);
	}
	const isEnforcementAppeal =
		enforcementNoticeInvalid !== undefined && otherLiveAppeals !== undefined;
	const validationOutcomeAsString = String(validationOutcome);

	/** @type {PageComponent} */
	const summaryListComponent = {
		type: 'summary-list',
		parameters: {
			rows: [
				{
					key: { text: isEnforcementAppeal ? 'Review decision' : 'Review outcome' },
					value: { text: capitalize(validationOutcomeAsString) },
					actions: {
						items: [
							{
								text: 'Change',
								href: `/appeals-service/appeal-details/${appealId}/appellant-case`,
								visuallyHiddenText: 'review outcome'
							}
						]
					}
				},
				isEnforcementAppeal && {
					key: { text: 'Is the enforcement notice invalid?' },
					value: { text: capitalize(enforcementNoticeInvalid) },
					actions: {
						items: [
							{
								text: 'Change',
								href: `/appeals-service/appeal-details/${appealId}/appellant-case/invalid/enforcement-notice`,
								visuallyHiddenText: 'Is the enforcement notice invalid?'
							}
						]
					}
				},
				{
					key: {
						text: isEnforcementAppeal
							? `Why is the appeal ${validationOutcomeAsString}?`
							: `${capitalize(validationOutcomeAsString)} reasons`
					},
					value: {
						html: '',
						pageComponents: [
							{
								type: 'show-more',
								parameters: {
									html: mapReasonsToReasonsListHtml(
										reasonOptions,
										invalidOrIncompleteReasons,
										invalidOrIncompleteReasonsText
									),
									labelText: 'Read more'
								}
							}
						]
					},
					actions: {
						items: [
							{
								text: 'Change',
								href: `/appeals-service/appeal-details/${appealId}/appellant-case/${validationOutcomeAsString.toLowerCase()}`,
								visuallyHiddenText: `${capitalize(validationOutcomeAsString)} reasons`
							}
						]
					}
				},
				isEnforcementAppeal && {
					key: { text: 'Are there any other live appeals against the enforcement notice?' },
					value: { text: capitalize(otherLiveAppeals) },
					actions: {
						items: [
							{
								text: 'Change',
								href: `/appeals-service/appeal-details/${appealId}/appellant-case/invalid/other-live-appeals`,
								visuallyHiddenText:
									'Are there any other live appeals against the enforcement notice?'
							}
						]
					}
				}
			].filter(Boolean)
		}
	};

	if (updatedDueDate) {
		summaryListComponent.parameters.rows.push({
			key: {
				text: 'Updated due date'
			},
			value: {
				text: dayMonthYearHourMinuteToDisplayDate(updatedDueDate)
			},
			actions: {
				items: [
					{
						text: 'Change',
						href: `/appeals-service/appeal-details/${appealId}/appellant-case/${validationOutcomeAsString.toLowerCase()}/date`,
						visuallyHiddenText: 'updated due date'
					}
				]
			}
		});
	}

	/** @type {PageComponent} */
	const insetTextComponent = {
		type: 'inset-text',
		parameters: {
			text: isEnforcementAppeal
				? 'We will mark the appeal as invalid and send an email to the relevant parties.'
				: 'Confirming this review will inform the relevant parties of the outcome.'
		}
	};

	const emailPreviewComponents = emailPreviews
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

	/** @type {PageComponent[]} */
	const pageComponents = [summaryListComponent, ...emailPreviewComponents, insetTextComponent];

	preRenderPageComponents(pageComponents);

	/** @type {PageContent} */
	const pageContent = {
		title: 'Check answers',
		backLinkUrl:
			validationOutcome === 'incomplete'
				? `/appeals-service/appeal-details/${appealId}/appellant-case/${validationOutcome}/date`
				: `/appeals-service/appeal-details/${appealId}/appellant-case/${validationOutcome}`,
		preHeading: `Appeal ${appealShortReference(appealReference)}`,
		heading: isEnforcementAppeal
			? 'Check details and mark appeal as invalid'
			: 'Check your answers before confirming your review',
		pageComponents,
		submitButtonProperties: {
			text: isEnforcementAppeal ? 'Mark appeal as invalid' : 'Confirm'
		}
	};

	if (
		!session.account.idTokenClaims.groups.includes(
			config.referenceData.appeals.caseOfficerGroupId,
			config.referenceData.appeals.inspectorGroupId
		)
	) {
		pageContent.pageComponents?.forEach((component) => {
			if ('rows' in component.parameters && Array.isArray(component.parameters.rows)) {
				component.parameters.rows = component.parameters.rows.map((row) =>
					removeSummaryListActions(row)
				);
			}
		});
	}

	return pageContent;
}

/**
 * @typedef {Object} CheckAndConfirmChangeToPart2Options
 * @property {number} appealId
 * @property {string} appealReference
 * @property {string} updatedProcedureType
 * @property {DayMonthYearHourMinute} updatedDueDate
 * @property {{appellant: string, lpa: string}} [emailPreviews]
 */

/**
 * @param {CheckAndConfirmChangeToPart2Options} options
 * @returns {PageContent}
 */
export function checkAndConfirmChangePart2Page({
	appealId,
	appealReference,
	updatedProcedureType,
	updatedDueDate,
	emailPreviews
}) {
	const backLinkUrl = `?backUrl=/appeals-service/appeal-details/${appealId}/appellant-case/change-to-part-2/check-your-answers`;
	/** @type {PageComponent} */
	const summaryListComponent = {
		type: 'summary-list',
		parameters: {
			rows: [
				{
					key: { text: 'Review outcome' },
					value: { text: capitalize('Change to part 2') },
					actions: {
						items: [
							{
								text: 'Change',
								href: `/appeals-service/appeal-details/${appealId}/appellant-case` + backLinkUrl,
								visuallyHiddenText: 'Change review outcome'
							}
						]
					}
				},
				{
					key: {
						text: 'Suggested procedure'
					},
					value: {
						// @ts-ignore
						text: appealProcedureToLabelText(updatedProcedureType)
					},
					actions: {
						items: [
							{
								text: 'Change',
								href:
									`/appeals-service/appeal-details/${appealId}/appellant-case/change-to-part-2/change-selected-procedure-type` +
									backLinkUrl,
								visuallyHiddenText: 'Change procedure type'
							}
						]
					}
				},
				{
					key: {
						text: 'Updated due date'
					},
					value: {
						text: dayMonthYearHourMinuteToDisplayDate(updatedDueDate)
					},
					actions: {
						items: [
							{
								text: 'Change',
								href:
									`/appeals-service/appeal-details/${appealId}/appellant-case/change-to-part-2/incomplete/date` +
									backLinkUrl,
								visuallyHiddenText: 'updated due date'
							}
						]
					}
				}
			].filter(Boolean)
		}
	};

	/** @type {PageComponent} */
	const insetTextComponent = {
		type: 'inset-text',
		parameters: {
			text: 'Confirming this will ask the appellant for the additional documents we need to follow to a part 2 procedure. It will also notify the local planning authority.'
		}
	};

	const emailPreviewComponents = emailPreviews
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

	/** @type {PageComponent[]} */
	const pageComponents = [summaryListComponent, insetTextComponent, ...emailPreviewComponents];

	preRenderPageComponents(pageComponents);

	/** @type {PageContent} */
	const pageContent = {
		title: 'Check answers',
		backLinkUrl:
			`/appeals-service/appeal-details/${appealId}/appellant-case/change-to-part-2/incomplete/date` +
			'?backToProcedureSelection=true',
		preHeading: `Appeal ${appealShortReference(appealReference)}`,
		heading: 'Check your answers before confirming your review',
		pageComponents,
		submitButtonProperties: {
			text: 'Confirm'
		}
	};
	return pageContent;
}

/**
 * @param {SingleAppellantCaseResponse} appellantCaseData
 * @param {import("express-session").Session & Partial<import("express-session").SessionData>} session
 * @param {AppellantCaseValidationOutcome|undefined} validationOutcome
 * @param {IncompleteInvalidReasonsResponse[]} notValidReasons
 * @param {number} appealId
 * @param {string|null} [appealDueDate]
 * @param {string} [appealStatus]
 * @returns {PageComponent[]}
 */
export function mapAppellantCaseNotificationBanners(
	appellantCaseData,
	session,
	validationOutcome,
	notValidReasons,
	appealId,
	appealDueDate,
	appealStatus
) {
	const banners = mapNotificationBannersFromSession(session, 'appellantCase', appealId);

	if (
		getDocumentsForVirusStatus(appellantCaseData, APPEAL_VIRUS_CHECK_STATUS.NOT_SCANNED).length > 0
	) {
		banners.push(createNotificationBanner({ bannerDefinitionKey: 'notCheckedDocument' }));
	}

	if (validationOutcome === 'invalid' || validationOutcome === 'incomplete') {
		const isIncompleteEnforcementNotice =
			appellantCaseData.appealType === APPEAL_TYPE.ENFORCEMENT_NOTICE &&
			validationOutcome === 'incomplete';
		notValidReasons = ensureArray(notValidReasons);
		const listClasses = 'govuk-!-margin-top-0';

		/** @type {PageComponent[]} */
		const bannerContentPageComponents = !isIncompleteEnforcementNotice
			? (notValidReasons || [])
					.filter((reason) => reason.name.hasText)
					.map((reason) => ({
						type: 'details',
						parameters: {
							summaryText: reason.name?.name,
							html: buildHtmlList({
								...(reason.text ? { items: reason.text } : {}),
								listClasses
							})
						}
					}))
			: [];

		const reasonsWithoutText = (notValidReasons || []).filter((reason) => !reason.name.hasText);

		if (reasonsWithoutText.length > 0 && !isIncompleteEnforcementNotice) {
			bannerContentPageComponents.unshift({
				type: 'details',
				parameters: {
					summaryText: 'Incorrect name and/or missing documents',
					html: buildHtmlList({
						items: reasonsWithoutText.map((reason) => reason.name.name),
						listClasses
					})
				}
			});
		}

		if (validationOutcome === 'incomplete' && appealDueDate) {
			bannerContentPageComponents.unshift({
				type: 'summary-list',
				parameters: {
					classes: 'govuk-summary-list--no-border govuk-!-margin-bottom-4',
					rows: [
						{
							key: {
								text: 'Due date'
							},
							value: {
								text: dateISOStringToDisplayDate(appealDueDate)
							}
						},
						isAnyEnforcementAppealType(appellantCaseData.appealType)
							? {
									key: {
										text: 'Incomplete reasons'
									},
									value: {
										text:
											appellantCaseData.enforcementNotice?.enforcementNoticeInvalid === 'yes'
												? 'Enforcement notice invalid'
												: 'Missing information'
									}
								}
							: null
					].filter(Boolean)
				}
			});
		}

		if (bannerContentPageComponents.length) {
			banners.push(
				createNotificationBanner({
					bannerDefinitionKey: 'appellantCaseNotValid',
					titleText: `Appeal is ${String(validationOutcome)}`,
					pageComponents: bannerContentPageComponents
				})
			);
		}

		if (isIncompleteEnforcementNotice && appellantCaseData?.enforcementNotice?.groundAFeeDueDate) {
			banners.push(
				createNotificationBanner({
					bannerDefinitionKey: 'appellantCaseNotValid',
					titleText: `Appeal is ${String(validationOutcome)}`,
					pageComponents: [
						{
							type: 'summary-list',
							parameters: {
								classes: 'govuk-summary-list--no-border govuk-!-margin-bottom-4',
								rows: [
									{
										key: {
											text: 'Due date'
										},
										value: {
											text: dateISOStringToDisplayDate(
												appellantCaseData?.enforcementNotice?.groundAFeeDueDate
											)
										}
									},
									{
										key: {
											text: 'Incomplete reasons'
										},
										value: {
											text: 'Ground (a) fee receipt due'
										}
									}
								]
							}
						}
					]
				})
			);
		}
	}

	console.log('*****mapAppellantCaseNotificationBanners*****');
	console.log('appellantCaseData.procedureType: ', appellantCaseData.procedureType);
	console.log('');

	const changedToPart2ViaAppellantCase =
		appealStatus === APPEAL_CASE_STATUS.VALIDATION &&
		appellantCaseData.procedureType === PROCEDURE_TYPE_NAME.WRITTEN_PART_2;

	if (changedToPart2ViaAppellantCase) {
		banners.push(
			createNotificationBanner({
				bannerDefinitionKey: 'procedureTypeChangedAwaitingDocuments',
				html: '<h1 class="govuk-notification-banner__heading govuk-body-l govuk-!-font-weight-bold govuk-!-margin-bottom-0">Change procedure - awaiting documents</h1>'
			})
		);
	}

	return sortNotificationBanners(banners);
}

/**
 *
 * @param {AppellantCaseValidationOutcome} validationOutcome
 * @param {ReasonOption[]} reasonOptions
 * @param {BodyValidationOutcome} [bodyValidationOutcome]
 * @param {AppellantCaseSessionValidationOutcome} [sessionValidationOutcome]
 * @param {import('./appellant-case.types.js').AppellantCaseValidationOutcomeResponse} [existingValidationOutcome]
 * @param {import('@pins/express').ValidationErrors | undefined} errors
 * @returns {import('../../appeals.types.js').CheckboxItemParameter[]}
 */
export function mapInvalidOrIncompleteReasonOptionsToCheckboxItemParameters(
	validationOutcome,
	reasonOptions,
	bodyValidationOutcome,
	sessionValidationOutcome,
	existingValidationOutcome,
	errors = undefined
) {
	/** @type {IncompleteInvalidReasonsResponse[]} */
	let existingReasons = [];
	/** @type {number[]|undefined} */
	let existingReasonIds;

	if (
		existingValidationOutcome &&
		existingValidationOutcome.outcome.toLowerCase() === validationOutcome
	) {
		existingReasons =
			existingValidationOutcome.outcome.toLowerCase() === 'invalid'
				? existingValidationOutcome.invalidReasons || []
				: existingValidationOutcome.incompleteReasons || [];
		existingReasonIds = existingReasons.map((reason) => reason.name.id);
	}

	const bodyValidationBaseKey = `${validationOutcome}Reason`;
	/** @type {string|string[]|undefined} */
	const bodyValidationOutcomeReasons = bodyValidationOutcome?.[bodyValidationBaseKey];

	let notValidReasonIds =
		bodyValidationOutcomeReasons || sessionValidationOutcome?.reasons || existingReasonIds;

	if (typeof notValidReasonIds !== 'undefined' && !Array.isArray(notValidReasonIds)) {
		notValidReasonIds = [notValidReasonIds];
	}
	const checkedOptions = notValidReasonIds?.map((value) =>
		typeof value === 'string' ? parseInt(value, 10) : value
	);

	return mapReasonOptionsToCheckboxItemParameters(
		reasonOptions,
		checkedOptions,
		existingReasons,
		bodyValidationOutcome,
		bodyValidationBaseKey,
		sessionValidationOutcome,
		errors
	);
}

/**
 *
 * @param {AppellantCaseValidationOutcome} validationOutcome
 * @param {string|string[]} [invalidOrIncompleteReasons]
 * @param {Object<string, string[]>} [invalidOrIncompleteReasonsText]
 * @param {DayMonthYearHourMinute} [updatedDueDate]
 * @param {string} [enforcementNoticeInvalid]
 * @param {string} [otherLiveAppeals]
 * @returns {import('./appellant-case.types.js').AppellantCaseValidationOutcomeRequest}
 */
export function mapWebReviewOutcomeToApiReviewOutcome(
	validationOutcome,
	invalidOrIncompleteReasons,
	invalidOrIncompleteReasonsText,
	updatedDueDate,
	enforcementNoticeInvalid,
	otherLiveAppeals
) {
	let parsedReasons;

	if (invalidOrIncompleteReasons) {
		if (!Array.isArray(invalidOrIncompleteReasons)) {
			invalidOrIncompleteReasons = [invalidOrIncompleteReasons];
		}
		parsedReasons = invalidOrIncompleteReasons.map((reason) => parseInt(reason, 10));
		if (!parsedReasons.every((value) => !Number.isNaN(value))) {
			throw new Error('failed to parse one or more invalid reason IDs to integer');
		}
	}

	return {
		validationOutcome: validationOutcome,
		...(validationOutcome === 'invalid' && {
			...(invalidOrIncompleteReasons && {
				invalidReasons: parsedReasons?.map((reason) => ({
					id: reason,
					...(invalidOrIncompleteReasonsText &&
						invalidOrIncompleteReasonsText[reason] && {
							text: invalidOrIncompleteReasonsText[reason]
						})
				}))
			}),
			...(enforcementNoticeInvalid && { enforcementNoticeInvalid }),
			...(otherLiveAppeals && { otherLiveAppeals })
		}),
		...(validationOutcome === 'incomplete' &&
			invalidOrIncompleteReasons && {
				incompleteReasons: parsedReasons?.map((reason) => ({
					id: reason,
					...(invalidOrIncompleteReasonsText &&
						invalidOrIncompleteReasonsText[reason] && {
							text: invalidOrIncompleteReasonsText[reason]
						})
				}))
			}),
		...(updatedDueDate && {
			appealDueDate: dayMonthYearHourMinuteToISOString({
				...updatedDueDate,
				hour: DEADLINE_HOUR,
				minute: DEADLINE_MINUTE
			})
		})
	};
}

/**
 *
 * @param {SingleAppellantCaseResponse} appellantCaseData
 * @param {string} virusStatus
 * @returns {DocumentInfo[]}
 */
function getDocumentsForVirusStatus(appellantCaseData, virusStatus) {
	const unscannedFiles = [];
	for (const folder of Object.values(appellantCaseData.documents)) {
		if (folder && 'documents' in folder && folder.documents) {
			const documentsOfStatus = folder.documents.filter(
				(document) => document.latestDocumentVersion?.virusCheckStatus === virusStatus
			);
			for (const document of documentsOfStatus) {
				unscannedFiles.push(document);
			}
		}
	}
	return unscannedFiles;
}
const isExpeditedAppealsActive = isFeatureActive(FEATURE_FLAG_NAMES.EXPEDITED_APPEALS);
/**
 *
 * @param {Appeal} appealDetails
 * @param {SingleAppellantCaseResponse} appellantCaseData
 * @param {MappedInstructions} mappedAppellantCaseData
 * @param {boolean} userHasUpdateCasePermission
 * @returns {(PageComponent|null)[]}
 */
function generateCaseTypeSpecificComponents(
	appealDetails,
	appellantCaseData,
	mappedAppellantCaseData,
	userHasUpdateCasePermission
) {
	switch (appealDetails.appealType) {
		case APPEAL_TYPE.HOUSEHOLDER:
			return generateHASComponents(
				appealDetails,
				appellantCaseData,
				mappedAppellantCaseData,
				userHasUpdateCasePermission
			);
		case APPEAL_TYPE.S78:
			if (isExpeditedAppealsActive) {
				if (
					isS78ExpeditedAppealType(
						appealDetails.appealType,
						appellantCaseData.applicationDate,
						appellantCaseData.applicationDecision,
						appellantCaseData.typeOfPlanningApplication
					)
				) {
					return generateS78ExpeditedComponents(
						appealDetails,
						appellantCaseData,
						mappedAppellantCaseData,
						userHasUpdateCasePermission
					);
				}
			}
			return generateS78Components(
				appealDetails,
				appellantCaseData,
				mappedAppellantCaseData,
				userHasUpdateCasePermission
			);
		case APPEAL_TYPE.PLANNED_LISTED_BUILDING:
			return generateS20Components(
				appealDetails,
				appellantCaseData,
				mappedAppellantCaseData,
				userHasUpdateCasePermission
			);
		case APPEAL_TYPE.CAS_PLANNING:
			return generateCASComponents(appealDetails, appellantCaseData, mappedAppellantCaseData);
		case APPEAL_TYPE.CAS_ADVERTISEMENT:
			return generateCASAdvertComponents(appealDetails, appellantCaseData, mappedAppellantCaseData);
		case APPEAL_TYPE.ADVERTISEMENT:
			return generateAdvertComponents(appealDetails, appellantCaseData, mappedAppellantCaseData);
		case APPEAL_TYPE.ENFORCEMENT_NOTICE:
			return generateEnforcementNoticeComponents(
				appealDetails,
				appellantCaseData,
				mappedAppellantCaseData,
				userHasUpdateCasePermission
			);
		case APPEAL_TYPE.LAWFUL_DEVELOPMENT_CERTIFICATE:
			return generateLdcComponents(appealDetails, appellantCaseData, mappedAppellantCaseData);
		case APPEAL_TYPE.ENFORCEMENT_LISTED_BUILDING:
			return generateEnforcementListedComponents(
				appealDetails,
				appellantCaseData,
				mappedAppellantCaseData,
				userHasUpdateCasePermission
			);
		default:
			throw new Error('Invalid appealType, unable to generate display page');
	}
}

/**
 * @param {string} folderPath
 * @returns {string | undefined}
 */
export function getDocumentNameFromFolder(folderPath) {
	switch (folderPath.split('/')[1]) {
		case APPEAL_DOCUMENT_TYPE.APPLICATION_DECISION_LETTER:
			return 'decision letter from the local planning authority';
		case APPEAL_DOCUMENT_TYPE.PLANS_DRAWINGS:
			return 'plans, drawings and list of plans';
		case APPEAL_DOCUMENT_TYPE.ORIGINAL_APPLICATION_FORM:
			return 'application form';
		case APPEAL_DOCUMENT_TYPE.CHANGED_DESCRIPTION:
			return 'evidence of your agreement to change the description of development';
		case APPEAL_DOCUMENT_TYPE.APPELLANT_STATEMENT:
			return 'appeal statement';
		case APPEAL_DOCUMENT_TYPE.PLANNING_OBLIGATION:
			return 'planning obligation';
		case APPEAL_DOCUMENT_TYPE.OWNERSHIP_CERTIFICATE:
			return 'separate ownership certificate and agricultural land declaration';
		case APPEAL_DOCUMENT_TYPE.APPELLANT_COSTS_APPLICATION:
			return 'application for an award of appeal costs';
		case APPEAL_DOCUMENT_TYPE.DESIGN_ACCESS_STATEMENT:
			return 'design and access statement';
		case APPEAL_DOCUMENT_TYPE.NEW_PLANS_DRAWINGS:
			return 'new plans or drawings';
		case APPEAL_DOCUMENT_TYPE.OTHER_NEW_DOCUMENTS:
			return 'other new supporting documents';
		case APPEAL_DOCUMENT_TYPE.PRIOR_CORRESPONDENCE_WITH_PINS:
			return 'communication with the Planning Inspectorate';
		case APPEAL_DOCUMENT_TYPE.GROUND_A_SUPPORTING:
			return 'ground (a) supporting documents';
		case APPEAL_DOCUMENT_TYPE.GROUND_B_SUPPORTING:
			return 'ground (b) supporting documents';
		case APPEAL_DOCUMENT_TYPE.GROUND_C_SUPPORTING:
			return 'ground (b) supporting documents';
		case APPEAL_DOCUMENT_TYPE.GROUND_D_SUPPORTING:
			return 'ground (d) supporting documents';
		case APPEAL_DOCUMENT_TYPE.GROUND_E_SUPPORTING:
			return 'ground (e) supporting documents';
		case APPEAL_DOCUMENT_TYPE.GROUND_F_SUPPORTING:
			return 'ground (f) supporting documents';
		case APPEAL_DOCUMENT_TYPE.GROUND_G_SUPPORTING:
			return 'ground (g) supporting documents';
		case APPEAL_DOCUMENT_TYPE.GROUND_H_SUPPORTING:
			return 'ground (h) supporting documents';
		case APPEAL_DOCUMENT_TYPE.GROUND_I_SUPPORTING:
			return 'ground (i) supporting documents';
		case APPEAL_DOCUMENT_TYPE.GROUND_J_SUPPORTING:
			return 'ground (j) supporting documents';
		case APPEAL_DOCUMENT_TYPE.GROUND_K_SUPPORTING:
			return 'ground (k) supporting documents';
		case APPEAL_DOCUMENT_TYPE.GROUND_A_FEE_RECEIPT:
			return 'ground (a) fee receipt';
		case APPEAL_DOCUMENT_TYPE.EIA_ENVIRONMENTAL_STATEMENT_APPELLANT:
			return 'environmental statement';
	}
}
