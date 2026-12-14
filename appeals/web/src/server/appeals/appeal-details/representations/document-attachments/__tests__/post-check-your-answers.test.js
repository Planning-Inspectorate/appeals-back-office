import { jest } from '@jest/globals';
import { ODW_SYSTEM_ID, REPRESENTATION_ADDED_AS_DOCUMENT } from '@pins/appeals/constants/common.js';
import { APPEAL_REDACTED_STATUS } from '@planning-inspectorate/data-model';
import { postCheckYourAnswers } from '../add-document.controller.js';

describe('postCheckYourAnswers - generic IP comments', () => {
	test('posts documents as a comment with the back-office source and redirects to the folder', async () => {
		const apiClient = {
			get: jest.fn().mockReturnValue({
				json: async () => [{ id: 3, key: APPEAL_REDACTED_STATUS.NO_REDACTION_REQUIRED }]
			}),
			post: jest.fn().mockReturnValue({ json: async () => ({}) })
		};
		const file = {
			GUID: 'test-guid',
			name: 'comment.pdf',
			documentType: 'comment',
			mimeType: 'application/pdf',
			size: 123,
			stage: 'representation',
			blobStoreUrl: '/',
			receivedDate: '2026-01-01',
			redactionStatus: 3
		};
		const request = {
			apiClient,
			baseUrl: '/appeals-service/appeal-details/3/interested-party-comments/add-document',
			currentAppeal: { appealId: 3, appellantCaseId: 3, appealRule6Parties: [] },
			currentRepresentation: undefined,
			params: {},
			session: { fileUploadInfo: { folderId: '13259', files: [file] } }
		};
		const response = {
			locals: { isGenericIpCommentFolder: true },
			redirect: jest.fn(),
			status: jest.fn().mockReturnThis(),
			render: jest.fn()
		};

		await postCheckYourAnswers(
			/** @type {any} */ (request),
			/** @type {any} */ (response),
			jest.fn()
		);
		expect(response.status).not.toHaveBeenCalled();
		expect(apiClient.post).toHaveBeenNthCalledWith(1, 'appeals/3/documents', expect.anything());
		expect(apiClient.post).toHaveBeenNthCalledWith(2, 'appeals/3/reps/comment', {
			json: expect.objectContaining({
				attachments: ['test-guid'],
				source: ODW_SYSTEM_ID,
				representationText: REPRESENTATION_ADDED_AS_DOCUMENT
			})
		});
		expect(response.redirect).toHaveBeenCalledWith(
			'/appeals-service/appeal-details/3/interested-party-comments/manage-documents/13259'
		);
	});
});
