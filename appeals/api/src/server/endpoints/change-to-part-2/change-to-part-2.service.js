/** @typedef {import('@pins/appeals.api').Schema.Appeal} Appeal */

import { getTeamEmailFromAppealId } from '#endpoints/case-team/case-team.service.js';
import { generateNotifyPreview } from '#notify/emulate-notify.js';
import { notifySend, renderTemplate } from '#notify/notify-send.js';
import { getFeedbackLinkFromAppealTypeKey } from '#utils/feedback-form-link.js';
import logger from '#utils/logger.js';
import { mapProcedureTypeForTemplate } from '#utils/map-procedure-type.js';
import { trimAppealType } from '#utils/string-utils.js';

/**
 * @param {Appeal} appeal
 * @param {import('#endpoints/appeals.js').NotifyClient} notifyClient
 * @param {string} siteAddress
 * @param {string} azureAdUserId
 * @param {string} procedureType
 * @param {string} appealDueDate
 * @returns
 */
export const sendChangeToPart2Notifies = async (
	appeal,
	notifyClient,
	siteAddress,
	azureAdUserId,
	procedureType,
	appealDueDate
) => {
	const appellantTemplate = 'expedited-validation-change-procedure-to-type-2-appellant';
	const lpaTemplate = 'expedited-validation-change-procedure-to-type-2-lpa';

	const appellantEmail = appeal.agent?.email || appeal.appellant?.email;
	const lpaEmail = appeal.lpa?.email || '';

	const teamEmail = await getTeamEmailFromAppealId(appeal.id);
	const appealType = appeal.appealType?.type || '';

	const emailVariables = {
		appeal_reference_number: appeal.reference,
		lpa_reference: appeal.applicationReference || '',
		site_address: siteAddress,
		appellant_email_address: appellantEmail || '',
		appeal_type: trimAppealType(appealType),
		local_planning_authority: appeal.lpa?.name || '',
		due_date: appealDueDate,
		appeal_procedure: mapProcedureTypeForTemplate(procedureType),
		team_email_address: teamEmail
	};

	const appellant = {
		azureAdUserId,
		templateName: appellantTemplate,
		notifyClient,
		recipientEmail: appellantEmail,
		personalisation: {
			...emailVariables
		}
	};

	const lpa = {
		azureAdUserId,
		templateName: lpaTemplate,
		notifyClient,
		recipientEmail: lpaEmail,
		personalisation: {
			...emailVariables
		}
	};
	if (appellantEmail) {
		await notifySend(appellant);
	}

	if (lpaEmail) {
		await notifySend(lpa);
	}
};

/**
 * @param {Appeal} appeal
 * @param {String} siteAddress
 * @param {String} updatedProcedureType
 * @param {String} appealDueDate
 * @returns {Promise<{appellant?: string, lpa?: string}>}
 */
export const getChangeToPart2NotifyPreviews = async (
	appeal,
	siteAddress,
	updatedProcedureType,
	appealDueDate
) => {
	try {
		const { id: appealId } = appeal;

		const teamEmail = await getTeamEmailFromAppealId(appealId);

		const { agent, appellant } = appeal || {};

		const appealType = appeal.appealType?.type || '';
		const appellantEmail = agent?.email || appellant?.email;
		const lpaEmail = appeal.lpa?.email || '';
		const personalisation = {
			appeal_reference_number: appeal.reference,
			lpa_reference: appeal.applicationReference || '',
			site_address: siteAddress,
			team_email_address: teamEmail,
			local_planning_authority: appeal.lpa?.name || '',
			appeal_type: trimAppealType(appealType),
			appeal_procedure: mapProcedureTypeForTemplate(updatedProcedureType),
			due_date: appealDueDate
		};

		const appellantTemplateName =
			'expedited-validation-change-procedure-to-type-2-appellant.content.md';
		const lpaTemplateName = 'expedited-validation-change-procedure-to-type-2-lpa.content.md';

		const appellantTemplate = appellantEmail
			? renderTemplate(appellantTemplateName, {
					...personalisation,
					appellantEmail,
					feedback_link: getFeedbackLinkFromAppealTypeKey(appeal?.appealType?.key)
				})
			: '';

		const lpaTemplate = lpaEmail
			? renderTemplate(lpaTemplateName, {
					...personalisation,
					lpaEmail
				})
			: '';

		return {
			...(appellantEmail && { appellant: generateNotifyPreview(appellantTemplate) }),
			...(lpaEmail && { lpa: generateNotifyPreview(lpaTemplate) })
		};
	} catch (/** @type {any} */ error) {
		logger.error(`Error generating notify previews for appeal ID ${appeal.id}: ${error}`);
		throw error;
	}
};
