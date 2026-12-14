import { formatAddressSingleLine } from '#endpoints/addresses/addresses.formatter.js';
import { createAuditTrail } from '#endpoints/audit-trails/audit-trails.service.js';
import { getTeamEmailFromAppealId } from '#endpoints/case-team/case-team.service.js';
import { broadcasters } from '#endpoints/integrations/integrations.broadcasters.js';
import { notifySend } from '#notify/notify-send.js';
import addressRepository from '#repositories/address.repository.js';
import commonRepository from '#repositories/common.repository.js';
import * as documentRepository from '#repositories/document.repository.js';
import neighbouringSitesRepository from '#repositories/neighbouring-sites.repository.js';
import representationRepository from '#repositories/representation.repository.js';
import serviceUserRepository from '#repositories/service-user.repository.js';
import transitionState, { transitionLinkedChildAppealsState } from '#state/transition-state.js';
import BackOfficeAppError from '#utils/app-error.js';
import { isCurrentStatus } from '#utils/current-status.js';
import { databaseConnector } from '#utils/database-connector.js';
import { isFeatureActive } from '#utils/feature-flags.js';
import { isLinkedAppealsActive } from '#utils/is-linked-appeal.js';
import logger from '#utils/logger.js';
import stringTokenReplacement from '#utils/string-token-replacement.js';
import {
	APPEAL_REPRESENTATION_STATUS,
	APPEAL_REPRESENTATION_TYPE,
	FEATURE_FLAG_NAMES,
	FRONT_OFFICE_DASHBOARD_PATH_STUBS,
	PROCEDURE_TYPE_NAME
} from '@pins/appeals/constants/common.js';
import * as CONSTANTS from '@pins/appeals/constants/support.js';
import {
	AUDIT_TRAIL_REP_MANUALLY_ADDED,
	AUDIT_TRAIL_REP_MANUALLY_ADDED_AND_SHARED,
	ERROR_FAILED_TO_SEND_NOTIFICATION_EMAIL,
	VALIDATION_OUTCOME_COMPLETE
} from '@pins/appeals/constants/support.js';
import {
	isEnforcementCaseType,
	isGenericAppealType,
	isLdcOrEnforcementCaseType
} from '@pins/appeals/utils/appeal-type-checks.js';
import formatDate, {
	dateISOStringToDisplayDate,
	formatTime12h
} from '@pins/appeals/utils/date-formatter.js';
import { camelToScreamingSnake } from '@pins/appeals/utils/string-case.js';
import { EventType } from '@pins/event-client';
import {
	APPEAL_CASE_PROCEDURE,
	APPEAL_CASE_STATUS,
	APPEAL_REDACTED_STATUS
} from '@planning-inspectorate/data-model';

/** @typedef {import('@pins/appeals.api').Schema.Appeal} Appeal */
/** @typedef {import('@pins/appeals.api').Schema.Representation} Representation */
/** @typedef {import('@pins/appeals.api').Appeals.UpdateAddressRequest} UpdateAddressRequest */
/** @typedef {import('#db-client/models.ts').RepresentationUpdateInput} RepresentationUpdateInput */
/** @typedef {import('#db-client/models.ts').RepresentationUncheckedCreateInput} RepresentationCreateInput */
/** @typedef {Awaited<ReturnType<getRepresentation>>} DBRepresentation */

/**
 * @param {number[]} appealIds
 * @param {number} pageNumber
 * @param {number} pageSize
 * @param {{ representationType?: string[], status?: string }} [options]
 * */
export const getRepresentations = async (
	appealIds,
	pageNumber = 1,
	pageSize = 30,
	options = {}
) => {
	if (
		options.representationType &&
		!options.representationType.every((t) => Object.values(APPEAL_REPRESENTATION_TYPE).includes(t))
	) {
		throw new BackOfficeAppError(
			`unrecognised Representation type: ${options?.representationType}`,
			400
		);
	}

	return await representationRepository.getRepresentations(
		appealIds,
		options,
		pageNumber - 1,
		pageSize
	);
};

/**
 * @param {number[]} appealIds
 * @returns {Promise<string[]>}
 */
export const getInterestedPartyEmails = async (appealIds) => {
	return representationRepository.getInterestedPartyEmails(appealIds);
};

/**
 * @param {number[]} appealIds
 * @param {{ status?: string }} [options]
 * */
export const getRepresentationCounts = async (appealIds, options = {}) => {
	return await representationRepository.getRepresentationCounts(appealIds, options);
};

/**
 * @param {number} id
 */
export const getRepresentation = representationRepository.getById;

/**
 * @param {string} status
 * @param {string} repType
 * @param {Boolean} redactedRep
 * @param {string} [partyName]
 * @param {string} [extendedDate]
 * @returns String
 */
export const getRepStatusAuditLogDetails = (
	status,
	repType,
	redactedRep,
	partyName,
	extendedDate
) => {
	let auditText;
	const auditTitle = 'AUDIT_TRAIL_REP_';
	const valid = '_STATUS_VALID';
	const invalid = '_STATUS_INVALID';
	const incomplete = '_STATUS_INCOMPLETE';
	const incompleteExtended = '_STATUS_INCOMPLETE_EXTENDED';
	const redactedAccepted = '_STATUS_REDACTED_AND_ACCEPTED';

	let suffix = '';

	if (status === APPEAL_REPRESENTATION_STATUS.VALID && redactedRep === true) {
		suffix = redactedAccepted;
	} else if (status === APPEAL_REPRESENTATION_STATUS.VALID) {
		suffix = valid;
	} else if (status === APPEAL_REPRESENTATION_STATUS.INVALID) {
		suffix = invalid;
	} else if (status === APPEAL_REPRESENTATION_STATUS.INCOMPLETE && extendedDate) {
		suffix = incompleteExtended;
	} else if (status === APPEAL_REPRESENTATION_STATUS.INCOMPLETE) {
		suffix = incomplete;
	}

	auditText = auditTitle + camelToScreamingSnake(repType) + suffix;

	if (
		[
			APPEAL_REPRESENTATION_TYPE.RULE_6_PARTY_STATEMENT,
			APPEAL_REPRESENTATION_TYPE.RULE_6_PARTY_PROOFS_EVIDENCE
		].includes(repType) &&
		partyName
	) {
		if (status === APPEAL_REPRESENTATION_STATUS.INCOMPLETE && extendedDate) {
			// @ts-ignore
			return stringTokenReplacement(CONSTANTS[auditText], [partyName, partyName, extendedDate]);
		}
		// @ts-ignore
		return stringTokenReplacement(CONSTANTS[auditText], [partyName]);
	}

	if (
		repType === APPEAL_REPRESENTATION_TYPE.APPELLANT_STATEMENT &&
		status === APPEAL_REPRESENTATION_STATUS.INCOMPLETE &&
		extendedDate
	) {
		// @ts-ignore
		return stringTokenReplacement(CONSTANTS[auditText], [extendedDate]);
	}

	// @ts-ignore
	return CONSTANTS[auditText];
};

/**
 * @typedef {Object} CreateRepresentationInput
 * @property {'comment' | 'lpa_statement' | 'appellant_statement' | 'lpa_final_comment' | 'appellant_final_comment' | 'lpa_proofs_evidence' | 'appellant_proofs_evidence'} representationType
 * @property {{ firstName: string, lastName: string, email: string }} [ipDetails]
 * @property {{ addressLine1: string, addressLine2?: string, town: string, county?: string, postCode: string }} [ipAddress]
 * @property {string[]} attachments
 * @property {string | undefined} dateCreated
 * @property {string} redactionStatus
 * @property {string} source
 * @property {string} [status]
 * @property {string} [lpaCode]
 * @property {string} [appellantId]
 * @property {string} [representationText]
 * @property {number} [representedId]
 * @property {string} [appealType]
 **/

/**
 * @param {number} appealId
 * @param {string} azureAdUserId
 * @param {boolean} shouldAutoPublish
 * @param {string} appealStatus
 * @param {CreateRepresentationInput} input
 * @param {string} [appealType]
 * @returns {Promise<import('@pins/appeals.api').Schema.Representation>}
 **/
export const createRepresentation = async (
	appealId,
	azureAdUserId,
	shouldAutoPublish,
	appealStatus,
	input,
	appealType
) => {
	const isGenericComment =
		input.representationType === APPEAL_REPRESENTATION_TYPE.COMMENT &&
		isGenericAppealType(appealType);
	let representedId;
	let status =
		!isGenericComment && shouldAutoPublish
			? APPEAL_REPRESENTATION_STATUS.PUBLISHED
			: APPEAL_REPRESENTATION_STATUS.VALID;
	if (input.representationType === APPEAL_REPRESENTATION_TYPE.COMMENT && !isGenericComment) {
		const { ipDetails, ipAddress } = input;
		const address =
			ipAddress?.addressLine1 &&
			ipAddress?.postCode &&
			(await addressRepository.createAddress({
				addressLine1: ipAddress.addressLine1,
				addressLine2: ipAddress.addressLine2,
				addressTown: ipAddress.town,
				addressCounty: ipAddress.county,
				postcode: ipAddress.postCode
			}));

		const represented = await serviceUserRepository.createServiceUser({
			firstName: ipDetails?.firstName,
			lastName: ipDetails?.lastName,
			email: ipDetails?.email,
			addressId: address ? address.id : undefined
		});
		representedId = represented.id;
		if (!shouldAutoPublish) status = APPEAL_REPRESENTATION_STATUS.AWAITING_REVIEW;
	} else if (
		input.representationType === APPEAL_REPRESENTATION_TYPE.APPELLANT_FINAL_COMMENT ||
		input.representationType === APPEAL_REPRESENTATION_TYPE.APPELLANT_STATEMENT
	) {
		representedId = input.representedId;
	} else if (
		input.representationType === APPEAL_REPRESENTATION_TYPE.RULE_6_PARTY_STATEMENT ||
		input.representationType === APPEAL_REPRESENTATION_TYPE.RULE_6_PARTY_PROOFS_EVIDENCE
	) {
		representedId = Number(input.representedId);
	}

	const representationData = {
		appealId,
		representedId,
		representationType: input.representationType,
		source: input.source,
		dateCreated: input.dateCreated,
		status,
		lpaCode: input.lpaCode,
		originalRepresentation: input.representationText
	};

	const { representation, created } = isGenericComment
		? await representationRepository.findOrCreateSharedComment(representationData)
		: {
				representation: await representationRepository.createRepresentation(representationData),
				created: true
			};

	if (input.attachments.length > 0) {
		const documents = await documentRepository.getDocumentsByIds(input.attachments);

		const mappedDocuments = documents.map((d) => ({
			documentGuid: d.guid,
			version: d.latestDocumentVersion?.version ?? 1
		}));

		await representationRepository.addAttachments(representation.id, mappedDocuments);

		for (const document of mappedDocuments) {
			if (document?.documentGuid) {
				await broadcasters.broadcastDocument(
					document.documentGuid,
					document.version,
					document.version > 1 ? EventType.Update : EventType.Create
				);
			}
		}
	}

	await broadcasters.broadcastRepresentation(
		representation.id,
		created ? EventType.Create : EventType.Update
	);
	await broadcasters.broadcastAppeal(Number(appealId));

	const auditTrailType =
		!isGenericComment && shouldAutoPublish
			? AUDIT_TRAIL_REP_MANUALLY_ADDED_AND_SHARED
			: AUDIT_TRAIL_REP_MANUALLY_ADDED;

	// Convert snake_case appealStatus to normal case (e.g., final_comments -> final comments)
	const formattedAppealStatus =
		typeof appealStatus === 'string' ? appealStatus.replace(/_/g, ' ') : '';
	if (!isGenericComment) {
		await createAuditTrail({
			appealId,
			azureAdUserId,
			details: stringTokenReplacement(auditTrailType, [
				getRepresentationLabel(input.representationType),
				formattedAppealStatus
			]),
			representationId: representation.id
		});
	}

	return representation;
};

/**
 * @param {Appeal} appeal
 * @param {string} proofOfEvidenceType
 * @param {boolean} shouldAutoPublish
 * @param {string[]} attachments
 * @param {number} [representedId]
 * @returns {Promise<import('@pins/appeals.api').Schema.Representation>}
 * */
export const createRepresentationProofOfEvidence = async (
	appeal,
	proofOfEvidenceType,
	shouldAutoPublish,
	attachments,
	representedId
) => {
	const status = shouldAutoPublish
		? APPEAL_REPRESENTATION_STATUS.PUBLISHED
		: APPEAL_REPRESENTATION_STATUS.VALID;

	/** @type {RepresentationCreateInput} */
	const representationData = {
		appealId: appeal.id,
		representationType:
			proofOfEvidenceType === 'lpa'
				? APPEAL_REPRESENTATION_TYPE.LPA_PROOFS_EVIDENCE
				: proofOfEvidenceType === 'rule-6-party'
					? APPEAL_REPRESENTATION_TYPE.RULE_6_PARTY_PROOFS_EVIDENCE
					: APPEAL_REPRESENTATION_TYPE.APPELLANT_PROOFS_EVIDENCE,
		source: proofOfEvidenceType === 'lpa' ? 'lpa' : 'citizen',
		dateCreated: new Date(),
		status
	};

	if (proofOfEvidenceType === 'rule-6-party') {
		representationData.representedId = Number(representedId);
	} else if (proofOfEvidenceType === 'lpa') {
		representationData.lpaCode = appeal.lpa?.lpaCode;
	} else {
		representationData.representedId = appeal.appellantId;
	}

	const representation = await representationRepository.createRepresentation(representationData);

	if (attachments.length > 0) {
		const documents = await documentRepository.getDocumentsByIds(attachments);

		const mappedDocuments = documents.map((d) => ({
			documentGuid: d.guid,
			version: d.latestDocumentVersion?.version ?? 1
		}));

		await representationRepository.addAttachments(representation.id, mappedDocuments);
	}

	return representation;
};

/**
 * Updates rejection reasons for a representation.
 *
 * @param {number} representationId - The ID of the representation.
 * @param {Array<{ id: number, text: string[] }>} rejectionReasons
 */
export const updateRejectionReasons = async (representationId, rejectionReasons) =>
	representationRepository.updateRejectionReasons(representationId, rejectionReasons);

/**
 * @param {number} repId
 * @param {string[]} attachments
 * @returns {Promise<import('@pins/appeals.api').Schema.Representation>}
 */
export const updateAttachments = async (repId, attachments) => {
	const documents = await documentRepository.getDocumentsByIds(attachments);

	const mappedDocuments = documents.map((d) => ({
		documentGuid: d.guid,
		version: d.latestDocumentVersion?.version ?? 1
	}));

	const updatedRepresentation = await representationRepository.addAttachments(
		repId,
		mappedDocuments
	);

	for (const document of mappedDocuments) {
		if (document?.documentGuid) {
			await broadcasters.broadcastDocument(
				document.documentGuid,
				document.version,
				document.version > 1 ? EventType.Update : EventType.Create
			);
		}
	}
	await broadcasters.broadcastRepresentation(repId, EventType.Create);

	return updatedRepresentation;
};

/**
 * @param {number} repId
 * @param {import('express').Request['body']} payload
 * @param {import('#db-client/models.ts').RepresentationModel} existingRep
 * */
export async function updateRepresentation(repId, payload, existingRep) {
	if (payload.rejectionReasons) {
		await representationRepository.updateRejectionReasons(repId, payload.rejectionReasons);
	}
	const updatedRep = await representationRepository.updateRepresentationById(
		repId,
		payload,
		existingRep
	);

	if (!updatedRep.represented?.addressId) {
		return updatedRep;
	}

	if (!updatedRep.siteVisitRequested) {
		await neighbouringSitesRepository.disconnectSite(
			databaseConnector,
			updatedRep.appealId,
			updatedRep.represented.addressId
		);
	} else if (
		[APPEAL_REPRESENTATION_STATUS.VALID, APPEAL_REPRESENTATION_STATUS.INVALID].includes(
			updatedRep.status
		)
	) {
		await neighbouringSitesRepository.connectSite(
			databaseConnector,
			updatedRep.appealId,
			updatedRep.represented.addressId
		);
	}

	return updatedRep;
}

/** @typedef {Awaited<ReturnType<updateRepresentation>>} UpdatedDBRepresentation */

/** @typedef {(appeal: Appeal, azureAdUserId: string, notifyClient: import('#endpoints/appeals.js').NotifyClient, inspectorName: string) => Promise<Representation[]>} PublishFunction */

/**
 * Also publishes any valid IP comments at the same time.
 *
 * @type {PublishFunction}
 * */
export async function publishStatements(appeal, azureAdUserId, notifyClient, inspectorName) {
	if (!isCurrentStatus(appeal, APPEAL_CASE_STATUS.STATEMENTS)) {
		throw new BackOfficeAppError('appeal in incorrect state to publish statements', 409);
	}

	markUnredactedAsNotRequired(appeal.id, appeal.reference, appeal.appealType?.key ?? '');

	const statementsToPublish = [APPEAL_REPRESENTATION_TYPE.LPA_STATEMENT];
	if (isFeatureActive(FEATURE_FLAG_NAMES.APPELLANT_STATEMENT)) {
		statementsToPublish.push(APPEAL_REPRESENTATION_TYPE.APPELLANT_STATEMENT);
	}
	statementsToPublish.push(APPEAL_REPRESENTATION_TYPE.RULE_6_PARTY_STATEMENT);

	const representations = await representationRepository.updateRepresentations(
		[appeal.id],
		{
			OR: [
				{
					representationType: {
						in: statementsToPublish
					},
					status: {
						in: [APPEAL_REPRESENTATION_STATUS.VALID, APPEAL_REPRESENTATION_STATUS.INCOMPLETE]
					}
				},
				...(!isGenericAppealType(appeal.appealType?.key)
					? [
							{
								representationType: APPEAL_REPRESENTATION_TYPE.COMMENT,
								status: APPEAL_REPRESENTATION_STATUS.VALID
							}
						]
					: [])
			]
		},
		{
			status: APPEAL_REPRESENTATION_STATUS.PUBLISHED
		}
	);

	if (isLinkedAppealsActive(appeal)) {
		await transitionLinkedChildAppealsState(appeal, azureAdUserId, VALIDATION_OUTCOME_COMPLETE);
	}

	const isInquiryProcedure = String(appeal.procedureType?.key) === APPEAL_CASE_PROCEDURE.INQUIRY;
	const isHearingProcedure = String(appeal.procedureType?.key) === APPEAL_CASE_PROCEDURE.HEARING;

	try {
		if (isInquiryProcedure) {
			await sendPublishedStatementNotifiesForInquiry(
				appeal,
				representations,
				notifyClient,
				azureAdUserId
			);
		} else if (isHearingProcedure) {
			await sendPublishedStatementNotifiesForHearing(
				appeal,
				representations,
				notifyClient,
				azureAdUserId,
				inspectorName
			);
		} else {
			await sendPublishedStatementNotifiesForWrittenReps(
				appeal,
				representations,
				notifyClient,
				azureAdUserId
			);
		}
	} catch (error) {
		logger.error(error);
	}

	try {
		await transitionState(appeal.id, azureAdUserId, VALIDATION_OUTCOME_COMPLETE);
	} catch (error) {
		logger.error(error);
	}

	return representations;
}

/**
 * @param {Appeal} appeal
 * @param {Representation[]} representations
 * @param {import('#endpoints/appeals.js').NotifyClient} notifyClient
 * @param {string} azureAdUserId
 */
const sendPublishedStatementNotifiesForInquiry = async (
	appeal,
	representations,
	notifyClient,
	azureAdUserId
) => {
	const proofOfEvidenceDueDate = formatDate(
		new Date(appeal.appealTimetable?.proofOfEvidenceAndWitnessesDueDate || ''),
		false
	);

	const hasLpaStatement = representations.some(
		(rep) => rep.representationType === APPEAL_REPRESENTATION_TYPE.LPA_STATEMENT
	);
	const hasIpComments = representations.some(
		(rep) => rep.representationType === APPEAL_REPRESENTATION_TYPE.COMMENT
	);
	const hasRule6Statement = representations.some(
		(rep) => rep.representationType === APPEAL_REPRESENTATION_TYPE.RULE_6_PARTY_STATEMENT
	);
	const hasRule6Parties =
		Array.isArray(appeal.appealRule6Parties) && appeal.appealRule6Parties.length > 0;

	let lpaTemplate = 'publish-statements-inquiry-lpa';
	let appellantTemplate = 'publish-statements-inquiry-appellant';
	let rule6Template = 'publish-statements-inquiry-rule-6';

	const contacts = [
		{
			email: appeal.lpa?.email,
			template: lpaTemplate
		},
		{
			email: appeal.agent?.email || appeal.appellant?.email,
			template: appellantTemplate
		},
		...(appeal.appealRule6Parties?.map((rule6Party) => ({
			email: rule6Party.serviceUser?.email,
			template: rule6Template
		})) ?? [])
	];

	const team_email_address = await getTeamEmailFromAppealId(appeal.id);

	contacts.forEach(async (contact) => {
		const { siteAddress, lpaReference, enforcementReference } = getNotifyPersonalisations(
			appeal,
			contact.template,
			contact.email
		);

		await notifySend({
			azureAdUserId,
			notifyClient,
			templateName: contact.template,
			recipientEmail: contact.email,
			personalisation: {
				appeal_reference_number: appeal.reference,
				has_rule_6_statement: hasRule6Statement,
				has_rule_6_parties: hasRule6Parties,
				has_lpa_statement: hasLpaStatement,
				has_ip_comments: hasIpComments,
				site_address: siteAddress,
				...(enforcementReference && { enforcement_reference: enforcementReference }),
				lpa_reference: lpaReference || '',
				proof_of_evidence_due_date: proofOfEvidenceDueDate,
				team_email_address
			}
		});
	});
};

/**
 * @param {Appeal} appeal
 * @param {Representation[]} representations
 * @param {import('#endpoints/appeals.js').NotifyClient} notifyClient
 * @param {string} azureAdUserId
 * @param {string} inspectorName
 */
const sendPublishedStatementNotifiesForHearing = async (
	appeal,
	representations,
	notifyClient,
	azureAdUserId,
	inspectorName
) => {
	const hasLpaStatement = representations.some(
		(rep) => rep.representationType === APPEAL_REPRESENTATION_TYPE.LPA_STATEMENT
	);
	const hasIpComments = representations.some(
		(rep) => rep.representationType === APPEAL_REPRESENTATION_TYPE.COMMENT
	);
	const hasAppellantStatement = representations.some(
		(rep) => rep.representationType === APPEAL_REPRESENTATION_TYPE.APPELLANT_STATEMENT
	);
	const isEnforcementOrLdc = isLdcOrEnforcementCaseType(appeal.appealType?.key);

	const hearingDate = appeal.hearing?.hearingStartTime
		? dateISOStringToDisplayDate(appeal.hearing.hearingStartTime)
		: null;
	const hearingTime = appeal.hearing?.hearingStartTime
		? formatTime12h(
				typeof appeal.hearing.hearingStartTime === 'string'
					? new Date(appeal.hearing.hearingStartTime)
					: appeal.hearing.hearingStartTime
			)
		: null;
	const hearingExpectedDays = appeal.hearing?.estimatedDays ?? '';
	const hearingAddress = appeal.hearing?.address
		? formatAddressSingleLine(appeal.hearing.address)
		: '';

	const finalCommentsDueDate = formatDate(
		new Date(appeal.appealTimetable?.finalCommentsDueDate || ''),
		false
	);

	let lpaTemplate;
	let appellantTemplate;
	let additionalEmailValues = {};

	if (isEnforcementOrLdc) {
		lpaTemplate = 'publish-statements-enforcement-hearing';
		appellantTemplate = 'publish-statements-enforcement-hearing';
		additionalEmailValues = {
			has_appellant_statement: hasAppellantStatement,
			has_ip_comments: hasIpComments,
			has_lpa_statement: hasLpaStatement,
			hearing_time: hearingTime,
			hearing_expected_days: hearingExpectedDays,
			inspector_name: inspectorName,
			hearing_address: hearingAddress,
			final_comments_due_date: finalCommentsDueDate
		};
	} else {
		lpaTemplate = 'publish-statements-hearing-lpa';
		appellantTemplate = 'publish-statements-hearing-appellant';
	}

	const contacts = [
		{
			email: appeal.lpa?.email,
			template: lpaTemplate,
			dashboardStub: FRONT_OFFICE_DASHBOARD_PATH_STUBS.LPA,
			recipientRole: 'lpa'
		},
		{
			email: appeal.agent?.email || appeal.appellant?.email,
			template: appellantTemplate,
			dashboardStub: FRONT_OFFICE_DASHBOARD_PATH_STUBS.APPELLANT,
			recipientRole: 'appellant'
		}
	];

	const team_email_address = await getTeamEmailFromAppealId(appeal.id);
	contacts.forEach(async (contact) => {
		const { siteAddress, lpaReference, enforcementReference } = getNotifyPersonalisations(
			appeal,
			contact.template,
			contact.email
		);

		await notifySend({
			azureAdUserId,
			notifyClient,
			templateName: contact.template,
			recipientEmail: contact.email,
			personalisation: {
				appeal_reference_number: appeal.reference,
				has_lpa_statement: hasLpaStatement,
				has_ip_comments: hasIpComments,
				site_address: siteAddress,
				...(enforcementReference && { enforcement_reference: enforcementReference }),
				lpa_reference: lpaReference || '',
				...(isEnforcementOrLdc && { fo_dashboard_stub: contact.dashboardStub }),
				hearing_date: hearingDate,
				team_email_address,
				recipient_role: contact.recipientRole,
				...additionalEmailValues
			}
		});
	});
};

/**
 * @param {Appeal} appeal
 * @param {Representation[]} representations
 * @param {import('#endpoints/appeals.js').NotifyClient} notifyClient
 * @param {string} azureAdUserId
 */
const sendPublishedStatementNotifiesForWrittenReps = async (
	appeal,
	representations,
	notifyClient,
	azureAdUserId
) => {
	const finalCommentsDueDate = formatDate(
		new Date(appeal.appealTimetable?.finalCommentsDueDate || ''),
		false
	);

	const hasAppellantStatement = representations.some(
		(rep) => rep.representationType === APPEAL_REPRESENTATION_TYPE.APPELLANT_STATEMENT
	);
	const hasLpaStatement = representations.some(
		(rep) => rep.representationType === APPEAL_REPRESENTATION_TYPE.LPA_STATEMENT
	);
	const hasIpComments = representations.some(
		(rep) => rep.representationType === APPEAL_REPRESENTATION_TYPE.COMMENT
	);

	const isEnforcementOrLdc = isLdcOrEnforcementCaseType(appeal.appealType?.key);

	let lpaTemplate = isEnforcementOrLdc
		? 'publish-statements-enforcement-written-reps'
		: 'publish-statements-written-reps-lpa';
	let appellantTemplate = isEnforcementOrLdc
		? 'publish-statements-enforcement-written-reps'
		: 'publish-statements-written-reps-appellant';

	const contacts = [
		{
			email: appeal.lpa?.email,
			template: lpaTemplate,
			dashboardStub: FRONT_OFFICE_DASHBOARD_PATH_STUBS.LPA,
			recipientRole: 'lpa'
		},
		{
			email: appeal.agent?.email || appeal.appellant?.email,
			template: appellantTemplate,
			dashboardStub: FRONT_OFFICE_DASHBOARD_PATH_STUBS.APPELLANT,
			recipientRole: 'appellant'
		}
	];

	const team_email_address = await getTeamEmailFromAppealId(appeal.id);

	contacts.forEach(async (contact) => {
		const { siteAddress, lpaReference, enforcementReference } = getNotifyPersonalisations(
			appeal,
			contact.template,
			contact.email
		);

		await notifySend({
			azureAdUserId,
			notifyClient,
			templateName: contact.template,
			recipientEmail: contact.email,
			personalisation: {
				appeal_reference_number: appeal.reference,
				has_lpa_statement: hasLpaStatement,
				has_appellant_statement: hasAppellantStatement,
				has_ip_comments: hasIpComments,
				site_address: siteAddress,
				...(enforcementReference && { enforcement_reference: enforcementReference }),
				lpa_reference: lpaReference || '',
				...(isEnforcementOrLdc && { fo_dashboard_stub: contact.dashboardStub }),
				final_comments_due_date: finalCommentsDueDate,
				team_email_address,
				...(isEnforcementOrLdc && {
					recipient_role: contact.recipientRole
				})
			}
		});
	});
};

/** @type {PublishFunction} */
export async function publishFinalComments(appeal, azureAdUserId, notifyClient, inspectorName) {
	if (!isCurrentStatus(appeal, APPEAL_CASE_STATUS.FINAL_COMMENTS)) {
		throw new BackOfficeAppError('appeal in incorrect state to publish final comments', 409);
	}

	markUnredactedAsNotRequired(appeal.id, appeal.reference, appeal.appealType?.key ?? '');

	const result = await representationRepository.updateRepresentations(
		[appeal.id],
		{
			representationType: {
				in: [
					APPEAL_REPRESENTATION_TYPE.APPELLANT_FINAL_COMMENT,
					APPEAL_REPRESENTATION_TYPE.LPA_FINAL_COMMENT
				]
			},
			status: APPEAL_REPRESENTATION_STATUS.VALID
		},
		{
			status: APPEAL_REPRESENTATION_STATUS.PUBLISHED
		}
	);

	if (isLinkedAppealsActive(appeal)) {
		await transitionLinkedChildAppealsState(appeal, azureAdUserId, VALIDATION_OUTCOME_COMPLETE);
	}
	await transitionState(appeal.id, azureAdUserId, VALIDATION_OUTCOME_COMPLETE);

	try {
		const hasLpaFinalComment = result.some(
			(rep) => rep.representationType === APPEAL_REPRESENTATION_TYPE.LPA_FINAL_COMMENT
		);
		const hasAppellantFinalComment = result.some(
			(rep) => rep.representationType === APPEAL_REPRESENTATION_TYPE.APPELLANT_FINAL_COMMENT
		);

		const isEnforcementOrLdcHearing =
			isLdcOrEnforcementCaseType(appeal.appealType?.key) &&
			appeal.procedureType?.name === PROCEDURE_TYPE_NAME.HEARING;

		if (hasLpaFinalComment) {
			await notifyAppellantAboutLpaFinalComments(
				appeal,
				notifyClient,
				azureAdUserId,
				inspectorName
			);
		} else {
			if (!isEnforcementOrLdcHearing) {
				await notifyNoFinalComments(
					appeal,
					notifyClient,
					azureAdUserId,
					'local planning authority',
					inspectorName
				);
			}
		}

		if (hasAppellantFinalComment) {
			await notifyLpaAboutAppellantFinalComments(
				appeal,
				notifyClient,
				azureAdUserId,
				inspectorName
			);
		} else {
			if (!isEnforcementOrLdcHearing) {
				await notifyNoFinalComments(
					appeal,
					notifyClient,
					azureAdUserId,
					'appellant',
					inspectorName
				);
			}
		}

		// for enforcement and ldc hearings, the none received is sent if neither party submits FCs
		if (isEnforcementOrLdcHearing && !hasLpaFinalComment && !hasAppellantFinalComment) {
			await notifyNoFinalComments(
				appeal,
				notifyClient,
				azureAdUserId,
				'local planning authority',
				inspectorName
			);
			await notifyNoFinalComments(appeal, notifyClient, azureAdUserId, 'appellant', inspectorName);
		}
	} catch (error) {
		logger.error(error);
	}

	return result;
}

/** @type {PublishFunction} */
export async function publishProofOfEvidence(appeal, azureAdUserId, notifyClient) {
	if (!isCurrentStatus(appeal, APPEAL_CASE_STATUS.EVIDENCE)) {
		throw new BackOfficeAppError('appeal in incorrect state to publish proof of evidence', 409);
	}

	markUnredactedAsNotRequired(appeal.id, appeal.reference, appeal.appealType?.key ?? '');

	const representationTypes = [
		APPEAL_REPRESENTATION_TYPE.LPA_PROOFS_EVIDENCE,
		APPEAL_REPRESENTATION_TYPE.APPELLANT_PROOFS_EVIDENCE
	];

	representationTypes.push(APPEAL_REPRESENTATION_TYPE.RULE_6_PARTY_PROOFS_EVIDENCE);

	const result = await representationRepository.updateRepresentations(
		[appeal.id],
		{
			representationType: {
				in: representationTypes
			},
			status: {
				in: [
					APPEAL_REPRESENTATION_STATUS.VALID,
					APPEAL_REPRESENTATION_STATUS.INCOMPLETE,
					APPEAL_REPRESENTATION_STATUS.AWAITING_REVIEW
				]
			}
		},
		{
			status: APPEAL_REPRESENTATION_STATUS.PUBLISHED
		}
	);

	if (isLinkedAppealsActive(appeal)) {
		await transitionLinkedChildAppealsState(appeal, azureAdUserId, VALIDATION_OUTCOME_COMPLETE);
	}
	await transitionState(appeal.id, azureAdUserId, VALIDATION_OUTCOME_COMPLETE);

	try {
		const lpaProofOfEvidence = appeal.representations?.find(
			(rep) => rep.representationType === APPEAL_REPRESENTATION_TYPE.LPA_PROOFS_EVIDENCE
		);
		const appellantProofOfEvidence = appeal.representations?.find(
			(rep) => rep.representationType === APPEAL_REPRESENTATION_TYPE.APPELLANT_PROOFS_EVIDENCE
		);

		const isLpaValid =
			lpaProofOfEvidence &&
			lpaProofOfEvidence.status !== APPEAL_REPRESENTATION_STATUS.AWAITING_REVIEW;

		const isAppellantValid =
			appellantProofOfEvidence &&
			appellantProofOfEvidence.status !== APPEAL_REPRESENTATION_STATUS.AWAITING_REVIEW;

		const rule6PartiesStatus = (appeal.appealRule6Parties || []).map((party) => {
			const rep = appeal.representations?.find(
				(r) =>
					r.representationType === APPEAL_REPRESENTATION_TYPE.RULE_6_PARTY_PROOFS_EVIDENCE &&
					r.representedId === party.serviceUser?.id
			);
			const isValid = rep && rep.status !== APPEAL_REPRESENTATION_STATUS.AWAITING_REVIEW;
			return { party, isValid };
		});

		const inquiryDetailWarningText =
			'The details of the inquiry are subject to change. We will contact you by email if we make any changes.';
		const inquiryWitnessesText =
			'Your witnesses should be available for the duration of the inquiry.';
		const inquiryDate =
			dateISOStringToDisplayDate(
				typeof appeal.inquiry?.inquiryStartTime === 'string'
					? appeal.inquiry?.inquiryStartTime
					: appeal.inquiry?.inquiryStartTime.toISOString()
			) || 'Not Available';
		const inquiryTime =
			formatTime12h(
				typeof appeal.inquiry?.inquiryStartTime === 'string'
					? new Date(appeal.inquiry?.inquiryStartTime)
					: appeal.inquiry?.inquiryStartTime
			) || 'Not available';

		const inquiryAddress = appeal.inquiry?.address
			? formatAddressSingleLine(appeal.inquiry?.address)
			: '';
		const inquiryExpectedDays = appeal.inquiry?.estimatedDays
			? appeal.inquiry?.estimatedDays.toString()
			: 'Not available';

		const allParties = [];
		allParties.push({
			name: 'the local planning authority',
			id: 'lpa',
			email: appeal.lpa?.email,
			isValid: isLpaValid
		});
		allParties.push({
			name: 'the appellant',
			id: 'appellant',
			email: appeal.agent?.email || appeal.appellant?.email,
			isValid: isAppellantValid
		});

		for (const r6 of rule6PartiesStatus) {
			allParties.push({
				name: r6.party.serviceUser?.organisationName || 'Rule 6 party',
				id: r6.party.id,
				email: r6.party.serviceUser?.email,
				isValid: r6.isValid,
				isRule6: true
			});
		}

		const submittedParties = allParties.filter((p) => p.isValid);
		const recipients = allParties.filter((p) => p.email);

		if (recipients.length > 0) {
			const templateName =
				submittedParties.length > 0
					? 'proof-of-evidence-and-witnesses-shared'
					: 'not-received-proof-of-evidence-and-witnesses';

			const nonSubmittedParties = allParties.filter((p) => !p.isValid).map((p) => p.name);

			const formattedParties = nonSubmittedParties.reduce((acc, name, index, array) => {
				if (index === 0) return name;
				if (index === array.length - 1) return `${acc} or ${name}`;
				return `${acc}, ${name}`;
			}, '');

			const inquirySubjectLine =
				submittedParties.length > 0
					? submittedParties.map((p) => p.name)
					: `We did not receive any proof of evidence or any details of witnesses from ${formattedParties}`;

			for (const recipient of recipients) {
				const templateWhatHappensNext =
					submittedParties.length === 0
						? appeal.inquiry
							? `You need to attend the inquiry on ${inquiryDate}.`
							: 'We will contact you by email when we set up the inquiry'
						: recipient.id === 'lpa'
							? 'manage-appeals'
							: recipient.isRule6
								? 'rule-6'
								: 'appeals';

				await notifyPublished({
					appeal,
					notifyClient,
					isInquiryProcedure: true,
					templateName,
					recipientEmail: recipient.email,
					whatHappensNext: templateWhatHappensNext,
					azureAdUserId,
					inquiryDetailWarningText,
					inquiryWitnessesText,
					inquiryDate,
					inquiryTime,
					inquiryExpectedDays,
					inquiryAddress,
					inquirySubjectLine
				});
			}
		}
	} catch (error) {
		logger.error(error);
	}

	return result;
}

/**
 * @typedef {object} NotifyPublished
 * @property {Appeal} appeal
 * @property {import('#endpoints/appeals.js').NotifyClient} notifyClient
 * @property {string} templateName
 * @property {string | null} [recipientEmail]
 * @property {string} [finalCommentsDueDate]
 * @property {string} [whatHappensNext]
 * @property {boolean} [hasLpaStatement]
 * @property {boolean} [hasIpComments]
 * @property {boolean} [hasRule6Parties]
 * @property {boolean} [hasRule6Statement]
 * @property {boolean} [isHearingProcedure]
 * @property {boolean} [isInquiryProcedure]
 * @property {string} [statementUrl]
 * @property {string | string[]} [inquirySubjectLine]
 * @property {string} [userTypeNoCommentSubmitted]
 * @property {string} azureAdUserId
 * @property {string} [inquiryDetailWarningText]
 * @property {string} [inquiryWitnessesText]
 * @property {string} [inquiryDate]
 * @property {string} [inquiryTime]
 * @property {string} [inquiryExpectedDays]
 * @property {string} [inquiryAddress]
 * @property {string | null} [hearingDate]
 * @property {string | null} [hearingTime]
 * @property {string | null} [hearingAddress]
 * @property {string | null} [hearingExpectedDays]
 * @property {string | null} [inspectorName]
 */

/**
 * @param {NotifyPublished} options
 * @returns {Promise<void>}
 */
async function notifyPublished({
	appeal,
	notifyClient,
	templateName,
	recipientEmail,
	finalCommentsDueDate = '',
	whatHappensNext = '',
	hasLpaStatement = false,
	hasIpComments = false,
	hasRule6Parties = false,
	hasRule6Statement = false,
	hearingDate = null,
	hearingTime = null,
	hearingExpectedDays = null,
	hearingAddress = null,
	inspectorName = null,
	isHearingProcedure = false,
	isInquiryProcedure = false,
	statementUrl = '',
	userTypeNoCommentSubmitted = '',
	inquiryDetailWarningText = '',
	inquiryWitnessesText = '',
	inquirySubjectLine = '',
	inquiryDate = '',
	inquiryTime = '',
	inquiryExpectedDays = '',
	inquiryAddress = '',
	azureAdUserId
}) {
	const { siteAddress, lpaReference, enforcementReference } = getNotifyPersonalisations(
		appeal,
		templateName,
		recipientEmail
	);

	await notifySend({
		azureAdUserId,
		notifyClient,
		templateName,
		recipientEmail,
		personalisation: {
			appeal_reference_number: appeal.reference,
			site_address: siteAddress,
			lpa_reference: lpaReference || '',
			...(enforcementReference && { enforcement_reference: enforcementReference }),
			final_comments_deadline: finalCommentsDueDate,
			what_happens_next: whatHappensNext,
			has_ip_comments: hasIpComments,
			has_statement: hasLpaStatement,
			has_rule_6_parties: hasRule6Parties,
			has_rule_6_statement: hasRule6Statement,
			...(hearingDate && {
				hearing_date: hearingDate,
				hearing_time: hearingTime,
				hearing_expected_days: hearingExpectedDays,
				hearing_address: hearingAddress,
				inspector_name: inspectorName
			}),
			is_hearing_procedure: isHearingProcedure,
			is_inquiry_procedure: isInquiryProcedure,
			statement_url: statementUrl,
			user_type: userTypeNoCommentSubmitted,
			team_email_address: await getTeamEmailFromAppealId(appeal.id),
			inquiry_detail_warning_text: inquiryDetailWarningText,
			inquiry_witnesses_text: inquiryWitnessesText,
			inquiry_subject_line: inquirySubjectLine,
			inquiry_date: inquiryDate,
			inquiry_time: inquiryTime,
			inquiry_expected_days: inquiryExpectedDays,
			inquiry_address: inquiryAddress
		}
	});
}

/**
 * @param {Appeal} appeal
 * @param {string} templateName
 * @param {string|null|undefined} recipientEmail
 * @returns {{ siteAddress: string, lpaReference: string | null, enforcementReference: string | null }}
 */
function getNotifyPersonalisations(appeal, templateName, recipientEmail) {
	const lpaReference = appeal.applicationReference;
	const enforcementReference =
		isEnforcementCaseType(appeal.appealType?.key) && appeal.appellantCase?.enforcementReference;
	if (!lpaReference && !enforcementReference) {
		throw new Error(
			`${ERROR_FAILED_TO_SEND_NOTIFICATION_EMAIL}: no applicationReference or enforcementReference in appeal`
		);
	}
	if (!recipientEmail) {
		throw new Error(
			`${ERROR_FAILED_TO_SEND_NOTIFICATION_EMAIL}: missing recipient email address for template ${templateName}`
		);
	}

	const siteAddress = appeal.address
		? formatAddressSingleLine(appeal.address)
		: 'Address not available';

	return { siteAddress, lpaReference, enforcementReference };
}

/**
 * @param {Appeal} appeal
 * @param {import('#endpoints/appeals.js').NotifyClient} notifyClient
 * @param {string} azureAdUserId
 * @param {string | null} inspectorName
 * */
async function notifyLpaAboutAppellantFinalComments(
	appeal,
	notifyClient,
	azureAdUserId,
	inspectorName
) {
	const recipientEmail = appeal.lpa?.email;
	if (!recipientEmail) {
		throw new Error(`${ERROR_FAILED_TO_SEND_NOTIFICATION_EMAIL}: no LPA email address in appeal`);
	}

	const isEnforcementOrLdcHearing =
		isLdcOrEnforcementCaseType(appeal.appealType?.key) &&
		appeal.procedureType?.name === PROCEDURE_TYPE_NAME.HEARING;

	const templateName = isEnforcementOrLdcHearing
		? 'final-comments-received-enforcement-hearing'
		: 'final-comments-done-lpa';

	const commonNotifyValues = {
		notifyClient,
		templateName,
		recipientEmail,
		azureAdUserId
	};

	if (isEnforcementOrLdcHearing) {
		const hearingDate = appeal.hearing?.hearingStartTime
			? dateISOStringToDisplayDate(appeal.hearing.hearingStartTime)
			: null;
		const hearingTime = appeal.hearing?.hearingStartTime
			? formatTime12h(
					typeof appeal.hearing.hearingStartTime === 'string'
						? new Date(appeal.hearing.hearingStartTime)
						: appeal.hearing.hearingStartTime
				)
			: null;
		const hearingExpectedDays = appeal.hearing?.estimatedDays ?? '';
		const hearingAddress = appeal.hearing?.address
			? formatAddressSingleLine(appeal.hearing.address)
			: '';

		const lpaReference = appeal.applicationReference;

		const enforcementReference =
			isEnforcementCaseType(appeal.appealType?.key) && appeal.appellantCase?.enforcementReference;

		if (!lpaReference && !enforcementReference) {
			throw new Error(
				`${ERROR_FAILED_TO_SEND_NOTIFICATION_EMAIL}: no applicationReference or enforcementReference in appeal`
			);
		}

		const siteAddress = appeal.address
			? formatAddressSingleLine(appeal.address)
			: 'Address not available';

		return notifySend({
			...commonNotifyValues,
			personalisation: {
				appeal_reference_number: appeal.reference,
				fo_dashboard_stub: FRONT_OFFICE_DASHBOARD_PATH_STUBS.LPA,
				submitting_party: 'appellant',
				site_address: siteAddress,
				...(enforcementReference && { enforcement_reference: enforcementReference }),
				lpa_reference: lpaReference || '',
				team_email_address: await getTeamEmailFromAppealId(appeal.id),
				hearing_date: hearingDate,
				hearing_address: hearingAddress,
				inspector_name: inspectorName,
				hearing_expected_days: hearingExpectedDays,
				hearing_time: hearingTime
			}
		});
	} else {
		return await notifyPublished({
			appeal,
			...commonNotifyValues
		});
	}
}

/**
 * @param {Appeal} appeal
 * @param {import('#endpoints/appeals.js').NotifyClient} notifyClient
 * @param {string} azureAdUserId
 * @param {string | null} inspectorName
 * */
async function notifyAppellantAboutLpaFinalComments(
	appeal,
	notifyClient,
	azureAdUserId,
	inspectorName
) {
	const recipientEmail = appeal.agent?.email || appeal.appellant?.email;
	if (!recipientEmail) {
		throw new Error(
			`${ERROR_FAILED_TO_SEND_NOTIFICATION_EMAIL}: no appellant email address in appeal`
		);
	}

	const isEnforcementOrLdcHearing =
		isLdcOrEnforcementCaseType(appeal.appealType?.key) &&
		appeal.procedureType?.name === PROCEDURE_TYPE_NAME.HEARING;

	const templateName = isEnforcementOrLdcHearing
		? 'final-comments-received-enforcement-hearing'
		: 'final-comments-done-appellant';

	const commonNotifyValues = {
		notifyClient,
		templateName,
		recipientEmail,
		azureAdUserId
	};

	if (isEnforcementOrLdcHearing) {
		const hearingDate = appeal.hearing?.hearingStartTime
			? dateISOStringToDisplayDate(appeal.hearing.hearingStartTime)
			: null;
		const hearingTime = appeal.hearing?.hearingStartTime
			? formatTime12h(
					typeof appeal.hearing.hearingStartTime === 'string'
						? new Date(appeal.hearing.hearingStartTime)
						: appeal.hearing.hearingStartTime
				)
			: null;
		const hearingExpectedDays = appeal.hearing?.estimatedDays ?? '';
		const hearingAddress = appeal.hearing?.address
			? formatAddressSingleLine(appeal.hearing.address)
			: '';

		const lpaReference = appeal.applicationReference;

		const enforcementReference =
			isEnforcementCaseType(appeal.appealType?.key) && appeal.appellantCase?.enforcementReference;

		if (!lpaReference && !enforcementReference) {
			throw new Error(
				`${ERROR_FAILED_TO_SEND_NOTIFICATION_EMAIL}: no applicationReference or enforcementReference in appeal`
			);
		}

		const siteAddress = appeal.address
			? formatAddressSingleLine(appeal.address)
			: 'Address not available';

		return notifySend({
			...commonNotifyValues,
			personalisation: {
				appeal_reference_number: appeal.reference,
				fo_dashboard_stub: FRONT_OFFICE_DASHBOARD_PATH_STUBS.APPELLANT,
				submitting_party: 'local planning authority',
				site_address: siteAddress,
				...(enforcementReference && { enforcement_reference: enforcementReference }),
				lpa_reference: lpaReference || '',
				team_email_address: await getTeamEmailFromAppealId(appeal.id),
				hearing_date: hearingDate,
				hearing_address: hearingAddress,
				inspector_name: inspectorName,
				hearing_expected_days: hearingExpectedDays,
				hearing_time: hearingTime
			}
		});
	} else {
		return await notifyPublished({
			appeal,
			...commonNotifyValues
		});
	}
}

/**
 * @param {Appeal} appeal
 * @param {import('#endpoints/appeals.js').NotifyClient} notifyClient
 * @param {string} azureAdUserId
 * @param {'appellant' | 'local planning authority'} userTypeNoCommentSubmitted
 * @param {string | null} [inspectorName]
 */
async function notifyNoFinalComments(
	appeal,
	notifyClient,
	azureAdUserId,
	userTypeNoCommentSubmitted,
	inspectorName = null
) {
	const recipientEmail =
		userTypeNoCommentSubmitted === 'appellant'
			? appeal.lpa?.email
			: appeal.agent?.email || appeal.appellant?.email;

	if (!recipientEmail) {
		throw new Error(
			`${ERROR_FAILED_TO_SEND_NOTIFICATION_EMAIL}: no ${userTypeNoCommentSubmitted} email address in appeal`
		);
	}

	const isEnforcementOrLdcHearing =
		isLdcOrEnforcementCaseType(appeal.appealType?.key) &&
		appeal.procedureType?.name === PROCEDURE_TYPE_NAME.HEARING;

	const templateName = isEnforcementOrLdcHearing
		? 'final-comments-none-enforcement-hearing'
		: 'final-comments-none';

	const hearingDate = appeal.hearing?.hearingStartTime
		? dateISOStringToDisplayDate(appeal.hearing.hearingStartTime)
		: null;
	const hearingTime = appeal.hearing?.hearingStartTime
		? formatTime12h(
				typeof appeal.hearing.hearingStartTime === 'string'
					? new Date(appeal.hearing.hearingStartTime)
					: appeal.hearing.hearingStartTime
			)
		: null;
	const hearingExpectedDays = appeal.hearing?.estimatedDays?.toString() ?? '';
	const hearingAddress = appeal.hearing?.address
		? formatAddressSingleLine(appeal.hearing.address)
		: '';

	return await notifyPublished({
		appeal,
		notifyClient,
		templateName,
		recipientEmail,
		azureAdUserId,
		userTypeNoCommentSubmitted,
		hearingDate,
		hearingTime,
		hearingExpectedDays,
		hearingAddress,
		inspectorName
	});
}

/**
 * @param {string} type
 * @returns {string}
 */
export const getRepresentationLabel = (type) => {
	return APPEAL_REPRESENTATION_LABEL_MAP[type] || 'Unknown representation';
};

/**
 * @type {Record<string, string>}
 */
export const APPEAL_REPRESENTATION_LABEL_MAP = Object.freeze({
	[APPEAL_REPRESENTATION_TYPE.LPA_STATEMENT]: 'LPA statement',
	[APPEAL_REPRESENTATION_TYPE.APPELLANT_STATEMENT]: 'Appellant statement',
	[APPEAL_REPRESENTATION_TYPE.RULE_6_PARTY_STATEMENT]: 'Rule 6 party statement',
	[APPEAL_REPRESENTATION_TYPE.COMMENT]: 'Interested party comment',
	[APPEAL_REPRESENTATION_TYPE.LPA_FINAL_COMMENT]: 'LPA final comment',
	[APPEAL_REPRESENTATION_TYPE.APPELLANT_FINAL_COMMENT]: 'Appellant final comment',
	[APPEAL_REPRESENTATION_TYPE.LPA_PROOFS_EVIDENCE]: 'LPA proof of evidence',
	[APPEAL_REPRESENTATION_TYPE.APPELLANT_PROOFS_EVIDENCE]: 'Appellant proof of evidence',
	[APPEAL_REPRESENTATION_TYPE.RULE_6_PARTY_PROOFS_EVIDENCE]: 'Rule 6 party proof of evidence'
});

/**
 *
 * @param {number} appealId
 * @param {string} appealReference
 * @param {string} appealType
 */
const markUnredactedAsNotRequired = async (appealId, appealReference, appealType) => {
	const noRedactionRequiredStatus = await commonRepository.getLookupListValueByKey(
		'documentRedactionStatus',
		{ key: 'key', value: APPEAL_REDACTED_STATUS.NO_REDACTION_REQUIRED }
	);
	const updatedDocuments = await documentRepository.setRedactionStatusOnValidation(
		appealId,
		appealReference,
		appealType,
		noRedactionRequiredStatus
	);
	await broadcasters.broadcastDocuments(updatedDocuments, EventType.Update);
};
