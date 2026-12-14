import {
	createNewDocument,
	createNewDocumentVersion
} from '#app/components/file-uploader.component.js';
import { getTeamFromAppealId } from '#appeals/appeal-details/update-case-team/update-case-team.service.js';
import { permissionNames } from '#environment/permissions.js';
import { appealSiteToAddressString } from '#lib/address-formatter.js';
import { generateNotifyPreview } from '#lib/api/notify-preview.api.js';
import { getTodaysISOString } from '#lib/dates.js';
import { folderIsAdditionalDocuments } from '#lib/documents.js';
import logger from '#lib/logger.js';
import { mapPagination, userHasPermission } from '#lib/mappers/index.js';
import { mapFolderNameToDisplayLabel } from '#lib/mappers/utils/documents-and-folders.js';
import { objectContainsAllKeys } from '#lib/object-utilities.js';
import { addNotificationBannerToSession } from '#lib/session-utilities.js';
import { isFileUploadInfoItemArray } from '#lib/ts-utilities.js';
import { isInternalUrl, safeRedirect, stripQueryString } from '#lib/url-utilities.js';
import config from '@pins/appeals.web/environment/config.js';
import {
	DOCUMENTS_PAGE_SIZE,
	FRONT_OFFICE_DASHBOARD_PATH_STUBS
} from '@pins/appeals/constants/common.js';
import { isGenericAppealType } from '@pins/appeals/utils/appeal-type-checks.js';
import { APPEAL_REDACTED_STATUS } from '@planning-inspectorate/data-model';
import { addWeeks, format } from 'date-fns';
import {
	addDocumentDetailsFormDataToFileUploadInfo,
	addDocumentDetailsPage,
	addDocumentsCheckAndConfirmPage,
	changeDocumentDetailsPage,
	changeDocumentFileNamePage,
	deleteDocumentPage,
	documentUploadPage,
	manageDocumentPage,
	manageFolderPage,
	mapDocumentDetailsFormDataToAPIRequest,
	mapDocumentFileNameFormDataToAPIRequest,
	shareAllDocumentsPage
} from './appeal-documents.mapper.js';
import {
	deleteDocument,
	getDocumentRedactionStatuses,
	getFileInfo,
	getFileVersionsInfo,
	updateDocument,
	updateDocuments
} from './appeal.documents.service.js';

/** @typedef {'all-fields-day' | 'day-month' | 'month-year' | 'day-year' | 'day' | 'month' | 'year'} DateFieldKey */

/**
 * @param {import('@pins/express').ValidationErrors | undefined} errors
 * @returns {Record<string, { path: string; [key: string]: any; }> | undefined}
 */
export const mapErrorsForDocumentDates = (errors) => {
	if (!errors) {
		return;
	}

	const dateFields = {
		'all-fields-day': 'day',
		'day-month': 'day',
		'month-year': 'month',
		'day-year': 'day',
		day: 'day',
		month: 'month',
		year: 'year'
	};

	return Object.entries(errors).reduce(
		(/**@type {import('@pins/express').ValidationErrors} */ newErrors, [key, error]) => {
			const { path } = error;

			if (path in dateFields) {
				const newKey = `${key}.${dateFields[/** @type {DateFieldKey} */ (path)]}`;
				newErrors[newKey] = error;
			} else {
				newErrors[key] = error;
			}

			return newErrors;
		},
		{}
	);
};
/**
 * @param {Object} params
 * @param {import('@pins/express/types/express.js').Request} params.request
 * @param {import('@pins/express/types/express.js').RenderedResponse<any, any, Number>} params.response
 * @param {import('../appeal-details/appeal-details.types.js').WebAppeal} params.appealDetails
 * @param {string} params.backButtonUrl
 * @param {string} [params.nextPageUrl]
 * @param {boolean} [params.isLateEntry]
 * @param {string} [params.pageHeadingTextOverride]
 * @param {string} [params.preHeadingTextOverride]
 * @param {string} [params.uploadContainerHeadingTextOverride]
 * @param {string} [params.documentTitle]
 * @param {PageComponent[]} [params.pageBodyComponents]
 * @param {boolean} [params.allowMultipleFiles]
 * @param {string} [params.documentType]
 * @param {string[]} [params.allowedTypes]
 */
export const renderDocumentUpload = async ({
	request,
	response,
	appealDetails,
	backButtonUrl,
	nextPageUrl,
	isLateEntry = false,
	pageHeadingTextOverride,
	preHeadingTextOverride,
	uploadContainerHeadingTextOverride = '',
	documentTitle,
	pageBodyComponents,
	allowMultipleFiles = true,
	documentType,
	allowedTypes
}) => {
	const {
		currentFolder,
		errors,
		params: { appealId, documentId },
		session
	} = request;

	if (!appealDetails || !currentFolder) {
		return response.status(404).render('app/404.njk');
	}

	if (
		'fileUploadInfo' in request.session &&
		request.session.fileUploadInfo.appealId !== `${currentFolder.appealId}` &&
		request.session.fileUploadInfo.folderId !== `${currentFolder.folderId}`
	) {
		delete request.session.fileUploadInfo;
	}

	const filenamesInFolder = currentFolder.documents
		? Buffer.from(
				JSON.stringify(
					currentFolder.documents.map(
						(/** @type {import('@pins/appeals.api').Appeals.DocumentInfo} */ documentInfo) =>
							documentInfo.name
					)
				)
			).toString('base64')
		: '';

	let documentName;
	let _documentType = documentType;
	let latestVersion;

	if (documentId) {
		const fileVersionsInfo = await getFileVersionsInfo(request.apiClient, documentId);

		documentName = fileVersionsInfo?.latestDocumentVersion?.fileName;
		_documentType = fileVersionsInfo?.latestDocumentVersion?.documentType;
		latestVersion = fileVersionsInfo?.allVersions
			.map((versionInfo) => versionInfo.version)
			.sort((a, b) => b - a)[0];
	}

	const mappedPageContent = await documentUploadPage({
		appealId,
		appealReference: appealDetails.appealReference,
		folderId: `${currentFolder.folderId}`,
		folderPath: currentFolder.path,
		documentId,
		documentName,
		latestVersion,
		backButtonUrl,
		nextPageUrl,
		isLateEntry,
		fileUploadInfo: session.fileUploadInfo,
		errors,
		pageHeadingTextOverride,
		preHeadingTextOverride,
		pageBodyComponents,
		allowMultipleFiles,
		documentType: _documentType,
		filenamesInFolder,
		allowedTypes,
		uploadContainerHeadingTextOverride,
		documentTitle
	});

	return response.status(200).render('appeals/documents/document-upload.njk', mappedPageContent);
};

/**
 * @param {Object} params
 * @param {import('@pins/express/types/express.js').Request} params.request
 * @param {import('@pins/express/types/express.js').RenderedResponse<any, any, Number>} params.response
 * @param {string} params.nextPageUrl
 * @param {function} [params.callBack]
 */
export const postDocumentUpload = async ({ request, response, nextPageUrl, callBack }) => {
	const { body, currentAppeal, currentFolder } = request;

	if (!currentAppeal || !currentFolder) {
		return response.status(404).render('app/404');
	}

	if (!body['upload-info']) {
		return response.status(500).render('app/500');
	}

	/** @type {import('#appeals/appeal-documents/appeal-documents.types').FileUploadInfoItem[]} */
	const uploadInfo = JSON.parse(body['upload-info']);

	if (!isFileUploadInfoItemArray(uploadInfo)) {
		return response.status(500).render('app/500');
	}

	const redactionStatuses = await getDocumentRedactionStatuses(request.apiClient);

	if (!redactionStatuses) {
		return response.status(500).render('app/500.njk');
	}

	/** @type {import('#appeals/appeal-documents/appeal-documents.types').UncommittedFile[]} */
	const uncommittedFiles = uploadInfo.map((infoItem) => ({
		...infoItem,
		receivedDate: getTodaysISOString()
	}));

	/** @type {import('#appeals/appeal-documents/appeal-documents.types').FileUploadInfo} */
	request.session.fileUploadInfo = {
		appealId: `${currentAppeal.appealId}`,
		folderId: `${currentFolder.folderId}`,
		files: uncommittedFiles
	};

	if (callBack) {
		await callBack();
	}

	await response.redirect(nextPageUrl);
};

/**
 * @param {Object} params
 * @param {import('@pins/express/types/express.js').Request} params.request
 * @param {import('@pins/express/types/express.js').RenderedResponse<any, any, Number>} params.response
 * @param {string} params.backLinkUrl
 * @param {boolean} [params.isLateEntry]
 * @param {string} [params.pageHeadingTextOverride]
 * @param {string} [params.dateLabelTextOverride]
 * @param {string} [params.documentId]
 */
export const renderDocumentDetails = async ({
	request,
	response,
	backLinkUrl,
	isLateEntry = false,
	pageHeadingTextOverride,
	dateLabelTextOverride,
	documentId
}) => {
	const { currentFolder, body, errors } = request;

	if (!currentFolder) {
		return response.status(404).render('app/404.njk');
	}

	if (!objectContainsAllKeys(request.session, 'fileUploadInfo')) {
		return response.status(500).render('app/500.njk');
	}

	const redactionStatuses = await getDocumentRedactionStatuses(request.apiClient);

	if (!redactionStatuses) {
		return response.status(500).render('app/500.njk');
	}

	const mappedPageContent = addDocumentDetailsPage({
		backLinkUrl,
		folder: currentFolder,
		uncommittedFiles: request.session.fileUploadInfo.files,
		bodyItems: body?.items,
		redactionStatuses,
		pageHeadingTextOverride,
		dateLabelTextOverride,
		documentId,
		errors,
		appealType: request.currentAppeal?.appealType
	});

	const isAdditionalDocument = folderIsAdditionalDocuments(currentFolder.path);

	return response.render('appeals/documents/add-document-details.njk', {
		pageContent: mappedPageContent,
		displayLateEntryContent: isAdditionalDocument && isLateEntry,
		errors: mapErrorsForDocumentDates(errors)
	});
};

/**
 * @param {Object} params
 * @param {import('@pins/express/types/express.js').Request} params.request
 * @param {import('@pins/express/types/express.js').RenderedResponse<any, any, Number>} params.response
 * @param {string} params.backLinkUrl
 * @param {string} params.viewAndEditUrl
 * @param {string} params.addButtonUrl
 * @param {string} [params.pageHeadingTextOverride]
 * @param {string} [params.addButtonTextOverride]
 * @param {string} [params.dateColumnLabelTextOverride]
 * @param {string} [params.preHeadingTextOverride]
 * @param {boolean} [params.canShare]
 * @param {string} [params.shareAllLinkUrl]
 */
export const renderManageFolder = async ({
	request,
	response,
	backLinkUrl,
	viewAndEditUrl,
	addButtonUrl,
	pageHeadingTextOverride,
	addButtonTextOverride,
	dateColumnLabelTextOverride,
	preHeadingTextOverride,
	canShare = false,
	shareAllLinkUrl
}) => {
	const { currentFolder, currentPageNumber, originalUrl, query, errors } = request;

	if (!currentFolder) {
		return response.status(404).render('app/404.njk');
	}

	const shareAllLink = isGenericAppealType(request.currentAppeal?.appealType)
		? undefined
		: shareAllLinkUrl;

	const mappedPageContent = manageFolderPage({
		backLinkUrl,
		viewAndEditUrl,
		addButtonUrl,
		folder: currentFolder,
		request,
		pageHeadingTextOverride,
		addButtonTextOverride,
		dateColumnLabelTextOverride,
		preHeadingTextOverride,
		editable: userHasPermission(permissionNames.updateCase, request.session),
		currentPageNumber,
		canShare,
		shareAllLinkUrl: shareAllLink
	});

	const urlWithoutQuery = stripQueryString(originalUrl);
	const pagination = mapPagination(
		currentPageNumber,
		currentFolder.pageCount,
		DOCUMENTS_PAGE_SIZE,
		urlWithoutQuery,
		query,
		false
	);

	return response.status(200).render('appeals/documents/manage-folder.njk', {
		pageContent: mappedPageContent,
		pagination,
		errors
	});
};

/**
 * @param {Object} params
 * @param {import('@pins/express/types/express.js').Request} params.request
 * @param {import('@pins/express/types/express.js').RenderedResponse<any, any, Number>} params.response
 * @param {string} params.backLinkUrl
 * @param {string} params.uploadUpdatedDocumentUrl
 * @param {string} params.removeDocumentUrl
 * @param {string} [params.pageTitleTextOverride]
 * @param {string} [params.dateRowLabelTextOverride]
 * @param {boolean} [params.skipChangeDocumentDetails]
 * @param {string} [params.manageDocumentPageBaseUrl]
 * @param {boolean} [params.canShare]
 */
export const renderManageDocument = async ({
	request,
	response,
	backLinkUrl,
	uploadUpdatedDocumentUrl,
	removeDocumentUrl,
	pageTitleTextOverride,
	dateRowLabelTextOverride,
	skipChangeDocumentDetails = false,
	manageDocumentPageBaseUrl,
	canShare = false
}) => {
	const {
		currentFolder,
		errors,
		params: { appealId, documentId }
	} = request;

	if (!currentFolder) {
		return response.status(404).render('app/404.njk');
	}

	const [document, redactionStatuses] = await Promise.all([
		getFileVersionsInfo(request.apiClient, documentId),
		getDocumentRedactionStatuses(request.apiClient)
	]);

	if (!document) {
		return response.status(404).render('app/404.njk');
	}

	if (!redactionStatuses) {
		return response.status(500).render('app/500.njk');
	}

	const hearingInquirySupportingDocumentTypes = [
		'hearing-documents',
		'supporting-documents',
		'inquiry/documents',
		'inquiry-event-documents'
	];
	const isHearingInquirySupportingDocumentType = hearingInquirySupportingDocumentTypes.some(
		(docType) => request.originalUrl.includes(docType)
	);

	let preHeadingText;
	if (isHearingInquirySupportingDocumentType && request.currentAppeal?.appealReference) {
		preHeadingText = `Appeal ${request.currentAppeal.appealReference} - manage documents`;
	}

	const mappedPageContent = await manageDocumentPage({
		appealId,
		backLinkUrl,
		uploadUpdatedDocumentUrl,
		removeDocumentUrl,
		document,
		folder: currentFolder,
		request,
		pageTitleTextOverride,
		dateRowLabelTextOverride,
		editable: userHasPermission(permissionNames.updateCase, request.session),
		skipChangeDocumentDetails,
		baseUrl: manageDocumentPageBaseUrl,
		canShare,
		preHeadingText
	});

	return response.status(200).render('appeals/documents/manage-document.njk', {
		pageContent: mappedPageContent,
		errors
	});
};

/**
 * @param {Object} params
 * @param {import('@pins/express/types/express.js').Request} params.request
 * @param {import('@pins/express/types/express.js').RenderedResponse<any, any, Number>} params.response
 * @param {number} params.numShareableDocuments
 * @param {number} params.totalFolderSize
 * @param {boolean} params.showNotifyPreviews
 * @param {string} params.documentType
 * @param {string} params.backLinkUrl
 */
export const renderShareAllDocuments = async ({
	request,
	response,
	numShareableDocuments,
	totalFolderSize,
	documentType,
	showNotifyPreviews,
	backLinkUrl
}) => {
	const { currentAppeal, errors, currentFolder } = request;

	const { email } = await getTeamFromAppealId(request.apiClient, currentAppeal.appealId);
	const address = appealSiteToAddressString(currentAppeal?.appealSite);
	const deadline = format(addWeeks(new Date(), 1), 'd MMMM yyyy');
	const notifyTemplateName = 'document-received.content.md';
	const sharingMultipleDocuments = numShareableDocuments > 1;
	const firstDocumentName = currentFolder.documents.filter(
		(/** @type {DocumentInfo} */ doc) => !doc.latestDocumentVersion.published
	)[0]?.name;

	let notifyPreviews = [];
	if (showNotifyPreviews) {
		const appellantNotifyPreview = await generateNotifyPreview(
			request.apiClient,
			notifyTemplateName,
			{
				appeal_reference_number: currentAppeal?.appealReference,
				site_address: address || '',
				contact_email: email || '',
				deadline: deadline,
				dashboard_link: FRONT_OFFICE_DASHBOARD_PATH_STUBS.APPELLANT,
				document_type: documentType,
				sharing_multiple_documents: !!sharingMultipleDocuments,
				document_name: sharingMultipleDocuments ? '' : firstDocumentName,
				document_folder_name: documentType.replace(/-/g, ' '),
				responses_invited: false
			}
		);
		const lpaNotifyPreview = await generateNotifyPreview(request.apiClient, notifyTemplateName, {
			appeal_reference_number: currentAppeal?.appealReference,
			site_address: address || '',
			contact_email: email || '',
			deadline: deadline,
			dashboard_link: FRONT_OFFICE_DASHBOARD_PATH_STUBS.LPA,
			document_type: documentType,
			document_folder_name: documentType.replace(/-/g, ' '),
			sharing_multiple_documents: !!sharingMultipleDocuments,
			document_name: sharingMultipleDocuments ? '' : firstDocumentName,
			responses_invited: false
		});

		notifyPreviews.push(appellantNotifyPreview, lpaNotifyPreview);
	}
	const mappedPageContent = await shareAllDocumentsPage({
		request,
		numShareableDocuments,
		totalFolderSize,
		backLinkUrl,
		notifyPreviews
	});

	if (numShareableDocuments < 1) {
		return response.status(200).render('patterns/display-page.pattern.njk', {
			pageContent: mappedPageContent,
			errors
		});
	} else {
		return response.status(200).render('patterns/check-and-confirm-page.pattern.njk', {
			pageContent: mappedPageContent,
			errors
		});
	}
};

/**
 * @param {Object} params
 * @param {import('@pins/express/types/express.js').Request} params.request
 * @param {import('@pins/express/types/express.js').RenderedResponse<any, any, Number>} params.response
 * @param {string} params.backLinkUrl
 * @param {string} [params.nextPageUrl]
 * @param {string} [params.pageHeadingTextOverride]
 */
export const postDocumentDetails = async ({
	request,
	response,
	backLinkUrl,
	nextPageUrl,
	pageHeadingTextOverride
}) => {
	try {
		const {
			body,
			currentFolder,
			apiClient,
			params: { appealId },
			errors
		} = request;

		if (errors) {
			return await renderDocumentDetails({
				request,
				response,
				backLinkUrl,
				pageHeadingTextOverride
			});
		}

		if (!currentFolder) {
			return response.status(404).render('app/404');
		}

		if (!objectContainsAllKeys(request.session, 'fileUploadInfo')) {
			return response.status(500).render('app/500.njk');
		}

		const redactionStatuses = await getDocumentRedactionStatuses(apiClient);

		if (redactionStatuses) {
			addDocumentDetailsFormDataToFileUploadInfo(
				body,
				request.session.fileUploadInfo.files,
				redactionStatuses
			);

			return response.redirect(
				nextPageUrl?.replace('{{folderId}}', currentFolder.folderId) ||
					`/appeals-service/appeal-details/${appealId}/`
			);
		}

		return response.status(500).render('app/500.njk');
	} catch (error) {
		logger.error(
			error,
			error instanceof Error ? error.message : 'Something went wrong when adding document details'
		);

		return response.status(500).render('app/500.njk');
	}
};

/**
 * @param {Object} params
 * @param {import('@pins/express/types/express.js').Request} params.request
 * @param {import('@pins/express/types/express.js').RenderedResponse<any, any, Number>} params.response
 * @param {string} params.backLinkUrl
 * @param {string} params.changeFileLinkUrl
 * @param {string|undefined} params.changeDateLinkUrl
 * @param {string|undefined} params.changeRedactionStatusLinkUrl
 * @param {string} [params.summaryListNameLabelOverride]
 * @param {string} [params.summaryListDateLabelOverride]
 */
export const renderUploadDocumentsCheckAndConfirm = async ({
	request,
	response,
	backLinkUrl,
	changeFileLinkUrl,
	changeDateLinkUrl,
	changeRedactionStatusLinkUrl,
	summaryListNameLabelOverride,
	summaryListDateLabelOverride
}) => {
	const {
		currentAppeal,
		currentFolder,
		params: { documentId }
	} = request;

	if (!currentAppeal || !currentFolder) {
		return response.status(404).render('app/404');
	}

	if (!objectContainsAllKeys(request.session, 'fileUploadInfo')) {
		return response.status(500).render('app/500.njk');
	}

	const redactionStatuses = await getDocumentRedactionStatuses(request.apiClient);

	if (!redactionStatuses) {
		return response.status(500).render('app/500.njk');
	}

	let documentVersion;

	if (documentId) {
		const fileInfo = await getFileInfo(request.apiClient, documentId);

		if (!fileInfo) {
			return response.status(404).render('app/404');
		}

		if (!('latestDocumentVersion' in fileInfo) || !('name' in fileInfo)) {
			return response.status(500).render('app/500.njk');
		}

		documentVersion = fileInfo.latestDocumentVersion.version + 1;
	}

	const mappedPageContent = addDocumentsCheckAndConfirmPage({
		backLinkUrl,
		changeFileLinkUrl,
		changeDateLinkUrl,
		changeRedactionStatusLinkUrl,
		appealReference: currentAppeal.appealReference,
		uncommittedFiles: request.session.fileUploadInfo.files,
		redactionStatuses,
		documentVersion,
		...(summaryListNameLabelOverride && {
			summaryListNameLabelOverride
		}),
		...(summaryListDateLabelOverride && {
			summaryListDateLabelOverride
		}),
		folderPath: currentFolder.path
	});

	return response.render('patterns/check-and-confirm-page.pattern.njk', {
		pageContent: mappedPageContent
	});
};

/**
 * @param {Object} params
 * @param {import('@pins/express/types/express.js').Request} params.request
 * @param {import('@pins/express/types/express.js').RenderedResponse<any, any, Number>} params.response
 * @param {string} [params.nextPageUrl]
 * @param {function} [params.successCallback]
 */
export const postUploadDocumentsCheckAndConfirm = async ({
	request,
	response,
	nextPageUrl,
	successCallback
}) => {
	const { currentAppeal, currentFolder } = request;

	if (!currentAppeal || !currentFolder) {
		return response.status(404).render('app/404');
	}

	if (!objectContainsAllKeys(request.session, 'fileUploadInfo')) {
		return response.status(500).render('app/500.njk');
	}

	try {
		const {
			currentAppeal,
			session: { fileUploadInfo }
		} = request;

		const redactionStatuses = await getDocumentRedactionStatuses(request.apiClient);
		const noRedactionRequiredStatusId = redactionStatuses?.find(
			(status) => status.key === APPEAL_REDACTED_STATUS.NO_REDACTION_REQUIRED
		)?.id;

		if (!noRedactionRequiredStatusId) {
			throw new Error('Default redaction status not found.');
		}

		/** @type {import('@pins/appeals/index.js').AddDocumentsRequest} */
		const addDocumentsRequestPayload = {
			blobStorageHost:
				config.useBlobEmulator === true ? config.blobEmulatorSasUrl : config.blobStorageUrl,
			blobStorageContainer: config.blobStorageDefaultContainer,
			appellantCaseId: Number(currentAppeal.appellantCaseId),
			documents: fileUploadInfo.files.map(
				(/** @type {import('#lib/ts-utilities.js').FileUploadInfoItem} */ document) => {
					/** @type {import('@pins/appeals/index.js').MappedDocument} */
					const mappedDocument = {
						caseId: currentAppeal.appealId,
						documentName: document.name,
						documentType: document.documentType,
						mimeType: document.mimeType,
						documentSize: document.size,
						stage: document.stage,
						folderId: currentFolder.folderId,
						GUID: document.GUID,
						receivedDate: document.receivedDate,
						redactionStatusId: document.redactionStatus || noRedactionRequiredStatusId,
						blobStoragePath: document.blobStoreUrl
					};

					return mappedDocument;
				}
			)
		};

		try {
			await createNewDocument(
				request.apiClient,
				currentAppeal.appealId,
				addDocumentsRequestPayload
			);

			delete request.session.fileUploadInfo;

			if (successCallback) {
				successCallback(request);
			}

			if (nextPageUrl) {
				return response.redirect(nextPageUrl);
			}
		} catch (error) {
			logger.error(
				error,
				error instanceof Error
					? error.message
					: 'An error occurred while attempting to submit a document.'
			);

			return response.redirect(
				`/appeals-service/error?errorType=fileTypesDoNotMatch&backUrl=${request.originalUrl}`
			);
		}
	} catch (error) {
		logger.error(
			error,
			error instanceof Error
				? error.message
				: 'Something went wrong when submitting the upload documents check and confirm page'
		);
	}
};

/**
 * @param {Object} params
 * @param {import('@pins/express/types/express.js').Request} params.request
 * @param {import('@pins/express/types/express.js').RenderedResponse<any, any, Number>} params.response
 * @param {string} [params.nextPageUrl]
 */
export const postUploadDocumentVersionCheckAndConfirm = async ({
	request,
	response,
	nextPageUrl
}) => {
	const { currentAppeal, currentFolder } = request;

	if (!currentAppeal || !currentFolder) {
		return response.status(404).render('app/404');
	}

	if (!objectContainsAllKeys(request.session, 'fileUploadInfo')) {
		return response.status(500).render('app/500.njk');
	}

	try {
		const {
			currentAppeal,
			session: { fileUploadInfo },
			params: { documentId }
		} = request;
		const uploadInfo = fileUploadInfo.files[0];

		/** @type {import('@pins/appeals/index.js').AddDocumentVersionRequest} */
		const addDocumentVersionRequestPayload = {
			blobStorageHost:
				config.useBlobEmulator === true ? config.blobEmulatorSasUrl : config.blobStorageUrl,
			blobStorageContainer: config.blobStorageDefaultContainer,
			document: {
				caseId: currentAppeal.appealId,
				documentName: uploadInfo.name,
				documentType: uploadInfo.documentType,
				mimeType: uploadInfo.mimeType,
				documentSize: uploadInfo.size,
				stage: uploadInfo.stage,
				folderId: currentFolder.folderId,
				GUID: uploadInfo.GUID,
				receivedDate: uploadInfo.receivedDate,
				redactionStatusId: uploadInfo.redactionStatus,
				blobStoragePath: uploadInfo.blobStoreUrl
			}
		};

		await createNewDocumentVersion(
			request.apiClient,
			currentAppeal.appealId,
			documentId,
			addDocumentVersionRequestPayload
		);

		delete request.session.fileUploadInfo;

		addNotificationBannerToSession({
			session: request.session,
			bannerDefinitionKey: 'documentVersionAdded',
			appealId: currentAppeal.appealId,
			text: `${mapFolderNameToDisplayLabel(currentFolder?.path) || 'Document'} updated`
		});

		if (nextPageUrl) {
			return response.redirect(nextPageUrl);
		}
	} catch (error) {
		logger.error(
			error,
			error instanceof Error
				? error.message
				: 'Something went wrong when submitting the upload documents check and confirm page'
		);

		return response.status(500).render('app/500.njk');
	}
};

/**
 * @typedef {Object} DocumentDetailsItem
 * @property {string} name
 * @property {string} documentId
 * @property {import('#appeals/appeals.types.js').DayMonthYearHourMinute|undefined} receivedDate
 * @property {import('@pins/appeals.api').Schema.DocumentRedactionStatus} redactionStatus
 */

/** @typedef {import('@pins/appeals.api').Schema.Document} Document */
/** @typedef {import('@pins/appeals.api').Appeals.DocumentInfo} DocumentInfo */
/**
 * @param {Object} params
 * @param {import('@pins/express/types/express.js').Request} params.request
 * @param {import('@pins/express/types/express.js').RenderedResponse<any, any, Number>} params.response
 * @param {string} params.backButtonUrl
 */
export const renderChangeDocumentFileName = async ({ request, response, backButtonUrl }) => {
	const {
		currentFolder,
		errors,
		params: { documentId }
	} = request;

	if (!currentFolder) {
		return response.status(500).render('app/500.njk');
	}

	const currentFile = await getFileInfo(request.apiClient, documentId);

	if (!currentFile) {
		return response.status(500).render('app/500.njk');
	}

	const mappedPageContent = changeDocumentFileNamePage(backButtonUrl, currentFolder, currentFile);

	return response.status(200).render('appeals/documents/add-document-details.njk', {
		pageContent: mappedPageContent,
		errors
	});
};

/**
 * @param {string} fileName
 * @returns {string | undefined}
 */
const getFileExtension = (fileName) => {
	return fileName.split('.').pop();
};

/**
 * @param {Object} params
 * @param {import('@pins/express/types/express.js').Request} params.request
 * @param {import('@pins/express/types/express.js').RenderedResponse<any, any, Number>} params.response
 * @param {string} params.backButtonUrl
 * @param {string} [params.nextPageUrl]
 */
export const postChangeDocumentFileName = async ({
	request,
	response,
	backButtonUrl,
	nextPageUrl
}) => {
	try {
		const {
			body,
			apiClient,
			params: { appealId },
			errors
		} = request;

		if (errors) {
			return await renderChangeDocumentFileName({ request, response, backButtonUrl });
		}

		const currentFile = await getFileInfo(request.apiClient, body.documentId);

		if (!currentFile) {
			return response.status(500).render('app/500.njk');
		}

		const fileDetails = {
			...body,
			fileName: `${body.fileName}.${getFileExtension(currentFile.name)}`
		};

		const apiRequest = mapDocumentFileNameFormDataToAPIRequest(fileDetails);
		const updateDocumentsResult = await updateDocument(apiClient, appealId, apiRequest);

		if (updateDocumentsResult) {
			addNotificationBannerToSession({
				session: request.session,
				bannerDefinitionKey: 'documentFilenameUpdated',
				appealId
			});
			return response.redirect(nextPageUrl || `/appeals-service/appeal-details/${appealId}/`);
		}

		return response.status(500).render('app/500.njk');
	} catch (error) {
		logger.error(
			error,
			error instanceof Error ? error.message : 'Something went wrong when adding document details'
		);

		return response.status(500).render('app/500.njk');
	}
};

/**
 * @param {Object} params
 * @param {import('@pins/express/types/express.js').Request} params.request
 * @param {import('@pins/express/types/express.js').RenderedResponse<any, any, Number>} params.response
 * @param {string} params.backButtonUrl
 */
export const renderChangeDocumentDetails = async ({ request, response, backButtonUrl }) => {
	const {
		currentFolder,
		errors,
		params: { documentId }
	} = request;

	if (!currentFolder) {
		return response.status(500).render('app/500.njk');
	}

	const redactionStatuses = await getDocumentRedactionStatuses(request.apiClient);

	if (!redactionStatuses) {
		return response.status(500).render('app/500.njk');
	}

	const currentFile = await getFileInfo(request.apiClient, documentId);

	if (!currentFile) {
		return response.status(500).render('app/500.njk');
	}

	const mappedPageContent = changeDocumentDetailsPage(
		backButtonUrl,
		currentFolder,
		currentFile,
		redactionStatuses,
		errors
	);
	return response.status(200).render('appeals/documents/add-document-details.njk', {
		pageContent: mappedPageContent,
		errors: mapErrorsForDocumentDates(errors)
	});
};

/**
 * @param {Object} params
 * @param {import('@pins/express/types/express.js').Request} params.request
 * @param {import('@pins/express/types/express.js').RenderedResponse<any, any, Number>} params.response
 * @param {string} params.backButtonUrl
 * @param {string} [params.nextPageUrl]
 */
export const postChangeDocumentDetails = async ({
	request,
	response,
	backButtonUrl,
	nextPageUrl
}) => {
	try {
		const {
			body,
			apiClient,
			params: { appealId },
			errors
		} = request;

		if (errors) {
			return await renderChangeDocumentDetails({ request, response, backButtonUrl });
		}

		const redactionStatuses = await getDocumentRedactionStatuses(apiClient);

		if (redactionStatuses) {
			const apiRequest = mapDocumentDetailsFormDataToAPIRequest(body, redactionStatuses);
			const updateDocumentsResult = await updateDocuments(apiClient, appealId, apiRequest);

			if (updateDocumentsResult) {
				addNotificationBannerToSession({
					session: request.session,
					bannerDefinitionKey: 'documentDetailsUpdated',
					appealId
				});
				return response.redirect(nextPageUrl || `/appeals-service/appeal-details/${appealId}/`);
			}
		}

		return response.status(500).render('app/500.njk');
	} catch (error) {
		logger.error(
			error,
			error instanceof Error ? error.message : 'Something went wrong when adding document details'
		);

		return response.status(500).render('app/500.njk');
	}
};

/**
 * @param {Object} params
 * @param {import('@pins/express/types/express.js').Request} params.request
 * @param {import('@pins/express/types/express.js').RenderedResponse<any, any, Number>} params.response
 * @param {string} params.backButtonUrl
 */
export const renderDeleteDocument = async ({ request, response, backButtonUrl }) => {
	const {
		currentFolder,
		errors,
		params: { documentId, versionId }
	} = request;

	if (!currentFolder) {
		return response.status(404).render('app/404.njk');
	}

	const [document, redactionStatuses] = await Promise.all([
		getFileVersionsInfo(request.apiClient, documentId),
		getDocumentRedactionStatuses(request.apiClient)
	]);

	if (!document) {
		return response.status(404).render('app/404.njk');
	}

	if (!redactionStatuses) {
		return response.status(500).render('app/500.njk');
	}

	const mappedPageContent = await deleteDocumentPage(
		backButtonUrl,
		redactionStatuses,
		document,
		currentFolder.folderId,
		versionId,
		errors
	);

	return response.status(200).render('appeals/documents/delete-document.njk', {
		pageContent: mappedPageContent,
		errors
	});
};

/**
 * @param {Object} params
 * @param {import('@pins/express/types/express.js').Request} params.request
 * @param {import('@pins/express/types/express.js').RenderedResponse<any, any, Number>} params.response
 * @param {string} params.returnUrl
 * @param {string} params.cancelUrl
 * @param {string} params.uploadNewDocumentUrl
 */
export const postDeleteDocument = async ({
	request,
	response,
	returnUrl,
	cancelUrl,
	uploadNewDocumentUrl
}) => {
	const {
		apiClient,
		currentFolder,
		currentAppeal,
		body,
		errors,
		params: { appealId, documentId, versionId }
	} = request;

	if (errors) {
		return await renderDeleteDocument({ request, response, backButtonUrl: cancelUrl });
	}

	if (!currentFolder) {
		return response.status(404).render('app/404.njk');
	}

	if (!body['delete-file-answer'] || !appealId || !documentId || !versionId) {
		return response.status(500).render('app/500.njk');
	}

	const cancelUrlProcessed = cancelUrl
		?.replace('{{folderId}}', currentFolder.folderId)
		.replace('{{documentId}}', documentId);
	const uploadNewDocumentUrlProcessed = uploadNewDocumentUrl?.replace(
		'{{folderId}}',
		currentFolder.folderId
	);

	if (
		!isInternalUrl(returnUrl, request) ||
		!isInternalUrl(cancelUrlProcessed, request) ||
		!isInternalUrl(uploadNewDocumentUrlProcessed, request)
	) {
		return response.status(400).render('errorPageTemplate', {
			message: 'Invalid redirection attempt detected.'
		});
	}

	if (body['delete-file-answer'] === 'no') {
		return safeRedirect(request, response, cancelUrlProcessed);
	} else if (body['delete-file-answer'] === 'yes') {
		await deleteDocument(apiClient, documentId, versionId, currentAppeal?.appellantCaseId);
		addNotificationBannerToSession({
			session: request.session,
			bannerDefinitionKey: 'documentDeleted',
			appealId,
			text: `${mapFolderNameToDisplayLabel(currentFolder?.path) || 'Document'} removed`
		});
		return response.redirect(returnUrl);
	}

	return response.status(500).render('app/500.njk');
};

/**
 * @param {Object} params
 * @param {import('@pins/express/types/express.js').Request} params.request
 * @param {import('@pins/express/types/express.js').RenderedResponse<any, any, Number>} params.response
 */
export const deleteUncommittedDocumentFromSession = async ({ request, response }) => {
	const {
		params: { guid },
		session
	} = request;

	const index = session.fileUploadInfo?.files.findIndex(
		(
			/** @type {import('#appeals/appeal-documents/appeal-documents.types').FileUploadInfoItem} */ fileInfoItem
		) => fileInfoItem.GUID === guid
	);

	if (index >= 0) {
		session.fileUploadInfo?.files.splice(index, 1);
		response.status(200).send('OK');
		return;
	}

	response.status(500).send('ERROR');
};
