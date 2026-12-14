// @ts-nocheck
import { jest } from '@jest/globals';
import { validateCaseFolderId } from '../appeal-documents.middleware.js';

describe('validateCaseFolderId', () => {
	it('returns an empty folder when no shared comment exists', async () => {
		const apiFolder = {
			folderId: 1234,
			documents: [{ id: 'statement-document' }],
			totalFolderSize: 1,
			pageCount: 1
		};
		const req = {
			params: { appealId: '2', folderId: '1234' },
			query: {},
			currentFolder: { folderId: 1234 },
			apiClient: {
				get: jest.fn().mockReturnValue({
					json: jest.fn().mockResolvedValue(apiFolder)
				})
			}
		};
		const res = {
			locals: { isGenericIpCommentFolder: true },
			status: jest.fn().mockReturnThis(),
			render: jest.fn()
		};
		const next = jest.fn();

		await validateCaseFolderId(req, res, next);

		expect(req.apiClient.get).toHaveBeenCalledWith(
			'appeals/2/document-folders/1234?pageNumber=1&pageSize=100'
		);
		expect(req.currentFolder.documents).toEqual([]);
		expect(req.currentFolder.totalFolderSize).toBe(0);
		expect(req.currentFolder.pageCount).toBe(0);
		expect(next).toHaveBeenCalledTimes(1);
	});

	it('fetches documents for the shared comment representation', async () => {
		const folder = {
			folderId: 1234,
			documents: [{ id: 'comment-document' }],
			totalFolderSize: 1,
			pageCount: 1
		};
		const req = {
			params: { appealId: '2', folderId: '1234' },
			query: {},
			currentFolder: { folderId: 1234 },
			currentRepresentation: { id: 42 },
			apiClient: {
				get: jest.fn().mockReturnValue({
					json: jest.fn().mockResolvedValue(folder)
				})
			}
		};
		const res = {
			locals: { isGenericIpCommentFolder: true },
			status: jest.fn().mockReturnThis(),
			render: jest.fn()
		};
		const next = jest.fn();

		await validateCaseFolderId(req, res, next);

		expect(req.apiClient.get).toHaveBeenCalledWith(
			'appeals/2/document-folders/1234?pageNumber=1&pageSize=100&repId=42'
		);
		expect(req.currentFolder.documents).toEqual([{ id: 'comment-document' }]);
		expect(next).toHaveBeenCalledTimes(1);
	});
	it('rejects a folder other than the shared representation folder', async () => {
		const req = {
			params: { appealId: '2', folderId: '9999' },
			query: {},
			currentFolder: { folderId: 1234 },
			apiClient: { get: jest.fn() }
		};
		const res = {
			locals: { isGenericIpCommentFolder: true },
			status: jest.fn().mockReturnThis(),
			render: jest.fn()
		};
		const next = jest.fn();

		await validateCaseFolderId(req, res, next);

		expect(res.status).toHaveBeenCalledWith(404);
		expect(res.render).toHaveBeenCalledWith('app/404.njk');
		expect(req.apiClient.get).not.toHaveBeenCalled();
		expect(next).not.toHaveBeenCalled();
	});
});
