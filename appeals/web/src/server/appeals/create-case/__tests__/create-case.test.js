// @ts-nocheck
import { createTestEnvironment } from '#testing/index.js';
import {
	ENVIRONMENTAL_APPEAL_TYPES,
	ENVIRONMENTAL_PERMITTING_TYPES,
	GENERIC_APPEAL_TYPES
} from '@pins/appeals/constants/common.js';
import { parseHtml } from '@pins/platform/testing/html-parser.js';
import {
	APPEAL_CASE_SUB_TYPE,
	APPEAL_CASE_TYPE,
	APPEAL_ENVIRONMENTAL_PERMIT_SUBTYPES
} from '@planning-inspectorate/data-model';
import supertest from 'supertest';

const { app, installMockApi, teardown } = createTestEnvironment();
const request = supertest(app);
const baseUrl = '/appeals-service/create-a-case';

describe('create a case', () => {
	beforeEach(installMockApi);
	afterEach(teardown);

	describe('GET /', () => {
		it('should redirect to /select-case-type and clear session', async () => {
			const response = await request.get(baseUrl);

			expect(response.statusCode).toBe(302);
			expect(response.headers.location).toBe(`${baseUrl}/select-case-type`);
		});
	});

	describe('GET /select-case-type', () => {
		let pageHtml;

		beforeAll(async () => {
			const response = await request.get(`${baseUrl}/select-case-type`);
			pageHtml = parseHtml(response.text, { rootElement: 'body' });
		});

		it('should render the correct heading and caption', () => {
			expect(pageHtml.querySelector('main h1')?.innerHTML.trim()).toBe('Choose the case type');
			expect(pageHtml.querySelector('main .govuk-caption-l')?.innerHTML.trim()).toBe(
				'Create a case'
			);
		});

		it('should render 8 radio options for case types with correct labels and values', () => {
			const radioInputs = pageHtml.querySelectorAll('input[type="radio"][name="caseType"]');
			expect(radioInputs.length).toBe(8);

			Object.entries(GENERIC_APPEAL_TYPES).forEach(([caseTypeKey, labelText]) => {
				const radioInput = pageHtml.querySelector(`input[type="radio"][value="${caseTypeKey}"]`);
				expect(radioInput).not.toBeNull();

				const label = pageHtml.querySelector(`label[for="${radioInput.getAttribute('id')}"]`);
				expect(label?.innerHTML.replace(/\s+/g, ' ').trim()).toBe(labelText);
			});
		});

		it('should render the Continue button', () => {
			const submitButton = pageHtml.querySelector('button[type="submit"]');
			expect(submitButton?.innerHTML.trim()).toBe('Continue');
		});

		it('should have a default back link to /appeals-service/all-cases', () => {
			expect(pageHtml.querySelector('.govuk-back-link').getAttribute('href')).toBe(
				'/appeals-service/all-cases'
			);
		});

		it('should use returnUrl as back link when provided', async () => {
			const response = await request.get(`${baseUrl}/select-case-type?returnUrl=/custom-back`);
			const html = parseHtml(response.text, { rootElement: 'body' });

			expect(html.querySelector('.govuk-back-link').getAttribute('href')).toBe('/custom-back');
		});

		it('should highlight Create a case navigation tab in header', async () => {
			const response = await request.get(`${baseUrl}/select-case-type`);
			const html = parseHtml(response.text, { rootElement: 'header' });

			const activeNavLink = html.querySelector(
				'.govuk-header__navigation-item--active a.govuk-header__link'
			);
			expect(activeNavLink?.getAttribute('href')).toBe('/appeals-service/create-a-case');
			expect(activeNavLink?.innerHTML.trim()).toBe('Create a case');
		});

		it('should render any saved session response', async () => {
			await request.post(`${baseUrl}/select-case-type`).send({
				caseType: APPEAL_CASE_TYPE.HH
			});

			const response = await request.get(`${baseUrl}/select-case-type`);
			pageHtml = parseHtml(response.text);

			const highHedgesRadio = pageHtml.querySelector(`input[value="${APPEAL_CASE_TYPE.HH}"]`);
			expect(highHedgesRadio.hasAttribute('checked')).toBe(true);
		});
	});

	describe('POST /select-case-type', () => {
		it('should redirect to next page (/submission-date) when valid case type is selected', async () => {
			const response = await request.post(`${baseUrl}/select-case-type`).send({
				caseType: APPEAL_CASE_TYPE.TPO
			});

			expect(response.statusCode).toBe(302);
			expect(response.headers.location).toBe(`${baseUrl}/submission-date`);
		});

		it('should return 400 with error message when no case type is selected', async () => {
			const response = await request.post(`${baseUrl}/select-case-type`).send({
				caseType: ''
			});

			expect(response.statusCode).toBe(400);

			const errorSummaryHtml = parseHtml(response.text, {
				rootElement: '.govuk-error-summary',
				skipPrettyPrint: true
			}).innerHTML;

			expect(errorSummaryHtml).toContain('There is a problem</h2>');
			expect(errorSummaryHtml).toContain('Select a case type');

			const fieldErrorMessage = parseHtml(response.text, {
				rootElement: '.govuk-error-message',
				skipPrettyPrint: true
			}).innerHTML;
			expect(fieldErrorMessage).toContain('Select a case type');
		});

		it('should return 400 with error message when an invalid case type is posted', async () => {
			const response = await request.post(`${baseUrl}/select-case-type`).send({
				caseType: 'Invalid appeal type'
			});

			expect(response.statusCode).toBe(400);

			const errorSummaryHtml = parseHtml(response.text, {
				rootElement: '.govuk-error-summary',
				skipPrettyPrint: true
			}).innerHTML;

			expect(errorSummaryHtml).toContain('There is a problem</h2>');
			expect(errorSummaryHtml).toContain('Select a case type');
		});
	});

	describe('GET /submission-date', () => {
		let pageHtml;

		beforeAll(async () => {
			const response = await request.get(`${baseUrl}/submission-date`);
			pageHtml = parseHtml(response.text, { rootElement: 'body' });
		});

		it('should render the correct heading, caption, and title', () => {
			expect(pageHtml.querySelector('main h1')?.innerHTML.trim()).toBe(
				'What date was the appeal submitted?'
			);
			expect(pageHtml.querySelector('main .govuk-caption-l')?.innerHTML.trim()).toBe(
				'Create a case'
			);
		});

		it('should render hint text displaying a date no more than 3 days in the past', () => {
			const hint = pageHtml.querySelector('#submission-date-hint');
			expect(hint).not.toBeNull();

			const hintText = hint?.textContent?.trim() || '';
			expect(hintText).toMatch(/For example, \d{1,2} \d{1,2} \d{4}/);

			const match = hintText.match(/For example, (\d{1,2}) (\d{1,2}) (\d{4})/);
			expect(match).not.toBeNull();

			const [_, day, month, year] = match;
			// Compare calendar dates in UTC to avoid DST-boundary off-by-one errors
			const exampleDateUtc = Date.UTC(Number(year), Number(month) - 1, Number(day));
			const now = new Date();
			const nowDateUtc = Date.UTC(now.getFullYear(), now.getMonth(), now.getDate());

			const diffDays = Math.round((nowDateUtc - exampleDateUtc) / (1000 * 60 * 60 * 24));

			expect(diffDays).toBeLessThanOrEqual(3);
			expect(diffDays).toBeGreaterThanOrEqual(0);
		});

		it('should render date inputs for day, month, and year', () => {
			expect(pageHtml.querySelector('input[name="submission-date-day"]')).not.toBeNull();
			expect(pageHtml.querySelector('input[name="submission-date-month"]')).not.toBeNull();
			expect(pageHtml.querySelector('input[name="submission-date-year"]')).not.toBeNull();
		});

		it('should render the Continue button', () => {
			const submitButton = pageHtml.querySelector('button[type="submit"]');
			expect(submitButton?.innerHTML.trim()).toBe('Continue');
		});

		it('should display a Back link navigating to Choose case type page (/select-case-type)', () => {
			const backLink = pageHtml.querySelector('.govuk-back-link');
			expect(backLink).not.toBeNull();
			expect(backLink.getAttribute('href')).toBe(`${baseUrl}/select-case-type`);
		});

		it('should highlight Create a case navigation tab in header', async () => {
			const response = await request.get(`${baseUrl}/submission-date`);
			const html = parseHtml(response.text, { rootElement: 'header' });

			const activeNavLink = html.querySelector(
				'.govuk-header__navigation-item--active a.govuk-header__link'
			);
			expect(activeNavLink?.getAttribute('href')).toBe('/appeals-service/create-a-case');
			expect(activeNavLink?.innerHTML.trim()).toBe('Create a case');
		});

		it('should persist and render previously entered date from session', async () => {
			await request.post(`${baseUrl}/submission-date`).send({
				'submission-date-day': '15',
				'submission-date-month': '6',
				'submission-date-year': '2023'
			});

			const response = await request.get(`${baseUrl}/submission-date`);
			const html = parseHtml(response.text);

			const dayInput = html.querySelector('input[name="submission-date-day"]');
			const monthInput = html.querySelector('input[name="submission-date-month"]');
			const yearInput = html.querySelector('input[name="submission-date-year"]');

			expect(dayInput.getAttribute('value')).toBe('15');
			expect(monthInput.getAttribute('value')).toBe('6');
			expect(yearInput.getAttribute('value')).toBe('2023');
		});
	});

	describe('POST /submission-date', () => {
		it('should redirect to check details page (/check-details) when a valid date is entered', async () => {
			const response = await request.post(`${baseUrl}/submission-date`).send({
				'submission-date-day': '10',
				'submission-date-month': '10',
				'submission-date-year': '2023'
			});

			expect(response.statusCode).toBe(302);
			expect(response.headers.location).toBe(`${baseUrl}/check-details`);
		});

		it('should return 400 with "Enter the appeal submitted date" when no date is entered', async () => {
			const response = await request.post(`${baseUrl}/submission-date`).send({
				'submission-date-day': '',
				'submission-date-month': '',
				'submission-date-year': ''
			});

			expect(response.statusCode).toBe(400);

			const errorSummaryHtml = parseHtml(response.text, {
				rootElement: '.govuk-error-summary',
				skipPrettyPrint: true
			}).innerHTML;

			expect(errorSummaryHtml).toContain('There is a problem</h2>');
			expect(errorSummaryHtml).toContain('Enter the appeal submitted date');

			const fieldErrorMessage = parseHtml(response.text, {
				rootElement: '.govuk-error-message',
				skipPrettyPrint: true
			}).innerHTML;
			expect(fieldErrorMessage).toContain('Enter the appeal submitted date');
		});

		it('should return 400 with "The appeal submitted date must be a real date" when an invalid date is entered', async () => {
			const invalidDateCases = [
				{
					'submission-date-day': '32',
					'submission-date-month': '1',
					'submission-date-year': '2023'
				},
				{
					'submission-date-day': '29',
					'submission-date-month': '2',
					'submission-date-year': '2023'
				},
				{
					'submission-date-day': 'invalid',
					'submission-date-month': '1',
					'submission-date-year': '2023'
				},
				{
					'submission-date-day': '1',
					'submission-date-month': '13',
					'submission-date-year': '2023'
				},
				{
					'submission-date-day': '1',
					'submission-date-month': '',
					'submission-date-year': '2023'
				}
			];

			for (const invalidData of invalidDateCases) {
				const response = await request.post(`${baseUrl}/submission-date`).send(invalidData);

				expect(response.statusCode).toBe(400);

				const errorSummaryHtml = parseHtml(response.text, {
					rootElement: '.govuk-error-summary',
					skipPrettyPrint: true
				}).innerHTML;

				expect(errorSummaryHtml).toContain('There is a problem</h2>');
				expect(errorSummaryHtml).toContain('The appeal submitted date must be a real date');

				const fieldErrorMessage = parseHtml(response.text, {
					rootElement: '.govuk-error-message',
					skipPrettyPrint: true
				}).innerHTML;
				expect(fieldErrorMessage).toContain('The appeal submitted date must be a real date');
			}
		});
	});

	describe('GET /check-details', () => {
		beforeEach(async () => {
			await request.post(`${baseUrl}/select-case-type`).send({
				caseType: APPEAL_CASE_TYPE.TPO
			});
			await request.post(`${baseUrl}/submission-date`).send({
				'submission-date-day': '19',
				'submission-date-month': '9',
				'submission-date-year': '2026'
			});
		});

		it('should redirect to /select-case-type if session data is missing', async () => {
			await request.get(baseUrl);

			const response = await request.get(`${baseUrl}/check-details`);
			expect(response.statusCode).toBe(302);
			expect(response.headers.location).toBe(`${baseUrl}/select-case-type`);
		});

		it('should render the correct heading, caption, and title', async () => {
			const response = await request.get(`${baseUrl}/check-details`);
			expect(response.statusCode).toBe(200);

			const pageHtml = parseHtml(response.text, { rootElement: 'body' });
			expect(pageHtml.querySelector('main h1')?.innerHTML.trim()).toBe(
				'Check details and create a new case'
			);
			expect(pageHtml.querySelector('main .govuk-caption-l')?.innerHTML.trim()).toBe(
				'Create a case'
			);
		});

		it('should render the summary list with selected case type and formatted date submitted', async () => {
			const response = await request.get(`${baseUrl}/check-details`);
			const pageHtml = parseHtml(response.text, { rootElement: 'body' });

			const summaryRows = pageHtml.querySelectorAll('.govuk-summary-list__row');
			expect(summaryRows.length).toBe(2);

			const caseTypeKey = summaryRows[0]
				.querySelector('.govuk-summary-list__key')
				?.innerHTML.trim();
			const caseTypeValue = summaryRows[0]
				.querySelector('.govuk-summary-list__value')
				?.innerHTML.trim();
			expect(caseTypeKey).toBe('Case type');
			expect(caseTypeValue).toBe(GENERIC_APPEAL_TYPES[APPEAL_CASE_TYPE.TPO]);

			const dateKey = summaryRows[1].querySelector('.govuk-summary-list__key')?.innerHTML.trim();
			const dateValue = summaryRows[1]
				.querySelector('.govuk-summary-list__value')
				?.innerHTML.trim();
			expect(dateKey).toBe('Date submitted');
			expect(dateValue).toBe('19 September 2026');
		});

		it('should render change links pointing to the edit pages with editEntrypoint query', async () => {
			const response = await request.get(`${baseUrl}/check-details`);
			const pageHtml = parseHtml(response.text, { rootElement: 'body' });

			const summaryRows = pageHtml.querySelectorAll('.govuk-summary-list__row');
			const caseTypeAction = summaryRows[0].querySelector('.govuk-summary-list__actions a');
			const dateAction = summaryRows[1].querySelector('.govuk-summary-list__actions a');

			expect(caseTypeAction?.getAttribute('href')).toBe(
				`${baseUrl}/select-case-type?editEntrypoint=${encodeURIComponent(
					`${baseUrl}/select-case-type`
				)}`
			);
			expect(caseTypeAction?.textContent?.replace(/\s+/g, ' ').trim()).toBe('Change case type');

			expect(dateAction?.getAttribute('href')).toBe(
				`${baseUrl}/submission-date?editEntrypoint=${encodeURIComponent(
					`${baseUrl}/submission-date`
				)}`
			);
			expect(dateAction?.textContent?.replace(/\s+/g, ' ').trim()).toBe('Change date submitted');
		});

		it('should render a Back link navigating to the submission date page', async () => {
			const response = await request.get(`${baseUrl}/check-details`);
			const pageHtml = parseHtml(response.text, { rootElement: 'body' });

			expect(pageHtml.querySelector('.govuk-back-link').getAttribute('href')).toBe(
				`${baseUrl}/submission-date`
			);
		});

		it('should render the Create case submit button', async () => {
			const response = await request.get(`${baseUrl}/check-details`);
			const pageHtml = parseHtml(response.text, { rootElement: 'body' });

			const submitButton = pageHtml.querySelector('button[type="submit"]');
			expect(submitButton?.innerHTML.trim()).toBe('Create case');
		});

		it('should highlight Create a case navigation tab in header', async () => {
			const response = await request.get(`${baseUrl}/check-details`);
			const html = parseHtml(response.text, { rootElement: 'header' });

			const activeNavLink = html.querySelector(
				'.govuk-header__navigation-item--active a.govuk-header__link'
			);
			expect(activeNavLink?.getAttribute('href')).toBe('/appeals-service/create-a-case');
			expect(activeNavLink?.innerHTML.trim()).toBe('Create a case');
		});
	});

	describe('editing answers via change links', () => {
		beforeEach(async () => {
			await request.post(`${baseUrl}/select-case-type`).send({
				caseType: APPEAL_CASE_TYPE.TPO
			});
			await request.post(`${baseUrl}/submission-date`).send({
				'submission-date-day': '19',
				'submission-date-month': '9',
				'submission-date-year': '2026'
			});
		});

		it('should allow changing the case type and return back to /check-details', async () => {
			const editUrl = `${baseUrl}/select-case-type?editEntrypoint=${encodeURIComponent(
				`${baseUrl}/select-case-type`
			)}`;

			const editPageRes = await request.get(editUrl);
			const editPageHtml = parseHtml(editPageRes.text, { rootElement: 'body' });

			expect(editPageHtml.querySelector('.govuk-back-link').getAttribute('href')).toBe(
				`${baseUrl}/check-details`
			);
			const tpoRadio = editPageHtml.querySelector(`input[value="${APPEAL_CASE_TYPE.TPO}"]`);
			expect(tpoRadio.hasAttribute('checked')).toBe(true);

			const postEditRes = await request.post(editUrl).send({
				caseType: APPEAL_CASE_TYPE.HH
			});
			expect(postEditRes.statusCode).toBe(302);
			expect(postEditRes.headers.location).toBe(`${baseUrl}/check-details`);

			const checkDetailsRes = await request.get(`${baseUrl}/check-details`);
			const checkDetailsHtml = parseHtml(checkDetailsRes.text, { rootElement: 'body' });
			const rows = checkDetailsHtml.querySelectorAll('.govuk-summary-list__row');
			expect(rows[0].querySelector('.govuk-summary-list__value')?.innerHTML.trim()).toBe(
				GENERIC_APPEAL_TYPES[APPEAL_CASE_TYPE.HH]
			);
		});

		it('should allow changing the submission date and return back to /check-details', async () => {
			const editUrl = `${baseUrl}/submission-date?editEntrypoint=${encodeURIComponent(
				`${baseUrl}/submission-date`
			)}`;

			const editPageRes = await request.get(editUrl);
			const editPageHtml = parseHtml(editPageRes.text, { rootElement: 'body' });

			expect(editPageHtml.querySelector('.govuk-back-link').getAttribute('href')).toBe(
				`${baseUrl}/check-details`
			);
			expect(
				editPageHtml.querySelector('input[name="submission-date-day"]').getAttribute('value')
			).toBe('19');

			const postEditRes = await request.post(editUrl).send({
				'submission-date-day': '20',
				'submission-date-month': '9',
				'submission-date-year': '2026'
			});
			expect(postEditRes.statusCode).toBe(302);
			expect(postEditRes.headers.location).toBe(`${baseUrl}/check-details`);

			const checkDetailsRes = await request.get(`${baseUrl}/check-details`);
			const checkDetailsHtml = parseHtml(checkDetailsRes.text, { rootElement: 'body' });
			const rows = checkDetailsHtml.querySelectorAll('.govuk-summary-list__row');
			expect(rows[1].querySelector('.govuk-summary-list__value')?.innerHTML.trim()).toBe(
				'20 September 2026'
			);
		});
	});

	describe('POST /check-details', () => {
		beforeEach(async () => {
			await request.post(`${baseUrl}/select-case-type`).send({
				caseType: APPEAL_CASE_TYPE.TPO
			});
			await request.post(`${baseUrl}/submission-date`).send({
				'submission-date-day': '19',
				'submission-date-month': '9',
				'submission-date-year': '2026'
			});
		});

		it('should create the case via API, clear the session, set the success notification banner, and redirect to the case details page', async () => {
			const response = await request.post(`${baseUrl}/check-details`);

			expect(response.statusCode).toBe(302);
			expect(response.headers.location).toBe('/appeals-service/appeal-details/1');

			// Check session was cleared
			const checkDetailsResponse = await request.get(`${baseUrl}/check-details`);
			expect(checkDetailsResponse.statusCode).toBe(302);
			expect(checkDetailsResponse.headers.location).toBe(`${baseUrl}/select-case-type`);
		});
	});

	describe('Environmental appeal type flow', () => {
		it('should redirect to /environmental-appeal-type when Environmental appeal is selected (Scenario 1)', async () => {
			const response = await request.post(`${baseUrl}/select-case-type`).send({
				caseType: APPEAL_CASE_TYPE.ENV
			});

			expect(response.statusCode).toBe(302);
			expect(response.headers.location).toBe(`${baseUrl}/environmental-appeal-type`);
		});

		it('should render heading, caption, 10 radio options, Continue button, and Back link (Scenarios 2, 3, 5)', async () => {
			await request.post(`${baseUrl}/select-case-type`).send({
				caseType: APPEAL_CASE_TYPE.ENV
			});

			const response = await request.get(`${baseUrl}/environmental-appeal-type`);
			expect(response.statusCode).toBe(200);

			const pageHtml = parseHtml(response.text, { rootElement: 'body' });
			expect(pageHtml.querySelector('main h1')?.innerHTML.trim()).toBe(
				'What is the environmental appeal type?'
			);
			expect(pageHtml.querySelector('main .govuk-caption-l')?.innerHTML.trim()).toBe(
				'Create a case'
			);
			expect(pageHtml.querySelector('.govuk-back-link')?.getAttribute('href')).toBe(
				`${baseUrl}/select-case-type`
			);
			expect(pageHtml.querySelector('button[type="submit"]')?.innerHTML.trim()).toBe('Continue');

			const radioInputs = pageHtml.querySelectorAll(
				'input[type="radio"][name="environmentalAppealType"]'
			);
			expect(radioInputs.length).toBe(10);

			Object.entries(ENVIRONMENTAL_APPEAL_TYPES).forEach(([key, labelText]) => {
				const radioInput = pageHtml.querySelector(`input[type="radio"][value="${key}"]`);
				expect(radioInput).not.toBeNull();
				const label = pageHtml.querySelector(`label[for="${radioInput.getAttribute('id')}"]`);
				expect(label?.innerHTML.replace(/\s+/g, ' ').trim()).toBe(labelText);
			});
		});

		it('should return 400 with "Select an environmental appeal type" when no option is selected (Scenario 4)', async () => {
			await request.post(`${baseUrl}/select-case-type`).send({
				caseType: APPEAL_CASE_TYPE.ENV
			});

			const response = await request.post(`${baseUrl}/environmental-appeal-type`).send({
				environmentalAppealType: ''
			});

			expect(response.statusCode).toBe(400);

			const errorSummaryHtml = parseHtml(response.text, {
				rootElement: '.govuk-error-summary',
				skipPrettyPrint: true
			}).innerHTML;
			expect(errorSummaryHtml).toContain('Select an environmental appeal type');

			const fieldErrorMessage = parseHtml(response.text, {
				rootElement: '.govuk-error-message',
				skipPrettyPrint: true
			}).innerHTML;
			expect(fieldErrorMessage).toContain('Select an environmental appeal type');
		});

		it('should navigate to /submission-date, persist selection on back navigation, and display row on /check-details (Scenarios 6, 7, 8)', async () => {
			await request.post(`${baseUrl}/select-case-type`).send({
				caseType: APPEAL_CASE_TYPE.ENV
			});

			const postEnvRes = await request.post(`${baseUrl}/environmental-appeal-type`).send({
				environmentalAppealType: APPEAL_CASE_SUB_TYPE.CONTAMINATED_LAND
			});
			expect(postEnvRes.statusCode).toBe(302);
			expect(postEnvRes.headers.location).toBe(`${baseUrl}/submission-date`);

			const submissionDateRes = await request.get(`${baseUrl}/submission-date`);
			const submissionDateHtml = parseHtml(submissionDateRes.text, { rootElement: 'body' });
			expect(submissionDateHtml.querySelector('.govuk-back-link')?.getAttribute('href')).toBe(
				`${baseUrl}/environmental-appeal-type`
			);

			const backToEnvRes = await request.get(`${baseUrl}/environmental-appeal-type`);
			const backToEnvHtml = parseHtml(backToEnvRes.text, { rootElement: 'body' });
			const selectedRadio = backToEnvHtml.querySelector(
				`input[value="${APPEAL_CASE_SUB_TYPE.CONTAMINATED_LAND}"]`
			);
			expect(selectedRadio.hasAttribute('checked')).toBe(true);

			await request.post(`${baseUrl}/submission-date`).send({
				'submission-date-day': '19',
				'submission-date-month': '9',
				'submission-date-year': '2026'
			});

			const checkDetailsRes = await request.get(`${baseUrl}/check-details`);
			expect(checkDetailsRes.statusCode).toBe(200);

			const checkDetailsHtml = parseHtml(checkDetailsRes.text, { rootElement: 'body' });
			const rows = checkDetailsHtml.querySelectorAll('.govuk-summary-list__row');
			expect(rows.length).toBe(3);

			expect(rows[0].querySelector('.govuk-summary-list__key')?.innerHTML.trim()).toBe('Case type');
			expect(rows[0].querySelector('.govuk-summary-list__value')?.innerHTML.trim()).toBe(
				GENERIC_APPEAL_TYPES[APPEAL_CASE_TYPE.ENV]
			);

			expect(rows[1].querySelector('.govuk-summary-list__key')?.innerHTML.trim()).toBe(
				'Environmental appeal type'
			);
			expect(rows[1].querySelector('.govuk-summary-list__value')?.innerHTML.trim()).toBe(
				ENVIRONMENTAL_APPEAL_TYPES[APPEAL_CASE_SUB_TYPE.CONTAMINATED_LAND]
			);
			const envAction = rows[1].querySelector('.govuk-summary-list__actions a');
			expect(envAction?.getAttribute('href')).toBe(
				`${baseUrl}/environmental-appeal-type?editEntrypoint=${encodeURIComponent(
					`${baseUrl}/environmental-appeal-type`
				)}`
			);
		});

		it('should allow changing environmental appeal type from /check-details and clear it when switching away from ENV', async () => {
			await request.post(`${baseUrl}/select-case-type`).send({
				caseType: APPEAL_CASE_TYPE.ENV
			});
			await request.post(`${baseUrl}/environmental-appeal-type`).send({
				environmentalAppealType: APPEAL_CASE_SUB_TYPE.CONTAMINATED_LAND
			});
			await request.post(`${baseUrl}/submission-date`).send({
				'submission-date-day': '19',
				'submission-date-month': '9',
				'submission-date-year': '2026'
			});

			const editEnvUrl = `${baseUrl}/environmental-appeal-type?editEntrypoint=${encodeURIComponent(
				`${baseUrl}/environmental-appeal-type`
			)}`;
			const postEditEnvRes = await request.post(editEnvUrl).send({
				environmentalAppealType: APPEAL_CASE_SUB_TYPE.MARINE_LICENSING
			});
			expect(postEditEnvRes.statusCode).toBe(302);
			expect(postEditEnvRes.headers.location).toBe(`${baseUrl}/check-details`);

			const updatedCheckRes = await request.get(`${baseUrl}/check-details`);
			const updatedCheckHtml = parseHtml(updatedCheckRes.text, { rootElement: 'body' });
			const updatedRows = updatedCheckHtml.querySelectorAll('.govuk-summary-list__row');
			expect(updatedRows[1].querySelector('.govuk-summary-list__value')?.innerHTML.trim()).toBe(
				ENVIRONMENTAL_APPEAL_TYPES[APPEAL_CASE_SUB_TYPE.MARINE_LICENSING]
			);

			const editCaseTypeUrl = `${baseUrl}/select-case-type?editEntrypoint=${encodeURIComponent(
				`${baseUrl}/select-case-type`
			)}`;
			const switchAwayRes = await request.post(editCaseTypeUrl).send({
				caseType: APPEAL_CASE_TYPE.TPO
			});
			expect(switchAwayRes.statusCode).toBe(302);
			expect(switchAwayRes.headers.location).toBe(`${baseUrl}/check-details`);

			const tpoCheckRes = await request.get(`${baseUrl}/check-details`);
			const tpoCheckHtml = parseHtml(tpoCheckRes.text, { rootElement: 'body' });
			const tpoRows = tpoCheckHtml.querySelectorAll('.govuk-summary-list__row');
			expect(tpoRows.length).toBe(2);
			expect(tpoCheckRes.text).not.toContain('Environmental appeal type');
		});
	});

	describe('Environmental permitting type flow', () => {
		it('should redirect to /environmental-permitting-type when Environmental permitting is selected (Scenario 1)', async () => {
			await request.post(`${baseUrl}/select-case-type`).send({
				caseType: APPEAL_CASE_TYPE.ENV
			});

			const response = await request.post(`${baseUrl}/environmental-appeal-type`).send({
				environmentalAppealType: APPEAL_CASE_SUB_TYPE.ENVIRONMENTAL_PERMITTING
			});

			expect(response.statusCode).toBe(302);
			expect(response.headers.location).toBe(`${baseUrl}/environmental-permitting-type`);
		});

		it('should render heading, caption, 11 radio options, Continue button, and Back link (Scenarios 2, 3, 5)', async () => {
			await request.post(`${baseUrl}/select-case-type`).send({
				caseType: APPEAL_CASE_TYPE.ENV
			});
			await request.post(`${baseUrl}/environmental-appeal-type`).send({
				environmentalAppealType: APPEAL_CASE_SUB_TYPE.ENVIRONMENTAL_PERMITTING
			});

			const response = await request.get(`${baseUrl}/environmental-permitting-type`);
			expect(response.statusCode).toBe(200);

			const pageHtml = parseHtml(response.text, { rootElement: 'body' });
			expect(pageHtml.querySelector('main h1')?.innerHTML.trim()).toBe(
				'What is the environmental permitting type?'
			);
			expect(pageHtml.querySelector('main .govuk-caption-l')?.innerHTML.trim()).toBe(
				'Create a case'
			);
			expect(pageHtml.querySelector('.govuk-back-link')?.getAttribute('href')).toBe(
				`${baseUrl}/environmental-appeal-type`
			);
			expect(pageHtml.querySelector('button[type="submit"]')?.innerHTML.trim()).toBe('Continue');

			const radioInputs = pageHtml.querySelectorAll(
				'input[type="radio"][name="environmentalPermittingType"]'
			);
			expect(radioInputs.length).toBe(11);

			Object.entries(ENVIRONMENTAL_PERMITTING_TYPES).forEach(([key, labelText]) => {
				const radioInput = pageHtml.querySelector(`input[type="radio"][value="${key}"]`);
				expect(radioInput).not.toBeNull();
				const label = pageHtml.querySelector(`label[for="${radioInput.getAttribute('id')}"]`);
				expect(label?.innerHTML.replace(/\s+/g, ' ').trim()).toBe(labelText);
			});
		});

		it('should return 400 with "Select an environmental permitting type" when no option is selected (Scenario 4)', async () => {
			await request.post(`${baseUrl}/select-case-type`).send({
				caseType: APPEAL_CASE_TYPE.ENV
			});
			await request.post(`${baseUrl}/environmental-appeal-type`).send({
				environmentalAppealType: APPEAL_CASE_SUB_TYPE.ENVIRONMENTAL_PERMITTING
			});

			const response = await request.post(`${baseUrl}/environmental-permitting-type`).send({
				environmentalPermittingType: ''
			});

			expect(response.statusCode).toBe(400);

			const errorSummaryHtml = parseHtml(response.text, {
				rootElement: '.govuk-error-summary',
				skipPrettyPrint: true
			}).innerHTML;
			expect(errorSummaryHtml).toContain('Select an environmental permitting type');

			const fieldErrorMessage = parseHtml(response.text, {
				rootElement: '.govuk-error-message',
				skipPrettyPrint: true
			}).innerHTML;
			expect(fieldErrorMessage).toContain('Select an environmental permitting type');
		});

		it('should navigate to /submission-date, persist selection on back navigation, and display row on /check-details (Scenarios 6, 7, 8)', async () => {
			await request.post(`${baseUrl}/select-case-type`).send({
				caseType: APPEAL_CASE_TYPE.ENV
			});
			await request.post(`${baseUrl}/environmental-appeal-type`).send({
				environmentalAppealType: APPEAL_CASE_SUB_TYPE.ENVIRONMENTAL_PERMITTING
			});

			const postPermitRes = await request.post(`${baseUrl}/environmental-permitting-type`).send({
				environmentalPermittingType: APPEAL_ENVIRONMENTAL_PERMIT_SUBTYPES.CLOSURE_NOTICE
			});
			expect(postPermitRes.statusCode).toBe(302);
			expect(postPermitRes.headers.location).toBe(`${baseUrl}/submission-date`);

			const submissionDateRes = await request.get(`${baseUrl}/submission-date`);
			const submissionDateHtml = parseHtml(submissionDateRes.text, { rootElement: 'body' });
			expect(submissionDateHtml.querySelector('.govuk-back-link')?.getAttribute('href')).toBe(
				`${baseUrl}/environmental-permitting-type`
			);

			const backToPermitRes = await request.get(`${baseUrl}/environmental-permitting-type`);
			const backToPermitHtml = parseHtml(backToPermitRes.text, { rootElement: 'body' });
			const selectedRadio = backToPermitHtml.querySelector(
				`input[value="${APPEAL_ENVIRONMENTAL_PERMIT_SUBTYPES.CLOSURE_NOTICE}"]`
			);
			expect(selectedRadio.hasAttribute('checked')).toBe(true);

			await request.post(`${baseUrl}/submission-date`).send({
				'submission-date-day': '19',
				'submission-date-month': '9',
				'submission-date-year': '2026'
			});

			const checkDetailsRes = await request.get(`${baseUrl}/check-details`);
			expect(checkDetailsRes.statusCode).toBe(200);

			const checkDetailsHtml = parseHtml(checkDetailsRes.text, { rootElement: 'body' });
			const rows = checkDetailsHtml.querySelectorAll('.govuk-summary-list__row');
			expect(rows.length).toBe(4);

			expect(rows[1].querySelector('.govuk-summary-list__key')?.innerHTML.trim()).toBe(
				'Environmental appeal type'
			);
			expect(rows[2].querySelector('.govuk-summary-list__key')?.innerHTML.trim()).toBe(
				'Environmental permitting type'
			);
			expect(rows[2].querySelector('.govuk-summary-list__value')?.innerHTML.trim()).toBe(
				ENVIRONMENTAL_PERMITTING_TYPES[APPEAL_ENVIRONMENTAL_PERMIT_SUBTYPES.CLOSURE_NOTICE]
			);
			const permitAction = rows[2].querySelector('.govuk-summary-list__actions a');
			expect(permitAction?.getAttribute('href')).toBe(
				`${baseUrl}/environmental-permitting-type?editEntrypoint=${encodeURIComponent(
					`${baseUrl}/environmental-permitting-type`
				)}`
			);
		});

		it('should allow changing environmental permitting type from /check-details and clear it when switching away from environmental_permitting', async () => {
			await request.post(`${baseUrl}/select-case-type`).send({
				caseType: APPEAL_CASE_TYPE.ENV
			});
			await request.post(`${baseUrl}/environmental-appeal-type`).send({
				environmentalAppealType: APPEAL_CASE_SUB_TYPE.ENVIRONMENTAL_PERMITTING
			});
			await request.post(`${baseUrl}/environmental-permitting-type`).send({
				environmentalPermittingType: APPEAL_ENVIRONMENTAL_PERMIT_SUBTYPES.CLOSURE_NOTICE
			});
			await request.post(`${baseUrl}/submission-date`).send({
				'submission-date-day': '19',
				'submission-date-month': '9',
				'submission-date-year': '2026'
			});

			const editPermitUrl = `${baseUrl}/environmental-permitting-type?editEntrypoint=${encodeURIComponent(
				`${baseUrl}/environmental-permitting-type`
			)}`;
			const postEditPermitRes = await request.post(editPermitUrl).send({
				environmentalPermittingType: APPEAL_ENVIRONMENTAL_PERMIT_SUBTYPES.DEEMED_REFUSAL
			});
			expect(postEditPermitRes.statusCode).toBe(302);
			expect(postEditPermitRes.headers.location).toBe(`${baseUrl}/check-details`);

			const updatedCheckRes = await request.get(`${baseUrl}/check-details`);
			const updatedCheckHtml = parseHtml(updatedCheckRes.text, { rootElement: 'body' });
			const updatedRows = updatedCheckHtml.querySelectorAll('.govuk-summary-list__row');
			expect(updatedRows[2].querySelector('.govuk-summary-list__value')?.innerHTML.trim()).toBe(
				ENVIRONMENTAL_PERMITTING_TYPES[APPEAL_ENVIRONMENTAL_PERMIT_SUBTYPES.DEEMED_REFUSAL]
			);

			const editEnvUrl = `${baseUrl}/environmental-appeal-type?editEntrypoint=${encodeURIComponent(
				`${baseUrl}/environmental-appeal-type`
			)}`;
			const switchAwayRes = await request.post(editEnvUrl).send({
				environmentalAppealType: APPEAL_CASE_SUB_TYPE.CONTAMINATED_LAND
			});
			expect(switchAwayRes.statusCode).toBe(302);
			expect(switchAwayRes.headers.location).toBe(`${baseUrl}/check-details`);

			const nonPermitCheckRes = await request.get(`${baseUrl}/check-details`);
			const nonPermitCheckHtml = parseHtml(nonPermitCheckRes.text, { rootElement: 'body' });
			const nonPermitRows = nonPermitCheckHtml.querySelectorAll('.govuk-summary-list__row');
			expect(nonPermitRows.length).toBe(3);
			expect(nonPermitCheckRes.text).not.toContain('Environmental permitting type');
		});
	});
});
