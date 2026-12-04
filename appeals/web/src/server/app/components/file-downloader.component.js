import { generateAllPdfs } from '#app/components/download-all-generated-pdfs.component.js';
import {
	getAllCaseFolders,
	getAllRepresentationAttachments,
	getFileInfo,
	getFileVersionsInfo
} from '#appeals/appeal-documents/appeal.documents.service.js';
import getActiveDirectoryAccessToken from '#lib/active-directory-token.js';
import logger from '#lib/logger.js';
import { BlobServiceClient } from '@azure/storage-blob';
import config from '@pins/appeals.web/environment/config.js';
import { REP_ATTACHMENT_DOCTYPE } from '@pins/appeals/constants/documents.js';
import { isGenericAppealType } from '@pins/appeals/utils/appeal-type-checks.js';
import { mapBlobPath } from '@pins/appeals/utils/document-blob-path.js';
import { createDocumentStorageFilename } from '@pins/appeals/utils/document-storage-filename.js';
import { camelCaseToWords, toSentenceCase } from '@pins/appeals/utils/string-case.js';
import { BlobStorageClient } from '@pins/blob-storage-client';
import {
	APPEAL_CASE_STAGE,
	APPEAL_DOCUMENT_TYPE,
	APPEAL_VIRUS_CHECK_STATUS
} from '@planning-inspectorate/data-model';
import archiver from 'archiver';
import path from 'node:path';

/** @typedef {import('../auth/auth-session.service').SessionWithAuth} SessionWithAuth */
/** @typedef {import('#appeals/appeal-details/appeal-details.types.d.ts').WebAppeal} WebAppeal */
/** @typedef {import('express').Response} Response */

const validScanResult = APPEAL_VIRUS_CHECK_STATUS.SCANNED;

/**
 * strip trailing dots and spaces from a string
 * @param {string} value
 * @returns {string}
 */
function trimTrailingDotsAndSpaces(value) {
	while (value.endsWith('.') || value.endsWith(' ')) {
		value = value.slice(0, -1);
	}
	return value;
}

/**
 * @param {string} documentGuid
 * @param {string} filename
 * @returns {string}
 */
export const createSafeDownloadFilename = (documentGuid, filename) => {
	// Replace characters Windows does not allow in filenames.
	let safeFilename = filename.replace(/[<>:"|?*/\\]/g, '_');
	// Replace control characters with underscores
	// eslint-disable-next-line no-control-regex
	safeFilename = safeFilename.replace(/[\u0000-\u001f\u007f]/g, '_');
	safeFilename = trimTrailingDotsAndSpaces(safeFilename).trim();

	if (
		// empty
		!safeFilename ||
		// just a dot
		safeFilename === '.' ||
		// path traversal attempts
		safeFilename === '..' ||
		// reserved filenames
		/^(con|prn|aux|nul|com[1-9]|lpt[1-9])(?:\..*)?$/i.test(safeFilename)
	) {
		return createGuidFilename(documentGuid, safeFilename);
	}

	return safeFilename;
};

/**
 * @param {string} documentGuid
 * @param {string} filename
 * @returns {string}
 */
export const createContentDisposition = (documentGuid, filename) => {
	const downloadFilename = createSafeDownloadFilename(documentGuid, filename);
	// utf-16 surrogate pairs fix
	const wellFormedFilename = downloadFilename.toWellFormed?.() ?? downloadFilename;
	// ascii-safe filename
	const UNSAFE_ASCII_FILENAME_CHARACTERS = /[^A-Za-z0-9 ._()-]/g;
	const asciiFilename =
		wellFormedFilename.replace(UNSAFE_ASCII_FILENAME_CHARACTERS, '_') || documentGuid;

	return `attachment; filename="${asciiFilename}"; filename*=UTF-8''${encodeURIComponent(wellFormedFilename)}`;
};

/**
 * @param {string} documentGuid
 * @param {string} filename
 * @returns {string}
 */
export const createGuidFilename = (documentGuid, filename) => {
	return createDocumentStorageFilename(documentGuid, filename);
};

/**
 * @param {string} directory
 * @param {string} filename
 * @param {Set<string>} usedNames
 * @param {string} [fallbackName]
 * @returns {string}
 */
export const createUniqueArchiveFilename = (directory, filename, usedNames, fallbackName) => {
	const maxFilenameBytes = 255;
	const extension = path.extname(filename);
	const basename = path.basename(filename, extension);
	const fallbackBasename = fallbackName || crypto.randomUUID();
	let candidate = filename;
	let suffix = 1;

	/** @param {string} name */
	const tooLong = (name) => Buffer.byteLength(name, 'utf8') > maxFilenameBytes;

	while (usedNames.has(candidate.toLowerCase()) || tooLong(candidate)) {
		// if not unique, append a suffix
		candidate = `${basename} (${suffix++})${extension}`;
		// if the candidate is then too long, replace it with the fallback name
		if (tooLong(candidate)) {
			candidate = `${fallbackBasename}${extension}`;
		}
		// if the candidate is still not unique, generate a random UUID-based filename
		if (usedNames.has(candidate.toLowerCase())) {
			candidate = `${crypto.randomUUID()}${extension}`;
		}
	}

	usedNames.add(candidate.toLowerCase());
	return directory ? `${directory}/${candidate}` : candidate;
};

// file types already compressed so no benefit in running through zip compression
const storeTypes = new Set([
	'pdf',
	'docx',
	'pptx',
	'xlsx',
	'jpg',
	'jpeg',
	'png',
	'tif',
	'tiff',
	'mpeg',
	'mp3',
	'mp4',
	'mov'
]);

/** @type {Record<string, string>} */
const hearingSupInqFolderNamesMap = {
	[APPEAL_DOCUMENT_TYPE.HEARING_PROCESS]: 'Hearing documents',
	[APPEAL_DOCUMENT_TYPE.GENERAL_SUPPORTING]: 'Supporting documents',
	[APPEAL_DOCUMENT_TYPE.INQUIRY_CORE]: 'Inquiry documents',
	[APPEAL_DOCUMENT_TYPE.INQUIRY_POST_EVENT]: 'Inquiry event documents'
};

const genericCaseFolderPaths = [
	`${APPEAL_CASE_STAGE.APPELLANT_CASE}/${APPEAL_DOCUMENT_TYPE.APPELLANT_CASE}`,
	`${APPEAL_CASE_STAGE.LPA_QUESTIONNAIRE}/${APPEAL_DOCUMENT_TYPE.LPA_QUESTIONNAIRE}`
];

/**
 * Create a new blob storage client
 *
 * @param {SessionWithAuth} session
 * @returns {Promise<*>}
 */
const createBlobStorageClient = async (session) => {
	if (config.useBlobEmulator === true) {
		return new BlobStorageClient(new BlobServiceClient(config.blobEmulatorSasUrl));
	} else {
		// re-acquire per request so long downloads survive the initial token expiring
		/** @type {import("@azure/storage-blob").StorageSharedKeyCredential | import("@azure/storage-blob").AnonymousCredential | import("@azure/core-auth").TokenCredential} */
		const credential = { getToken: () => getActiveDirectoryAccessToken(session) };
		return BlobStorageClient.fromUrlAndCredential(config.blobStorageUrl, credential);
	}
};

/**
 * Download one document or redirects to its url if filename is provided
 *
 * @param {{apiClient: import('got').Got, params: {caseId: string, guid: string, filename?: string}, session: SessionWithAuth}} request
 * @param {Response} response
 * @returns {Promise<Response>}
 */
export const getDocumentDownload = async ({ apiClient, params, session }, response) => {
	const { guid: fileGuid, filename: requestedFilename } = params;

	const fileInfo = await getFileInfo(apiClient, fileGuid);

	if (!fileInfo?.latestDocumentVersion) {
		return response.status(404);
	}

	const { blobStorageContainer, blobStoragePath, virusCheckStatus } =
		fileInfo.latestDocumentVersion;
	if (!blobStorageContainer || !blobStoragePath) {
		throw new Error('Blob storage container or Blob storage path not found');
	}

	if (virusCheckStatus !== validScanResult) {
		throw new Error('Document cannot be downloaded, incorrect AV scan result');
	}

	const blobStorageClient = await createBlobStorageClient(session);
	const documentKey = blobStoragePath.startsWith('/') ? blobStoragePath.slice(1) : blobStoragePath;
	const downloadFilename = createSafeDownloadFilename(fileGuid, fileInfo.name || documentKey);

	const blobProperties = await blobStorageClient.getBlobProperties(
		blobStorageContainer,
		documentKey
	);
	if (!blobProperties) {
		return response.status(404);
	}

	if (requestedFilename && blobProperties?.contentType) {
		response.setHeader('content-type', blobProperties.contentType);
	} else {
		response.setHeader('content-disposition', createContentDisposition(fileGuid, downloadFilename));
	}

	const blobStream = await blobStorageClient.downloadStream(blobStorageContainer, documentKey);

	if (!blobStream?.readableStreamBody) {
		throw new Error(`Document ${documentKey} missing stream body`);
	}

	blobStream.readableStreamBody?.pipe(response);

	return response.status(200);
};

/**
 * Download one uncommitted document
 *
 * @param {{ params: { caseReference: string, guid: string, filename: string, version: string | undefined }, session: SessionWithAuth }} request
 * @param {Response} response
 * @returns {Promise<Response>}
 */
export const getUncommittedDocumentDownload = async (
	{ params: { caseReference, guid, filename: requestedFilename, version }, session },
	response
) => {
	const blobStorageClient = await createBlobStorageClient(session);
	const downloadFilename = createSafeDownloadFilename(guid, requestedFilename);
	const storageFilename = createGuidFilename(guid, requestedFilename);
	const documentKey = mapBlobPath(guid, caseReference, storageFilename, Number(version || 1));
	const blobProperties = await blobStorageClient.getBlobProperties(
		config.blobStorageDefaultContainer,
		documentKey
	);

	if (!blobProperties) {
		return response.status(404);
	}

	if (blobProperties?.contentType) {
		response.setHeader('content-type', blobProperties.contentType);
	} else {
		response.setHeader('content-disposition', createContentDisposition(guid, downloadFilename));
	}

	const blobStream = await blobStorageClient.downloadStream(
		config.blobStorageDefaultContainer,
		documentKey
	);

	if (!blobStream?.readableStreamBody) {
		throw new Error(`Document ${documentKey} missing stream body`);
	}

	blobStream.readableStreamBody?.pipe(response);

	return response.status(200);
};

/**
 * Download one document or redirects to its url if filename is provided
 *
 * @param {{apiClient: import('got').Got, params: {caseId: string, guid: string, filename?: string, version: string}, session: SessionWithAuth}} request
 * @param {Response} response
 * @returns {Promise<Response>}
 */
export const getDocumentDownloadByVersion = async ({ apiClient, params, session }, response) => {
	const { guid: fileGuid, filename: requestedFilename, version } = params;

	const filesInfo = await getFileVersionsInfo(apiClient, fileGuid);

	if (!filesInfo?.allVersions) {
		return response.status(404);
	}

	const fileToDownloadInfo = filesInfo.allVersions.find((fileInfo) => {
		return fileInfo.version?.toString() === version;
	});

	if (!fileToDownloadInfo) {
		return response.status(404);
	}

	const { blobStorageContainer, blobStoragePath, virusCheckStatus } = fileToDownloadInfo;

	if (!blobStorageContainer || !blobStoragePath) {
		throw new Error('Blob storage container or Blob storage path not found');
	}

	if (virusCheckStatus !== validScanResult) {
		throw new Error('Document cannot be downloaded, incorrect AV scan result');
	}

	const blobStorageClient = await createBlobStorageClient(session);
	const documentKey = blobStoragePath.startsWith('/') ? blobStoragePath.slice(1) : blobStoragePath;
	const downloadFilename = createSafeDownloadFilename(fileGuid, filesInfo.name || documentKey);

	const blobProperties = await blobStorageClient.getBlobProperties(
		blobStorageContainer,
		documentKey
	);
	if (!blobProperties) {
		return response.status(404);
	}

	if (requestedFilename && blobProperties?.contentType) {
		response.setHeader('content-type', blobProperties.contentType);
	} else {
		response.setHeader('content-disposition', createContentDisposition(fileGuid, downloadFilename));
	}

	const blobStream = await blobStorageClient.downloadStream(blobStorageContainer, documentKey);

	if (!blobStream?.readableStreamBody) {
		throw new Error(`Document ${documentKey} missing stream body`);
	}

	blobStream.readableStreamBody?.pipe(response);

	return response.status(200);
};

/**
 * Create a blob download stream
 *
 * @param {import('@pins/blob-storage-client').BlobStorageClient} blobStorageClient
 * @param {string} blobStorageContainer
 * @param {string} blobStoragePath
 * @returns {Promise<Buffer|null>}
 */
const createBlobDownloadStream = async (
	blobStorageClient,
	blobStorageContainer,
	blobStoragePath
) => {
	const documentKey = blobStoragePath.startsWith('/') ? blobStoragePath.slice(1) : blobStoragePath;
	const maxAttempts = 3;

	for (let attempt = 1; attempt <= maxAttempts; attempt++) {
		try {
			const blobProperties = await blobStorageClient.getBlobProperties(
				blobStorageContainer,
				documentKey
			);

			if (!blobProperties) {
				logger.warn(`Blob properties missing for ${documentKey}`);
				return null;
			}

			const blobDownloadResponseParsed = await blobStorageClient.downloadStream(
				blobStorageContainer,
				documentKey
			);

			if (!blobDownloadResponseParsed?.readableStreamBody) {
				throw new Error(`Document ${documentKey} missing stream body`);
			}

			//@ts-ignore
			return blobDownloadResponseParsed.readableStreamBody;
		} catch (error) {
			if (attempt === maxAttempts) {
				logger.warn(
					error,
					`Skipping blob after failed download: ${documentKey} attempts=${maxAttempts}`
				);
				return null;
			}

			logger.warn(
				error,
				`Retrying blob download: ${documentKey} attempt=${attempt}/${maxAttempts}`
			);
			await new Promise((resolve) => setTimeout(resolve, 250 * attempt));
		}
	}

	return null;
};

/**
 * @param {import('archiver').Archiver} archive
 * @param {import('@pins/blob-storage-client').BlobStorageClient} blobStorageClient
 * @param {Array<{blobStorageContainer: string, blobStoragePath: string, fullName: string, guid: string}>} bulkFileInfo
 * @param {string[]} missingFiles
 */
const addBlobsToArchive = async (archive, blobStorageClient, bulkFileInfo, missingFiles) => {
	const usedNamesByDirectory = new Map();
	// download and append one blob at a time; idle blob streams are disconnected by Azure
	for (const fileInfo of bulkFileInfo) {
		const blobStream = await createBlobDownloadStream(
			blobStorageClient,
			fileInfo.blobStorageContainer,
			fileInfo.blobStoragePath
		);

		if (!blobStream) {
			logger.warn(`Skipping blob for archive: fullName=${fileInfo.fullName}`);
			missingFiles.push(fileInfo.fullName);
			continue;
		}

		// block loop until archive.append completes
		await new Promise((resolve, reject) => {
			const onArchiveEntry = () => {
				// remove error listener to prevent listener leak
				archive.removeListener('error', onArchiveError);
				// promise resolves can progress to next file in loop
				resolve(1);
			};
			const onArchiveError = (/** @type {Error} */ err) => {
				// remove entry listener to prevent listener leak
				archive.removeListener('entry', onArchiveEntry);
				reject(err);
			};
			// emitted after file has been added to archive
			archive.once('entry', onArchiveEntry);
			archive.once('error', onArchiveError);

			// ensure filenames are unique within their directory
			const directory = path.dirname(fileInfo.fullName);
			const usedNames = usedNamesByDirectory.get(directory) || new Set();
			const archiveName = createUniqueArchiveFilename(
				directory === '.' ? '' : directory,
				path.basename(fileInfo.fullName),
				usedNames,
				fileInfo.guid
			);
			usedNamesByDirectory.set(directory, usedNames);
			// avoid compression on given file types as they get no benefit from compression
			const ext = path.extname(archiveName).slice(1).toLowerCase();
			const store = storeTypes.has(ext);
			archive.append(blobStream, { name: archiveName, store });
		});
	}
};

/**
 * Build a zipped file and Download
 *
 * @param {{apiClient: import('got').Got, params: {caseId: string, filename?: string, representationType?: string}, session: SessionWithAuth, currentAppeal: WebAppeal}} request
 * @param {Response} response
 * @returns {Promise<void>}
 */
export const getBulkDocumentDownload = async (
	{ apiClient, params, session, currentAppeal },
	response
) => {
	const start = performance.now();
	logger.info(
		`getBulkDocumentDownload for caseId ${params.caseId}, representationType ${params.representationType || 'all'}`
	);
	const { filename = '', caseId, representationType = '' } = params;
	const zipFileName = buildZipFileName(caseId, filename);

	// avg 61MB total for 52 docs
	// max 3825MB for 1743 docs
	const timeoutMs = 2 * 60 * 60 * 1000; // 2 hours
	response.req.setTimeout(timeoutMs);
	response.setHeader('content-type', 'application/zip');
	response.setHeader('content-disposition', `attachment; filename=${zipFileName}`);

	const archive = archiver('zip', {
		zlib: { level: 1 } // compression level 1 to avoid excessive cpu usage
	});

	let hasEnded = false;
	const handleUnexpectedClose = () => {
		if (hasEnded) return;
		hasEnded = true;

		try {
			if (!archive.destroyed) archive.destroy();
		} catch (err) {
			logger.error(err, 'Error destroying archive');
		}
		try {
			if (!response.headersSent) response.status(500);
			if (!response.destroyed) {
				response.destroy();
			}
		} catch (err) {
			logger.error(err, 'Error destroying response');
		}
	};

	/** @param {unknown} err */
	const handleError = (err) => {
		logger.error(err, 'getBulkDocumentDownload error:');
		handleUnexpectedClose();
	};

	/** @param {import('archiver').ArchiverError} err */
	const handleWarning = (err) => {
		if (err.code === 'ENOENT') {
			logger.warn(err, 'Archiver warning:');
		} else {
			logger.warn(err, 'Archiver warning:');
			archive.emit('error', err);
		}
	};

	response.once('close', () => {
		if (!response.writableFinished) {
			logger.warn(`getBulkDocumentDownload aborted for caseId ${caseId}`);
			return handleUnexpectedClose();
		}
	});
	archive.on('warning', handleWarning);
	archive.once('error', handleError);

	response.status(200);
	archive.pipe(response);

	try {
		const bulkFileInfo = await getBulkFileInfo(
			apiClient,
			caseId,
			representationType,
			currentAppeal?.appealType
		);
		const blobStorageClient = bulkFileInfo?.length ? await createBlobStorageClient(session) : null;
		const /** @type {string[]} */ missingFiles = [];

		if (bulkFileInfo?.length) {
			await addBlobsToArchive(archive, blobStorageClient, bulkFileInfo, missingFiles);
		} else {
			missingFiles.push('No documents found in this case');
		}

		// get PDFs
		if (config.featureFlags.featureFlagPdfDownload) {
			const successfulPdfs = await generateAllPdfs(currentAppeal, apiClient, representationType);
			successfulPdfs.forEach((pdf) => {
				if (!pdf.buffer) return;
				archive.append(pdf.buffer, { name: pdf.name });
			});
		}

		if (missingFiles.length) {
			archive.append(Buffer.from(JSON.stringify(missingFiles)), { name: 'missing-files.json' });
		}

		const durationMs = performance.now() - start;

		// Avoid awaiting finalize despite it being a promise https://github.com/archiverjs/node-archiver/issues/772
		// avoid calling send on response as it will end the stream potentially before archiver has finalised
		archive
			.finalize()
			.then(() => {
				logger.info(
					`getBulkDocumentDownload completed: caseId=${caseId} representationType=${representationType || 'all'} missingFiles=${missingFiles.length} durationMs=${durationMs.toFixed(0)}`
				);
			})
			.catch(handleError);
	} catch (error) {
		handleError(error);
	}
};

/**
 * Build a zipped file name
 *
 * @param {string} caseId
 * @param {string} filename
 * @returns {string}
 */
const buildZipFileName = (caseId, filename) => {
	if (!filename) filename = `${caseId}.zip`;
	if (!filename.endsWith('.zip')) filename += '.zip';

	const timestampTokens = new Date().toISOString().split('T');
	const dateString = timestampTokens[0].replaceAll('-', '');
	const timeString = timestampTokens[1].split('.')[0].replaceAll(':', '');

	return filename?.replace('.zip', `_${dateString}${timeString}.zip`);
};

/**
 * Get all representation's documents
 *
 * @param {import('got').Got} apiClient
 * @param {string} caseId
 * @returns {Promise<*>}
 */

export const getRepresentationAttachmentFullNames = async (apiClient, caseId) => {
	const allReps = (await getAllRepresentationAttachments(apiClient, caseId)) || [];

	/** @type {Record<string, string>} */
	const fullAttachmentNames = {};
	const statusCounts = {};

	allReps.forEach((representation) => {
		// Skip comments with invalid status
		if (representation.representationType === 'comment' && representation.status === 'invalid') {
			return; // Skip this representation
		}
		let representationStatus = representation.status;
		if (representation.status === 'valid' || representation.status === 'published') {
			representationStatus = 'accepted';
		} else if (representation.status === 'invalid') {
			representationStatus = 'rejected';
		}

		// Keep a count of each representation type and status so that we can give each ip comment a unique folder name
		const statusCountKey = `${representation.representationType}-${representationStatus}`;
		// @ts-ignore
		if (statusCounts[statusCountKey] === undefined) {
			// @ts-ignore
			statusCounts[statusCountKey] = 0;
		}

		const representationType =
			representation.representationType === 'comment'
				? `Interested party comments/${toSentenceCase(
						representationStatus
						// @ts-ignore
					)}/Comment ${++statusCounts[statusCountKey]}`
				: toSentenceCase(representation.representationType).replace('Lpa', 'LPA');

		// @ts-ignore
		representation.attachments?.forEach((attachment) => {
			const { document } = attachment?.documentVersion || {};
			const guid = document?.guid || attachment?.documentGuid;
			const name =
				document?.name ||
				attachment?.documentVersion?.fileName ||
				attachment?.documentVersion?.originalFilename;
			if (guid && name) {
				fullAttachmentNames[guid] =
					`Representations/${representationType}/${createSafeDownloadFilename(guid, name)}`;
			}
		});
	});
	return fullAttachmentNames;
};

/**
 * Get document subset
 *
 * @param {import('got').Got} apiClient
 * @param {string} appealId
 * @returns {Promise<*>}
 */
const getRepresentationFolder = async (apiClient, appealId) => {
	try {
		return await apiClient
			.get(`appeals/${appealId}/document-folders?path=representation/${REP_ATTACHMENT_DOCTYPE}`)
			.json();
	} catch {
		return undefined;
	}
};

/**
 * Get bulk file info for a representation type
 *
 * @param {import('got').Got} apiClient
 * @param {string} caseId
 * @param {string} representationType
 * @param {string|null} [appealType]
 * @returns {Promise<*>}
 */
export const getBulkFileInfo = async (apiClient, caseId, representationType, appealType) => {
	const representationAttachmentFullNames = await getRepresentationAttachmentFullNames(
		apiClient,
		caseId
	);

	/** @type {Array<{path: string, documents: Array<{latestDocumentVersion: {blobStorageContainer: string, blobStoragePath: string, documentURI: string}, name: string, id?: string, guid: string}>}>} */
	const folders = representationType
		? await getRepresentationFolder(apiClient, caseId)
		: await getAllCaseFolders(apiClient, caseId);

	const isGenericCase = isGenericAppealType(appealType);

	const bulkFileInfo = folders.flatMap((folder) => {
		const folderPathSegments =
			isGenericCase && genericCaseFolderPaths.includes(folder.path)
				? folder.path.split('/').slice(0, 1)
				: folder.path.split('/');

		let folderPath = folderPathSegments
			.map(
				(folderName) =>
					hearingSupInqFolderNamesMap[folderName.trim()] ||
					camelCaseToWords(folderName.trim()).replace('Lpa', 'LPA')
			)
			.map((folderName) =>
				folderName.toLowerCase() === APPEAL_CASE_STAGE.INTERNAL
					? 'Case Management (Internal)'
					: folderName
			)
			.join('/');

		return folder.documents
			.map((document) => {
				const { blobStorageContainer, blobStoragePath, documentURI } =
					document.latestDocumentVersion;
				const documentGuid = document.id || document.guid;
				const downloadFilename = createSafeDownloadFilename(documentGuid, document.name);

				const representationAttachmentFullName = representationAttachmentFullNames[documentGuid];

				// If this is in Representation Attachments folder, only include if it's mapped
				if (folderPath === 'Representation/Representation Attachments') {
					if (representationAttachmentFullName) {
						// if only ip comments required, only include ip comments
						if (
							representationType === 'ip-comments' &&
							!representationAttachmentFullName?.includes('Interested party comments')
						) {
							return null;
						}
						const representationFolderPath = path.dirname(representationAttachmentFullName);
						const representationFilename = createSafeDownloadFilename(
							documentGuid,
							path.basename(representationAttachmentFullName)
						);
						return {
							fullName: `${representationFolderPath}/${representationFilename}`,
							blobStorageContainer,
							blobStoragePath,
							documentURI,
							guid: documentGuid
						};
					} else {
						// Skip unmapped representation attachments
						return null;
					}
				} else {
					// For other folders, include all documents
					return {
						fullName: representationAttachmentFullName ?? `${folderPath}/${downloadFilename}`,
						blobStorageContainer,
						blobStoragePath,
						documentURI,
						guid: documentGuid
					};
				}
			})
			.filter(Boolean); // Remove null entries
	});

	return bulkFileInfo.filter((fileInfo) => fileInfo?.blobStoragePath && fileInfo?.documentURI); // don't fail all files if blob path is null (seeded data in development and testing)
};
