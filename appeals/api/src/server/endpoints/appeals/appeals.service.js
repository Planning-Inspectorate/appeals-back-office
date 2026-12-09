import { formatAppeal } from '#endpoints/appeals/appeals.formatter.js';
import { broadcasters } from '#endpoints/integrations/integrations.broadcasters.js';
import appealListRepository from '#repositories/appeal-lists.repository.js';
import appealRepository from '#repositories/appeal.repository.js';
import lpaRepository from '#repositories/lpa.repository.js';
import padsUserRepository from '#repositories/pads-user.repository.js';
import userRepository from '#repositories/user.repository.js';
import transitionState, { transitionLinkedChildAppealsState } from '#state/transition-state.js';
import { createAppealReference } from '#utils/appeal-reference.js';
import { databaseConnector } from '#utils/database-connector.js';
import { isLinkedAppealsActive } from '#utils/is-linked-appeal.js';
import logger from '#utils/logger.js';
import { FOLDERS } from '@pins/appeals/constants/documents.js';
import { VALIDATION_OUTCOME_COMPLETE } from '@pins/appeals/constants/support.js';
import {
	fetchBankHolidaysForDivision,
	getNumberOfBankHolidaysBetweenDates
} from '@pins/appeals/utils/business-days.js';
import { EventType } from '@pins/event-client';
import { APPEAL_CASE_STATUS } from '@planning-inspectorate/data-model';
import { addBusinessDays } from 'date-fns';
import { compact, uniq, uniqBy } from 'lodash-es';
import { randomUUID } from 'node:crypto';

/** @typedef {import('@pins/appeals.api').Appeals.AssignedUser} AssignedUser */
/** @typedef {import('@pins/appeals.api').Appeals.UsersToAssign} UsersToAssign */
/** @typedef {import('@pins/appeals.api').Schema.Appeal} Appeal */
/** @typedef {import('@pins/appeals.api').Schema.User} User */
/** @typedef {import('@pins/appeals.api').Schema.PADSUser} PADSUser */
/** @typedef {import('#repositories/appeal-lists.repository.js').DBAppeals} DBAppeals */

const allStatusesOrdered = [
	APPEAL_CASE_STATUS.ASSIGN_CASE_OFFICER,
	APPEAL_CASE_STATUS.VALIDATION,
	APPEAL_CASE_STATUS.READY_TO_START,
	APPEAL_CASE_STATUS.LPA_QUESTIONNAIRE,
	APPEAL_CASE_STATUS.EVENT,
	APPEAL_CASE_STATUS.AWAITING_EVENT,
	APPEAL_CASE_STATUS.ISSUE_DETERMINATION,
	APPEAL_CASE_STATUS.AWAITING_TRANSFER,
	APPEAL_CASE_STATUS.COMPLETE,
	APPEAL_CASE_STATUS.STATEMENTS,
	APPEAL_CASE_STATUS.FINAL_COMMENTS
];

/**
 * @param {{ currentStatus: string; }[]} appeals
 * @returns {string[]}
 */
export const mapCurrentAppealStatuses = (appeals) => {
	const extractedStatuses = [...new Set(appeals.map((item) => item.currentStatus))];

	// return the two arrays above with duplicates removed
	return Array.from(
		new Set([
			...allStatusesOrdered.filter((status) => extractedStatuses.includes(status)),
			...extractedStatuses
		])
	);
};

/**
 * @param {Date} eventDate
 * @param {number} businessDays
 * @returns {Promise<Date>}
 */
async function calculateIssueDecisionDeadline(eventDate, businessDays) {
	const deadline = addBusinessDays(eventDate, businessDays);
	const numberOfBankHolidays = getNumberOfBankHolidaysBetweenDates(
		eventDate,
		deadline,
		await fetchBankHolidaysForDivision()
	);
	return addBusinessDays(new Date(deadline), numberOfBankHolidays);
}

/**
 *
 * @param {{ lpaId: number | null }[]} appeals
 * @returns {Promise<{ name:string, lpaCode:string }[]>}
 */
const mapAppealLPAs = async (appeals) => {
	const lpaIds = compact(uniqBy(appeals, 'lpaId').map(({ lpaId }) => lpaId));
	return lpaRepository.getLpasByIds(lpaIds);
};

/**
 * @param {{ inspectorUserId: number | null, caseOfficerUserId: number | null, padsInspectorUserId: string | null }[]} appeals
 * @returns {Promise<{ inspectors: User[], caseOfficers: User[], padsInspectors: PADSUser[] }>}
 * */
const mapUsers = async (appeals) => {
	const inspectorIds = compact(appeals.map(({ inspectorUserId }) => inspectorUserId));
	const caseOfficerIds = compact(appeals.map(({ caseOfficerUserId }) => caseOfficerUserId));
	const padsInspectorIds = compact(appeals.map(({ padsInspectorUserId }) => padsInspectorUserId));
	const users = await userRepository.getUsersByIds(uniq([...inspectorIds, ...caseOfficerIds]));
	const padsUsers = await padsUserRepository.getPadsUsersByIds(uniq(padsInspectorIds));
	return {
		inspectors: users.filter((user) => inspectorIds.includes(user.id)),
		caseOfficers: users.filter((user) => caseOfficerIds.includes(user.id)),
		padsInspectors: padsUsers.filter((user) => padsInspectorIds.includes(user.sapId))
	};
};

/**
 *
 * @param {number} pageNumber
 * @param {number} pageSize
 * @param {string} searchTerm
 * @param {string} status
 * @param {string} hasInspector
 * @param {string} lpaCode
 * @param {number} inspectorId
 * @param {number} caseOfficerId
 * @param {string} padsInspectorId
 * @param {boolean} isGreenBelt
 * @param {number} appealTypeId
 * @param {number} assignedTeamId
 * @param {number} procedureTypeId
 * @param {string} appellantProcedurePreference
 * @returns {Promise<{
 * 	mappedStatuses: string[],
 * 	statusesInNationalList: string[],
 * 	mappedLPAs: { name:string, lpaCode:string }[],
 * 	mappedInspectors: User[],
 * 	mappedCaseOfficers: User[],
 * 	mappedPadsInspectors: PADSUser[],
 * 	mappedAppeals: any[],
 * 	itemCount: number
 * }>}
 */
const retrieveAppealListData = async (
	pageNumber,
	pageSize,
	searchTerm,
	status,
	hasInspector,
	lpaCode,
	inspectorId,
	caseOfficerId,
	padsInspectorId,
	isGreenBelt,
	appealTypeId,
	assignedTeamId,
	procedureTypeId,
	appellantProcedurePreference
) => {
	/** @type {[string, string, string, string, number, number, string, boolean, number,number, number, string]} */
	const appealFilters = [
		searchTerm,
		status,
		hasInspector,
		lpaCode,
		inspectorId ? Number(inspectorId) : 0,
		caseOfficerId ? Number(caseOfficerId) : 0,
		padsInspectorId ? String(padsInspectorId) : '',
		isGreenBelt,
		appealTypeId || 0,
		assignedTeamId || 0,
		procedureTypeId || 0,
		appellantProcedurePreference
	];

	const [appeals, allAppeals, statusesInNationalList, itemCount] = await Promise.all([
		appealListRepository.getAllAppeals(...appealFilters, pageNumber, pageSize),
		appealListRepository.getAppealsWithoutIncludes(...appealFilters),
		appealListRepository.getAppealsStatusesInNationalList(),
		appealListRepository.getAllAppealsCount(...appealFilters)
	]);
	const [mappedLPAs, users] = await Promise.all([mapAppealLPAs(allAppeals), mapUsers(allAppeals)]);
	const mappedAppeals = appeals.map((appeal) => formatAppeal(appeal));
	const mappedStatuses = mapCurrentAppealStatuses(appeals);
	const mappedInspectors = users.inspectors;
	const mappedCaseOfficers = users.caseOfficers;
	const mappedPadsInspectors = users.padsInspectors;

	return {
		mappedStatuses,
		statusesInNationalList,
		mappedLPAs,
		mappedInspectors,
		mappedCaseOfficers,
		mappedPadsInspectors,
		mappedAppeals,
		itemCount
	};
};

/** @param {string} azureAdUserId */
async function updateCompletedEvents(azureAdUserId) {
	const appealsToUpdate = await appealRepository.getAppealsWithCompletedEvents();
	/**@type {Set<number>} */
	const toBroadcast = new Set();
	await Promise.all(
		appealsToUpdate.map(async (appeal) => {
			if (isLinkedAppealsActive(appeal)) {
				const results = await transitionLinkedChildAppealsState(
					// @ts-ignore
					appeal,
					azureAdUserId,
					VALIDATION_OUTCOME_COMPLETE
				);
				results.forEach((id) => toBroadcast.add(id));
			}
			const result = await transitionState(appeal.id, azureAdUserId, VALIDATION_OUTCOME_COMPLETE);
			if (result) {
				toBroadcast.add(appeal.id);
			}
		})
	);

	await Promise.all(
		Array.from(toBroadcast).map((appealId) => broadcasters.broadcastAppeal(appealId))
	);
}

/**
 * @param {{ caseType: string, submissionDate: string, caseSubType?: string, environmentalPermitSubtypes?: string }} data
 * @returns {Promise<{ appealId: number, reference: string }>}
 */
const createGenericAppeal = async ({
	caseType,
	submissionDate,
	caseSubType,
	environmentalPermitSubtypes
}) => {
	const parsedSubmissionDate = new Date(submissionDate);

	try {
		const result = await databaseConnector.$transaction(async (tx) => {
			const tempReference = randomUUID();

			const appealType = await tx.appealType.findFirst({
				where: {
					OR: [{ key: caseType }, { type: caseType }]
				}
			});

			if (!appealType) {
				throw new Error(`Appeal type not found for case type: ${caseType}`);
			}

			const appeal = await tx.appeal.create({
				data: {
					reference: tempReference,
					appealType: {
						connect: { id: appealType.id }
					},
					...(caseSubType && { caseSubType }),
					...(environmentalPermitSubtypes && { environmentalPermitSubtypes }),
					caseCreatedDate: parsedSubmissionDate,
					currentStatus: APPEAL_CASE_STATUS.READY_TO_START,
					appealStatus: {
						create: {
							status: APPEAL_CASE_STATUS.READY_TO_START,
							createdAt: new Date()
						}
					},
					appellantCase: {
						create: {
							caseSubmittedDate: parsedSubmissionDate
						}
					},
					address: {
						create: {}
					},
					folders: {
						create: FOLDERS.map((/** @type {string} */ path) => ({ path }))
					}
				}
			});

			const reference = createAppealReference(appeal.id).toString();

			const updatedAppeal = await tx.appeal.update({
				where: { id: appeal.id },
				data: { reference }
			});

			return updatedAppeal;
		});

		await broadcasters.broadcastAppeal(result.id, EventType.Create);

		return {
			appealId: result.id,
			reference: result.reference
		};
	} catch (error) {
		logger.error({ error, caseType, caseSubType }, 'Failed to create generic appeal');
		throw new Error(`Failed to create generic appeal for case type "${caseType}"`, {
			cause: error
		});
	}
};

export {
	calculateIssueDecisionDeadline,
	createGenericAppeal,
	retrieveAppealListData,
	updateCompletedEvents
};
