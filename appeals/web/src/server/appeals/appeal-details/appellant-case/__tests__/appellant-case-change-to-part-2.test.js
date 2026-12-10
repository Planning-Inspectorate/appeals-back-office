import { appealData } from '#testing/app/fixtures/referencedata.js';
import { createTestEnvironment } from '#testing/index.js';
import { jest } from '@jest/globals';
import { parseHtml } from '@pins/platform/testing/html-parser.js';
import nock from 'nock';
import supertest from 'supertest';

const { app, installMockApi, teardown } = createTestEnvironment();
const request = supertest(app);
const appealId = appealData.appealId;
const baseUrl = `/appeals-service/appeal-details/${appealId}/appellant-case/change-to-part-2`;
const checkYourAnswersPath = `${baseUrl}/check-your-answers`;

describe('appellant-case-change-to-part-2', () => {
	afterAll(() => {
		nock.cleanAll();
		nock.restore();
		jest.clearAllMocks();
	});

	beforeEach(installMockApi);
	afterEach(() => {
		nock.cleanAll();
		teardown();
	});

	describe('GET /appellant-case/change-to-part-2/check-your-answers', () => {
		it.each([
			{
				procedureType: 'writtenPart2',
				procedureName: 'written representations (part 2)',
				procedureLabel: 'Written representations (part 2)'
			},
			{ procedureType: 'hearing', procedureName: 'hearing', procedureLabel: 'Hearing' },
			{ procedureType: 'inquiry', procedureName: 'inquiry', procedureLabel: 'Inquiry' }
		])(
			'renders the selected $procedureName procedure, updated due date, and notification previews ',
			async ({ procedureType, procedureLabel }) => {
				nock('http://test/')
					.get(`/appeals/${appealId}?include=appealType,appellantCase`)
					.reply(200, appealData)
					.persist();

				const procedureResponse = await request
					.post(`${baseUrl}/change-selected-procedure-type`)
					.send({ appealProcedure: procedureType });

				expect(procedureResponse.statusCode).toBe(302);
				expect(procedureResponse.text).toContain('/incomplete/date');

				const dueDateResponse = await request.post(`${baseUrl}/incomplete/date`).send({
					'due-date-day': '15',
					'due-date-month': '12',
					'due-date-year': '2999'
				});

				expect(dueDateResponse.statusCode).toBe(302);
				expect(dueDateResponse.text).toContain('/check-your-answers');

				let previewRequestBody;
				nock('http://test/')
					.post(`/appeals/${appealId}/change-to-part-2/notify-preview`, (body) => {
						previewRequestBody = body;
						return body.appealProcedure === procedureType;
					})
					.reply(200, {
						appellant: '<p>Appellant email preview</p>',
						lpa: '<p>LPA email preview</p>'
					});

				const response = await request.get(checkYourAnswersPath);

				expect(response.statusCode).toBe(200);
				expect(previewRequestBody).toEqual({
					appealDueDate: '2999-12-15T00:00:00.000Z',
					appealProcedure: procedureType
				});

				const element = parseHtml(response.text);

				expect(element.innerHTML).toMatchSnapshot();
				expect(element.innerHTML).toContain(procedureLabel);
				expect(element.innerHTML).toContain('15 December 2999');
				expect(element.innerHTML).toContain('<p>Appellant email preview</p>');
				expect(element.innerHTML).toContain('<p>LPA email preview</p>');

				const checkYourAnswersHtml = parseHtml(response.text, {
					rootElement: 'body',
					skipPrettyPrint: true
				}).innerHTML;
				const checkYourAnswersBackUrl = `${baseUrl}/incomplete/date?backToProcedureSelection=true`;
				const changeDueDateUrl = `${baseUrl}/incomplete/date?backUrl=${checkYourAnswersPath}`;

				expect(checkYourAnswersHtml).toContain(`href="${checkYourAnswersBackUrl}"`);
				expect(checkYourAnswersHtml).toContain(
					`href="/appeals-service/appeal-details/${appealId}/appellant-case?backUrl=${checkYourAnswersPath}"`
				);
				expect(checkYourAnswersHtml).toContain(
					`href="${baseUrl}/change-selected-procedure-type?backUrl=${checkYourAnswersPath}"`
				);
				expect(checkYourAnswersHtml).toContain(`href="${changeDueDateUrl}"`);

				const dueDateResponseFromCheckYourAnswers = await request.get(checkYourAnswersBackUrl);
				expect(dueDateResponseFromCheckYourAnswers.statusCode).toBe(200);
				const dueDateHtml = parseHtml(dueDateResponseFromCheckYourAnswers.text, {
					rootElement: 'body',
					skipPrettyPrint: true
				}).innerHTML;
				expect(dueDateHtml).toContain(
					`href="${baseUrl}/change-selected-procedure-type" class="govuk-back-link">Back</a>`
				);

				const procedureSelectionResponse = await request.get(
					`${baseUrl}/change-selected-procedure-type`
				);
				const procedureSelectionHtml = parseHtml(procedureSelectionResponse.text, {
					rootElement: 'body',
					skipPrettyPrint: true
				}).innerHTML;
				expect(procedureSelectionHtml).toContain(
					`href="/appeals-service/appeal-details/${appealId}/appellant-case" class="govuk-back-link">Back</a>`
				);

				const procedureSelectionFromChangeLink = await request.get(
					`${baseUrl}/change-selected-procedure-type?backUrl=${checkYourAnswersPath}`
				);
				const procedureSelectionFromChangeLinkHtml = parseHtml(
					procedureSelectionFromChangeLink.text,
					{
						rootElement: 'body',
						skipPrettyPrint: true
					}
				).innerHTML;
				expect(procedureSelectionFromChangeLinkHtml).toContain(`href="${checkYourAnswersPath}"`);

				const changeDueDateResponse = await request.get(changeDueDateUrl);
				expect(changeDueDateResponse.statusCode).toBe(200);
				const changeDueDateHtml = parseHtml(changeDueDateResponse.text, {
					rootElement: 'body',
					skipPrettyPrint: true
				}).innerHTML;
				expect(changeDueDateHtml).toContain(
					`href="${checkYourAnswersPath}" class="govuk-back-link">Back</a>`
				);
			}
		);

		it('renders the 500 error page if required session data is missing', async () => {
			nock('http://test/')
				.get(`/appeals/${appealId}?include=appealType,appellantCase`)
				.reply(200, appealData);

			const response = await request.get(checkYourAnswersPath);

			expect(response.statusCode).toBe(500);
			expect(parseHtml(response.text).innerHTML).toContain(
				'Sorry, there is a problem with the service</h1>'
			);
		});
	});
});
