import { formatAddressSingleLine } from '#endpoints/addresses/addresses.formatter.js';
import { createAuditTrail } from '#endpoints/audit-trails/audit-trails.service.js';
import { getTeamEmailFromAppealId } from '#endpoints/case-team/case-team.service.js';
import { broadcasters } from '#endpoints/integrations/integrations.broadcasters.js';
import { contextEnum } from '#mappers/context-enum.js';
import { mapCase } from '#mappers/mapper-factory.js';
import { notifySend } from '#notify/notify-send.js';
import appealRule6PartyRepository from '#repositories/appeal-rule-6-party.repository.js';
import { getAllAppealTypes } from '#repositories/appeal-type.repository.js';
import appealRepository from '#repositories/appeal.repository.js';
import serviceUserRepository from '#repositories/service-user.repository.js';
import userRepository from '#repositories/user.repository.js';
import transitionState from '#state/transition-state.js';
import { formatCostsDecision } from '#utils/format-costs-decision.js';
import { getEnforcementReference } from '#utils/get-enforcement-reference.js';
import { hasValueOrIsNull } from '#utils/has-value-or-null.js';
import { isLinkedAppealsActive } from '#utils/is-linked-appeal.js';
import stringTokenReplacement from '#utils/string-token-replacement.js';
import {
	ENVIRONMENTAL_APPEAL_TYPES,
	ENVIRONMENTAL_PERMITTING_TYPES
} from '@pins/appeals/constants/common.js';
import * as SUPPORT_CONSTANTS from '@pins/appeals/constants/support.js';
import { CASE_RELATIONSHIP_LINKED } from '@pins/appeals/constants/support.js';
import { getCache, setCache } from '@pins/appeals/utils/cache-data.js';
import { camelToScreamingSnake } from '@pins/appeals/utils/string-case.js';
import { EventType } from '@pins/event-client';
import {
	APPEAL_CASE_STATUS,
	APPEAL_CASE_SUB_TYPE,
	SERVICE_USER_TYPE
} from '@planning-inspectorate/data-model';

const {
	AUDIT_TRAIL_ASSIGNED_CASE_OFFICER,
	AUDIT_TRAIL_ASSIGNED_INSPECTOR,
	AUDIT_TRAIL_UNASSIGNED_INSPECTOR,
	AUDIT_TRAIL_MODIFIED_APPEAL,
	AUDIT_TRAIL_SYSTEM_UUID,
	USER_TYPE_CASE_OFFICER,
	USER_TYPE_INSPECTOR,
	USER_TYPE_PADS_INSPECTOR
} = SUPPORT_CONSTANTS;

/** @typedef {import('@pins/appeals.api').Schema.Appeal} Appeal */
/** @typedef {import('@pins/appeals.api').Schema.AppealType} AppealType */
/** @typedef {import('@pins/appeals.api').Appeals.AssignedUser} AssignedUser */
/** @typedef {import('@pins/appeals.api').Api.Team} UsersToAssign */
/** @typedef {import('@pins/appeals.api').Api.Appeal} AppealDto */
/** @typedef {import('#mappers/mapper-factory.js').MapResult} MapResult */
/** @typedef {{ caseOfficerName: string | undefined, inspectorName: string | undefined, prevUserName: string | undefined }} UserNamesToAssign */

/**
 *
 * @param {{ appeal:Appeal, context:keyof contextEnum | undefined }} request
 * @returns {Promise<MapResult | null>}
 */
const loadAndFormatAppeal = async ({
	appeal,
	context = /** @type {keyof contextEnum} */ (contextEnum.appealDetails)
}) => {
	const appealTypes = await loadAppealTypes();
	const linkedAppeals = await loadLinkedAppeals(appeal);
	const costsDecision = await formatCostsDecision(appeal);

	if (!appeal.appealRule6Parties) {
		appeal.appealRule6Parties = await appealRule6PartyRepository.getRule6PartiesForAppeal(
			appeal.id
		);
	}

	const mappedAppeal = mapCase({ appeal, appealTypes, linkedAppeals, costsDecision, context });
	if (!mappedAppeal) {
		return null;
	}

	return mappedAppeal;
};

/**
 * @param {Pick<UsersToAssign, 'caseOfficer' | 'inspector' | 'padsInspector'>} param0
 * @returns {AssignedUser | null}
 */
const assignedUserType = ({ caseOfficer, inspector, padsInspector }) => {
	if (hasValueOrIsNull(caseOfficer)) {
		return USER_TYPE_CASE_OFFICER;
	} else if (hasValueOrIsNull(inspector) && !padsInspector) {
		return USER_TYPE_INSPECTOR;
	} else if (hasValueOrIsNull(padsInspector)) {
		return USER_TYPE_PADS_INSPECTOR;
	}
	return null;
};

/**
 * @param {Appeal} caseData
 * @param {UsersToAssign} param0
 * @param {UserNamesToAssign} param1
 * @param {string | undefined| null} azureAdUserId
 * @param {import('#endpoints/appeals.js').NotifyClient} notifyClient
 * @returns {Promise<object | null>}
 */
const assignUser = async (
	caseData,
	{ caseOfficer, inspector, padsInspector },
	// eslint-disable-next-line no-unused-vars
	{ caseOfficerName, inspectorName, prevUserName },
	azureAdUserId,
	notifyClient
) => {
	const assignedUserId = caseOfficer || inspector || padsInspector;

	const typeOfAssignedUser = assignedUserType({ caseOfficer, inspector, padsInspector });
	if (typeOfAssignedUser) {
		let userId;

		if (typeOfAssignedUser) {
			userId = assignedUserId
				? typeOfAssignedUser === USER_TYPE_PADS_INSPECTOR
					? assignedUserId
					: await userRepository.findOrCreateUser(assignedUserId).then((user) => user.id)
				: null;
			if (typeOfAssignedUser === USER_TYPE_INSPECTOR) {
				await appealRepository.updateAppealById(caseData.id, {
					[typeOfAssignedUser]: userId,
					[USER_TYPE_PADS_INSPECTOR]: null
				});
			} else if (typeOfAssignedUser === USER_TYPE_PADS_INSPECTOR) {
				await appealRepository.updateAppealById(caseData.id, {
					[typeOfAssignedUser]: userId,
					[USER_TYPE_INSPECTOR]: null
				});
			} else {
				await appealRepository.updateAppealById(caseData.id, { [typeOfAssignedUser]: userId });
			}
		}

		const shouldTransitionState =
			caseData.caseOfficerUserId === null && typeOfAssignedUser === 'caseOfficer';

		let details = '';
		const siteAddress = caseData.address
			? formatAddressSingleLine(caseData.address)
			: 'Address not available';

		const enforcementReference = await getEnforcementReference(caseData);
		const personalisation = {
			appeal_reference_number: caseData.reference || '',
			site_address: siteAddress,
			lpa_reference: caseData.applicationReference || '',
			...(enforcementReference && { enforcement_reference: enforcementReference }),
			team_email_address: await getTeamEmailFromAppealId(caseData.id),
			inspector_name: ''
		};

		let notifyAppellant = false;
		let templateName = '';
		if (typeOfAssignedUser === USER_TYPE_CASE_OFFICER && assignedUserId) {
			details = stringTokenReplacement(AUDIT_TRAIL_ASSIGNED_CASE_OFFICER, [assignedUserId]);
		} else if (typeOfAssignedUser === USER_TYPE_INSPECTOR && assignedUserId) {
			details = stringTokenReplacement(AUDIT_TRAIL_ASSIGNED_INSPECTOR, [assignedUserId]);
		} else if (padsInspector) {
			details = stringTokenReplacement(AUDIT_TRAIL_ASSIGNED_INSPECTOR, [padsInspector]);
		} else if (inspector == null && prevUserName) {
			if (caseData.inspector?.azureAdUserId) {
				details = stringTokenReplacement(AUDIT_TRAIL_UNASSIGNED_INSPECTOR, [
					caseData.inspector?.azureAdUserId
				]);
			} else if (caseData.padsInspectorUserId) {
				details = stringTokenReplacement(AUDIT_TRAIL_UNASSIGNED_INSPECTOR, [
					caseData.padsInspectorUserId
				]);
			}
		}

		await createAuditTrail({
			appealId: caseData.id,
			details,
			azureAdUserId: azureAdUserId || AUDIT_TRAIL_SYSTEM_UUID
		});

		const recipientEmailList = [];

		caseData.agent?.email && recipientEmailList.push(caseData.agent.email);
		caseData.appellant?.email && recipientEmailList.push(caseData.appellant.email);
		caseData.lpa?.email && recipientEmailList.push(caseData.lpa.email);

		if (notifyAppellant) {
			Promise.all(
				recipientEmailList.map((recipientEmail) => {
					notifySend({
						azureAdUserId: azureAdUserId || '',
						templateName: templateName,
						notifyClient,
						recipientEmail,
						personalisation: personalisation
					});
				})
			);
		}

		if (shouldTransitionState && caseData.appealType) {
			await transitionState(
				caseData.id,
				azureAdUserId || AUDIT_TRAIL_SYSTEM_UUID,
				APPEAL_CASE_STATUS.VALIDATION
			);
		}
	}

	return null;
};

/**
 * @param {Appeal} caseData
 * @param {UsersToAssign} usersToAssign
 * @param {UserNamesToAssign} userNamesToAssign
 * @param {string|undefined} azureAdUserId
 * @param {import('#endpoints/appeals.js').NotifyClient} notifyClient
 * @returns {Promise<object | null>}
 */
const assignUserForLinkedAppeals = async (
	caseData,
	usersToAssign,
	userNamesToAssign,
	azureAdUserId,
	notifyClient
) => {
	const { childAppeals = [] } = caseData || {};
	return Promise.all(
		childAppeals
			.filter((linkedAppeal) => linkedAppeal?.type === CASE_RELATIONSHIP_LINKED)
			.map(async (linkedAppeal) => {
				// @ts-ignore
				if (linkedAppeal?.child) {
					await appealDetailService.assignUser(
						linkedAppeal.child,
						usersToAssign,
						userNamesToAssign,
						azureAdUserId,
						notifyClient
					);
					// @ts-ignore
					await broadcasters.broadcastAppeal(linkedAppeal.childId);
				}
			})
	);
};

/** @type {Record<string, (value: any) => string>} */
const auditDetailFormatters = {
	caseSubType: (value) =>
		stringTokenReplacement(SUPPORT_CONSTANTS.AUDIT_TRAIL_CASE_SUB_TYPE_UPDATED, [
			// @ts-ignore
			ENVIRONMENTAL_APPEAL_TYPES[value] || value
		]),
	environmentalPermitSubtypes: (value) =>
		stringTokenReplacement(SUPPORT_CONSTANTS.AUDIT_TRAIL_ENVIRONMENTAL_PERMIT_SUBTYPES_UPDATED, [
			// @ts-ignore
			ENVIRONMENTAL_PERMITTING_TYPES[value] || value
		])
};

/**
 * @param {string} updatedProperty
 * @returns {string}
 */
const getDefaultAuditDetail = (updatedProperty) => {
	const constantKey = `AUDIT_TRAIL_${camelToScreamingSnake(updatedProperty)}_UPDATED`;
	return (
		// @ts-ignore
		SUPPORT_CONSTANTS[constantKey] ??
		stringTokenReplacement(AUDIT_TRAIL_MODIFIED_APPEAL, [updatedProperty])
	);
};

/**
 * @param {Object} params
 * @param {number} params.appealId
 * @param {string | undefined} params.reference
 * @param {string | null} [params.createdAt]
 * @param {string | null} params.startedAt
 * @param {string | null} params.validAt
 * @param {string} params.planningApplicationReference
 * @param {AppealDto['agent']} params.agent
 * @param {AppealDto['appellant']} params.appellant
 * @param {string} [params.caseSubType]
 * @param {string | null} [params.environmentalPermitSubtypes]
 * @param {string | undefined} azureAdUserId
 */
const updateAppealDetails = async (
	{
		appealId,
		reference,
		createdAt,
		startedAt,
		validAt,
		planningApplicationReference,
		agent,
		appellant,
		caseSubType,
		environmentalPermitSubtypes
	},
	azureAdUserId
) => {
	let agentId = null;
	if (agent) {
		const { id } = await serviceUserRepository.createServiceUser(agent);
		agentId = id;
		await broadcasters.broadcastServiceUser(
			agentId,
			EventType.Create,
			SERVICE_USER_TYPE.AGENT,
			reference ?? ''
		);
	}
	let appellantId = null;
	if (appellant) {
		const { id } = await serviceUserRepository.createServiceUser(appellant);
		appellantId = id;
	}
	const shouldClearPermitSubtypes =
		caseSubType !== undefined && caseSubType !== APPEAL_CASE_SUB_TYPE.ENVIRONMENTAL_PERMITTING;

	const body = {
		...(createdAt && { caseCreatedDate: createdAt }),
		...(startedAt && { caseStartedDate: startedAt }),
		...(validAt && { caseValidDate: validAt }),
		...(planningApplicationReference && { applicationReference: planningApplicationReference }),
		...(agent && { agent: agentId }),
		...(appellant && { appellant: appellantId }),
		...(caseSubType && { caseSubType }),
		...(shouldClearPermitSubtypes
			? { environmentalPermitSubtypes: null }
			: environmentalPermitSubtypes !== undefined && { environmentalPermitSubtypes })
	};
	await appealRepository.updateAppealById(appealId, body);

	// @ts-ignore
	const updatedProperties = Object.keys(body).filter((key) => body[key] !== undefined);

	await Promise.all(
		updatedProperties.map((updatedProperty) => {
			const details =
				auditDetailFormatters[updatedProperty]?.(
					/** @type {Record<string, any>} */ (body)[updatedProperty]
				) ?? getDefaultAuditDetail(updatedProperty);

			return createAuditTrail({
				appealId: appealId,
				azureAdUserId: azureAdUserId || AUDIT_TRAIL_SYSTEM_UUID,
				details
			});
		})
	);
};

/**
 * @returns { Promise<AppealType[]> }
 */
const loadAppealTypes = async () => {
	const cacheKey = 'appealTypesCache';
	const value = getCache(cacheKey);

	if (value !== null && value !== undefined) {
		return value;
	}

	const appealTypes = await getAllAppealTypes();
	setCache(cacheKey, appealTypes);

	return appealTypes;
};

/**
 *
 * @param {Appeal} appeal
 * @returns {Promise<*[]>}
 */
const loadLinkedAppeals = async (appeal) => {
	const parentAppeals = appeal?.parentAppeals?.filter(
		(parentAppeal) => parentAppeal.type === CASE_RELATIONSHIP_LINKED
	);
	const childAppeals = appeal?.childAppeals?.filter(
		(childAppeal) => childAppeal.type === CASE_RELATIONSHIP_LINKED
	);
	if (!isLinkedAppealsActive(appeal) || (!parentAppeals?.length && !childAppeals?.length)) {
		return [];
	}

	const parentRef = parentAppeals?.[0]?.parentRef ?? appeal.reference;
	return appealRepository.getLinkedAppeals(parentRef, CASE_RELATIONSHIP_LINKED);
};

export const appealDetailService = {
	loadAndFormatAppeal,
	loadLinkedAppeals,
	assignUser,
	assignUserForLinkedAppeals,
	assignedUserType,
	updateAppealDetails
};
