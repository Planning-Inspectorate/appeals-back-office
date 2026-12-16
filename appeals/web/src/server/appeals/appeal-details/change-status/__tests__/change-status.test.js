// @ts-nocheck
import { jest } from '@jest/globals';
import {
	APPEAL_CASE_PROCEDURE,
	APPEAL_CASE_STATUS,
	APPEAL_CASE_TYPE
} from '@planning-inspectorate/data-model';

const mockUpdateAppealStatus = jest.fn();
jest.unstable_mockModule('../change-status.service.js', () => ({
	updateAppealStatus: mockUpdateAppealStatus
}));

const { changeStatusPage, checkChangeStatusPage, MANUAL_CASE_STATUS_STAGES } =
	await import('../change-status.mapper.js');
const { getChangeStatus, postChangeStatus, getCheckChangeStatus, postCheckChangeStatus } =
	await import('../change-status.controller.js');

describe('change-status', () => {
	const mockGenericAppeal = {
		appealId: 10,
		appealReference: 'APP/2026/10001',
		appealType: APPEAL_CASE_TYPE.TPO,
		appealStatus: APPEAL_CASE_STATUS.LPA_QUESTIONNAIRE,
		procedureType: APPEAL_CASE_PROCEDURE.WRITTEN,
		startedAt: '2026-10-01T00:00:00.000Z'
	};

	beforeEach(() => {
		jest.clearAllMocks();
	});

	describe('changeStatusPage mapper', () => {
		test('generates all 11 radio items for written procedure with none pre-selected when selectedStatus is undefined', () => {
			const page = changeStatusPage(mockGenericAppeal, '/back-url', undefined, undefined);

			expect(page.title).toBe('Choose the case status');
			expect(page.backLinkUrl).toBe('/back-url');

			const radiosComponent = page.pageComponents[0];
			expect(radiosComponent.type).toBe('radios');
			expect(radiosComponent.parameters.fieldset.legend.text).toBe('Choose the case status');
			expect(radiosComponent.parameters.items).toHaveLength(11);

			const radioValues = radiosComponent.parameters.items.map((i) => i.value);
			expect(radioValues).toEqual(MANUAL_CASE_STATUS_STAGES);
			expect(radioValues).toContain(APPEAL_CASE_STATUS.ASSIGN_CASE_OFFICER);
			expect(radioValues).toContain(APPEAL_CASE_STATUS.VALIDATION);
			expect(radioValues).toContain(APPEAL_CASE_STATUS.READY_TO_START);
			expect(radioValues).toContain(APPEAL_CASE_STATUS.LPA_QUESTIONNAIRE);
			expect(radioValues).toContain(APPEAL_CASE_STATUS.STATEMENTS);
			expect(radioValues).toContain(APPEAL_CASE_STATUS.FINAL_COMMENTS);
			expect(radioValues).toContain(APPEAL_CASE_STATUS.EVIDENCE);
			expect(radioValues).toContain(APPEAL_CASE_STATUS.EVENT);
			expect(radioValues).toContain(APPEAL_CASE_STATUS.AWAITING_EVENT);
			expect(radioValues).toContain(APPEAL_CASE_STATUS.ISSUE_DETERMINATION);
			expect(radioValues).toContain(APPEAL_CASE_STATUS.COMPLETE);

			// None pre-selected when selectedStatus is undefined (enables Scenario 6)
			expect(radiosComponent.parameters.items.every((i) => i.checked === false)).toBe(true);

			const eventItem = radiosComponent.parameters.items.find(
				(i) => i.value === APPEAL_CASE_STATUS.EVENT
			);
			expect(eventItem.text).toBe('Site visit ready to set up');

			const awaitingEventItem = radiosComponent.parameters.items.find(
				(i) => i.value === APPEAL_CASE_STATUS.AWAITING_EVENT
			);
			expect(awaitingEventItem.text).toBe('Awaiting site visit');
		});

		test('generates hearing-specific labels when procedure is hearing', () => {
			const hearingAppeal = {
				...mockGenericAppeal,
				procedureType: APPEAL_CASE_PROCEDURE.HEARING
			};

			const page = changeStatusPage(hearingAppeal, '/back-url', undefined, undefined);
			const radiosComponent = page.pageComponents[0];
			expect(radiosComponent.parameters.items).toHaveLength(11);

			const eventItem = radiosComponent.parameters.items.find(
				(i) => i.value === APPEAL_CASE_STATUS.EVENT
			);
			expect(eventItem.text).toBe('Hearing ready to set up');

			const awaitingEventItem = radiosComponent.parameters.items.find(
				(i) => i.value === APPEAL_CASE_STATUS.AWAITING_EVENT
			);
			expect(awaitingEventItem.text).toBe('Awaiting hearing');
		});

		test('generates inquiry-specific labels when procedure is inquiry', () => {
			const inquiryAppeal = {
				...mockGenericAppeal,
				procedureType: APPEAL_CASE_PROCEDURE.INQUIRY
			};

			const page = changeStatusPage(inquiryAppeal, '/back-url', undefined, undefined);
			const radiosComponent = page.pageComponents[0];
			expect(radiosComponent.parameters.items).toHaveLength(11);

			const eventItem = radiosComponent.parameters.items.find(
				(i) => i.value === APPEAL_CASE_STATUS.EVENT
			);
			expect(eventItem.text).toBe('Inquiry ready to set up');

			const awaitingEventItem = radiosComponent.parameters.items.find(
				(i) => i.value === APPEAL_CASE_STATUS.AWAITING_EVENT
			);
			expect(awaitingEventItem.text).toBe('Awaiting inquiry');
		});

		test('selects status passed via selectedStatus (session persistence)', () => {
			const page = changeStatusPage(
				mockGenericAppeal,
				'/back-url',
				APPEAL_CASE_STATUS.STATEMENTS,
				undefined
			);
			const radiosComponent = page.pageComponents[0];
			const statementsItem = radiosComponent.parameters.items.find(
				(i) => i.value === APPEAL_CASE_STATUS.STATEMENTS
			);
			expect(statementsItem.checked).toBe(true);
		});
	});

	describe('checkChangeStatusPage mapper', () => {
		test('generates CYA page with single Case status row, Change link, and Change case status button', () => {
			const page = checkChangeStatusPage(
				mockGenericAppeal,
				APPEAL_CASE_STATUS.STATEMENTS,
				'/appeals-service/appeal-details/10/change-status'
			);

			expect(page.title).toBe('Check details and change case status');
			expect(page.heading).toBe('Check details and change case status');
			expect(page.backLinkUrl).toBe('/appeals-service/appeal-details/10/change-status');
			expect(page.submitButtonProperties).toEqual({
				text: 'Change case status',
				type: 'submit',
				preventDoubleClick: true
			});

			const summaryList = page.pageComponents[0];
			expect(summaryList.type).toBe('summary-list');
			expect(summaryList.parameters.rows).toHaveLength(1);
			expect(summaryList.parameters.rows[0]).toEqual({
				key: { text: 'Case status' },
				value: { text: 'Statements' },
				actions: {
					items: [
						{
							text: 'Change',
							href: '/appeals-service/appeal-details/10/change-status',
							visuallyHiddenText: 'case status'
						}
					]
				}
			});
		});
	});

	describe('changeStatus controller', () => {
		test('getChangeStatus returns 404 for non-generic appeal', async () => {
			const req = {
				currentAppeal: { ...mockGenericAppeal, appealType: 'Householder' },
				session: {}
			};
			const res = {
				status: jest.fn().mockReturnThis(),
				render: jest.fn()
			};

			await getChangeStatus(req, res);

			expect(res.status).toHaveBeenCalledWith(404);
			expect(res.render).toHaveBeenCalledWith('app/404.njk');
		});

		test('getChangeStatus returns 404 for unstarted generic appeal', async () => {
			const req = {
				currentAppeal: { ...mockGenericAppeal, startedAt: null },
				session: {}
			};
			const res = {
				status: jest.fn().mockReturnThis(),
				render: jest.fn()
			};

			await getChangeStatus(req, res);

			expect(res.status).toHaveBeenCalledWith(404);
			expect(res.render).toHaveBeenCalledWith('app/404.njk');
		});

		test('getChangeStatus renders Choose the case status page and restores session selection', async () => {
			const req = {
				currentAppeal: mockGenericAppeal,
				session: {
					changeCaseStatus: {
						appealId: 10,
						status: APPEAL_CASE_STATUS.FINAL_COMMENTS
					}
				},
				errors: undefined
			};
			const res = {
				render: jest.fn()
			};

			await getChangeStatus(req, res);

			expect(res.render).toHaveBeenCalledWith(
				'patterns/change-page.pattern.njk',
				expect.objectContaining({
					pageContent: expect.objectContaining({
						title: 'Choose the case status'
					})
				})
			);
			const renderedPage = res.render.mock.calls[0][1].pageContent;
			const finalCommentsItem = renderedPage.pageComponents[0].parameters.items.find(
				(i) => i.value === APPEAL_CASE_STATUS.FINAL_COMMENTS
			);
			expect(finalCommentsItem.checked).toBe(true);
		});

		test('postChangeStatus stores selection in session and redirects to check page', async () => {
			const session = {};
			const req = {
				currentAppeal: mockGenericAppeal,
				body: { status: APPEAL_CASE_STATUS.STATEMENTS },
				errors: undefined,
				session
			};
			const res = {
				redirect: jest.fn()
			};

			await postChangeStatus(req, res);

			expect(mockUpdateAppealStatus).not.toHaveBeenCalled();
			expect(session.changeCaseStatus).toEqual({
				appealId: 10,
				status: APPEAL_CASE_STATUS.STATEMENTS
			});
			expect(res.redirect).toHaveBeenCalledWith(
				'/appeals-service/appeal-details/10/change-status/check'
			);
		});

		test('postChangeStatus re-renders page with no selection checked when validation errors present', async () => {
			const req = {
				currentAppeal: mockGenericAppeal,
				body: {},
				errors: { status: { msg: 'Select a case status' } },
				session: {}
			};
			const res = {
				render: jest.fn()
			};

			await postChangeStatus(req, res);

			expect(mockUpdateAppealStatus).not.toHaveBeenCalled();
			expect(res.render).toHaveBeenCalledWith(
				'patterns/change-page.pattern.njk',
				expect.objectContaining({
					errors: req.errors
				})
			);
			const renderedPage = res.render.mock.calls[0][1].pageContent;
			expect(
				renderedPage.pageComponents[0].parameters.items.every((i) => i.checked === false)
			).toBe(true);
		});

		test('getCheckChangeStatus redirects back to change-status if session selection is missing', async () => {
			const req = {
				currentAppeal: mockGenericAppeal,
				session: {}
			};
			const res = {
				redirect: jest.fn()
			};

			await getCheckChangeStatus(req, res);

			expect(res.redirect).toHaveBeenCalledWith('/appeals-service/appeal-details/10/change-status');
		});

		test('getCheckChangeStatus renders check-and-confirm page when selection is in session', async () => {
			const req = {
				currentAppeal: mockGenericAppeal,
				session: {
					changeCaseStatus: {
						appealId: 10,
						status: APPEAL_CASE_STATUS.STATEMENTS
					}
				}
			};
			const res = {
				status: jest.fn().mockReturnThis(),
				render: jest.fn()
			};

			await getCheckChangeStatus(req, res);

			expect(res.status).toHaveBeenCalledWith(200);
			expect(res.render).toHaveBeenCalledWith(
				'patterns/check-and-confirm-page.pattern.njk',
				expect.objectContaining({
					pageContent: expect.objectContaining({
						title: 'Check details and change case status'
					})
				})
			);
		});

		test('postCheckChangeStatus updates status, clears session, sets banner, and redirects to appeal details', async () => {
			mockUpdateAppealStatus.mockResolvedValue({ success: true });

			const session = {
				changeCaseStatus: {
					appealId: 10,
					status: APPEAL_CASE_STATUS.STATEMENTS
				}
			};
			const req = {
				currentAppeal: mockGenericAppeal,
				apiClient: {},
				session
			};
			const res = {
				redirect: jest.fn()
			};

			await postCheckChangeStatus(req, res);

			expect(mockUpdateAppealStatus).toHaveBeenCalledWith(
				req.apiClient,
				10,
				APPEAL_CASE_STATUS.STATEMENTS
			);
			expect(session.changeCaseStatus).toBeUndefined();
			expect(session.notificationBanners).toBeDefined();
			expect(res.redirect).toHaveBeenCalledWith('/appeals-service/appeal-details/10');
		});
	});
});
