// @ts-nocheck
import {
	createGenericAppealData,
	mockGenericAppealEndpoints
} from '#testing/app/fixtures/generic-appeal.js';
import { createTestEnvironment } from '#testing/index.js';
import { parseHtml } from '@pins/platform/testing/html-parser.js';
import nock from 'nock';
import supertest from 'supertest';

const { app, installMockApi, teardown } = createTestEnvironment();
const request = supertest(app);

const appealId = 999;
const baseUrl = `/appeals-service/appeal-details/${appealId}/appeal-submitted-date/change`;
const genericAppealData = createGenericAppealData({ appealId });

describe('appeal submitted date change page', () => {
	beforeEach(() => {
		installMockApi();
		mockGenericAppealEndpoints(genericAppealData, {
			...genericAppealData,
			createdAt: '2025-05-09T23:00:00.000Z'
		});
	});

	afterEach(teardown);

	describe('GET /appeal-submitted-date/change', () => {
		it('should render the page pre-populated with current createdAt date', async () => {
			const response = await request.get(baseUrl);
			expect(response.statusCode).toBe(200);

			const html = parseHtml(response.text, { rootElement: 'body' });
			expect(html.querySelector('main h1')?.innerHTML.trim()).toBe(
				'What date was the appeal submitted?'
			);
			expect(html.querySelector('.govuk-back-link')?.getAttribute('href')).toBe(
				`/appeals-service/appeal-details/${appealId}`
			);
			expect(
				html.querySelector('input[name="appeal-submitted-date-day"]')?.getAttribute('value')
			).toBe('19');
			expect(
				html.querySelector('input[name="appeal-submitted-date-month"]')?.getAttribute('value')
			).toBe('9');
			expect(
				html.querySelector('input[name="appeal-submitted-date-year"]')?.getAttribute('value')
			).toBe('2026');
		});

		it('should render empty date inputs when createdAt is null', async () => {
			nock.cleanAll();
			installMockApi();
			mockGenericAppealEndpoints(createGenericAppealData({ appealId, createdAt: null }));

			const response = await request.get(baseUrl);
			expect(response.statusCode).toBe(200);

			const html = parseHtml(response.text, { rootElement: 'body' });
			expect(
				html.querySelector('input[name="appeal-submitted-date-day"]')?.getAttribute('value')
			).toBe('');
			expect(
				html.querySelector('input[name="appeal-submitted-date-month"]')?.getAttribute('value')
			).toBe('');
			expect(
				html.querySelector('input[name="appeal-submitted-date-year"]')?.getAttribute('value')
			).toBe('');
		});
	});

	describe('POST /appeal-submitted-date/change', () => {
		it('should return 400 with error message when date is empty', async () => {
			const response = await request.post(baseUrl).send({
				'appeal-submitted-date-day': '',
				'appeal-submitted-date-month': '',
				'appeal-submitted-date-year': ''
			});

			expect(response.statusCode).toBe(400);
			const errorSummaryHtml = parseHtml(response.text, {
				rootElement: '.govuk-error-summary',
				skipPrettyPrint: true
			}).innerHTML;
			expect(errorSummaryHtml).toContain('Enter the appeal submitted date');
		});

		it('should return 400 with error message when date is invalid', async () => {
			const response = await request.post(baseUrl).send({
				'appeal-submitted-date-day': '31',
				'appeal-submitted-date-month': '2',
				'appeal-submitted-date-year': '2025'
			});

			expect(response.statusCode).toBe(400);
			const errorSummaryHtml = parseHtml(response.text, {
				rootElement: '.govuk-error-summary',
				skipPrettyPrint: true
			}).innerHTML;
			expect(errorSummaryHtml).toContain('The appeal submitted date must be a real date');
		});

		it('should return 400 with error message when date is in the future', async () => {
			const response = await request.post(baseUrl).send({
				'appeal-submitted-date-day': '1',
				'appeal-submitted-date-month': '1',
				'appeal-submitted-date-year': '2099'
			});

			expect(response.statusCode).toBe(400);
			const errorSummaryHtml = parseHtml(response.text, {
				rootElement: '.govuk-error-summary',
				skipPrettyPrint: true
			}).innerHTML;
			expect(errorSummaryHtml).toContain('The appeal submitted date must be a real date');
		});

		it('should PATCH createdAt, redirect to Case details, and show success banner', async () => {
			const patchScope = nock('http://test/')
				.patch(`/appeals/${appealId}`, {
					createdAt: '2025-05-09T23:00:00.000Z'
				})
				.reply(200, { createdAt: '2025-05-09T23:00:00.000Z' });

			const postResponse = await request.post(baseUrl).send({
				'appeal-submitted-date-day': '10',
				'appeal-submitted-date-month': '5',
				'appeal-submitted-date-year': '2025'
			});

			expect(postResponse.statusCode).toBe(302);
			expect(postResponse.headers.location).toBe(`/appeals-service/appeal-details/${appealId}`);
			expect(patchScope.isDone()).toBe(true);

			const detailsResponse = await request.get(`/appeals-service/appeal-details/${appealId}`);
			expect(detailsResponse.statusCode).toBe(200);

			const detailsHtml = parseHtml(detailsResponse.text);
			const banner = detailsHtml.querySelector('.govuk-notification-banner--success');
			expect(banner).not.toBeNull();
			expect(banner?.innerHTML).toContain('Appeal submitted date updated');
			expect(
				detailsHtml
					.querySelector('.appeal-submitted-date .govuk-summary-list__value')
					?.innerHTML.trim()
			).toBe('10 May 2025');
		});

		it('should render 500 page when API PATCH fails', async () => {
			nock('http://test/').patch(`/appeals/${appealId}`).reply(500);

			const response = await request.post(baseUrl).send({
				'appeal-submitted-date-day': '10',
				'appeal-submitted-date-month': '5',
				'appeal-submitted-date-year': '2025'
			});

			expect(response.statusCode).toBe(500);
		});
	});
});
