import {
	APPEAL_APPLICATION_DECISION,
	APPEAL_CASE_TYPE,
	APPEAL_TYPE_OF_PLANNING_APPLICATION
} from '@planning-inspectorate/data-model';
import { APPEAL_TYPE } from '../constants/common.js';
import { EXPEDITED_ORIGINAL_APPLICATION_CUTOFF } from '../constants/dates.js';

import { appealTypeToAppealCaseTypeMapper } from './appeal-type-case.mapper.js';
import { dateIsOnOrAfterDate } from './date-utils.js';

/**
 * Returns true if the original application was submitted before the expedited process start date
 * of 1st April 2026, or if the application date is null or undefined
 * @param {string | null | undefined} applicationDate
 * @returns {boolean}
 */
export const beforeExpeditedOriginalApplicationCutOff = (applicationDate) => {
	return (
		!applicationDate ||
		!dateIsOnOrAfterDate(new Date(applicationDate), EXPEDITED_ORIGINAL_APPLICATION_CUTOFF)
	);
};

/**
 * @typedef {typeof APPEAL_CASE_TYPE['D'] | typeof APPEAL_CASE_TYPE['W']} BaseAppealType
 * @typedef {Record<string, BaseAppealType>} BaseCaseType
 */

/** @type {BaseCaseType} */
const baseCaseType = {
	[APPEAL_CASE_TYPE.D]: APPEAL_CASE_TYPE.D,
	[APPEAL_CASE_TYPE.ZP]: APPEAL_CASE_TYPE.D,
	[APPEAL_CASE_TYPE.ZA]: APPEAL_CASE_TYPE.D,
	[APPEAL_CASE_TYPE.H]: APPEAL_CASE_TYPE.W,
	[APPEAL_CASE_TYPE.W]: APPEAL_CASE_TYPE.W,
	[APPEAL_CASE_TYPE.Y]: APPEAL_CASE_TYPE.W,
	[APPEAL_CASE_TYPE.C]: APPEAL_CASE_TYPE.W,
	[APPEAL_CASE_TYPE.X]: APPEAL_CASE_TYPE.W,
	[APPEAL_CASE_TYPE.F]: APPEAL_CASE_TYPE.W,
	[APPEAL_CASE_TYPE.G]: APPEAL_CASE_TYPE.W,
	[APPEAL_CASE_TYPE.L]: APPEAL_CASE_TYPE.W,
	[APPEAL_CASE_TYPE.Q]: APPEAL_CASE_TYPE.W,
	[APPEAL_CASE_TYPE.TPO]: APPEAL_CASE_TYPE.W,
	[APPEAL_CASE_TYPE.TRN]: APPEAL_CASE_TYPE.W,
	[APPEAL_CASE_TYPE.HH]: APPEAL_CASE_TYPE.W,
	[APPEAL_CASE_TYPE.HR]: APPEAL_CASE_TYPE.W,
	[APPEAL_CASE_TYPE.ENV]: APPEAL_CASE_TYPE.W
};

/**
 * @param {string | null} appealType
 * @returns {boolean}
 */
export const isExpeditedAppealType = (appealType) => {
	if (appealType === '') return false;
	if (appealType && isGenericAppealType(appealType)) {
		return false;
	}

	if (!appealType || !baseCaseType[appealType]) {
		throw new Error(
			`Appeal type - ${appealType} not defined in isExpeditedAppealType baseCaseType`
		);
	}
	return Boolean(baseCaseType[appealType] === APPEAL_CASE_TYPE.D);
};

/**
 * @param {string | null} appealType
 * @param {string} caseSubmissionDate
 * @param {string} applicationDecision
 * @param {string} typeOfPlanningApplication
 * @returns {boolean}
 */
export const isS78ExpeditedAppealType = (
	appealType,
	caseSubmissionDate,
	applicationDecision,
	typeOfPlanningApplication
) => {
	if (!appealType || !caseSubmissionDate) return false;

	const isS78 = appealType === APPEAL_CASE_TYPE.W || appealType === APPEAL_TYPE.S78;
	const isAfterCutoff = !beforeExpeditedOriginalApplicationCutOff(caseSubmissionDate);

	if (!isS78 || !isAfterCutoff) {
		return false;
	}

	const isHasOrCas =
		typeOfPlanningApplication ===
			APPEAL_TYPE_OF_PLANNING_APPLICATION.MINOR_COMMERCIAL_DEVELOPMENT ||
		typeOfPlanningApplication === APPEAL_TYPE_OF_PLANNING_APPLICATION.HOUSEHOLDER_PLANNING;

	if (isHasOrCas) {
		return applicationDecision === APPEAL_APPLICATION_DECISION.GRANTED;
	}

	const isEligibleDecision =
		applicationDecision === APPEAL_APPLICATION_DECISION.REFUSED ||
		applicationDecision === APPEAL_APPLICATION_DECISION.GRANTED;

	const isEligiblePlanningApplication =
		typeOfPlanningApplication === APPEAL_TYPE_OF_PLANNING_APPLICATION.FULL_APPEAL ||
		typeOfPlanningApplication === APPEAL_TYPE_OF_PLANNING_APPLICATION.OUTLINE_PLANNING ||
		typeOfPlanningApplication === APPEAL_TYPE_OF_PLANNING_APPLICATION.RESERVED_MATTERS ||
		typeOfPlanningApplication === APPEAL_TYPE_OF_PLANNING_APPLICATION.PRIOR_APPROVAL ||
		typeOfPlanningApplication ===
			APPEAL_TYPE_OF_PLANNING_APPLICATION.REMOVAL_OR_VARIATION_OF_CONDITIONS ||
		typeOfPlanningApplication === APPEAL_TYPE_OF_PLANNING_APPLICATION.PERMISSION_IN_PRINCIPLE;

	return isEligibleDecision && isEligiblePlanningApplication;
};

/**
 * @param {string | null | undefined} caseType
 * @returns {boolean}
 */
export const isEnvironmentalCaseType = (caseType) =>
	caseType === APPEAL_CASE_TYPE.ENV || caseType === APPEAL_TYPE.ENVIRONMENTAL;

/**
 *
 * @param {string|undefined} caseType
 * @returns {boolean}
 */
export const isEnforcementCaseType = (caseType) =>
	caseType === APPEAL_CASE_TYPE.C || caseType === APPEAL_CASE_TYPE.F;

/**
 *
 * @param {string|undefined} appealType
 * @returns {boolean}
 */
export const isAnyEnforcementAppealType = (appealType) =>
	isEnforcementCaseType(appealTypeToAppealCaseTypeMapper(appealType));

/**
 *
 * @param {string|undefined} appealType
 * @returns {boolean}
 */
export const isLdcOrDiscontinuanceOrEnforcementAppealType = (appealType) =>
	isLdcOrDiscontinuanceOrEnforcementCaseType(appealTypeToAppealCaseTypeMapper(appealType));

/**
 *
 * @param {string|undefined} caseType
 * @returns {boolean}
 */
export const isLdcOrDiscontinuanceOrEnforcementCaseType = (caseType) =>
	isLdcCaseType(caseType) || caseType === APPEAL_CASE_TYPE.G || isEnforcementCaseType(caseType);

/**
 *
 * @param {string|undefined} caseType
 * @returns {boolean}
 */
export const isLdcOrEnforcementCaseType = (caseType) =>
	isLdcCaseType(caseType) || isEnforcementCaseType(caseType);

/**
 *
 * @param {string|undefined} caseType
 * @returns {boolean}
 */
export const isLdcCaseType = (caseType) => caseType === APPEAL_CASE_TYPE.X;

/**
 *
 * @param {string|undefined} appealType
 * @returns {boolean}
 */
export const isLdcOrEnforcementAppealType = (appealType) =>
	isLdcOrEnforcementCaseType(appealTypeToAppealCaseTypeMapper(appealType));

/**
 *
 * @param {string | null | undefined } appealType
 * @returns {boolean}
 */
export const isNetResidencesAppealType = (appealType) =>
	appealType === APPEAL_TYPE.S78 || appealType === APPEAL_TYPE.PLANNED_LISTED_BUILDING;

export const GENERIC_APPEAL_CASE_TYPES = Object.freeze([
	APPEAL_CASE_TYPE.G,
	APPEAL_CASE_TYPE.L,
	APPEAL_CASE_TYPE.Q,
	APPEAL_CASE_TYPE.TPO,
	APPEAL_CASE_TYPE.TRN,
	APPEAL_CASE_TYPE.HH,
	APPEAL_CASE_TYPE.HR,
	APPEAL_CASE_TYPE.ENV
]);

/**
 * @param {string | null | undefined} appealType
 * @returns {boolean}
 */
export const isGenericAppealType = (appealType) =>
	Boolean(
		appealType &&
		(GENERIC_APPEAL_CASE_TYPES.includes(/** @type {any} */ (appealType)) ||
			GENERIC_APPEAL_CASE_TYPES.includes(
				/** @type {any} */ (appealTypeToAppealCaseTypeMapper(appealType))
			))
	);

/**
 * @param {string | null | undefined} appealType
 * @returns {boolean}
 */
export const isPart2EligibleAppealType = (appealType) => {
	if (!appealType) {
		return false;
	}

	const isHasOrCasOrS78 =
		appealType === APPEAL_TYPE.HOUSEHOLDER ||
		appealType === APPEAL_TYPE.CAS_PLANNING ||
		appealType === APPEAL_TYPE.CAS_ADVERTISEMENT ||
		appealType === APPEAL_TYPE.PLANNED_LISTED_BUILDING ||
		appealType === APPEAL_TYPE.S78 ||
		appealType === APPEAL_TYPE.ADVERTISEMENT;

	return isHasOrCasOrS78;
};
