import { mapDocumentDownloadUrl } from '#appeals/appeal-documents/appeal-documents.mapper.js';
import usersService from '#appeals/appeal-users/users-service.js';
import { addressToString } from '#lib/address-formatter.js';
import { mapStatusText } from '#lib/appeal-status.js';
import { preRenderPageComponents } from '#lib/nunjucks-template-builders/page-component-rendering.js';
import { buildHtmlList } from '#lib/nunjucks-template-builders/tag-builders.js';
import {
	AUDIT_TRAIL_APPELLANT_IMPORT_MSG,
	AUDIT_TRAIL_IP_UUID,
	AUDIT_TRAIL_LPA_UUID,
	AUDIT_TRAIL_LPAQ_IMPORT_MSG,
	AUDIT_TRAIL_SYSTEM_UUID,
	AUDIT_TRIAL_APPELLANT_UUID,
	AUDIT_TRIAL_AUTOMATIC_EVENT_UUID,
	AUDIT_TRIAL_RULE_6_PARTY_ID
} from '@pins/appeals/constants/support.js';
import { isGenericAppealType } from '@pins/appeals/utils/appeal-type-checks.js';
import {
	APPEAL_CASE_STAGE,
	APPEAL_DOCUMENT_TYPE,
	APPEAL_REDACTED_STATUS
} from '@planning-inspectorate/data-model';
import { showMoreComment } from '../representations/common/components/show-more-comment.js';

/** @typedef {import('#app/auth/auth-session.service').SessionWithAuth} SessionWithAuth */
/** @typedef {{ documentGuid: string, name: string, stage: string, folderId: number, documentType: string, representationId?: number, representationType?: string, }} DocInfo */

/**
 * @param {import('../appeal-details.types.js').WebAppeal} appeal
 * @param {string} log
 * @param {DocInfo | undefined } docInfo
 * @param {SessionWithAuth} session
 * @param {import('got').Got} apiClient
 * @returns {Promise<string>}
 */
export const mapMessageContent = async (appeal, log, docInfo, session, apiClient) => {
	let result = log;
	if (log.toLowerCase().indexOf('document') === -1) {
		result = await tryMapUsers(result, session, apiClient);
	}

	result = getAppellantCaseLink(appeal, result);
	result = getLPAQuestionnaireLink(appeal, result);

	result = tryMapDocumentRedactionStatus(result);
	result = tryMapDocument(
		appeal.appealId,
		result,
		docInfo,
		appeal?.lpaQuestionnaireId || null,
		appeal?.appealType
	);

	result = tryMapRepresentationType(appeal.appealId, result);
	result = tryMapStatus(result, appeal.appealType, appeal.procedureType);

	result = result.replace(/\n/g, '<br>');

	return result;
};

/**
 * Regex for extracting UUIDs
 */
const uuidRegex =
	/^(.*)([0-9a-f]{8}-[0-9a-f]{4}-[0-5][0-9a-f]{3}-[089ab][0-9a-f]{3}-[0-9a-f]{12})(.*)$/;
const sapIdRegex = /^(.*)([0-9]{8})(.*)$/;
/**
 *
 * @param {string} log
 * @param {SessionWithAuth} session
 * @param {import('got').Got} apiClient
 * @returns {Promise<string>}
 */
export const tryMapUsers = async (log, session, apiClient) => {
	const result = log
		.replace(AUDIT_TRAIL_SYSTEM_UUID, 'System')
		.replace(AUDIT_TRIAL_APPELLANT_UUID, 'Appellant')
		.replace(AUDIT_TRAIL_IP_UUID, 'Interested party')
		.replace(AUDIT_TRAIL_LPA_UUID, 'Local planning authority')
		.replace(AUDIT_TRIAL_RULE_6_PARTY_ID, 'Rule 6 party')
		.replace(AUDIT_TRIAL_AUTOMATIC_EVENT_UUID, 'Automatic event');
	const uuid = uuidRegex.exec(result);
	if (!uuid) {
		const sapIdArray = sapIdRegex.exec(result);
		if (!sapIdArray) {
			return result;
		}
		const padsUser = await usersService.getPadsUserById(sapIdArray[2], apiClient);
		return result.replace(sapIdArray[2], padsUser?.name || 'User not found!');
	}

	const user = await usersService.getUserById(uuid[2], session);

	return result.replace(uuid[2], user?.name || 'User not found!');
};

/**
 * @param {import('../appeal-details.types.js').WebAppeal} appeal
 * @param {string} log
 * @returns {string}
 */
export const getAppellantCaseLink = (appeal, log) => {
	if (log !== AUDIT_TRAIL_APPELLANT_IMPORT_MSG) return log;

	return AUDIT_TRAIL_APPELLANT_IMPORT_MSG.replace(
		'appellant case',
		`<a class="govuk-link" href="/appeals-service/appeal-details/${appeal.appealId}/appellant-case/">appellant case</a>`
	);
};

/**
 * @param {import('../appeal-details.types.js').WebAppeal} appeal
 * @param {string} log
 * @returns {string}
 */
export const getLPAQuestionnaireLink = (appeal, log) => {
	if (log !== AUDIT_TRAIL_LPAQ_IMPORT_MSG) return log;
	if (!appeal.lpaQuestionnaireId) return log;

	return AUDIT_TRAIL_LPAQ_IMPORT_MSG.replace(
		'LPA questionnaire',
		`<a class="govuk-link" href="/appeals-service/appeal-details/${appeal.appealId}/lpa-questionnaire/${appeal.lpaQuestionnaireId}">LPA questionnaire</a>`
	);
};

/**
 *
 * @param {number} appealId
 * @param {string} log
 * @param {DocInfo | undefined } docInfo
 * @param {number | null} lpaqId
 * @param {string | null} [appealType]
 * @returns {string}
 */
export const tryMapDocument = (appealId, log, docInfo, lpaqId, appealType) => {
	if (!docInfo) {
		return log;
	}

	const { name, documentGuid, documentType, stage, folderId } = docInfo;

	if (!(name && documentGuid && documentType && stage && folderId)) {
		return log;
	}

	switch (stage) {
		case APPEAL_CASE_STAGE.APPELLANT_CASE: {
			const url = `/appeals-service/appeal-details/${appealId}/appellant-case/manage-documents/${folderId}/${documentGuid}`;
			return log.replace(name, `<a class="govuk-link" href="${url}">${name}</a>`);
		}
		case APPEAL_CASE_STAGE.LPA_QUESTIONNAIRE: {
			if (isGenericAppealType(appealType)) {
				const url = `/appeals-service/appeal-details/${appealId}/lpa-questionnaire/manage-documents/${folderId}/${documentGuid}`;
				return log.replace(name, `<a class="govuk-link" href="${url}">${name}</a>`);
			}
			if (!lpaqId) {
				break;
			}
			const url = `/appeals-service/appeal-details/${appealId}/lpa-questionnaire/${lpaqId}/manage-documents/${folderId}/${documentGuid}`;
			return log.replace(name, `<a class="govuk-link" href="${url}">${name}</a>`);
		}
		case APPEAL_CASE_STAGE.COSTS: {
			const types = ['application', 'correspondence', 'withdrawal'];
			const sources = ['appellant', 'lpa'];
			let path = 'decision';

			switch (documentType) {
				case APPEAL_DOCUMENT_TYPE.APPELLANT_COSTS_APPLICATION: {
					path = `${sources[0]}/${types[0]}`;
					break;
				}
				case APPEAL_DOCUMENT_TYPE.APPELLANT_COSTS_CORRESPONDENCE: {
					path = `${sources[0]}/${types[1]}`;
					break;
				}
				case APPEAL_DOCUMENT_TYPE.APPELLANT_COSTS_WITHDRAWAL: {
					path = `${sources[0]}/${types[2]}`;
					break;
				}
				case APPEAL_DOCUMENT_TYPE.LPA_COSTS_APPLICATION: {
					path = `${sources[1]}/${types[0]}`;
					break;
				}
				case APPEAL_DOCUMENT_TYPE.LPA_COSTS_CORRESPONDENCE: {
					path = `${sources[1]}/${types[1]}`;
					break;
				}
				case APPEAL_DOCUMENT_TYPE.LPA_COSTS_WITHDRAWAL: {
					path = `${sources[1]}/${types[2]}`;
					break;
				}
			}
			const url = `/appeals-service/appeal-details/${appealId}/costs/${path}/manage-documents/${folderId}/${documentGuid}`;
			return log.replace(name, `<a class="govuk-link" href="${url}">${name}</a>`);
		}
		case APPEAL_CASE_STAGE.INTERNAL: {
			const internalTypes = ['appellant', 'cross-team', 'inspector', 'main-party'];
			let internalDocsPath = '';
			switch (documentType) {
				case APPEAL_DOCUMENT_TYPE.APPELLANT_CASE_CORRESPONDENCE: {
					internalDocsPath = `internal-correspondence/${internalTypes[0]}`;
					break;
				}
				case APPEAL_DOCUMENT_TYPE.CROSS_TEAM_CORRESPONDENCE: {
					internalDocsPath = `internal-correspondence/${internalTypes[1]}`;
					break;
				}
				case APPEAL_DOCUMENT_TYPE.INSPECTOR_CORRESPONDENCE: {
					internalDocsPath = `internal-correspondence/${internalTypes[2]}`;
					break;
				}
				case APPEAL_DOCUMENT_TYPE.MAIN_PARTY_CORRESPONDENCE: {
					internalDocsPath = `internal-correspondence/${internalTypes[3]}`;
					break;
				}
			}

			const url = `/appeals-service/appeal-details/${appealId}/${internalDocsPath}/manage-documents/${folderId}/${documentGuid}`;
			return log.replace(name, `<a class="govuk-link" href="${url}">${name}</a>`);
		}
		case 'hearing': {
			const url = `/appeals-service/appeal-details/${appealId}/hearing-documents/manage-documents/${folderId}/${documentGuid}`;
			return log.replace(name, `<a class="govuk-link" href="${url}">${name}</a>`);
		}
		case 'inquiry': {
			let url = '';
			switch (documentType) {
				case APPEAL_DOCUMENT_TYPE.INQUIRY_CORE: {
					url = `/appeals-service/appeal-details/${appealId}/inquiry/documents/manage-documents/${folderId}/${documentGuid}`;
					break;
				}
				case APPEAL_DOCUMENT_TYPE.INQUIRY_POST_EVENT: {
					url = `/appeals-service/appeal-details/${appealId}/inquiry-event-documents/manage-documents/${folderId}/${documentGuid}`;
					break;
				}
			}
			return log.replace(name, `<a class="govuk-link" href="${url}">${name}</a>`);
		}
		case 'general': {
			const url = `/appeals-service/appeal-details/${appealId}/supporting-documents/manage-documents/${folderId}/${documentGuid}`;
			return log.replace(name, `<a class="govuk-link" href="${url}">${name}</a>`);
		}
		case 'representation': {
			const repType = docInfo?.representationType;
			if (!repType) break;

			const source = repType.includes('final_comment')
				? ['appellant', 'lpa'].find((s) => repType.includes(s))
				: undefined;
			const isIpComment = !source && repType.includes('comment');
			const base = isIpComment
				? 'interested-party-comments'
				: repType.replace(source ? `${source}_` : '', '').replace(/_/g, '-');

			const representationPath = isIpComment
				? `${base}/${docInfo?.representationId}`
				: source
					? `${base}s/${source}`
					: base;

			const url = `/appeals-service/appeal-details/${appealId}/${representationPath}/manage-documents/${folderId}`;
			return log.replace(
				name,
				`<a class="govuk-link" href="${url}">${name.replace(/[a-f\d-]{36}_/, '')}</a>`
			);
		}
		case APPEAL_CASE_STAGE.CANCELLATION: {
			const url = `/documents/${appealId}/download/${documentGuid}/${name}`;
			return log.replace(name, `<a class="govuk-link" href="${url}">${name}</a>`);
		}
	}

	return log;
};

/**
 * @param {string} log
 * @param {string|null|undefined} appealType
 * @param {string|undefined} appealProcedureType
 * @returns {string}
 */
const tryMapStatus = (log, appealType, appealProcedureType) => {
	const status = log.match(/progressed to ([a-zA-Z_]+)/)?.[1];

	if (!status) {
		return log;
	}

	const mappedStatus = mapStatusText(status, appealType || '', appealProcedureType);

	/** @type {PageComponent[]} */
	const pageComponents = [
		{
			type: 'html',
			parameters: {
				html: '',
				pageComponents: [
					{
						type: 'status-tag',
						parameters: {
							status: mappedStatus
						}
					}
				]
			}
		}
	];

	preRenderPageComponents(pageComponents);

	return log.replace(
		/progressed to ([a-zA-Z_]+)/,
		`progressed to ${pageComponents[0].parameters.html || status}`
	);
};

/**
 *
 * @param {number} appealId
 * @param {string} log
 * @returns {string}
 */
export const tryMapRepresentationType = (appealId, log) =>
	log
		.replace(
			'ip_comment',
			`<a class="govuk-link" href="/appeals-service/appeal-details/${appealId}/interested-party-comments">Interested party comment</a>`
		)
		.replace(
			'lpa_statement',
			`<a class="govuk-link" href="/appeals-service/appeal-details/${appealId}/lpa-statement">LPA statement</a>`
		)
		.replace(
			'appellant_statement',
			`<a class="govuk-link" href="/appeals-service/appeal-details/${appealId}/appellant-statement">Appellant statement</a>`
		)
		.replace(
			'lpa_final_comment',
			`<a class="govuk-link" href="/appeals-service/appeal-details/${appealId}/final-comments/lpa">LPA final comment</a>`
		)
		.replace(
			'appellant_final_comment',
			`<a class="govuk-link" href="/appeals-service/appeal-details/${appealId}/final-comments/appellant">Appellant final comment</a>`
		)
		.replace(
			'appellant_proofs_evidence',
			`<a class="govuk-link" href="/appeals-service/appeal-details/${appealId}/proof-of-evidence/appellant/manage-documents">Appellant proof of evidence and witnesses</a>`
		)
		.replace(
			'lpa_proofs_evidence',
			`<a class="govuk-link" href="/appeals-service/appeal-details/${appealId}/proof-of-evidence/lpa/manage-documents">LPA proof of evidence and witnesses</a>`
		);

/**
 *
 * @param {string} log
 * @returns {string}
 */
const tryMapDocumentRedactionStatus = (log) =>
	log
		.replace(APPEAL_REDACTED_STATUS.REDACTED, 'redacted')
		.replace(APPEAL_REDACTED_STATUS.NOT_REDACTED, 'unredacted')
		.replace(APPEAL_REDACTED_STATUS.NO_REDACTION_REQUIRED, 'no redaction required');

/**
 * @param {any} comment
 * @returns {string}
 */
export const generateRejectionReasonsHtmlList = (comment) => {
	if (!comment?.rejectionReasons?.length) {
		return '';
	}
	const listItemsString = comment.rejectionReasons
		.reduce(
			(
				/** @type {string[]} */ listItems,
				/** @type {{ name: string, text: string[] }} */ { name, text }
			) =>
				text?.length
					? [...listItems, ...text.map((item) => `${name}: ${item}`)]
					: [...listItems, name],
			[]
		)
		.map((/** @type {string} */ item) => `<li>${item}</li>`)
		.join('');
	return `<ul class="govuk-list govuk-list--bullet">${listItemsString}</ul>`;
};

/**
 * @param {any} comment
 * @returns {any}
 */
export const formatRejectedIpCommentDetails = (comment) => {
	const attachmentsList = comment.attachments?.length
		? buildHtmlList({
				items: comment.attachments.map(
					(/** @type {any} */ a) =>
						`<a class="govuk-link" href="${mapDocumentDownloadUrl(
							a.documentVersion?.document?.caseId,
							a.documentVersion?.document?.guid,
							a.documentVersion?.document?.name
						)}" target="_blank">${a.documentVersion?.document?.name}</a>`
				),
				isOrderedList: true,
				isNumberedList: comment.attachments.length > 1,
				listClasses: 'govuk-list govuk-!-margin-top-0'
			})
		: null;

	const { address, name, email } = comment.represented || {};

	const rows = [
		{
			key: { text: 'Interested party' },
			value: { text: name || comment.author || 'No name' }
		},
		{
			key: { text: 'Email' },
			value: { text: email || 'No email' }
		},
		{
			key: { text: 'Address' },
			value: { text: addressToString(address) || 'No address' }
		},
		{
			key: { text: 'Site visit requested' },
			value: { text: comment.siteVisitRequested ? 'Yes' : 'No' }
		},
		{
			key: { text: 'Comment' },
			value: showMoreComment({
				text: comment.originalRepresentation || comment.redactedRepresentation || 'No comment'
			})
		},
		{
			key: { text: 'Supporting documents' },
			value: attachmentsList ? { html: attachmentsList } : { text: 'No documents' }
		},
		{
			key: { text: 'Why was the comment rejected?' },
			value: { html: generateRejectionReasonsHtmlList(comment) }
		}
	];

	return {
		type: 'summary-list',
		wrapperHtml: {
			opening: '<div class="govuk-grid-row"><div class="govuk-grid-column-full">',
			closing: '</div></div>'
		},
		parameters: { rows }
	};
};

/**
 * @param {any} comment
 * @param {any} nunjucks
 * @returns {Promise<string>}
 */
export const renderRejectedIpCommentComponent = async (comment, nunjucks) => {
	const summaryListComponent = formatRejectedIpCommentDetails(comment);
	preRenderPageComponents([summaryListComponent]);
	const detailsComponentHtml = await nunjucks.render('appeals/components/page-component.njk', {
		component: {
			type: 'details',
			parameters: {
				summaryText: 'View rejected comment',
				html: await nunjucks.render('appeals/components/page-component.njk', {
					component: summaryListComponent
				})
			}
		}
	});
	return `<span>Interested party comment rejected</span>${detailsComponentHtml}`;
};
