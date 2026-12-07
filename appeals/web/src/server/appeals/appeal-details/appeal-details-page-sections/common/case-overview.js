import { getAvailableProcedureTypesForAppealType } from '#appeals/appeal-details/change-procedure-type/change-procedure-type.utils.js';
import featureFlags from '#common/feature-flags.js';
import { removeSummaryListActions } from '#lib/mappers/index.js';
import { isDefined } from '#lib/ts-utilities.js';
import { APPEAL_TYPE, FEATURE_FLAG_NAMES } from '@pins/appeals/constants/common.js';
import {
	isEnvironmentalCaseType,
	isGenericAppealType
} from '@pins/appeals/utils/appeal-type-checks.js';
import {
	APPEAL_CASE_STATUS,
	APPEAL_CASE_SUB_TYPE,
	APPEAL_REPRESENTATION_STATUS
} from '@planning-inspectorate/data-model';

/**
 * @param {{appeal: MappedInstructions}} mappedData
 * @param {import('#appeals/appeal-details/appeal-details.types.js').WebAppeal} appealDetails
 * @returns {PageComponent}
 */
export const getCaseOverview = (mappedData, appealDetails) => ({
	type: 'summary-list',
	parameters: {
		rows: [
			appealDetails.appealType === APPEAL_TYPE.ENFORCEMENT_NOTICE ||
			appealDetails.appealType === APPEAL_TYPE.ENFORCEMENT_LISTED_BUILDING
				? mappedData.appeal?.enforcementReference?.display.summaryListItem
				: mappedData.appeal?.lpaReference?.display.summaryListItem,
			displayHorizonReference(appealDetails)
				? mappedData.appeal?.horizonReference?.display.summaryListItem
				: undefined,
			mappedData.appeal.appealType.display.summaryListItem,
			isEnvironmentalCaseType(appealDetails.appealType)
				? mappedData.appeal?.environmentalAppealType?.display.summaryListItem
				: undefined,
			isEnvironmentalCaseType(appealDetails.appealType) &&
			appealDetails.caseSubType === APPEAL_CASE_SUB_TYPE.ENVIRONMENTAL_PERMITTING
				? mappedData.appeal?.environmentalPermittingType?.display.summaryListItem
				: undefined,
			appealDetails.appealType === APPEAL_TYPE.LAWFUL_DEVELOPMENT_CERTIFICATE &&
				mappedData.appeal?.applicationMadeUnderActSection?.display.summaryListItem,

			displayProcedureChangeLink(appealDetails)
				? mappedData.appeal?.caseProcedure?.display.summaryListItem
				: removeSummaryListActions(mappedData.appeal?.caseProcedure?.display.summaryListItem),
			mappedData.appeal?.allocationDetails?.display.summaryListItem,
			!isGenericAppealType(appealDetails.appealType)
				? mappedData.appeal?.linkedAppeals?.display.summaryListItem
				: undefined,
			mappedData.appeal?.otherAppeals?.display.summaryListItem,
			mappedData.appeal?.netResidenceChange?.display.summaryListItem,
			mappedData.appeal?.netResidenceGainOrLoss?.display.summaryListItem,
			mappedData.appeal?.decision?.display.summaryListItem,
			mappedData.appeal?.costsAppellantDecision?.display.summaryListItem,
			mappedData.appeal?.costsLpaDecision?.display.summaryListItem
		].filter(isDefined)
	},
	wrapperHtml: {
		opening: '<h2 class="govuk-heading-l">Overview</h2>',
		closing: ''
	}
});

/**
 * @param {import('#lib/appeal-status.js').WebAppeal} appealDetails
 * @returns {boolean}
 */
const displayProcedureChangeLink = (appealDetails) => {
	if (!featureFlags.isFeatureActive(FEATURE_FLAG_NAMES.CHANGE_PROCEDURE_TYPE)) {
		return false;
	}

	if (
		appealDetails.appealType === APPEAL_TYPE.ENFORCEMENT_NOTICE &&
		!featureFlags.isFeatureActive(FEATURE_FLAG_NAMES.ENFORCEMENT_CHANGE_PROCEDURE)
	) {
		return false;
	}

	const { representationStatus: lpaStatementrepresentationStatus } =
		appealDetails.documentationSummary?.lpaStatement ?? {};
	const { representationStatus: ipCommentsrepresentationStatus } =
		appealDetails.documentationSummary?.ipComments ?? {};
	const availableProcedureTypes = getAvailableProcedureTypesForAppealType(appealDetails);
	const hasAlternativeProcedureType = availableProcedureTypes.some(
		(procedureType) => procedureType !== appealDetails.procedureType?.toLowerCase()
	);

	if (
		![
			APPEAL_TYPE.S78,
			APPEAL_TYPE.PLANNED_LISTED_BUILDING,
			APPEAL_TYPE.ENFORCEMENT_NOTICE,
			APPEAL_TYPE.ENFORCEMENT_LISTED_BUILDING
		].includes(appealDetails.appealType) ||
		!hasAlternativeProcedureType ||
		lpaStatementrepresentationStatus === APPEAL_REPRESENTATION_STATUS.PUBLISHED ||
		ipCommentsrepresentationStatus === APPEAL_REPRESENTATION_STATUS.PUBLISHED
	)
		return false;

	return true;
};

/**
 * @param {import('#lib/appeal-status.js').WebAppeal} appealDetails
 * @returns {boolean}
 */
const displayHorizonReference = (appealDetails) => {
	const appealCaseStatusTransfer =
		appealDetails.appealStatus === APPEAL_CASE_STATUS.AWAITING_TRANSFER ||
		appealDetails.appealStatus === APPEAL_CASE_STATUS.TRANSFERRED;
	return appealCaseStatusTransfer;
};
