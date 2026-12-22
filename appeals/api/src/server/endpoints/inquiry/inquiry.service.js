import { formatAddressSingleLine } from '#endpoints/addresses/addresses.formatter.js';
import { getTeamEmailFromAppealId } from '#endpoints/case-team/case-team.service.js';
import { broadcasters } from '#endpoints/integrations/integrations.broadcasters.js';
import { notifySend } from '#notify/notify-send.js';
import inquiryRepository from '#repositories/inquiry.repository.js';
import transitionState from '#state/transition-state.js';
import { databaseConnector } from '#utils/database-connector.js';
import { getEnforcementReference } from '#utils/get-enforcement-reference.js';
import logger from '#utils/logger.js';
import { trimAppealType } from '#utils/string-utils.js';
import { EVENT_TYPE, PROCEDURE_TYPE_ID_MAP } from '@pins/appeals/constants/common.js';
import {
	AUDIT_TRAIL_SYSTEM_UUID,
	ERROR_FAILED_TO_SAVE_DATA,
	ERROR_NOT_FOUND
} from '@pins/appeals/constants/support.js';
import { isEnforcementCaseType } from '@pins/appeals/utils/appeal-type-checks.js';
import {
	recalculateDateIfNotBusinessDay,
	setTimeInTimeZone
} from '@pins/appeals/utils/business-days.js';
import { dateISOStringToDisplayDate, formatTime12h } from '@pins/appeals/utils/date-formatter.js';
import { EventType } from '@pins/event-client';
import { APPEAL_CASE_STATUS, APPEAL_CASE_TYPE } from '@planning-inspectorate/data-model';

/** @typedef {import('@pins/appeals.api').Schema.Appeal} Appeal */
/** @typedef {import('@pins/appeals.api').Schema.Inquiry} Inquiry */
/** @typedef {import('@pins/appeals.api').Appeals.CreateInquiry} CreateInquiry */
/** @typedef {import('@pins/appeals.api').Appeals.UpdateInquiry} UpdateInquiry */
/** @typedef {import('@pins/appeals.api').Appeals.CancelInquiry} CancelInquiry */
/** @typedef {import('express').Request} Request */
/** @typedef {import('express').Response} Response */
/** @typedef {import('express').NextFunction} NextFunction */

/**
 * @typedef {{appealId: number,lpaQuestionnaireDueDate: string | Date,lpaStatementDueDate: string | Date,planningObligationDueDate: string | Date | undefined,finalCommentsDueDate: string | Date | undefined,statementOfCommonGroundDueDate: string | Date | undefined,ipCommentsDueDate: string | Date,proofOfEvidenceAndWitnessesDueDate: string | Date, caseManagementConferenceDueDate: string | Date | undefined}} TimetableData
 */

/**
 * @param {import('#endpoints/appeals.js').NotifyClient} notifyClient
 * @param {string} templateName
 * @param {Appeal} appeal
 * @param {string} inspectorName
 * @param {string | Date} inquiryStartTime
 * @param {string} estimatedDays
 * @param {TimetableData | undefined} timetableData
 * @param {Omit<import('@pins/appeals.api').Schema.Address, 'id'> | null | undefined} address
 * @param {string | Date} startDate
 * @param {boolean} [recipientAppendix]
 * @returns {Promise<void>}
 */
const sendInquiryDetailsNotifications = async (
	notifyClient,
	templateName,
	appeal,
	inspectorName,
	inquiryStartTime,
	estimatedDays,
	timetableData,
	address,
	startDate,
	recipientAppendix = false
) => {
	/** @type {Record<string, string | string[]>} */
	const groundsPersonalisation = isEnforcementCaseType(appeal.appealType?.key)
		? {
				appeal_grounds:
					appeal.appealGrounds?.map((ground) => ground.ground?.groundRef || '').sort() || []
			}
		: {};
	const personalisation = {
		appeal_type: trimAppealType(appeal.appealType?.type ?? ''),
		start_date: dateISOStringToDisplayDate(
			startDate ? (typeof startDate === 'string' ? startDate : startDate.toISOString()) : ''
		),
		inquiry_date: dateISOStringToDisplayDate(
			typeof inquiryStartTime === 'string' ? inquiryStartTime : inquiryStartTime.toISOString()
		),
		inquiry_time: formatTime12h(
			typeof inquiryStartTime === 'string' ? new Date(inquiryStartTime) : inquiryStartTime
		),
		inquiry_address: address ? formatAddressSingleLine({ ...address, id: 0 }) : '',
		inquiry_expected_days: estimatedDays,
		questionnaire_due_date: dateISOStringToDisplayDate(
			timetableData?.lpaQuestionnaireDueDate
				? typeof timetableData?.lpaQuestionnaireDueDate === 'string'
					? timetableData?.lpaQuestionnaireDueDate
					: timetableData?.lpaQuestionnaireDueDate.toISOString()
				: ''
		),
		lpa_statement_deadline: dateISOStringToDisplayDate(
			timetableData?.lpaStatementDueDate
				? typeof timetableData?.lpaStatementDueDate === 'string'
					? timetableData?.lpaStatementDueDate
					: timetableData?.lpaStatementDueDate.toISOString()
				: ''
		),
		ip_comments_deadline: dateISOStringToDisplayDate(
			timetableData?.ipCommentsDueDate
				? typeof timetableData?.ipCommentsDueDate === 'string'
					? timetableData?.ipCommentsDueDate
					: timetableData?.ipCommentsDueDate.toISOString()
				: ''
		),
		final_comments_deadline: dateISOStringToDisplayDate(
			timetableData?.finalCommentsDueDate
				? typeof timetableData.finalCommentsDueDate === 'string'
					? timetableData.finalCommentsDueDate
					: timetableData.finalCommentsDueDate.toISOString()
				: ''
		),
		statement_of_common_ground_deadline: dateISOStringToDisplayDate(
			timetableData?.statementOfCommonGroundDueDate
				? typeof timetableData?.statementOfCommonGroundDueDate === 'string'
					? timetableData?.statementOfCommonGroundDueDate
					: timetableData?.statementOfCommonGroundDueDate.toISOString()
				: ''
		),
		proof_of_evidence_and_witnesses_deadline: dateISOStringToDisplayDate(
			timetableData?.proofOfEvidenceAndWitnessesDueDate
				? typeof timetableData?.proofOfEvidenceAndWitnessesDueDate === 'string'
					? timetableData?.proofOfEvidenceAndWitnessesDueDate
					: timetableData?.proofOfEvidenceAndWitnessesDueDate.toISOString()
				: ''
		),
		case_management_conference_deadline: dateISOStringToDisplayDate(
			timetableData?.caseManagementConferenceDueDate
				? typeof timetableData?.caseManagementConferenceDueDate === 'string'
					? timetableData?.caseManagementConferenceDueDate
					: timetableData?.caseManagementConferenceDueDate.toISOString()
				: ''
		),
		planning_obligation_deadline: dateISOStringToDisplayDate(
			timetableData?.planningObligationDueDate
				? typeof timetableData.planningObligationDueDate === 'string'
					? timetableData?.planningObligationDueDate
					: timetableData?.planningObligationDueDate.toISOString()
				: ''
		),
		team_email_address: await getTeamEmailFromAppealId(appeal.id),
		inspector_name: inspectorName ? inspectorName : null,
		...groundsPersonalisation
	};
	await sendInquiryNotifications(
		notifyClient,
		templateName,
		appeal,
		personalisation,
		recipientAppendix
	);
};

/**
 * @param {Request} req
 * @param {Response} res
 * @param {NextFunction} next
 * @returns {Promise<Response | void>}
 */
const checkInquiryExists = async (req, res, next) => {
	const {
		appeal,
		params: { inquiryId }
	} = req;

	const hasInquiry = appeal.inquiry?.id === Number(inquiryId);

	if (!hasInquiry) {
		return res.status(404).send({ errors: { inquiryId: ERROR_NOT_FOUND } });
	}

	next();
};

/**
 * @param {import('#endpoints/appeals.js').NotifyClient} notifyClient
 * @param {string} templateName
 * @param {Appeal} appeal
 * @param {Record<string, string | null | string[] | number | object>} [personalisation]
 * @returns {Promise<void>}
 */
const sendInquiryNotifications = async (
	notifyClient,
	templateName,
	appeal,
	personalisation = {},
	recipientAppendix = false
) => {
	const appealTypeId = appeal.appealTypeId ?? appeal.appealType?.id;
	if (appealTypeId == null) {
		throw new Error('Appeal type is required to send inquiry notifications.');
	}
	const enforcementReference = await getEnforcementReference(appeal);
	const appellantEmail = appeal.agent?.email ?? appeal.appellant?.email;
	const lpaEmail = appeal.lpa?.email;

	const recipients = [
		{ email: appellantEmail, isLpa: false },
		{ email: lpaEmail, isLpa: true }
	];

	if (appeal.appealRule6Parties && appeal.appealRule6Parties.length > 0) {
		appeal.appealRule6Parties.forEach((party) => {
			if (party.serviceUser?.email) {
				recipients.push({ email: party.serviceUser.email, isLpa: false });
			}
		});
	}

	await Promise.all(
		recipients.map(async (item) => {
			let individualTemplateName;
			if (recipientAppendix) {
				individualTemplateName = templateName + (item.isLpa ? '-lpa' : '-appellant');
			} else {
				individualTemplateName = templateName;
			}
			await notifySend({
				notifyClient,
				templateName: individualTemplateName,
				personalisation: {
					appeal_reference_number: appeal.reference,
					site_address: appeal.address ? formatAddressSingleLine(appeal.address) : '',
					lpa_reference: appeal.applicationReference ?? '',
					...(enforcementReference && { enforcement_reference: enforcementReference }),
					is_lpa: item.isLpa,
					...personalisation
				},
				recipientEmail: item.email
			});
		})
	);
};

/**
 * @param {CreateInquiry} createInquiryData
 * @param {Appeal} appeal
 * @param {import('#endpoints/appeals.js').NotifyClient} notifyClient
 * @param {string} azureAdUserId
 * @param {string} inspectorName
 * @returns {Promise<void>}
 */
const createInquiry = async (
	createInquiryData,
	appeal,
	inspectorName,
	notifyClient,
	azureAdUserId
) => {
	try {
		const appealId = createInquiryData.appealId;
		const inquiryStartTime = createInquiryData.inquiryStartTime;
		const inquiryEndTime = createInquiryData.inquiryEndTime;
		const address = createInquiryData.address;
		const estimatedDays = createInquiryData.estimatedDays
			? createInquiryData.estimatedDays.toString()
			: '';
		const isStartCase = createInquiryData.isStartCase;

		const appealType = appeal.appealType || null;
		if (!appealType) {
			throw new Error('Appeal type is required to start a case.');
		}

		const startedAt = await recalculateDateIfNotBusinessDay(createInquiryData.startDate.toString());
		const startDateWithTimeCorrection = setTimeInTimeZone(startedAt, 0, 0);

		const procedureTypeId = PROCEDURE_TYPE_ID_MAP['inquiry'];

		const result = await databaseConnector.$transaction(async (tx) => {
			let addr;
			if (address) {
				// Add address
				addr = await tx.address.create({
					data: address
				});
			}

			// Add inquiry
			const inquiry = await tx.inquiry.create({
				data: {
					inquiryStartTime,
					inquiryEndTime,
					appealId,
					addressId: addr?.id,
					estimatedDays: createInquiryData.estimatedDays
						? Number(createInquiryData.estimatedDays)
						: undefined
				}
			});

			let updatedAppeal;

			/** @type {TimetableData | undefined} */
			let timetableData;
			if (isStartCase) {
				updatedAppeal = await tx.appeal.update({
					where: { id: appeal.id },
					data: {
						caseStartedDate: startDateWithTimeCorrection.toISOString(),
						...(procedureTypeId && { procedureTypeId })
					}
				});

				const existingTimetable = await tx.appealTimetable.findFirst({
					where: { appealId }
				});
				timetableData = {
					appealId,
					lpaQuestionnaireDueDate: createInquiryData.lpaQuestionnaireDueDate,
					lpaStatementDueDate: createInquiryData.statementDueDate,
					planningObligationDueDate: createInquiryData.planningObligationDueDate,
					finalCommentsDueDate: createInquiryData.finalCommentsDueDate,
					statementOfCommonGroundDueDate: createInquiryData.statementOfCommonGroundDueDate,
					ipCommentsDueDate: createInquiryData.ipCommentsDueDate,
					proofOfEvidenceAndWitnessesDueDate: createInquiryData.proofOfEvidenceAndWitnessesDueDate,
					caseManagementConferenceDueDate: createInquiryData.caseManagementConferenceDueDate
				};

				if (existingTimetable) {
					// Add Appeal Timetable
					await tx.appealTimetable.update({
						where: { appealId },
						data: timetableData
					});
				} else {
					// Add Appeal Timetable
					await tx.appealTimetable.create({
						data: timetableData
					});
				}
			}

			// Return anything you want from this transaction
			return { addr, inquiry, updatedAppeal, timetableData };
		});
		const timetableData = result.timetableData;

		const { key: appealTypeKey = APPEAL_CASE_TYPE.D } = appeal.appealType || {};
		const recipientAppendix = appealTypeKey !== APPEAL_CASE_TYPE.H;
		const notifyTemplate = `appeal-valid-start-case${[appealTypeMap(appealTypeKey)]}inquiry`;

		if (isStartCase) {
			await transitionState(
				appeal.id,
				azureAdUserId || AUDIT_TRAIL_SYSTEM_UUID,
				APPEAL_CASE_STATUS.LPA_QUESTIONNAIRE
			);

			await sendInquiryDetailsNotifications(
				notifyClient,
				notifyTemplate,
				appeal,
				inspectorName,
				inquiryStartTime,
				estimatedDays,
				timetableData,
				address,
				startDateWithTimeCorrection,
				recipientAppendix
			);
		} else {
			await sendInquiryDetailsNotifications(
				notifyClient,
				'inquiry-set-up',
				appeal,
				inspectorName,
				inquiryStartTime,
				estimatedDays,
				timetableData,
				address,
				startDateWithTimeCorrection
			);
		}
		await broadcasters.broadcastAppeal(appeal.id);
		await broadcasters.broadcastEvent(result.inquiry.id, EVENT_TYPE.INQUIRY, EventType.Create);
	} catch (error) {
		logger.error(error, 'Failed to create inquiry');
		throw new Error(ERROR_FAILED_TO_SAVE_DATA, { cause: error });
	}
};

/**
 * @param {UpdateInquiry | Omit<UpdateInquiry, 'address'>} updateInquiryData
 * @param {import('#endpoints/appeals.js').NotifyClient} notifyClient
 * @param {Appeal} appeal
 * @param {string} inspectorName
 * @param {number | null | undefined} existingAddressId
 * @returns {Promise<void>}
 */
const updateInquiry = async (
	updateInquiryData,
	notifyClient,
	appeal,
	inspectorName,
	existingAddressId
) => {
	try {
		const appealId = updateInquiryData.appealId;
		const inquiryId = updateInquiryData.inquiryId;
		const inquiryStartTime = updateInquiryData.inquiryStartTime;
		const inquiryEndTime = updateInquiryData.inquiryEndTime;
		const address = 'address' in updateInquiryData ? updateInquiryData.address : undefined;
		const addressId = updateInquiryData.addressId;
		const estimatedDays = updateInquiryData.estimatedDays;

		const appealType = appeal.appealType || null;
		if (!appealType) {
			throw new Error('Appeal type is required to start a case.');
		}

		const updateData = {
			appealId,
			inquiryId,
			inquiryStartTime,
			inquiryEndTime,
			addressId,
			...(address !== undefined && { address }),
			estimatedDays
		};

		const result = await inquiryRepository.updateInquiryById(inquiryId, updateData);
		await broadcasters.broadcastEvent(updateData.inquiryId, EVENT_TYPE.INQUIRY, EventType.Update);

		if (result.address || existingAddressId) {
			await sendInquiryDetailsNotifications(
				notifyClient,
				'inquiry-updated',
				appeal,
				inspectorName,
				inquiryStartTime,
				result?.estimatedDays ? result?.estimatedDays.toString() : '',
				undefined,
				address,
				''
			);
		}
	} catch (error) {
		logger.error(error, 'Failed to update inquiry');
		throw new Error(ERROR_FAILED_TO_SAVE_DATA, { cause: error });
	}
};

/**
 * @param {CancelInquiry} deleteInquiryData
 * @param {import('#endpoints/appeals.js').NotifyClient} notifyClient
 * @param {Appeal} appeal
 */
const deleteInquiry = async (deleteInquiryData, notifyClient, appeal) => {
	try {
		const { inquiryId } = deleteInquiryData;

		const existingInquiry = await inquiryRepository.getInquiryById(inquiryId);

		await inquiryRepository.deleteInquiryById(inquiryId);

		await broadcasters.broadcastEvent(
			inquiryId,
			EVENT_TYPE.INQUIRY,
			EventType.Delete,
			existingInquiry
		);
		await sendInquiryNotifications(notifyClient, 'inquiry-cancelled', appeal, {
			team_email_address: await getTeamEmailFromAppealId(appeal.id)
		});
	} catch (error) {
		logger.error(error, 'Failed to delete inquiry');
		throw new Error(ERROR_FAILED_TO_SAVE_DATA, { cause: error });
	}
};

/**
 * Map appeal type to template value
 * @param {string | undefined | null} appealType
 * @returns {string}
 */
const appealTypeMap = (appealType) => {
	switch (appealType) {
		case APPEAL_CASE_TYPE.H:
			return '-advertisement-';
		case APPEAL_CASE_TYPE.F:
		case APPEAL_CASE_TYPE.C:
			return '-enforcement-';
		default:
			return '-s78-';
	}
};

export { checkInquiryExists, createInquiry, deleteInquiry, updateInquiry };
