// @ts-nocheck
import { mapEmailToRecipientType } from '#appeals/appeal-details/audit/audit.controller.js';
import {
	getAppellantCaseLink,
	getLPAQuestionnaireLink,
	tryMapDocument,
	tryMapRepresentationType,
	tryMapUsers
} from '#appeals/appeal-details/audit/audit.mapper.js';
import usersService from '#appeals/appeal-users/users-service.js';
import {
	activeDirectoryUsersData,
	appealData,
	caseAuditLog,
	caseNotificationAuditLog
} from '#testing/app/fixtures/referencedata.js';
import { createTestEnvironment } from '#testing/index.js';
import { jest } from '@jest/globals';
import {
	AUDIT_TRAIL_APPELLANT_IMPORT_MSG,
	AUDIT_TRAIL_LPAQ_IMPORT_MSG,
	AUDIT_TRIAL_RULE_6_PARTY_ID
} from '@pins/appeals/constants/support.js';
import { parseHtml } from '@pins/platform/testing/html-parser.js';
import {
	APPEAL_CASE_STAGE,
	APPEAL_CASE_TYPE,
	APPEAL_DOCUMENT_TYPE,
	APPEAL_REDACTED_STATUS
} from '@planning-inspectorate/data-model';
import nock from 'nock';
import supertest from 'supertest';

const { app, installMockApi, teardown } = createTestEnvironment();
const request = supertest(app);
const baseUrl = '/appeals-service/appeal-details';

const statusFormatMap = {
	[APPEAL_REDACTED_STATUS.REDACTED]: 'Redacted',
	[APPEAL_REDACTED_STATUS.NOT_REDACTED]: 'Unredacted',
	[APPEAL_REDACTED_STATUS.NO_REDACTION_REQUIRED]: 'No redaction required'
};

describe('audit', () => {
	afterAll(() => {
		nock.cleanAll();
		nock.restore();

		jest.clearAllMocks();
	});
	beforeEach(() => {
		const appealWithCaseOfficerAndInspector = {
			...appealData,
			caseOfficer: activeDirectoryUsersData[0].id,
			inspector: activeDirectoryUsersData[4].id
		};
		nock('http://test/')
			.get('/appeals/1?include=all')
			.reply(200, appealWithCaseOfficerAndInspector)
			.persist();
		installMockApi();
		usersService.getUsersByRole = jest.fn().mockResolvedValue(activeDirectoryUsersData);
		usersService.getUserById = jest.fn((id) => {
			if (id === activeDirectoryUsersData[0].id) {
				return Promise.resolve(activeDirectoryUsersData[0]);
			} else if (id === activeDirectoryUsersData[4].id) {
				return Promise.resolve(activeDirectoryUsersData[4]);
			}
			return Promise.resolve(null);
		});
		usersService.getUserByRoleAndId = jest.fn().mockResolvedValue(activeDirectoryUsersData[0]);
	});
	afterEach(teardown);

	describe('getAppellantCaseLink', () => {
		it('should return the correct link for the appellant case', () => {
			const appeal = { appealId: 1 };
			const log = AUDIT_TRAIL_APPELLANT_IMPORT_MSG;
			const result = getAppellantCaseLink(appeal, log);
			expect(result).toBe(
				`The <a class="govuk-link" href="/appeals-service/appeal-details/1/appellant-case/">appellant case</a> was received`
			);
		});
	});

	describe('getLPAQuestionnaireLink', () => {
		it('should return the correct link for the LPA questionnaire', () => {
			const appeal = { appealId: 1, lpaQuestionnaireId: 123 };
			const log = AUDIT_TRAIL_LPAQ_IMPORT_MSG;
			const result = getLPAQuestionnaireLink(appeal, log);
			expect(result).toBe(
				`The <a class="govuk-link" href="/appeals-service/appeal-details/1/lpa-questionnaire/123">LPA questionnaire</a> was received`
			);
		});

		it('should return not use link if no lpaq id exists', () => {
			const appeal = { appealId: 1 };
			const log = AUDIT_TRAIL_LPAQ_IMPORT_MSG;
			const result = getLPAQuestionnaireLink(appeal, log);
			expect(result).toBe('The LPA questionnaire was received');
		});
	});

	describe('tryMapDocument - interested parties', () => {
		const redactionStatusKeys = Object.keys(statusFormatMap);
		const randomKey = redactionStatusKeys[Math.floor(Math.random() * redactionStatusKeys.length)];
		const randomRedactStatus = statusFormatMap[randomKey].toLowerCase();
		const auditTrailEntryText = `Document 2288c506-bd6e-4a25-b0e3-05c10c350d9a_docstuff.docx uploaded (version 1, ${randomRedactStatus})`;
		const docInfo = {
			name: '2288c506-bd6e-4a25-b0e3-05c10c350d9a_docstuff.docx',
			documentGuid: 'efac1b7f-71c6-4780-bf22-edd0b0531914',
			stage: 'representation',
			folderId: 61306,
			documentType: 'representationAttachments',
			representationId: 257,
			representationType: 'comment'
		};

		it(
			'should return audit trail entry with doc GUID removed from a supporting doc display' +
				' name',
			async () => {
				const result = await tryMapDocument(1, auditTrailEntryText, docInfo, null);
				expect(result).toEqual(
					`Document <a class="govuk-link" href="/appeals-service/appeal-details/1/interested-party-comments/257/manage-documents/61306">docstuff.docx</a> uploaded (version 1, ${randomRedactStatus})`
				);
			}
		);

		it('should include the redaction status in the audit log display text for a supporting document', async () => {
			const result = await tryMapDocument(1, auditTrailEntryText, docInfo, null);
			expect(result).toMatch(/unredacted|no redaction required|redacted/);
		});

		it('should return audit trail entry with download link for enforcement notice withdrawal', async () => {
			const auditTrailEntryText = `Document enforcementNoticeWithdrawal.docx uploaded (version 1, ${randomRedactStatus})`;
			const docInfo = {
				name: 'enforcementNoticeWithdrawal.docx',
				documentGuid: 'efac1b7f-71c6-4780-bf22-edd0b0531914',
				stage: 'cancellation',
				folderId: 61306,
				documentType: APPEAL_DOCUMENT_TYPE.LPA_ENFORCEMENT_NOTICE_WITHDRAWAL
			};

			const result = await tryMapDocument(1, auditTrailEntryText, docInfo, null);
			expect(result).toEqual(
				`Document <a class="govuk-link" href="/documents/1/download/${docInfo.documentGuid}/${docInfo.name}">${docInfo.name}</a> uploaded (version 1, ${randomRedactStatus})`
			);
		});
	});

	describe('tryMapDocument - hearing, inquiry, inquiry event and supporting docs', () => {
		const redactionStatusKeys = Object.keys(statusFormatMap);
		const randomKey = redactionStatusKeys[Math.floor(Math.random() * redactionStatusKeys.length)];
		const randomRedactStatus = statusFormatMap[randomKey].toLowerCase();

		it('should return audit trail entry with link for hearing documents', async () => {
			const auditTrailEntryText = `Document hearing-brief.pdf uploaded (version 1, ${randomRedactStatus})`;
			const docInfo = {
				name: 'hearing-brief.pdf',
				documentGuid: 'efac1b7f-71c6-4780-bf22-edd0b0531914',
				stage: 'hearing',
				folderId: 12345,
				documentType: APPEAL_DOCUMENT_TYPE.HEARING_PROCESS
			};

			const result = await tryMapDocument(1, auditTrailEntryText, docInfo, null);
			expect(result).toEqual(
				`Document <a class="govuk-link" href="/appeals-service/appeal-details/1/hearing-documents/manage-documents/12345/efac1b7f-71c6-4780-bf22-edd0b0531914">hearing-brief.pdf</a> uploaded (version 1, ${randomRedactStatus})`
			);
		});

		it('should return audit trail entry with link for inquiry core documents', async () => {
			const auditTrailEntryText = `Document inquiry-proof.docx uploaded (version 1, ${randomRedactStatus})`;
			const docInfo = {
				name: 'inquiry-proof.docx',
				documentGuid: 'a1b2c3d4-e5f6-4780-bf22-edd0b0531914',
				stage: 'inquiry',
				folderId: 54321,
				documentType: APPEAL_DOCUMENT_TYPE.INQUIRY_CORE
			};

			const result = await tryMapDocument(1, auditTrailEntryText, docInfo, null);
			expect(result).toEqual(
				`Document <a class="govuk-link" href="/appeals-service/appeal-details/1/inquiry/documents/manage-documents/54321/a1b2c3d4-e5f6-4780-bf22-edd0b0531914">inquiry-proof.docx</a> uploaded (version 1, ${randomRedactStatus})`
			);
		});

		it('should return audit trail entry with link for inquiry post-event documents', async () => {
			const auditTrailEntryText = `Document post-event-doc.pdf uploaded (version 1, ${randomRedactStatus})`;
			const docInfo = {
				name: 'post-event-doc.pdf',
				documentGuid: 'b2c3d4e5-f6a7-4780-bf22-edd0b0531914',
				stage: 'inquiry',
				folderId: 99999,
				documentType: APPEAL_DOCUMENT_TYPE.INQUIRY_POST_EVENT
			};

			const result = await tryMapDocument(1, auditTrailEntryText, docInfo, null);
			expect(result).toEqual(
				`Document <a class="govuk-link" href="/appeals-service/appeal-details/1/inquiry-event-documents/manage-documents/99999/b2c3d4e5-f6a7-4780-bf22-edd0b0531914">post-event-doc.pdf</a> uploaded (version 1, ${randomRedactStatus})`
			);
		});

		it('should return audit trail entry with link for supporting documents', async () => {
			const auditTrailEntryText = `Document supporting-evidence.pdf uploaded (version 1, ${randomRedactStatus})`;
			const docInfo = {
				name: 'supporting-evidence.pdf',
				documentGuid: 'c3d4e5f6-a7b8-4780-bf22-edd0b0531914',
				stage: 'general',
				folderId: 88888,
				documentType: 'supportingDocuments'
			};

			const result = await tryMapDocument(1, auditTrailEntryText, docInfo, null);
			expect(result).toEqual(
				`Document <a class="govuk-link" href="/appeals-service/appeal-details/1/supporting-documents/manage-documents/88888/c3d4e5f6-a7b8-4780-bf22-edd0b0531914">supporting-evidence.pdf</a> uploaded (version 1, ${randomRedactStatus})`
			);
		});
	});

	describe('tryMapDocument - LPA questionnaire documents', () => {
		const docInfo = {
			name: 'lpaq-document.pdf',
			documentGuid: 'efac1b7f-71c6-4780-bf22-edd0b0531914',
			stage: APPEAL_CASE_STAGE.LPA_QUESTIONNAIRE,
			folderId: 12345,
			documentType: APPEAL_DOCUMENT_TYPE.LPA_QUESTIONNAIRE
		};
		const auditTrailEntryText =
			'Document lpaq-document.pdf uploaded (version 1, no redaction required)';

		it('should return audit trail entry with generic LPAQ link for generic appeal types without lpaqId', () => {
			const result = tryMapDocument(1, auditTrailEntryText, docInfo, null, APPEAL_CASE_TYPE.TPO);
			expect(result).toEqual(
				'Document <a class="govuk-link" href="/appeals-service/appeal-details/1/lpa-questionnaire/manage-documents/12345/efac1b7f-71c6-4780-bf22-edd0b0531914">lpaq-document.pdf</a> uploaded (version 1, no redaction required)'
			);
		});

		it('should return audit trail entry with LPAQ ID link for non-generic appeal types when lpaqId is present', () => {
			const result = tryMapDocument(1, auditTrailEntryText, docInfo, 42, APPEAL_CASE_TYPE.W);
			expect(result).toEqual(
				'Document <a class="govuk-link" href="/appeals-service/appeal-details/1/lpa-questionnaire/42/manage-documents/12345/efac1b7f-71c6-4780-bf22-edd0b0531914">lpaq-document.pdf</a> uploaded (version 1, no redaction required)'
			);
		});

		it('should return unlinked audit trail entry for non-generic appeal types when lpaqId is null', () => {
			const result = tryMapDocument(1, auditTrailEntryText, docInfo, null, APPEAL_CASE_TYPE.W);
			expect(result).toEqual(auditTrailEntryText);
		});
	});

	describe('tryMapUsers', () => {
		it('should map Rule 6 party ID to "Rule 6 party"', async () => {
			const log = `User ${AUDIT_TRIAL_RULE_6_PARTY_ID} did something`;
			const result = await tryMapUsers(log, {}, {});
			expect(result).toBe('User Rule 6 party did something');
		});
	});

	describe('mapEmailToRecipientType', () => {
		const appeal = {
			appellant: { email: 'appellant@example.com' },
			agent: { email: 'agent@example.com' },
			lpaEmailAddress: 'lpa@example.com',
			appealRule6Parties: [{ serviceUser: { email: 'rule6@example.com' } }]
		};
		const inspectorEmail = 'inspector@example.com';
		const caseOfficerEmail = 'caseofficer@example.com';
		const ipComments = {
			items: [{ represented: { email: 'ip@example.com' } }]
		};

		it.each([
			{ email: 'appellant@example.com', expected: 'appellant' },
			{ email: 'agent@example.com', expected: 'agent' },
			{ email: 'lpa@example.com', expected: 'LPA' },
			{ email: 'caseofficer@example.com', expected: 'case officer' },
			{ email: 'inspector@example.com', expected: 'inspector' },
			{ email: 'ip@example.com', expected: 'interested party' },
			{ email: 'rule6@example.com', expected: 'Rule 6 party' },
			{ email: 'unknown@example.com', expected: 'unknown' }
		])('should return "$expected" for $expected email', ({ email, expected }) => {
			expect(
				mapEmailToRecipientType(email, appeal, inspectorEmail, caseOfficerEmail, ipComments)
			).toBe(expected);
		});
	});

	describe('GET /:appealId/audit', () => {
		it('should render the case history page with a row for each audit log entry', async () => {
			const appealId = 1;
			nock('http://test/').get(`/appeals/${appealId}/audit-trails`).reply(200, caseAuditLog);
			nock('http://test/')
				.get(`/appeals/${appealId}/audit-notifications`)
				.reply(200, caseNotificationAuditLog);
			nock('http://test/')
				.get(`/appeals/${appealId}/reps?type=comment&pageNumber=1&pageSize=9999`)
				.times(7)
				.reply(200, { items: [{ represented: { email: 'test1@email.com' } }] });

			const response = await request.get(`${baseUrl}/${appealId}/audit`);

			const html = parseHtml(response.text).innerHTML;

			expect(html).toMatchSnapshot();

			const unprettifiedHtml = parseHtml(response.text, { skipPrettyPrint: true }).innerHTML;

			expect(unprettifiedHtml).toContain('Case history</h1>');
			expect(unprettifiedHtml).toContain(
				'<td class="govuk-table__cell">Case progressed to <strong class="govuk-tag govuk-tag--green">Issue decision</strong></td>'
			);
			expect(unprettifiedHtml).toContain(
				'<td class="govuk-table__cell">The <a class="govuk-link" href="/appeals-service/appeal-details/1/appellant-case/">appellant case</a> was received</td>'
			);
			expect(unprettifiedHtml).toContain(
				'<td class="govuk-table__cell">The <a class="govuk-link" href="/appeals-service/appeal-details/1/lpa-questionnaire/1">LPA questionnaire</a> was received</td>'
			);
			expect(unprettifiedHtml).toContain(
				'<td class="govuk-table__cell">Appellant case updated</td>'
			);
			expect(unprettifiedHtml).toContain(
				'<td class="govuk-table__cell">The case timeline was created</td>'
			);
			expect(unprettifiedHtml).toContain(
				'<td class="govuk-table__cell">Appellant case updated</td>'
			);
			expect(unprettifiedHtml).toContain(
				'<td class="govuk-table__cell">Case progressed to <strong class="govuk-tag govuk-tag--green">LPA questionnaire</strong></td>'
			);
			expect(unprettifiedHtml).toContain(
				'<td class="govuk-table__cell">Case progressed to <strong class="govuk-tag govuk-tag--green">Statements</strong></td>'
			);
			expect(unprettifiedHtml).toContain(
				'<td class="govuk-table__cell">LPA questionnaire updated</td>'
			);
			expect(unprettifiedHtml).toContain(
				'<td class="govuk-table__cell">Case progressed to <strong class="govuk-tag govuk-tag--green">Final comments</strong></td>'
			);
			expect(unprettifiedHtml).toContain(
				'<td class="govuk-table__cell">Comments and statements shared</td>'
			);
			expect(unprettifiedHtml).toContain(
				'<td class="govuk-table__cell">Appellant final comments accepted</td>'
			);
			expect(unprettifiedHtml).toContain(
				'<td class="govuk-table__cell">LPA final comments accepted</td>'
			);
			expect(unprettifiedHtml).toContain(
				'<td class="govuk-table__cell">Case progressed to <strong class="govuk-tag govuk-tag--green">Site visit ready to set up</strong></td>'
			);
			expect(unprettifiedHtml).toContain(
				'<td class="govuk-table__cell">Final comments shared</td>'
			);
			expect(unprettifiedHtml).toContain(
				'<td class="govuk-table__cell">The site visit was arranged for Thursday 2 October</td>'
			);
			expect(unprettifiedHtml).toContain(
				'<td class="govuk-table__cell">Case progressed to <strong class="govuk-tag govuk-tag--yellow">Awaiting site visit</strong></td>'
			);
			expect(unprettifiedHtml).toContain(
				'<td class="govuk-table__cell">Case progressed to <strong class="govuk-tag govuk-tag--green">Issue decision</strong></td>'
			);
		});

		it('should render rejected IP comment with expandable details when audit log has representation linked', async () => {
			const appealId = 1;
			const rejectedCommentItem = {
				id: 101,
				status: 'invalid',
				representationType: 'comment',
				originalRepresentation: 'This is a rejected comment text',
				siteVisitRequested: true,
				represented: {
					name: 'Sarah Philips',
					email: 'sarah@example.com',
					address: {
						addressLine1: '1 High Street',
						town: 'London',
						postCode: 'SW1A 1AA'
					}
				},
				rejectionReasons: [
					{
						name: 'Not relevant to the appeal',
						text: []
					},
					{
						name: 'Illegible or incomplete documentation',
						text: ['Document is blurry']
					}
				],
				attachments: [
					{
						documentVersion: {
							document: {
								caseId: 1,
								guid: 'doc-guid-1',
								name: 'plan.pdf'
							}
						}
					}
				]
			};
			const rejectedAuditLog = [
				{
					azureAdUserId: activeDirectoryUsersData[0].id,
					details: 'Interested party comment rejected: 101',
					loggedDate: '2026-06-15T09:21:00.000Z',
					representationId: 101,
					representation: rejectedCommentItem
				}
			];

			nock('http://test/').get(`/appeals/${appealId}/audit-trails`).reply(200, rejectedAuditLog);
			nock('http://test/').get(`/appeals/${appealId}/audit-notifications`).reply(200, []);
			nock('http://test/')
				.get(`/appeals/${appealId}/reps?type=comment&pageNumber=1&pageSize=9999`)
				.reply(200, { items: [] });

			const response = await request.get(`${baseUrl}/${appealId}/audit`);
			const unprettifiedHtml = parseHtml(response.text, { skipPrettyPrint: true }).innerHTML;

			expect(unprettifiedHtml).toContain('Interested party comment rejected');
			expect(unprettifiedHtml).toContain('View rejected comment');
			expect(unprettifiedHtml).toContain('Sarah Philips');
			expect(unprettifiedHtml).toContain('sarah@example.com');
			expect(unprettifiedHtml).toContain('1 High Street, London, SW1A 1AA');
			expect(unprettifiedHtml).toContain('Yes');
			expect(unprettifiedHtml).toContain('This is a rejected comment text');
			expect(unprettifiedHtml).toContain('plan.pdf');
			expect(unprettifiedHtml).toContain('Not relevant to the appeal');
			expect(unprettifiedHtml).toContain(
				'Illegible or incomplete documentation: Document is blurry'
			);
		});

		it('should render unlinked rejected IP comment audit entry without expandable component', async () => {
			const appealId = 1;
			const rejectedAuditLog = [
				{
					azureAdUserId: activeDirectoryUsersData[0].id,
					details: 'Interested party comment rejected: 101',
					loggedDate: '2026-06-15T09:21:00.000Z'
				}
			];

			nock('http://test/').get(`/appeals/${appealId}/audit-trails`).reply(200, rejectedAuditLog);
			nock('http://test/').get(`/appeals/${appealId}/audit-notifications`).reply(200, []);
			nock('http://test/')
				.get(`/appeals/${appealId}/reps?type=comment&pageNumber=1&pageSize=9999`)
				.reply(200, { items: [] });

			const response = await request.get(`${baseUrl}/${appealId}/audit`);
			const unprettifiedHtml = parseHtml(response.text, { skipPrettyPrint: true }).innerHTML;

			expect(unprettifiedHtml).toContain('Interested party comment rejected: 101');
			expect(unprettifiedHtml).not.toContain('View rejected comment');
		});
	});
});
describe('tryMapRepresentationType', () => {
	const appeal = { appealId: 1 };

	it('should return the correct link for interested party comment', () => {
		const log = 'ip_comment was received';
		const result = tryMapRepresentationType(appeal.appealId, log);
		expect(result).toBe(
			`<a class="govuk-link" href="/appeals-service/appeal-details/1/interested-party-comments">Interested party comment</a> was received`
		);
	});

	it('should return the correct link for LPA statement', () => {
		const log = 'lpa_statement was received';
		const result = tryMapRepresentationType(appeal.appealId, log);
		expect(result).toBe(
			`<a class="govuk-link" href="/appeals-service/appeal-details/1/lpa-statement">LPA statement</a> was received`
		);
	});

	it('should return the correct link for appellant statement', () => {
		const log = 'appellant_statement was received';
		const result = tryMapRepresentationType(appeal.appealId, log);
		expect(result).toBe(
			`<a class="govuk-link" href="/appeals-service/appeal-details/1/appellant-statement">Appellant statement</a> was received`
		);
	});

	it('should return the correct link for LPA final comment', () => {
		const log = 'lpa_final_comment was received';
		const result = tryMapRepresentationType(appeal.appealId, log);
		expect(result).toBe(
			`<a class="govuk-link" href="/appeals-service/appeal-details/1/final-comments/lpa">LPA final comment</a> was received`
		);
	});

	it('should return the correct link for appellant final comment', () => {
		const log = 'appellant_final_comment was received';
		const result = tryMapRepresentationType(appeal.appealId, log);
		expect(result).toBe(
			`<a class="govuk-link" href="/appeals-service/appeal-details/1/final-comments/appellant">Appellant final comment</a> was received`
		);
	});

	it('should return the correct link for appellant proof of evidence', () => {
		const log = 'appellant_proofs_evidence was received';
		const result = tryMapRepresentationType(appeal.appealId, log);
		expect(result).toBe(
			`<a class="govuk-link" href="/appeals-service/appeal-details/1/proof-of-evidence/appellant/manage-documents">Appellant proof of evidence and witnesses</a> was received`
		);
	});

	it('should return the correct link for LPA proof of evidence', () => {
		const log = 'lpa_proofs_evidence was received';
		const result = tryMapRepresentationType(appeal.appealId, log);
		expect(result).toBe(
			`<a class="govuk-link" href="/appeals-service/appeal-details/1/proof-of-evidence/lpa/manage-documents">LPA proof of evidence and witnesses</a> was received`
		);
	});
});
