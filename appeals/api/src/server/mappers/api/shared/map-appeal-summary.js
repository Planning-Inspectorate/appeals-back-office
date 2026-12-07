/** @typedef {import('@pins/appeals.api').Schema.Appeal} Appeal */
/** @typedef {import('@pins/appeals.api').Api.AppealSummary} AppealSummary */
/** @typedef {import('#mappers/mapper-factory.js').MappingRequest} MappingRequest */

import { isFeatureActive } from '#utils/feature-flags.js';
import formatAddress from '#utils/format-address.js';
import { FEATURE_FLAG_NAMES } from '@pins/appeals/constants/common.js';
import { isS78ExpeditedAppealType } from '@pins/appeals/utils/appeal-type-checks.js';
import { mapAgent } from './map-agent.js';
import { mapAppealType } from './map-appeal-type.js';
import { mapAppellant } from './map-appellant.js';
import { mapApplicationReference } from './map-application-reference.js';
import { mapLpa } from './map-lpa.js';
import { mapProcedureType } from './map-procedure-type.js';

/**
 *
 * @param {MappingRequest} data
 * @returns {AppealSummary}
 */
export const mapAppealSummary = (data) => {
	const { appeal } = data;

	return {
		appealId: appeal.id,
		appealReference: appeal.reference,
		planningApplicationReference: mapApplicationReference(data),
		localPlanningDepartment: mapLpa(data),
		procedureType: mapProcedureType(data),
		createdAt: appeal.caseCreatedDate.toISOString(),
		validAt: appeal.caseValidDate && appeal.caseValidDate.toISOString(),
		startedAt: appeal.caseStartedDate && appeal.caseStartedDate.toISOString(),
		appealSite: {
			addressId: appeal.address?.id,
			...formatAddress(appeal.address)
		},
		appealType: mapAppealType(data),
		...(appeal.caseSubType && { caseSubType: appeal.caseSubType }),
		...(appeal.environmentalPermitSubtypes && {
			environmentalPermitSubtypes: appeal.environmentalPermitSubtypes
		}),
		agent: mapAgent(data),
		appellant: mapAppellant(data),
		isS78Expedited:
			isS78ExpeditedAppealType(
				appeal.appealType?.type,
				appeal.appellantCase?.applicationDate,
				appeal.appellantCase?.applicationDecision,
				appeal.appellantCase?.typeOfPlanningApplication
			) && isFeatureActive(FEATURE_FLAG_NAMES.EXPEDITED_APPEALS)
	};
};
