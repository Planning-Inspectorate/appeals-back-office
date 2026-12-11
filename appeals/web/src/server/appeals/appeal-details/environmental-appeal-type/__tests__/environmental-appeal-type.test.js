// @ts-nocheck
import {
	createGenericAppealData,
	mockGenericAppealEndpoints
} from '#testing/app/fixtures/generic-appeal.js';
import { createTestEnvironment } from '#testing/index.js';
import { APPEAL_TYPE, ENVIRONMENTAL_APPEAL_TYPES } from '@pins/appeals/constants/common.js';
import { parseHtml } from '@pins/platform/testing/html-parser.js';
import { APPEAL_CASE_SUB_TYPE } from '@planning-inspectorate/data-model';
import nock from 'nock';
import supertest from 'supertest';

const { app, installMockApi, teardown } = createTestEnvironment();
const request = supertest(app);

const appealId = 999;
const baseUrl = `/appeals-service/appeal-details/${appealId}/environmental-appeal-type/change`;

const environmentalAppealData = createGenericAppealData({
	appealId,
	appealType: APPEAL_TYPE.ENVIRONMENTAL,
	caseSubType: APPEAL_CASE_SUB_TYPE.CONTAMINATED_LAND
});

describe('environmental appeal type change page', () => {
	beforeEach(() => {
		installMockApi();
		mockGenericAppealEndpoints(environmentalAppealData, {
			...environmentalAppealData,
			caseSubType: APPEAL_CASE_SUB_TYPE.MARINE_LICENSING
		});
	});

	afterEach(teardown);

	describe('GET /environmental-appeal-type/change', () => {
		it('should render the page with all 10 options and pre-select current caseSubType', async () => {
			const response = await request.get(baseUrl);
			expect(response.statusCode).toBe(200);

			const html = parseHtml(response.text, { rootElement: 'body' });
			expect(html.querySelector('main h1')?.innerHTML.trim()).toBe(
				'What is the environmental appeal type?'
			);
			expect(html.querySelector('.govuk-back-link')?.getAttribute('href')).toBe(
				`/appeals-service/appeal-details/${appealId}`
			);

			const radios = html.querySelectorAll('input[type="radio"][name="environmentalAppealType"]');
			expect(radios.length).toBe(Object.keys(ENVIRONMENTAL_APPEAL_TYPES).length);

			const currentRadio = html.querySelector(
				`input[value="${APPEAL_CASE_SUB_TYPE.CONTAMINATED_LAND}"]`
			);
			expect(currentRadio.hasAttribute('checked')).toBe(true);
		});
	});

	describe('POST /environmental-appeal-type/change', () => {
		it('should return 400 with error message when no option is selected', async () => {
			const response = await request.post(baseUrl).send({
				environmentalAppealType: ''
			});

			expect(response.statusCode).toBe(400);
			const errorSummaryHtml = parseHtml(response.text, {
				rootElement: '.govuk-error-summary',
				skipPrettyPrint: true
			}).innerHTML;
			expect(errorSummaryHtml).toContain('Select an environmental appeal type');
		});

		it('should PATCH caseSubType, redirect to Case details, and show success banner (Scenarios 10, 11)', async () => {
			const patchScope = nock('http://test/')
				.patch(`/appeals/${appealId}`, {
					caseSubType: APPEAL_CASE_SUB_TYPE.MARINE_LICENSING
				})
				.reply(200, { caseSubType: APPEAL_CASE_SUB_TYPE.MARINE_LICENSING });

			const postResponse = await request.post(baseUrl).send({
				environmentalAppealType: APPEAL_CASE_SUB_TYPE.MARINE_LICENSING
			});

			expect(postResponse.statusCode).toBe(302);
			expect(postResponse.headers.location).toBe(`/appeals-service/appeal-details/${appealId}`);
			expect(patchScope.isDone()).toBe(true);

			const detailsResponse = await request.get(`/appeals-service/appeal-details/${appealId}`);
			expect(detailsResponse.statusCode).toBe(200);

			const detailsHtml = parseHtml(detailsResponse.text);
			const banner = detailsHtml.querySelector('.govuk-notification-banner--success');
			expect(banner).not.toBeNull();
			expect(banner?.innerHTML).toContain('Environmental appeal type updated');
			expect(
				detailsHtml
					.querySelector('.appeal-environmental-appeal-type .govuk-summary-list__value')
					?.innerHTML.trim()
			).toBe('Marine licensing');
		});
	});
});
