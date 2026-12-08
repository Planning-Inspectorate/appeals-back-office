import { createAuditTrail } from '#endpoints/audit-trails/audit-trails.service.js';
import { getTeamEmailFromAppealId } from '#endpoints/case-team/case-team.service.js';
import { broadcasters } from '#endpoints/integrations/integrations.broadcasters.js';
import { notifySend } from '#notify/notify-send.js';
import appealRepository from '#repositories/appeal.repository.js';
import commonRepository from '#repositories/common.repository.js';
import * as documentRepository from '#repositories/document.repository.js';
import lpaQuestionnaireRepository from '#repositories/lpa-questionnaire.repository.js';
import transitionState from '#state/transition-state.js';
import { buildListOfLinkedAppeals } from '#utils/build-list-of-linked-appeals.js';
import { isOutcomeComplete, isOutcomeIncomplete } from '#utils/check-validation-outcome.js';
import { isCurrentStatus } from '#utils/current-status.js';
import { getFormattedReasons } from '#utils/email-formatter.js';
import { getEnforcementReference } from '#utils/get-enforcement-reference.js';
import { allLpaQuestionnaireOutcomesAreComplete } from '#utils/is-awaiting-linked-appeal.js';
import { isChildAppeal, isLinkedAppeal, isParentAppeal } from '#utils/is-linked-appeal.js';
import { getChildAppeals } from '#utils/link-appeals.js';
import logger from '#utils/logger.js';
import stringTokenReplacement from '#utils/string-token-replacement.js';
import { setPersonalList } from '#utils/update-personal-list.js';
import { APPEAL_TYPE } from '@pins/appeals/constants/common.js';
import { DAYTIME_HOUR, DAYTIME_MINUTE } from '@pins/appeals/constants/dates.js';
import {
	AUDIT_TRAIL_LPAQ_INCOMPLETE,
	ERROR_NO_RECIPIENT_EMAIL,
	ERROR_NOT_FOUND
} from '@pins/appeals/constants/support.js';
import { isS78ExpeditedAppealType } from '@pins/appeals/utils/appeal-type-checks.js';
import {
	addDays,
	recalculateDateIfNotBusinessDay,
	setTimeInTimeZone
} from '@pins/appeals/utils/business-days.js';
import formatDate from '@pins/appeals/utils/date-formatter.js';
import { EventType } from '@pins/event-client';
import {
	APPEAL_CASE_PROCEDURE,
	APPEAL_CASE_STATUS,
	APPEAL_REDACTED_STATUS
} from '@planning-inspectorate/data-model';

/** @typedef {import('express').RequestHandler} RequestHandler */
/** @typedef {import('@pins/appeals.api').Appeals.UpdateLPAQuestionnaireValidationOutcomeParams} UpdateLPAQuestionnaireValidationOutcomeParams */
/** @typedef {import('@pins/appeals.api').Api.LpaQuestionnaireUpdateRequest} LpaQuestionnaireUpdateRequest */
/** @typedef {import('@pins/appeals.api').Schema.Appeal} Appeal */
/** @typedef {import('@pins/appeals.api').Api.LpaQuestionnaire} LpaQuestionnaire */

/**
 * @type {RequestHandler}
 * @returns {object | void}
 */
const checkLPAQuestionnaireExists = (req, res, next) => {
	const {
		appeal,
		params: { lpaQuestionnaireId }
	} = req;
	const hasLPAQuestionnaire = appeal.lpaQuestionnaire?.id === Number(lpaQuestionnaireId);

	if (!hasLPAQuestionnaire) {
		return res.status(404).send({ errors: { lpaQuestionnaireId: ERROR_NOT_FOUND } });
	}

	next();
};

/**
 * @param {UpdateLPAQuestionnaireValidationOutcomeParams} param0
 * @param { import('#endpoints/appeals.js').NotifyClient } notifyClient
 * @returns {Promise<Date | undefined>}
 */
const updateLPAQuestionnaireValidationOutcome = async (
	{ appeal, azureAdUserId, data, lpaQuestionnaireId, validationOutcome, siteAddress },
	notifyClient
) => {
	let timetable = undefined;

	const { id: appealId, applicationReference: lpaReference } = appeal;
	const { lpaQuestionnaireDueDate, incompleteReasons } = data;

	if (!isCurrentStatus(appeal, APPEAL_CASE_STATUS.LPA_QUESTIONNAIRE)) {
		logger.error('LPAQ already validated');
		throw new Error('LPAQ already validated');
	}

	if (lpaQuestionnaireDueDate) {
		timetable = {
			lpaQuestionnaireDueDate: await recalculateDateIfNotBusinessDay(
				new Date(lpaQuestionnaireDueDate).toISOString()
			)
		};
	}

	const childAppeals = getChildAppeals(appeal);

	/**
	 *
	 * @param {number} lpaQuestionnaireId
	 * @param {number} [childAppealId]
	 * @returns {Promise<void>}
	 */
	const updateLPAQuestionnaireOutcome = async (lpaQuestionnaireId, childAppealId) => {
		await lpaQuestionnaireRepository.updateLPAQuestionnaireById(lpaQuestionnaireId, {
			validationOutcomeId: validationOutcome.id,
			...(isOutcomeIncomplete(validationOutcome.name) && {
				appealId: childAppealId || appealId,
				incompleteReasons,
				timetable: timetable
					? {
							lpaQuestionnaireDueDate: timetable.lpaQuestionnaireDueDate.toISOString()
						}
					: undefined
			})
		});
	};

	await updateLPAQuestionnaireOutcome(lpaQuestionnaireId);

	if (isParentAppeal(appeal) && appeal.appealType?.type === APPEAL_TYPE.ENFORCEMENT_NOTICE) {
		// Now keep linked enforcement notice children in sync with their parent
		for (const childAppeal of childAppeals) {
			if (typeof childAppeal?.lpaQuestionnaire?.id === 'number') {
				await updateLPAQuestionnaireOutcome(childAppeal.lpaQuestionnaire.id, childAppeal.id);
			}
		}
	}

	if (!isOutcomeIncomplete(validationOutcome.name)) {
		if (!isLinkedAppeal(appeal)) {
			await transitionState(appealId, azureAdUserId, validationOutcome.name);
		} else {
			const linkedAppeals = await buildListOfLinkedAppeals(appeal);
			if (appeal.appealType?.type === APPEAL_TYPE.ENFORCEMENT_NOTICE) {
				// Just transition all linked enforcements as child enforcements do not have a LPA Questionnaire
				for (const appeal of linkedAppeals) {
					await transitionState(appeal.id, azureAdUserId, validationOutcome.name);
				}
			} else {
				if (allLpaQuestionnaireOutcomesAreComplete(linkedAppeals, appealId, validationOutcome)) {
					for (const appeal of linkedAppeals) {
						const validationOutcome = appeal.lpaQuestionnaire?.lpaQuestionnaireValidationOutcome;
						if (validationOutcome) {
							await transitionState(appeal.id, azureAdUserId, validationOutcome.name);
						}
					}
				}
			}
		}
	} else {
		createAuditTrail({
			appealId,
			azureAdUserId,
			details: stringTokenReplacement(AUDIT_TRAIL_LPAQ_INCOMPLETE, ['LPA questionnaire'])
		});

		// no transitionState call for incomplete lpaq so we need to reset the personal list if there is an updated lpaq due date
		if (lpaQuestionnaireDueDate && !isChildAppeal(appeal)) {
			await setPersonalList({ appealId });
		}
	}

	if (isOutcomeComplete(validationOutcome.name)) {
		const noRedactionRequiredStatus = await commonRepository.getLookupListValueByKey(
			'documentRedactionStatus',
			{ key: 'key', value: APPEAL_REDACTED_STATUS.NO_REDACTION_REQUIRED }
		);
		const updatedDocuments = await documentRepository.setRedactionStatusOnValidation(
			appeal.id,
			appeal.reference,
			appeal.appealType.key,
			noRedactionRequiredStatus
		);
		await broadcasters.broadcastDocuments(updatedDocuments, EventType.Update);

		await sendLpaqCompleteEmailToLPA(notifyClient, appeal, siteAddress, azureAdUserId);
		await sendLpaqCompleteEmailToAppellant(notifyClient, appeal, siteAddress, azureAdUserId);
	}

	// TODO: performance
	// is returning all data, return only needed data
	/** @type {Omit<Appeal, 'documents' | 'representations'> | undefined} */
	const updatedAppeal = await appealRepository.deprecatedGetAppealById(Number(appealId), {
		omitDocuments: true,
		omitRepresentations: true
	});

	if (updatedAppeal) {
		const { lpaQuestionnaire: updatedLpaQuestionnaire } = updatedAppeal;

		if (isOutcomeIncomplete(validationOutcome.name)) {
			const recipientEmail = appeal.lpa?.email;
			if (!recipientEmail) {
				throw new Error(ERROR_NO_RECIPIENT_EMAIL);
			}

			const incompleteReasonsList = getFormattedReasons(
				updatedLpaQuestionnaire?.lpaQuestionnaireIncompleteReasonsSelected ?? []
			);

			const enforcementReference = await getEnforcementReference(appeal);
			const personalisation = {
				appeal_reference_number: appeal.reference,
				lpa_reference: lpaReference || '',
				site_address: siteAddress,
				due_date: formatDate(new Date(lpaQuestionnaireDueDate), false),
				reasons: incompleteReasonsList,
				team_email_address: await getTeamEmailFromAppealId(appeal.id),
				...(enforcementReference && { enforcement_reference: enforcementReference })
			};

			if (enforcementReference) {
				// @ts-ignore
				personalisation.enforcement_reference = enforcementReference;
			}

			await notifySend({
				azureAdUserId,
				templateName: 'lpaq-incomplete',
				notifyClient,
				recipientEmail,
				personalisation
			});
		}
	}

	return timetable?.lpaQuestionnaireDueDate;
};

/**
 * @param {import('#endpoints/appeals.js').NotifyClient} notifyClient
 * @param {Appeal} appeal
 * @param {string} siteAddress
 * @param {string} azureAdUserId
 * */
async function sendLpaqCompleteEmailToLPA(notifyClient, appeal, siteAddress, azureAdUserId) {
	const enforcementReference = await getEnforcementReference(appeal);
	const email = appeal.lpa?.email;
	return sendLpaqCompleteEmail(
		notifyClient,
		appeal,
		{
			site_address: siteAddress,
			...(enforcementReference && { enforcement_reference: enforcementReference })
		},
		'lpaq-complete-lpa',
		email,
		azureAdUserId
	);
}

/**
 * @param {import('#endpoints/appeals.js').NotifyClient} notifyClient
 * @param {Appeal} appeal
 * @param {string} siteAddress
 * @param {string} azureAdUserId
 * */
async function sendLpaqCompleteEmailToAppellant(notifyClient, appeal, siteAddress, azureAdUserId) {
	const email = appeal.agent?.email ?? appeal.appellant?.email;
	const whatHappensNext =
		'We will send you another email when the local planning authority submits their statement ' +
		'and we receive any comments from interested parties.';
	const fields = { site_address: siteAddress };
	const s78Fields = { ...fields, what_happens_next: whatHappensNext };
	const s78Template = 'lpaq-complete-appellant';

	switch (appeal.appealType?.type) {
		case APPEAL_TYPE.HOUSEHOLDER:
		case APPEAL_TYPE.CAS_PLANNING:
		case APPEAL_TYPE.CAS_ADVERTISEMENT:
			return sendLpaqCompleteEmail(
				notifyClient,
				appeal,
				fields,
				'lpaq-complete-has-appellant',
				email,
				azureAdUserId
			);
		case APPEAL_TYPE.S78:
		case APPEAL_TYPE.ENFORCEMENT_NOTICE:
		case APPEAL_TYPE.ENFORCEMENT_LISTED_BUILDING: {
			const s78EmailPromises = [];
			if (
				isS78ExpeditedAppealType(
					appeal.appealType?.type,
					appeal.appellantCase?.applicationDate,
					appeal.appellantCase?.applicationDecision,
					appeal.appellantCase?.typeOfPlanningApplication
				)
			) {
				const s78ExpeditedTemplate = 'lpaq-complete-s78-expedite-appellant';
				const initialDate = setTimeInTimeZone(new Date(), DAYTIME_HOUR, DAYTIME_MINUTE);
				const calculatedDate = await addDays(initialDate, 5);

				const s78ExpeditedFields = {
					...fields,
					due_date: calculatedDate ? formatDate(calculatedDate, false) : undefined
				};
				s78EmailPromises.push(
					sendLpaqCompleteEmail(
						notifyClient,
						appeal,
						s78ExpeditedFields,
						s78ExpeditedTemplate,
						email,
						azureAdUserId
					)
				);
			} else {
				const enforcementReference = await getEnforcementReference(appeal);

				if (String(appeal.procedureType) === APPEAL_CASE_PROCEDURE.HEARING) {
					const hearingStartTime = appeal.hearing?.hearingStartTime;
					const hearingDate = hearingStartTime ? formatDate(hearingStartTime, false) : undefined;
					return sendLpaqCompleteEmail(
						notifyClient,
						appeal,
						{
							...s78Fields,
							hearing_date: hearingDate,
							what_happens_next: 'We will contact you if we need any more information.',
							...(enforcementReference && { enforcement_reference: enforcementReference })
						},
						s78Template,
						email,
						azureAdUserId
					);
				}

				s78EmailPromises.push(
					sendLpaqCompleteEmail(
						notifyClient,
						appeal,
						{
							...s78Fields,
							...(enforcementReference && { enforcement_reference: enforcementReference })
						},
						s78Template,
						email,
						azureAdUserId
					)
				);

				if (appeal.appealRule6Parties && appeal.appealRule6Parties.length > 0) {
					for (const party of appeal.appealRule6Parties) {
						if (party.serviceUser?.email) {
							s78EmailPromises.push(
								sendLpaqCompleteEmail(
									notifyClient,
									appeal,
									{
										...s78Fields,
										...(enforcementReference && { enforcement_reference: enforcementReference })
									},
									s78Template,
									party.serviceUser.email,
									azureAdUserId
								)
							);
						}
					}
				}
			}

			return Promise.all(s78EmailPromises);
		}

		default: {
			const emailPromises = [
				sendLpaqCompleteEmail(notifyClient, appeal, s78Fields, s78Template, email, azureAdUserId)
			];

			if (appeal.appealRule6Parties && appeal.appealRule6Parties.length > 0) {
				for (const party of appeal.appealRule6Parties) {
					if (party.serviceUser?.email) {
						emailPromises.push(
							sendLpaqCompleteEmail(
								notifyClient,
								appeal,
								s78Fields,
								s78Template,
								party.serviceUser.email,
								azureAdUserId
							)
						);
					}
				}
			}

			return Promise.all(emailPromises);
		}
	}
}

/**
 *
 * @param {import('#endpoints/appeals.js').NotifyClient} notifyClient
 * @param {Appeal} appeal
 * @param {Record<string, string | undefined>} fields
 * @param {string} templateName
 * @param {string | null | undefined} recipientEmail
 * @param {string | undefined} azureAdUserId
 */
async function sendLpaqCompleteEmail(
	notifyClient,
	appeal,
	fields,
	templateName,
	recipientEmail,
	azureAdUserId
) {
	const personalisation = {
		...fields,
		appeal_reference_number: appeal.reference,
		lpa_reference: appeal.applicationReference || '',
		team_email_address: await getTeamEmailFromAppealId(appeal.id)
	};

	await notifySend({
		azureAdUserId,
		templateName,
		notifyClient,
		recipientEmail,
		personalisation
	});
}

/**
 * @param {number} lpaQuestionnaireId
 * @param {LpaQuestionnaireUpdateRequest} data
 * @param {Appeal} appeal
 */
async function updateLPAQuestionnaire(lpaQuestionnaireId, data, appeal) {
	await lpaQuestionnaireRepository.updateLPAQuestionnaireById(lpaQuestionnaireId, data);
	// Only sync the child LPAQ with the parent when the appeal type is enforcement notice
	if (!isParentAppeal(appeal) || appeal.appealType?.type !== APPEAL_TYPE.ENFORCEMENT_NOTICE) {
		return;
	}

	// Now keep linked enforcement notice children in sync with their parent
	for (const childAppeal of getChildAppeals(appeal)) {
		if (typeof childAppeal?.lpaQuestionnaire?.id !== 'number') {
			continue;
		}
		await lpaQuestionnaireRepository.updateLPAQuestionnaireById(
			childAppeal?.lpaQuestionnaire?.id,
			data
		);
	}
}

export {
	checkLPAQuestionnaireExists,
	updateLPAQuestionnaire,
	updateLPAQuestionnaireValidationOutcome
};
