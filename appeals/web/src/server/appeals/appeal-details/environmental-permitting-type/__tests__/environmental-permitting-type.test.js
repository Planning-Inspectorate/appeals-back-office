// @ts-nocheck
import {
	createGenericAppealData,
	mockGenericAppealEndpoints
} from '#testing/app/fixtures/generic-appeal.js';
import { createTestEnvironment } from '#testing/index.js';
import { APPEAL_TYPE, ENVIRONMENTAL_PERMITTING_TYPES } from '@pins/appeals/constants/common.js';
import { parseHtml } from '@pins/platform/testing/html-parser.js';
import {
	APPEAL_CASE_SUB_TYPE,
	APPEAL_ENVIRONMENTAL_PERMIT_SUBTYPES
} from '@planning-inspectorate/data-model';
import nock from 'nock';
import supertest from 'supertest';

const { app, installMockApi, teardown } = createTestEnvironment();
const request = supertest(app);

const appealId = 999;
const baseUrl = `/appeals-service/appeal-details/${appealId}/environmental-permitting-type/change`;

const environmentalPermittingAppealData = createGenericAppealData({
	appealId,
	appealType: APPEAL_TYPE.ENVIRONMENTAL,
	caseSubType: APPEAL_CASE_SUB_TYPE.ENVIRONMENTAL_PERMITTING,
	environmentalPermitSubtypes: APPEAL_ENVIRONMENTAL_PERMIT_SUBTYPES.CLOSURE_NOTICE
});

describe('environmental permitting type change page', () => {
	beforeEach(() => {
		installMockApi();
		mockGenericAppealEndpoints(environmentalPermittingAppealData, {
			...environmentalPermittingAppealData,
			environmentalPermitSubtypes: APPEAL_ENVIRONMENTAL_PERMIT_SUBTYPES.DEEMED_REFUSAL
		});
	});

	afterEach(teardown);

	describe('GET /environmental-permitting-type/change', () => {
		it('should render the page with all 11 options and pre-select current environmentalPermitSubtypes', async () => {
			const response = await request.get(baseUrl);
			expect(response.statusCode).toBe(200);

			const html = parseHtml(response.text, { rootElement: 'body' });
			expect(html.querySelector('main h1')?.innerHTML.trim()).toBe(
				'What is the environmental permitting type?'
			);
			expect(html.querySelector('.govuk-back-link')?.getAttribute('href')).toBe(
				`/appeals-service/appeal-details/${appealId}`
			);

			const radios = html.querySelectorAll(
				'input[type="radio"][name="environmentalPermittingType"]'
			);
			expect(radios.length).toBe(Object.keys(ENVIRONMENTAL_PERMITTING_TYPES).length);

			const currentRadio = html.querySelector(
				`input[value="${APPEAL_ENVIRONMENTAL_PERMIT_SUBTYPES.CLOSURE_NOTICE}"]`
			);
			expect(currentRadio.hasAttribute('checked')).toBe(true);
		});
	});

	describe('POST /environmental-permitting-type/change', () => {
		it('should return 400 with error message when no option is selected', async () => {
			const response = await request.post(baseUrl).send({
				environmentalPermittingType: ''
			});

			expect(response.statusCode).toBe(400);
			const errorSummaryHtml = parseHtml(response.text, {
				rootElement: '.govuk-error-summary',
				skipPrettyPrint: true
			}).innerHTML;
			expect(errorSummaryHtml).toContain('Select an environmental permitting type');
		});

		it('should PATCH environmentalPermitSubtypes, redirect to Case details, and show success banner (Scenarios 10, 11)', async () => {
			const patchScope = nock('http://test/')
				.patch(`/appeals/${appealId}`, {
					environmentalPermitSubtypes: APPEAL_ENVIRONMENTAL_PERMIT_SUBTYPES.DEEMED_REFUSAL
				})
				.reply(200, {
					environmentalPermitSubtypes: APPEAL_ENVIRONMENTAL_PERMIT_SUBTYPES.DEEMED_REFUSAL
				});

			const postResponse = await request.post(baseUrl).send({
				environmentalPermittingType: APPEAL_ENVIRONMENTAL_PERMIT_SUBTYPES.DEEMED_REFUSAL
			});

			expect(postResponse.statusCode).toBe(302);
			expect(postResponse.headers.location).toBe(`/appeals-service/appeal-details/${appealId}`);
			expect(patchScope.isDone()).toBe(true);

			const detailsResponse = await request.get(`/appeals-service/appeal-details/${appealId}`);
			expect(detailsResponse.statusCode).toBe(200);

			const detailsHtml = parseHtml(detailsResponse.text);
			const banner = detailsHtml.querySelector('.govuk-notification-banner--success');
			expect(banner).not.toBeNull();
			expect(banner?.innerHTML).toContain('Environmental permitting type updated');
			expect(
				detailsHtml
					.querySelector('.appeal-environmental-permitting-type .govuk-summary-list__value')
					?.innerHTML.trim()
			).toBe('Deemed refusal');
		});
	});
});
