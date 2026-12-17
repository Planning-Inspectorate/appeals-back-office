import featureFlags from '#common/feature-flags.js';
import { getEnabledHearingAppealTypes } from '#common/hearing-appeal-types.js';
import { getEnabledInquiryAppealTypes } from '#common/inquiry-appeal-types.js';
import { dateISOStringToDisplayDate } from '#lib/dates.js';
import { appealData } from '#testing/appeals/appeals.js';
import { createTestEnvironment } from '#testing/index.js';
import { jest } from '@jest/globals';
import { APPEAL_TYPE } from '@pins/appeals/constants/common.js';
import { parseHtml } from '@pins/platform/testing/html-parser.js';
import {
	APPEAL_CASE_PROCEDURE,
	APPEAL_TYPE_OF_PLANNING_APPLICATION
} from '@planning-inspectorate/data-model';
import nock from 'nock';
import supertest from 'supertest';

const { app, teardown } = createTestEnvironment();
const request = supertest(app);
const baseUrl = '/appeals-service/appeal-details';
const appealDataWithoutStartDate = {
	...appealData,
	startedAt: null
};

describe('start-case', () => {
	afterEach(() => {
		teardown();
		jest.restoreAllMocks();
	});

	beforeEach(() => {
		jest.spyOn(featureFlags, 'isFeatureActive').mockImplementation((flag) => {
			if (flag === 'featureFlagExpeditedAppealsLpaq') {
				return false;
			}
			return true;
		});
	});

	describe('GET /start-case/add', () => {
		it('should render the start case page with the expected content if the appeal type is Householder', async () => {
			nock('http://test/')
				.get('/appeals/1?include=all')
				.reply(200, {
					...appealDataWithoutStartDate,
					appealType: 'Householder'
				});

			const response = await request.get(`${baseUrl}/1/start-case/add`);

			expect(response.statusCode).toBe(200);

			const element = parseHtml(response.text);

			expect(element.innerHTML).toContain('Start case</h1>');

			const unprettifiedElement = parseHtml(response.text, { skipPrettyPrint: true });

			expect(unprettifiedElement.innerHTML).toContain(
				`Warning</span> Confirming will activate the timetable on ${dateISOStringToDisplayDate(
					new Date().toISOString()
				)}. Start letters will be sent to the relevant parties.`
			);
			expect(unprettifiedElement.innerHTML).toContain('Confirm</button>');
		});

		it('should redirect to the select procedure page if the appeal type is S78', async () => {
			nock('http://test/')
				.get('/appeals/1?include=all')
				.reply(200, {
					...appealDataWithoutStartDate,
					appealType: 'Planning appeal'
				});

			const response = await request.get(`${baseUrl}/1/start-case/add`);

			expect(response.statusCode).toBe(302);
			expect(response.text).toBe(
				'Found. Redirecting to /appeals-service/appeal-details/1/start-case/select-procedure'
			);
		});

		it('should redirect to the select procedure page if the appeal type is S78, passing the backLink query parameter if provided', async () => {
			nock('http://test/')
				.get('/appeals/1?include=all')
				.reply(200, {
					...appealDataWithoutStartDate,
					appealType: 'Planning appeal'
				});

			const response = await request.get(`${baseUrl}/1/start-case/add?backUrl=/test/back/url`);

			expect(response.statusCode).toBe(302);
			expect(response.text).toBe(
				'Found. Redirecting to /appeals-service/appeal-details/1/start-case/select-procedure?backUrl=/test/back/url'
			);
		});

		it('should redirect to the select procedure page if the appeal type is S78 and the select procedure type page was previously submitted with an option selected', async () => {
			nock('http://test/')
				.get('/appeals/1?include=all')
				.reply(200, {
					...appealDataWithoutStartDate,
					appealType: 'Planning appeal'
				});

			const postSelectProcedureResponse = await request
				.post('/appeals-service/appeal-details/1/start-case/select-procedure')
				.send({
					appealProcedure: 'written'
				});

			expect(postSelectProcedureResponse.statusCode).toBe(302);
			expect(postSelectProcedureResponse.text).toBe(
				'Found. Redirecting to /appeals-service/appeal-details/1/start-case/select-procedure/check-and-confirm'
			);

			nock('http://test/')
				.get('/appeals/1?include=all')
				.reply(200, {
					...appealDataWithoutStartDate,
					appealType: 'Planning appeal'
				});

			const response = await request.get(`${baseUrl}/1/start-case/add?backUrl=/test/back/url`);

			expect(response.statusCode).toBe(302);
			expect(response.text).toBe(
				'Found. Redirecting to /appeals-service/appeal-details/1/start-case/select-procedure?backUrl=/test/back/url'
			);
		});
	});

	describe('GET /start-case/add - redirect logic based on enabled hearing/inquiry types', () => {
		beforeEach(() => {
			jest.clearAllMocks();
		});

		describe('should redirect to select procedure page', () => {
			it.each([
				[
					'when appeal type is enabled for hearings only',
					APPEAL_TYPE.LAWFUL_DEVELOPMENT_CERTIFICATE,
					[APPEAL_TYPE.LAWFUL_DEVELOPMENT_CERTIFICATE],
					[]
				],
				[
					'when appeal type is enabled for inquiries only',
					APPEAL_TYPE.ENFORCEMENT_LISTED_BUILDING,
					[],
					[APPEAL_TYPE.ENFORCEMENT_LISTED_BUILDING]
				],
				[
					'when appeal type is enabled for both hearings and inquiries',
					APPEAL_TYPE.PLANNED_LISTED_BUILDING,
					[APPEAL_TYPE.PLANNED_LISTED_BUILDING],
					[APPEAL_TYPE.PLANNED_LISTED_BUILDING]
				],
				[
					'when appeal type is in a mix of enabled types (hearing)',
					APPEAL_TYPE.LAWFUL_DEVELOPMENT_CERTIFICATE,
					[
						APPEAL_TYPE.S78,
						APPEAL_TYPE.LAWFUL_DEVELOPMENT_CERTIFICATE,
						APPEAL_TYPE.ENFORCEMENT_NOTICE
					],
					[APPEAL_TYPE.S78, APPEAL_TYPE.ENFORCEMENT_NOTICE]
				],
				[
					'when appeal type is in a mix of enabled types (inquiry)',
					APPEAL_TYPE.ENFORCEMENT_NOTICE,
					[APPEAL_TYPE.S78, APPEAL_TYPE.LAWFUL_DEVELOPMENT_CERTIFICATE],
					[APPEAL_TYPE.S78, APPEAL_TYPE.ENFORCEMENT_NOTICE, APPEAL_TYPE.PLANNED_LISTED_BUILDING]
				],
				['for S78 appeals regardless of enabled types (empty arrays)', APPEAL_TYPE.S78, [], []],
				[
					'for enforcement appeals regardless of enabled types (empty arrays)',
					APPEAL_TYPE.ENFORCEMENT_NOTICE,
					[],
					[]
				],
				[
					'for enforcement listed building appeals regardless of enabled types (empty arrays)',
					APPEAL_TYPE.ENFORCEMENT_LISTED_BUILDING,
					[],
					[]
				],
				[
					'for generic appeals regardless of enabled types (empty arrays)',
					APPEAL_TYPE.TREE_PRESERVATION_ORDER,
					[],
					[]
				]
			])('%s', async (_, appealType, hearingTypes, inquiryTypes) => {
				// @ts-ignore
				getEnabledHearingAppealTypes.mockReturnValue(hearingTypes);
				// @ts-ignore
				getEnabledInquiryAppealTypes.mockReturnValue(inquiryTypes);

				nock('http://test/')
					.get('/appeals/1?include=all')
					.reply(200, {
						...appealDataWithoutStartDate,
						appealType
					});

				const response = await request.get(`${baseUrl}/1/start-case/add`);

				expect(response.statusCode).toBe(302);
				expect(response.text).toBe(
					'Found. Redirecting to /appeals-service/appeal-details/1/start-case/select-procedure'
				);
			});
		});

		describe('should render start date page', () => {
			afterAll(() => {
				jest.clearAllMocks();
			});

			it.each([
				[
					'when appeal type is not enabled for hearings or inquiries',
					APPEAL_TYPE.ADVERTISEMENT,
					[],
					[]
				],
				[
					'when appeal type is not in any enabled types',
					APPEAL_TYPE.ADVERTISEMENT,
					[APPEAL_TYPE.S78, APPEAL_TYPE.LAWFUL_DEVELOPMENT_CERTIFICATE],
					[APPEAL_TYPE.ENFORCEMENT_NOTICE, APPEAL_TYPE.PLANNED_LISTED_BUILDING]
				]
			])('%s', async (_, appealType, hearingTypes, inquiryTypes) => {
				// @ts-ignore
				getEnabledHearingAppealTypes.mockReturnValue(hearingTypes);
				// @ts-ignore
				getEnabledInquiryAppealTypes.mockReturnValue(inquiryTypes);

				nock('http://test/')
					.get('/appeals/1?include=all')
					.reply(200, {
						...appealDataWithoutStartDate,
						appealType
					});

				const response = await request.get(`${baseUrl}/1/start-case/add`);

				expect(response.statusCode).toBe(200);
				const element = parseHtml(response.text);
				expect(element.innerHTML).toContain('Start case</h1>');
			});
		});

		it('should redirect to select procedure and preserve backUrl query parameter when appeal type is enabled for hearings', async () => {
			// @ts-ignore
			getEnabledHearingAppealTypes.mockReturnValue([APPEAL_TYPE.LAWFUL_DEVELOPMENT_CERTIFICATE]);
			// @ts-ignore
			getEnabledInquiryAppealTypes.mockReturnValue([]);

			nock('http://test/')
				.get('/appeals/1?include=all')
				.reply(200, {
					...appealDataWithoutStartDate,
					appealType: APPEAL_TYPE.LAWFUL_DEVELOPMENT_CERTIFICATE
				});

			const response = await request.get(`${baseUrl}/1/start-case/add?backUrl=/test/back/url`);

			expect(response.statusCode).toBe(302);
			expect(response.text).toBe(
				'Found. Redirecting to /appeals-service/appeal-details/1/start-case/select-procedure?backUrl=/test/back/url'
			);
		});

		it('should redirect to select procedure and preserve backUrl query parameter when appeal type is enabled for inquiries', async () => {
			// @ts-ignore
			getEnabledHearingAppealTypes.mockReturnValue([]);
			// @ts-ignore
			getEnabledInquiryAppealTypes.mockReturnValue([APPEAL_TYPE.ENFORCEMENT_LISTED_BUILDING]);

			nock('http://test/')
				.get('/appeals/1?include=all')
				.reply(200, {
					...appealDataWithoutStartDate,
					appealType: APPEAL_TYPE.ENFORCEMENT_LISTED_BUILDING
				});

			const response = await request.get(`${baseUrl}/1/start-case/add?backUrl=/custom/back/path`);

			expect(response.statusCode).toBe(302);
			expect(response.text).toBe(
				'Found. Redirecting to /appeals-service/appeal-details/1/start-case/select-procedure?backUrl=/custom/back/path'
			);
		});
	});

	describe('POST /start-case/add', () => {
		it('should redirect to appeal details page', async () => {
			nock('http://test/').get('/appeals/1?include=all').reply(200, appealDataWithoutStartDate);
			nock('http://test/').post(`/appeals/1/appeal-timetables`).reply(200, {});

			const response = await request.post(`${baseUrl}/1/start-case/add`).send({});

			expect(response.statusCode).toBe(302);
			expect(response.text).toBe('Found. Redirecting to /appeals-service/appeal-details/1');
		});

		it.each([
			APPEAL_TYPE.HOUSEHOLDER,
			APPEAL_TYPE.CAS_PLANNING,
			APPEAL_TYPE.CAS_ADVERTISEMENT,
			APPEAL_TYPE.LAWFUL_DEVELOPMENT_CERTIFICATE,
			APPEAL_TYPE.ENFORCEMENT_NOTICE,
			APPEAL_TYPE.ENFORCEMENT_LISTED_BUILDING
		])('should omit procedureType when starting a %s appeal', async (appealType) => {
			/** @type {Record<string, any> | undefined} */
			let postedBody;
			nock('http://test/')
				.get('/appeals/1?include=all')
				.reply(200, {
					...appealDataWithoutStartDate,
					appealType,
					procedureType: 'Written'
				});
			nock('http://test/')
				.post(`/appeals/1/appeal-timetables`, (body) => {
					postedBody = body;
					return true;
				})
				.reply(200, {});

			const response = await request.post(`${baseUrl}/1/start-case/add`).send({});

			expect(response.statusCode).toBe(302);
			expect(postedBody).toBeDefined();
			expect(postedBody).not.toHaveProperty('procedureType');
		});

		it.each([APPEAL_TYPE.ADVERTISEMENT, APPEAL_TYPE.S78, APPEAL_TYPE.PLANNED_LISTED_BUILDING])(
			'should send writtenPart2 when starting a %s appeal',
			async (appealType) => {
				/** @type {Record<string, any> | undefined} */
				let postedBody;
				nock('http://test/')
					.get('/appeals/1?include=all')
					.reply(200, {
						...appealDataWithoutStartDate,
						appealType,
						procedureType: 'Written'
					});
				nock('http://test/')
					.post(`/appeals/1/appeal-timetables`, (body) => {
						postedBody = body;
						return true;
					})
					.reply(200, {});

				const response = await request.post(`${baseUrl}/1/start-case/add`).send({});

				expect(response.statusCode).toBe(302);
				expect(postedBody?.procedureType).toBe(APPEAL_CASE_PROCEDURE.WRITTEN_PART_2);
			}
		);
	});

	describe('GET /start-case/change', () => {
		it.each([
			['working day', '2024-06-03T22:59:00.000Z', '3 June 2024'],
			['weekend', '2024-06-01T22:59:00.000Z', '3 June 2024']
		])(
			'should render the change start date page with the expected content on a %s',
			async (_, dateString, expectedDisplayDate) => {
				jest
					.useFakeTimers({ doNotFake: ['nextTick', 'setImmediate'] })
					.setSystemTime(new Date(dateString));
				try {
					nock('http://test/').get('/appeals/1?include=all').reply(200, appealData);

					const response = await request.get(`${baseUrl}/1/start-case/change`);
					const element = parseHtml(response.text);

					expect(element.innerHTML).toContain('Change start date</h1>');

					const unprettifiedElement = parseHtml(response.text, { skipPrettyPrint: true });

					expect(unprettifiedElement.innerHTML).toContain(
						`Warning</span> Confirming will change the start day to ${expectedDisplayDate} and update the case timetable. New start letters will be sent to relevant parties.</strong>`
					);
					expect(unprettifiedElement.innerHTML).toContain('Confirm</button>');
				} finally {
					jest.useRealTimers();
				}
			}
		);
	});

	describe('POST /start-case/change', () => {
		it('should redirect to the appeal details page', async () => {
			nock('http://test/').get('/appeals/1?include=all').reply(200, appealData);
			nock('http://test/').post(`/appeals/1/appeal-timetables`).reply(200, {});

			const response = await request.post(`${baseUrl}/1/start-case/change`).send({});

			expect(response.statusCode).toBe(302);
			expect(response.text).toBe('Found. Redirecting to /appeals-service/appeal-details/1');
		});
	});

	describe('GET /start-case/select-procedure', () => {
		beforeEach(() => {
			// we only check for the S78 appeal type and expect hearing and inquiry to be enabled
			// @ts-ignore
			getEnabledHearingAppealTypes.mockReturnValue([APPEAL_TYPE.S78]);
			// @ts-ignore
			getEnabledInquiryAppealTypes.mockReturnValue([APPEAL_TYPE.S78]);

			nock('http://test/').get('/appeals/1/appellant-cases/0').reply(200, {
				applicationDate: '2026-04-01',
				applicationDecision: 'refused',
				typeOfPlanningApplication: APPEAL_TYPE_OF_PLANNING_APPLICATION.FULL_APPEAL
			});
		});

		afterEach(() => {
			jest.clearAllMocks();
		});

		it('should render the select procedure page with the expected content', async () => {
			jest.spyOn(featureFlags, 'isFeatureActive').mockImplementation((flag) => {
				if (flag === 'featureFlagExpeditedAppealsLpaq') {
					return true;
				}
				return true;
			});

			nock('http://test/').get('/appeals/1/appellant-cases/0').reply(200, {
				applicationDate: '2026-04-01',
				applicationDecision: 'refused',
				typeOfPlanningApplication: APPEAL_TYPE_OF_PLANNING_APPLICATION.FULL_APPEAL
			});

			nock('http://test/')
				.get('/appeals/1?include=all')
				.reply(200, {
					...appealDataWithoutStartDate,
					appealType: 'Planning appeal'
				});

			const response = await request.get(
				'/appeals-service/appeal-details/1/start-case/select-procedure'
			);

			expect(response.statusCode).toBe(200);

			const html = parseHtml(response.text).innerHTML;

			expect(html).toMatchSnapshot();

			const unprettifiedElement = parseHtml(response.text, {
				rootElement: 'body',
				skipPrettyPrint: true
			});

			expect(unprettifiedElement.innerHTML).toContain(
				'href="/appeals-service/appeal-details/1" class="govuk-back-link">Back</a>'
			);
			expect(unprettifiedElement.innerHTML).toContain(
				'<span class="govuk-caption-l">Appeal 351062 - start case</span>'
			);
			expect(unprettifiedElement.innerHTML).toContain('Appeal procedure</h1>');
			expect(unprettifiedElement.innerHTML).toContain(
				'name="appealProcedure" type="radio" value="writtenPart2">'
			);
			expect(unprettifiedElement.innerHTML).toContain(
				'name="appealProcedure" type="radio" value="hearing">'
			);
			expect(unprettifiedElement.innerHTML).toContain(
				'name="appealProcedure" type="radio" value="inquiry">'
			);
			expect(unprettifiedElement.innerHTML).toContain(
				'name="appealProcedure" type="radio" value="writtenPart1">'
			);
			expect(unprettifiedElement.innerHTML).toContain('Continue</button>');
		});

		it('should render the select procedure page with the expected content if the appeal is S78 and is NOT expedited', async () => {
			jest.spyOn(featureFlags, 'isFeatureActive').mockImplementation((flag) => {
				if (flag === 'featureFlagExpeditedAppealsLpaq') {
					return true;
				}
				return true;
			});

			nock.cleanAll();
			nock('http://test/')
				.get('/appeals/1?include=all')
				.reply(200, {
					...appealDataWithoutStartDate,
					appealType: 'Planning appeal'
				});
			nock('http://test/').get('/appeals/1/appellant-cases/0').reply(200, {
				applicationDate: '2026-03-31',
				applicationDecision: 'refused'
			});

			const response = await request.get(
				'/appeals-service/appeal-details/1/start-case/select-procedure'
			);

			expect(response.statusCode).toBe(200);

			const unprettifiedElement = parseHtml(response.text, {
				rootElement: 'body',
				skipPrettyPrint: true
			});

			expect(unprettifiedElement.innerHTML).toContain(
				'name="appealProcedure" type="radio" value="writtenPart2">'
			);
			expect(unprettifiedElement.innerHTML).not.toContain(
				'name="appealProcedure" type="radio" value="writtenPart1">'
			);
		});

		it('should NOT render the select procedure page with the Part 1 option if the featureFlagExpeditedAppealsLpaq is OFF', async () => {
			// featureFlagExpeditedAppealsLpaq is OFF by default in our global mock

			nock.cleanAll();
			nock('http://test/')
				.get('/appeals/1?include=all')
				.reply(200, {
					...appealDataWithoutStartDate,
					appealType: 'Planning appeal'
				});
			// NOT expedited dates
			nock('http://test/').get('/appeals/1/appellant-cases/0').reply(200, {
				applicationDate: '2026-03-31',
				applicationDecision: 'refused'
			});

			const response = await request.get(
				'/appeals-service/appeal-details/1/start-case/select-procedure'
			);

			expect(response.statusCode).toBe(200);

			const unprettifiedElement = parseHtml(response.text, {
				rootElement: 'body',
				skipPrettyPrint: true
			});

			expect(unprettifiedElement.innerHTML).not.toContain(
				'name="appealProcedure" type="radio" value="writtenPart1">'
			);
		});

		it('should render the select procedure page with the expected back link URL, if the backLink query parameter was saved', async () => {
			nock('http://test/').get('/appeals/1/appellant-cases/0').reply(200, {
				applicationDate: '2026-04-01',
				applicationDecision: 'refused'
			});
			nock('http://test/')
				.get('/appeals/1?include=all')
				.twice()
				.reply(200, {
					...appealDataWithoutStartDate,
					appealType: 'Planning appeal'
				});

			await request.get('/appeals-service/appeal-details/1/start-case/add?backUrl=/test/back/url');
			const response = await request.get(
				'/appeals-service/appeal-details/1/start-case/select-procedure?backUrl=/test/back/url'
			);

			expect(response.statusCode).toBe(200);

			const unprettifiedElement = parseHtml(response.text, {
				rootElement: 'body',
				skipPrettyPrint: true
			});

			expect(unprettifiedElement.innerHTML).toContain(
				'href="/test/back/url" class="govuk-back-link">Back</a>'
			);
			expect(unprettifiedElement.innerHTML).toContain(
				'<span class="govuk-caption-l">Appeal 351062 - start case</span>'
			);
			expect(unprettifiedElement.innerHTML).toContain('Appeal procedure</h1>');
			expect(unprettifiedElement.innerHTML).toContain(
				'name="appealProcedure" type="radio" value="writtenPart2">'
			);
			expect(unprettifiedElement.innerHTML).toContain(
				'name="appealProcedure" type="radio" value="hearing">'
			);
			expect(unprettifiedElement.innerHTML).toContain(
				'name="appealProcedure" type="radio" value="inquiry">'
			);
			expect(unprettifiedElement.innerHTML).toContain('Continue</button>');
		});

		[
			['false', 'select-procedure/check-and-confirm'],
			['true', 'hearing']
		].forEach(([featureFlag, redirectPath]) => {
			describe(`with featureFlagHearingPostMvp set to ${featureFlag}`, () => {
				it('should render the select procedure page with the expected radio option preselected if an appeal procedure is found in the session', async () => {
					nock('http://test/')
						.get('/appeals/1?include=all')
						.reply(200, {
							...appealDataWithoutStartDate,
							appealType: 'Planning appeal'
						});

					const selectProcedurePostResponse = await request
						.post('/appeals-service/appeal-details/1/start-case/select-procedure')
						.set('x-feature-flag-hearing-post-mvp', featureFlag)
						.send({
							appealProcedure: 'hearing'
						});

					expect(selectProcedurePostResponse.statusCode).toBe(302);
					expect(selectProcedurePostResponse.text).toBe(
						`Found. Redirecting to /appeals-service/appeal-details/1/start-case/${redirectPath}`
					);

					nock('http://test/').get('/appeals/1/appellant-cases/0').reply(200, {
						applicationDate: '2026-04-01',
						applicationDecision: 'refused'
					});

					nock('http://test/')
						.get('/appeals/1?include=all')
						.reply(200, {
							...appealDataWithoutStartDate,
							appealType: 'Planning appeal'
						});

					const response = await request.get(
						'/appeals-service/appeal-details/1/start-case/select-procedure'
					);

					expect(response.statusCode).toBe(200);

					const unprettifiedHtml = parseHtml(response.text, { skipPrettyPrint: true }).innerHTML;

					expect(unprettifiedHtml).toContain('Appeal procedure</h1>');
					expect(unprettifiedHtml).toContain(
						'name="appealProcedure" type="radio" value="writtenPart2">'
					);
					expect(unprettifiedHtml).toContain(
						'name="appealProcedure" type="radio" value="hearing" checked>'
					);
					expect(unprettifiedHtml).toContain(
						'name="appealProcedure" type="radio" value="inquiry">'
					);
				});
			});
		});

		it('should render the select procedure page with no option preselected if the flow was restarted after submitting the select procedure page with an option selected', async () => {
			jest.spyOn(featureFlags, 'isFeatureActive').mockReturnValue(true);

			nock('http://test/')
				.get('/appeals/1?include=all')
				.reply(200, {
					...appealDataWithoutStartDate,
					appealType: 'Planning appeal'
				});

			const postSelectProcedureResponse = await request
				.post('/appeals-service/appeal-details/1/start-case/select-procedure')
				.send({
					appealProcedure: 'written'
				});

			expect(postSelectProcedureResponse.statusCode).toBe(302);
			expect(postSelectProcedureResponse.text).toBe(
				'Found. Redirecting to /appeals-service/appeal-details/1/start-case/select-procedure/check-and-confirm'
			);

			nock('http://test/')
				.get('/appeals/1?include=all')
				.reply(200, {
					...appealDataWithoutStartDate,
					appealType: 'Planning appeal'
				});

			const getStartCaseAddResponse = await request.get(
				`${baseUrl}/1/start-case/add?backUrl=/test/back/url`
			);

			expect(getStartCaseAddResponse.statusCode).toBe(302);
			expect(getStartCaseAddResponse.text).toBe(
				'Found. Redirecting to /appeals-service/appeal-details/1/start-case/select-procedure?backUrl=/test/back/url'
			);

			nock('http://test/')
				.get('/appeals/1?include=all')
				.reply(200, {
					...appealDataWithoutStartDate,
					appealType: 'Planning appeal'
				});

			const response = await request.get(
				'/appeals-service/appeal-details/1/start-case/select-procedure'
			);

			expect(response.statusCode).toBe(200);

			const unprettifiedHtml = parseHtml(response.text, { skipPrettyPrint: true }).innerHTML;

			expect(unprettifiedHtml).toContain('Appeal procedure</h1>');
			expect(unprettifiedHtml).toContain(
				'name="appealProcedure" type="radio" value="writtenPart2">'
			);
			expect(unprettifiedHtml).toContain('name="appealProcedure" type="radio" value="hearing">');
			expect(unprettifiedHtml).toContain('name="appealProcedure" type="radio" value="inquiry">');
			expect(unprettifiedHtml).not.toContain('checked');
		});

		it('should render the correct back link if editing', async () => {
			nock('http://test/')
				.get('/appeals/1?include=all')
				.reply(200, {
					...appealDataWithoutStartDate,
					appealType: 'Planning appeal'
				});

			const response = await request.get(
				'/appeals-service/appeal-details/1/start-case/select-procedure?editEntrypoint=' +
					'%2Fappeals-service%2Fappeal-details%2F1%2Fstart-case%2Fselect-procedure'
			);
			const html = parseHtml(response.text, { rootElement: 'body' });
			expect(html.querySelector('.govuk-back-link')?.getAttribute('href')).toBe(
				'/appeals-service/appeal-details/1/start-case/select-procedure/check-and-confirm'
			);
		});

		describe('radio button content based on enabled appeal types', () => {
			beforeEach(() => {
				jest.clearAllMocks();
			});

			afterAll(() => {
				jest.clearAllMocks();
				// @ts-ignore
				getEnabledHearingAppealTypes.mockReturnValue([APPEAL_TYPE.S78]);
				// @ts-ignore
				getEnabledInquiryAppealTypes.mockReturnValue([APPEAL_TYPE.S78]);
			});

			it('should show hearing radio when appeal type is enabled for hearings only', async () => {
				// @ts-ignore
				getEnabledHearingAppealTypes.mockReturnValue([APPEAL_TYPE.LAWFUL_DEVELOPMENT_CERTIFICATE]);
				// @ts-ignore
				getEnabledInquiryAppealTypes.mockReturnValue([]);

				nock('http://test/')
					.get('/appeals/1?include=all')
					.reply(200, {
						...appealDataWithoutStartDate,
						appealType: APPEAL_TYPE.LAWFUL_DEVELOPMENT_CERTIFICATE
					});

				const response = await request.get(
					'/appeals-service/appeal-details/1/start-case/select-procedure'
				);

				expect(response.statusCode).toBe(200);
				const unprettifiedHtml = parseHtml(response.text, { skipPrettyPrint: true }).innerHTML;

				expect(unprettifiedHtml).toContain('name="appealProcedure" type="radio" value="hearing"');
				expect(unprettifiedHtml).not.toContain(
					'name="appealProcedure" type="radio" value="inquiry"'
				);
			});

			it('should show inquiry radio when appeal type is enabled for inquiries only', async () => {
				// @ts-ignore
				getEnabledHearingAppealTypes.mockReturnValue([]);
				// @ts-ignore
				getEnabledInquiryAppealTypes.mockReturnValue([APPEAL_TYPE.ENFORCEMENT_LISTED_BUILDING]);

				nock('http://test/')
					.get('/appeals/1?include=all')
					.reply(200, {
						...appealDataWithoutStartDate,
						appealType: APPEAL_TYPE.ENFORCEMENT_LISTED_BUILDING
					});

				const response = await request.get(
					'/appeals-service/appeal-details/1/start-case/select-procedure'
				);

				expect(response.statusCode).toBe(200);
				const unprettifiedHtml = parseHtml(response.text, { skipPrettyPrint: true }).innerHTML;

				expect(unprettifiedHtml).toContain('name="appealProcedure" type="radio" value="inquiry"');
				expect(unprettifiedHtml).not.toContain(
					'name="appealProcedure" type="radio" value="hearing"'
				);
			});

			it('should show both hearing and inquiry radios when appeal type is enabled for both', async () => {
				// @ts-ignore
				getEnabledHearingAppealTypes.mockReturnValue([APPEAL_TYPE.PLANNED_LISTED_BUILDING]);
				// @ts-ignore
				getEnabledInquiryAppealTypes.mockReturnValue([APPEAL_TYPE.PLANNED_LISTED_BUILDING]);

				nock('http://test/')
					.get('/appeals/1?include=all')
					.reply(200, {
						...appealDataWithoutStartDate,
						appealType: APPEAL_TYPE.PLANNED_LISTED_BUILDING
					});

				const response = await request.get(
					'/appeals-service/appeal-details/1/start-case/select-procedure'
				);

				expect(response.statusCode).toBe(200);
				const unprettifiedHtml = parseHtml(response.text, { skipPrettyPrint: true }).innerHTML;

				expect(unprettifiedHtml).toContain('name="appealProcedure" type="radio" value="hearing"');
				expect(unprettifiedHtml).toContain('name="appealProcedure" type="radio" value="inquiry"');
			});

			it('should show hearing radio when appeal type is in mixed enabled hearing types', async () => {
				// @ts-ignore
				getEnabledHearingAppealTypes.mockReturnValue([
					APPEAL_TYPE.S78,
					APPEAL_TYPE.LAWFUL_DEVELOPMENT_CERTIFICATE,
					APPEAL_TYPE.ENFORCEMENT_NOTICE
				]);
				// @ts-ignore
				getEnabledInquiryAppealTypes.mockReturnValue([APPEAL_TYPE.PLANNED_LISTED_BUILDING]);

				nock('http://test/')
					.get('/appeals/1?include=all')
					.reply(200, {
						...appealDataWithoutStartDate,
						appealType: APPEAL_TYPE.LAWFUL_DEVELOPMENT_CERTIFICATE
					});

				const response = await request.get(
					'/appeals-service/appeal-details/1/start-case/select-procedure'
				);

				expect(response.statusCode).toBe(200);
				const unprettifiedHtml = parseHtml(response.text, { skipPrettyPrint: true }).innerHTML;

				expect(unprettifiedHtml).toContain('name="appealProcedure" type="radio" value="hearing"');
				expect(unprettifiedHtml).not.toContain(
					'name="appealProcedure" type="radio" value="inquiry"'
				);
			});

			it('should show inquiry radio when appeal type is in mixed enabled inquiry types', async () => {
				// @ts-ignore
				getEnabledHearingAppealTypes.mockReturnValue([APPEAL_TYPE.LAWFUL_DEVELOPMENT_CERTIFICATE]);
				// @ts-ignore
				getEnabledInquiryAppealTypes.mockReturnValue([
					APPEAL_TYPE.S78,
					APPEAL_TYPE.ENFORCEMENT_NOTICE,
					APPEAL_TYPE.PLANNED_LISTED_BUILDING
				]);

				nock('http://test/')
					.get('/appeals/1?include=all')
					.reply(200, {
						...appealDataWithoutStartDate,
						appealType: APPEAL_TYPE.ENFORCEMENT_NOTICE
					});

				const response = await request.get(
					'/appeals-service/appeal-details/1/start-case/select-procedure'
				);

				expect(response.statusCode).toBe(200);
				const unprettifiedHtml = parseHtml(response.text, { skipPrettyPrint: true }).innerHTML;

				expect(unprettifiedHtml).toContain('name="appealProcedure" type="radio" value="inquiry"');
				expect(unprettifiedHtml).not.toContain(
					'name="appealProcedure" type="radio" value="hearing"'
				);
			});

			it('should show all radio button labels for S78 when hearing and inquiry are enabled and the appeal is expedited', async () => {
				jest.spyOn(featureFlags, 'isFeatureActive').mockImplementation((flag) => {
					if (flag === 'featureFlagExpeditedAppealsLpaq') {
						return true;
					}
					return true;
				});

				// @ts-ignore
				getEnabledHearingAppealTypes.mockReturnValue([APPEAL_TYPE.S78]);
				// @ts-ignore
				getEnabledInquiryAppealTypes.mockReturnValue([APPEAL_TYPE.S78]);

				nock('http://test/')
					.get('/appeals/1?include=all')
					.reply(200, {
						...appealDataWithoutStartDate,
						appealType: APPEAL_TYPE.S78,
						appellantCase: {
							applicationDate: '2026-04-01',
							applicationDecision: 'refused'
						}
					});

				const response = await request.get(
					'/appeals-service/appeal-details/1/start-case/select-procedure'
				);

				expect(response.statusCode).toBe(200);
				const unprettifiedHtml = parseHtml(response.text, { skipPrettyPrint: true }).innerHTML;

				expect(unprettifiedHtml).toContain('name="appealProcedure" type="radio" value="hearing"');
				expect(unprettifiedHtml).toContain('name="appealProcedure" type="radio" value="inquiry"');
				expect(unprettifiedHtml).toContain(
					'name="appealProcedure" type="radio" value="writtenPart2"'
				);
				expect(unprettifiedHtml).toContain(
					'name="appealProcedure" type="radio" value="writtenPart1"'
				);
			});

			it('should show written, hearing and inquiry radio buttons for generic appeals regardless of enabled types', async () => {
				// @ts-ignore
				getEnabledHearingAppealTypes.mockReturnValue([]);
				// @ts-ignore
				getEnabledInquiryAppealTypes.mockReturnValue([]);

				nock('http://test/')
					.get('/appeals/1?include=all')
					.reply(200, {
						...appealDataWithoutStartDate,
						appealType: APPEAL_TYPE.TREE_PRESERVATION_ORDER
					});

				const response = await request.get(
					'/appeals-service/appeal-details/1/start-case/select-procedure'
				);

				expect(response.statusCode).toBe(200);
				const unprettifiedHtml = parseHtml(response.text, { skipPrettyPrint: true }).innerHTML;

				expect(unprettifiedHtml).toContain('name="appealProcedure" type="radio" value="written"');
				expect(unprettifiedHtml).toContain('name="appealProcedure" type="radio" value="hearing"');
				expect(unprettifiedHtml).toContain('name="appealProcedure" type="radio" value="inquiry"');
				expect(unprettifiedHtml).not.toContain(
					'name="appealProcedure" type="radio" value="writtenPart1"'
				);
			});

			it.each([
				['enforcement', APPEAL_TYPE.ENFORCEMENT_NOTICE],
				['enforcement listed building', APPEAL_TYPE.ENFORCEMENT_LISTED_BUILDING]
			])(
				'should redirect to check and confirm page when appeal type is %s and hearing and inquiry are not enabled',
				async (_, appealType) => {
					// @ts-ignore
					getEnabledHearingAppealTypes.mockReturnValue([]);
					// @ts-ignore
					getEnabledInquiryAppealTypes.mockReturnValue([]);

					nock('http://test/')
						.get('/appeals/1?include=all')
						.reply(200, {
							...appealDataWithoutStartDate,
							appealType: appealType
						});

					const response = await request.get(
						'/appeals-service/appeal-details/1/start-case/select-procedure'
					);

					expect(response.statusCode).toBe(302);
					expect(response.text).toBe(
						'Found. Redirecting to /appeals-service/appeal-details/1/start-case/select-procedure/check-and-confirm'
					);
				}
			);

			it('should show all radio button labels for enforcement linked appeals when hearing and inquiry are enabled', async () => {
				// @ts-ignore
				getEnabledHearingAppealTypes.mockImplementation((linked) =>
					linked ? [] : [APPEAL_TYPE.ENFORCEMENT_NOTICE]
				);
				// @ts-ignore
				getEnabledInquiryAppealTypes.mockImplementation((linked) =>
					linked ? [] : [APPEAL_TYPE.ENFORCEMENT_NOTICE]
				);

				nock('http://test/')
					.get('/appeals/1?include=all')
					.reply(200, {
						...appealDataWithoutStartDate,
						appealType: APPEAL_TYPE.ENFORCEMENT_NOTICE,
						isParentAppeal: true,
						isChildAppeal: false
					});

				const response = await request.get(
					'/appeals-service/appeal-details/1/start-case/select-procedure'
				);

				expect(response.statusCode).toBe(302);
				expect(response.text).toBe(
					'Found. Redirecting to /appeals-service/appeal-details/1/start-case/select-procedure/check-and-confirm'
				);
			});

			it('should redirect to check and confirm page when appeal type is enforcement, linked and hearing and inquiry are not enabled', async () => {
				// @ts-ignore
				getEnabledHearingAppealTypes.mockImplementation((linked) =>
					linked ? [APPEAL_TYPE.ENFORCEMENT_NOTICE] : []
				);
				// @ts-ignore
				getEnabledInquiryAppealTypes.mockImplementation((linked) =>
					linked ? [APPEAL_TYPE.ENFORCEMENT_NOTICE] : []
				);

				nock('http://test/')
					.get('/appeals/1?include=all')
					.reply(200, {
						...appealDataWithoutStartDate,
						appealType: APPEAL_TYPE.ENFORCEMENT_NOTICE,
						isParentAppeal: true,
						isChildAppeal: false
					});

				const response = await request.get(
					'/appeals-service/appeal-details/1/start-case/select-procedure'
				);

				expect(response.statusCode).toBe(200);
				const unprettifiedHtml = parseHtml(response.text, { skipPrettyPrint: true }).innerHTML;

				expect(unprettifiedHtml).toContain('name="appealProcedure" type="radio" value="hearing"');
				expect(unprettifiedHtml).toContain('name="appealProcedure" type="radio" value="inquiry"');
				expect(unprettifiedHtml).toContain('name="appealProcedure" type="radio" value="written"');
			});
		});
	});

	describe('POST /start-case/select-procedure', () => {
		it('should re-render the select procedure page with the expected error message if no radio option was selected', async () => {
			nock('http://test/')
				.get('/appeals/1?include=all')
				.reply(200, {
					...appealDataWithoutStartDate,
					appealType: 'Planning appeal'
				});

			nock('http://test/').get('/appeals/1/appellant-cases/0').reply(200, {
				applicationDate: '2026-04-01',
				applicationDecision: 'refused'
			});

			const response = await request
				.post('/appeals-service/appeal-details/1/start-case/select-procedure')
				.send({});

			expect(response.statusCode).toBe(200);

			const html = parseHtml(response.text).innerHTML;

			expect(html).toMatchSnapshot();

			const unprettifiedHtml = parseHtml(response.text, { skipPrettyPrint: true }).innerHTML;

			expect(unprettifiedHtml).toContain('Appeal procedure</h1>');

			const unprettifiedErrorSummaryHtml = parseHtml(response.text, {
				skipPrettyPrint: true,
				rootElement: '.govuk-error-summary'
			}).innerHTML;

			expect(unprettifiedErrorSummaryHtml).toContain('There is a problem</h2>');
			expect(unprettifiedErrorSummaryHtml).toContain('Select the appeal procedure</a>');
		});

		[
			['false', 'select-procedure/check-and-confirm'],
			['true', 'hearing']
		].forEach(([featureFlag, redirectPath]) => {
			describe(`with featureFlagHearingPostMvp set to ${featureFlag}`, () => {
				it(`should redirect to ${redirectPath} if a radio option was selected`, async () => {
					nock('http://test/')
						.get('/appeals/1?include=all')
						.reply(200, {
							...appealDataWithoutStartDate,
							appealType: 'Planning appeal'
						});

					const response = await request
						.post('/appeals-service/appeal-details/1/start-case/select-procedure')
						.set('x-feature-flag-hearing-post-mvp', featureFlag)
						.send({
							appealProcedure: 'hearing'
						});

					expect(response.statusCode).toBe(302);
					expect(response.text).toBe(
						`Found. Redirecting to /appeals-service/appeal-details/1/start-case/${redirectPath}`
					);
				});
			});
		});
	});

	describe('GET /start-case/select-procedure/check-and-confirm', () => {
		it('should render a 500 error page if an appeal procedure is not found in the session', async () => {
			nock('http://test/')
				.get('/appeals/1?include=all')
				.reply(200, {
					...appealDataWithoutStartDate,
					appealType: 'Planning appeal'
				});

			const response = await request.get(
				'/appeals-service/appeal-details/1/start-case/select-procedure/check-and-confirm'
			);

			expect(response.statusCode).toBe(500);

			const unprettifiedHtml = parseHtml(response.text, { skipPrettyPrint: true }).innerHTML;

			expect(unprettifiedHtml).toContain('Sorry, there is a problem with the service</h1>');
		});

		it('should render the check details and start case page with the expected content if an appeal procedure is found in the session', async () => {
			nock('http://test/')
				.get('/appeals/1?include=all')
				.reply(200, {
					...appealDataWithoutStartDate,
					appealType: 'Planning appeal'
				});

			const selectProcedurePostResponse = await request
				.post('/appeals-service/appeal-details/1/start-case/select-procedure')
				.send({
					appealProcedure: 'hearing'
				});

			expect(selectProcedurePostResponse.statusCode).toBe(302);

			nock('http://test/')
				.get('/appeals/1?include=all')
				.reply(200, {
					...appealDataWithoutStartDate,
					appealType: 'Planning appeal'
				});

			const response = await request.get(
				'/appeals-service/appeal-details/1/start-case/select-procedure/check-and-confirm'
			);

			expect(response.statusCode).toBe(200);

			const html = parseHtml(response.text).innerHTML;

			expect(html).toMatchSnapshot();

			const unprettifiedHtml = parseHtml(response.text, { skipPrettyPrint: true }).innerHTML;

			expect(unprettifiedHtml).toContain('Check details and start case</h1>');
			expect(unprettifiedHtml).toContain('Appeal procedure</dt>');
			expect(unprettifiedHtml).toContain('Hearing</dd>');
			expect(unprettifiedHtml).toContain(
				'href="/appeals-service/appeal-details/1/start-case/select-procedure?editEntrypoint=' +
					'%2Fappeals-service%2Fappeal-details%2F1%2Fstart-case%2Fselect-procedure" data-cy="' +
					'change-appeal-procedure">Change<span class="govuk-visually-hidden"> Appeal procedure</span></a>'
			);
			expect(unprettifiedHtml).toContain(
				'We’ll start the timetable now and send emails to the relevant parties.</p>'
			);
			expect(unprettifiedHtml).toContain('Start case</button>');
		});

		it.each([
			['Enforcement notice', APPEAL_TYPE.ENFORCEMENT_NOTICE],
			['Enforcement listed building', APPEAL_TYPE.ENFORCEMENT_LISTED_BUILDING]
		])('should render email previews if it is an %s appeal', async (_, appealType) => {
			nock('http://test/')
				.get('/appeals/1?include=all')
				.twice()
				.reply(200, {
					...appealDataWithoutStartDate,
					appealType: appealType
				});
			nock('http://test/').get('/appeals/1/case-team-email').reply(200, {
				id: 1,
				email: 'caseofficers@planninginspectorate.gov.uk',
				name: 'standard email'
			});
			nock('http://test/').post('/appeals/1/appeal-timetables/notify-preview').reply(200, {
				appellant: 'Rendered HTML for appellant preview',
				lpa: 'Rendered HTML for LPA preview'
			});

			// set appeal procedure in session
			await request.post('/appeals-service/appeal-details/1/start-case/select-procedure').send({
				appealProcedure: 'written'
			});

			const response = await request.get(
				'/appeals-service/appeal-details/1/start-case/select-procedure/check-and-confirm'
			);

			expect(response.statusCode).toBe(200);

			const pageHtml = parseHtml(response.text);

			expect(pageHtml.innerHTML).toMatchSnapshot();

			expect(
				pageHtml.querySelector('details[data-cy="preview-email-to-appellant"]')
			).not.toBeNull();
			expect(pageHtml.querySelector('details[data-cy="preview-email-to-lpa"]')).not.toBeNull();

			const appellantPreview = pageHtml.querySelector(
				'details[data-cy="preview-email-to-appellant"] .govuk-details__text'
			)?.innerHTML;
			const lpaPreview = pageHtml.querySelector(
				'details[data-cy="preview-email-to-lpa"] .govuk-details__text'
			)?.innerHTML;
			expect(appellantPreview).toContain('Rendered HTML for appellant preview');
			expect(lpaPreview).toContain('Rendered HTML for LPA preview');
		});
	});

	describe('POST /start-case/select-procedure/check-and-confirm', () => {
		it('should render a 500 error page if an appeal procedure is not found in the session', async () => {
			nock('http://test/')
				.get('/appeals/1?include=all')
				.reply(200, {
					...appealDataWithoutStartDate,
					appealType: 'Planning appeal'
				});

			const response = await request.post(
				'/appeals-service/appeal-details/1/start-case/select-procedure/check-and-confirm'
			);

			expect(response.statusCode).toBe(500);

			const unprettifiedHtml = parseHtml(response.text, { skipPrettyPrint: true }).innerHTML;

			expect(unprettifiedHtml).toContain('Sorry, there is a problem with the service</h1>');
		});

		it('should send a post request to the appeal timetables endpoint and redirect to the case details page if an appeal procedure is found in the session', async () => {
			nock('http://test/')
				.get('/appeals/1?include=all')
				.reply(200, {
					...appealDataWithoutStartDate,
					appealType: 'Planning appeal'
				});

			const selectProcedurePostResponse = await request
				.post('/appeals-service/appeal-details/1/start-case/select-procedure')
				.send({
					appealProcedure: 'hearing'
				});

			expect(selectProcedurePostResponse.statusCode).toBe(302);

			nock('http://test/')
				.get('/appeals/1?include=all')
				.reply(200, {
					...appealDataWithoutStartDate,
					appealType: 'Planning appeal'
				});

			const mockAppealTimetablesEndpoint = nock('http://test/')
				.post('/appeals/1/appeal-timetables')
				.reply(200);

			const response = await request.post(
				'/appeals-service/appeal-details/1/start-case/select-procedure/check-and-confirm'
			);

			expect(response.statusCode).toBe(302);
			expect(mockAppealTimetablesEndpoint.isDone()).toBe(true);
		});
	});

	describe('Timetable for generic appeals', () => {
		const genericAppeal = {
			...appealDataWithoutStartDate,
			appealType: APPEAL_TYPE.TREE_PRESERVATION_ORDER
		};

		describe('GET /start-case/timetable', () => {
			it('should render timetable due dates page with blank date fields for all 8 rows (Scenario 4)', async () => {
				nock('http://test/').get('/appeals/1?include=all').reply(200, genericAppeal);

				const response = await request.get(
					'/appeals-service/appeal-details/1/start-case/timetable'
				);

				expect(response.statusCode).toBe(200);

				const element = parseHtml(response.text);

				expect(element.innerHTML).toContain('Timetable due dates</h1>');
				expect(element.innerHTML).toContain('LPA questionnaire due');
				expect(element.innerHTML).toContain('Statements due');
				expect(element.innerHTML).toContain('Interested party comments due');
				expect(element.innerHTML).toContain('Final comments due');
				expect(element.innerHTML).toContain('Statement of common ground due');
				expect(element.innerHTML).toContain('Planning obligation due');
				expect(element.innerHTML).toContain('Proof of evidence and witnesses due');
				expect(element.innerHTML).toContain('Case management conference due');

				expect(
					element
						.querySelector('input[name="lpa-questionnaire-due-date-day"]')
						?.getAttribute('value')
				).toBeFalsy();
				expect(
					element.querySelector('input[name="lpa-statement-due-date-day"]')?.getAttribute('value')
				).toBeFalsy();
				expect(
					element.querySelector('input[name="ip-comments-due-date-day"]')?.getAttribute('value')
				).toBeFalsy();
				expect(
					element.querySelector('input[name="final-comments-due-date-day"]')?.getAttribute('value')
				).toBeFalsy();
				expect(
					element
						.querySelector('input[name="statement-of-common-ground-due-date-day"]')
						?.getAttribute('value')
				).toBeFalsy();
				expect(
					element
						.querySelector('input[name="planning-obligation-due-date-day"]')
						?.getAttribute('value')
				).toBeFalsy();
				expect(
					element
						.querySelector('input[name="proof-of-evidence-and-witnesses-due-date-day"]')
						?.getAttribute('value')
				).toBeFalsy();
				expect(
					element
						.querySelector('input[name="case-management-conference-due-date-day"]')
						?.getAttribute('value')
				).toBeFalsy();
			});
		});

		describe('POST /start-case/timetable', () => {
			it('should allow continuing when no dates are entered without any errors (Scenario 6)', async () => {
				nock('http://test/').get('/appeals/1?include=all').reply(200, genericAppeal);

				const response = await request
					.post('/appeals-service/appeal-details/1/start-case/timetable')
					.send({});

				expect(response.statusCode).toBe(302);
				expect(response.text).toBe(
					'Found. Redirecting to /appeals-service/appeal-details/1/start-case/select-procedure/check-and-confirm'
				);
			});

			it('should return error message when an entered date is not a business day (Scenario 5)', async () => {
				nock('http://test/').get('/appeals/1?include=all').reply(200, genericAppeal);

				nock('http://test/')
					.post('/appeals/validate-business-date')
					.reply(400, { errors: { inputDate: 'Must be a business day' } });

				const response = await request
					.post('/appeals-service/appeal-details/1/start-case/timetable')
					.send({
						'lpa-questionnaire-due-date-day': '28',
						'lpa-questionnaire-due-date-month': '02',
						'lpa-questionnaire-due-date-year': '2026'
					});

				expect(response.statusCode).toBe(200);

				const unprettifiedHtml = parseHtml(response.text, { skipPrettyPrint: true }).innerHTML;
				expect(unprettifiedHtml).toContain('The lpa questionnaire due date must be a business day');
			});

			it('should successfully save dates when entered dates are business days', async () => {
				nock('http://test/').get('/appeals/1?include=all').reply(200, genericAppeal);

				nock('http://test/').post('/appeals/validate-business-date').reply(200, { result: true });

				const response = await request
					.post('/appeals-service/appeal-details/1/start-case/timetable')
					.send({
						'lpa-questionnaire-due-date-day': '27',
						'lpa-questionnaire-due-date-month': '02',
						'lpa-questionnaire-due-date-year': '2026'
					});

				expect(response.statusCode).toBe(302);
				expect(response.text).toBe(
					'Found. Redirecting to /appeals-service/appeal-details/1/start-case/select-procedure/check-and-confirm'
				);
			});

			it('should allow earlier due date before questionnaire due date without validation error between due dates (Scenario 8)', async () => {
				nock('http://test/').get('/appeals/1?include=all').reply(200, genericAppeal);

				nock('http://test/')
					.post('/appeals/validate-business-date')
					.times(2)
					.reply(200, { result: true });

				const response = await request
					.post('/appeals-service/appeal-details/1/start-case/timetable')
					.send({
						'lpa-questionnaire-due-date-day': '27',
						'lpa-questionnaire-due-date-month': '03',
						'lpa-questionnaire-due-date-year': '2026',
						'lpa-statement-due-date-day': '27',
						'lpa-statement-due-date-month': '02',
						'lpa-statement-due-date-year': '2026'
					});

				expect(response.statusCode).toBe(302);
				expect(response.text).toBe(
					'Found. Redirecting to /appeals-service/appeal-details/1/start-case/select-procedure/check-and-confirm'
				);
			});
		});

		describe('Navigation to timetable for generic appeals', () => {
			it('should redirect to /start-case/timetable when selecting procedure written', async () => {
				nock('http://test/').get('/appeals/1?include=all').reply(200, genericAppeal);

				const response = await request
					.post('/appeals-service/appeal-details/1/start-case/select-procedure')
					.send({
						appealProcedure: 'written'
					});

				expect(response.statusCode).toBe(302);
				expect(response.text).toBe(
					'Found. Redirecting to /appeals-service/appeal-details/1/start-case/timetable'
				);
			});
		});

		describe('Check details and start case for generic appeals (Scenario 1 & 2)', () => {
			it('should render check details page with "We’ll start the timetable now" copy and no email previews (Scenario 1)', async () => {
				nock('http://test/').get('/appeals/1?include=all').reply(200, genericAppeal);

				await request
					.post('/appeals-service/appeal-details/1/start-case/select-procedure')
					.send({ appealProcedure: 'written' });

				nock('http://test/').get('/appeals/1?include=all').reply(200, genericAppeal);

				const response = await request.get(
					'/appeals-service/appeal-details/1/start-case/select-procedure/check-and-confirm'
				);

				expect(response.statusCode).toBe(200);

				const unprettifiedHtml = parseHtml(response.text, { skipPrettyPrint: true }).innerHTML;

				expect(unprettifiedHtml).toContain('We’ll start the timetable now</p>');
				expect(unprettifiedHtml).not.toContain('and send emails to the relevant parties');
				expect(unprettifiedHtml).not.toContain('Preview email to appellant');
				expect(unprettifiedHtml).not.toContain('Preview email to LPA');
				expect(response.text).toContain(
					'href="/appeals-service/appeal-details/1/start-case/timetable"'
				);
			});

			it('should start case with custom timetable and display "Case started" banner', async () => {
				nock('http://test/').get('/appeals/1?include=all').reply(200, genericAppeal);

				await request
					.post('/appeals-service/appeal-details/1/start-case/select-procedure')
					.send({ appealProcedure: 'written' });

				nock('http://test/').get('/appeals/1?include=all').reply(200, genericAppeal);
				nock('http://test/').post('/appeals/validate-business-date').reply(200, { result: true });

				await request.post('/appeals-service/appeal-details/1/start-case/timetable').send({
					'lpa-questionnaire-due-date-day': '27',
					'lpa-questionnaire-due-date-month': '03',
					'lpa-questionnaire-due-date-year': '2026'
				});

				nock('http://test/').get('/appeals/1?include=all').reply(200, genericAppeal);

				/** @type {any} */
				let requestBody;
				const mockApi = nock('http://test/')
					.post('/appeals/1/appeal-timetables', (body) => {
						requestBody = body;
						return true;
					})
					.reply(200, {});

				const response = await request.post(
					'/appeals-service/appeal-details/1/start-case/select-procedure/check-and-confirm'
				);

				expect(response.statusCode).toBe(302);
				expect(response.text).toBe('Found. Redirecting to /appeals-service/appeal-details/1');
				expect(mockApi.isDone()).toBe(true);
				expect(requestBody.timetable).toEqual({
					lpaQuestionnaireDueDate: '2026-03-27T00:00:00.000Z'
				});

				const startedGenericAppeal = {
					...genericAppeal,
					caseOfficer: null,
					inspector: null,
					caseNotes: [],
					startedAt: '2026-03-20T00:00:00.000Z'
				};
				nock('http://test/').get('/appeals/1/page-details').reply(200, startedGenericAppeal);

				const caseDetailsResponse = await request.get('/appeals-service/appeal-details/1');
				expect(caseDetailsResponse.statusCode).toBe(200);
				const caseDetailsHtml = parseHtml(caseDetailsResponse.text);
				const banners = caseDetailsHtml.querySelectorAll('.govuk-notification-banner__heading');

				expect(banners).toHaveLength(1);
				expect(banners[0]?.innerHTML.trim()).toBe('Case started');
			});

			it('should display hearing event answers and timetable dates on check your answers for generic hearing flow', async () => {
				nock('http://test/').get('/appeals/1?include=all').reply(200, genericAppeal);
				await request
					.post('/appeals-service/appeal-details/1/start-case/select-procedure')
					.send({ appealProcedure: APPEAL_CASE_PROCEDURE.HEARING });

				nock('http://test/').get('/appeals/1?include=all').reply(200, genericAppeal);
				await request
					.post('/appeals-service/appeal-details/1/start-case/hearing')
					.send({ dateKnown: 'yes' });

				nock('http://test/').get('/appeals/1?include=all').reply(200, genericAppeal);
				await request.post('/appeals-service/appeal-details/1/start-case/hearing/date').send({
					'hearing-date-day': '15',
					'hearing-date-month': '06',
					'hearing-date-year': '2027',
					'hearing-time-hour': '10',
					'hearing-time-minute': '30'
				});

				nock('http://test/').get('/appeals/1?include=all').reply(200, genericAppeal);
				await request.post('/appeals-service/appeal-details/1/start-case/hearing/estimation').send({
					hearingEstimationYesNo: 'yes',
					hearingEstimationDays: '3'
				});

				nock('http://test/').get('/appeals/1?include=all').reply(200, genericAppeal);
				nock('http://test/')
					.post('/appeals/validate-business-date')
					.times(2)
					.reply(200, { result: true });
				await request.post('/appeals-service/appeal-details/1/start-case/timetable').send({
					'lpa-questionnaire-due-date-day': '27',
					'lpa-questionnaire-due-date-month': '03',
					'lpa-questionnaire-due-date-year': '2026',
					'lpa-statement-due-date-day': '10',
					'lpa-statement-due-date-month': '04',
					'lpa-statement-due-date-year': '2026'
				});

				nock('http://test/').get('/appeals/1?include=all').reply(200, genericAppeal);
				const response = await request.get(
					'/appeals-service/appeal-details/1/start-case/select-procedure/check-and-confirm'
				);

				expect(response.statusCode).toBe(200);
				const parsed = parseHtml(response.text, { skipPrettyPrint: true });
				const html = parsed.innerHTML;

				expect(parsed.querySelectorAll('dl.govuk-summary-list')).toHaveLength(1);
				expect(html).toContain('Appeal procedure');
				expect(html).toContain('Hearing');
				expect(html).toContain('Do you know the date and time of the hearing?');
				expect(html).toContain('Hearing date');
				expect(html).toContain('15 June 2027');
				expect(html).toContain('Hearing time');
				expect(html).toContain('10:30am');
				expect(html).toContain('Do you know the expected number of days to carry out the hearing?');
				expect(html).toContain('Expected number of days to carry out the hearing');
				expect(html).toContain('> 3</dd>');

				expect(html).toContain('LPA questionnaire due');
				expect(html).toContain('27 March 2026');
				expect(html).toContain('Statements due');
				expect(html).toContain('10 April 2026');
				expect(html).toContain('Interested party comments due');
				expect(html).toContain('Final comments due');
				expect(html).toContain('Statement of common ground due');
				expect(html).toContain('Planning obligation due');
				expect(html).toContain('Proof of evidence and witnesses due');
				expect(html).toContain('Case management conference due');
				expect(html).toContain('Not provided');
			});

			it('should omit hearing date, time and days when user answered no in generic hearing flow', async () => {
				nock('http://test/').get('/appeals/1?include=all').reply(200, genericAppeal);
				await request
					.post('/appeals-service/appeal-details/1/start-case/select-procedure')
					.send({ appealProcedure: APPEAL_CASE_PROCEDURE.HEARING });

				nock('http://test/').get('/appeals/1?include=all').reply(200, genericAppeal);
				await request
					.post('/appeals-service/appeal-details/1/start-case/hearing')
					.send({ dateKnown: 'no' });

				nock('http://test/').get('/appeals/1?include=all').reply(200, genericAppeal);
				await request.post('/appeals-service/appeal-details/1/start-case/hearing/estimation').send({
					hearingEstimationYesNo: 'no'
				});

				nock('http://test/').get('/appeals/1?include=all').reply(200, genericAppeal);
				await request.post('/appeals-service/appeal-details/1/start-case/timetable').send({});

				nock('http://test/').get('/appeals/1?include=all').reply(200, genericAppeal);
				const response = await request.get(
					'/appeals-service/appeal-details/1/start-case/select-procedure/check-and-confirm'
				);

				expect(response.statusCode).toBe(200);
				const parsed = parseHtml(response.text, { skipPrettyPrint: true });
				const html = parsed.innerHTML;

				expect(parsed.querySelectorAll('dl.govuk-summary-list')).toHaveLength(1);
				expect(html).toContain('Do you know the date and time of the hearing?');
				expect(html).toContain('Do you know the expected number of days to carry out the hearing?');
				expect(html).not.toContain('Hearing date');
				expect(html).not.toContain('Hearing time');
				expect(html).not.toContain('Expected number of days to carry out the hearing');
			});

			it('should display inquiry event answers and timetable dates on check your answers for generic inquiry flow', async () => {
				nock('http://test/').get('/appeals/1?include=all').reply(200, genericAppeal);
				await request
					.post('/appeals-service/appeal-details/1/start-case/select-procedure')
					.send({ appealProcedure: APPEAL_CASE_PROCEDURE.INQUIRY });

				nock('http://test/').get('/appeals/1?include=all').reply(200, genericAppeal);
				nock('http://test/').post('/appeals/validate-business-date').reply(200, { result: true });
				await request.post('/appeals-service/appeal-details/1/inquiry/setup/date').send({
					'inquiry-date-day': '20',
					'inquiry-date-month': '07',
					'inquiry-date-year': '2027',
					'inquiry-time-hour': '09',
					'inquiry-time-minute': '30'
				});

				nock('http://test/').get('/appeals/1?include=all').reply(200, genericAppeal);
				await request.post('/appeals-service/appeal-details/1/inquiry/setup/estimation').send({
					inquiryEstimationYesNo: 'yes',
					inquiryEstimationDays: '4'
				});

				nock('http://test/').get('/appeals/1?include=all').reply(200, genericAppeal);
				await request
					.post('/appeals-service/appeal-details/1/inquiry/setup/address')
					.send({ addressKnown: 'no' });

				nock('http://test/').get('/appeals/1?include=all').reply(200, genericAppeal);
				nock('http://test/').post('/appeals/validate-business-date').reply(200, { result: true });
				await request.post('/appeals-service/appeal-details/1/start-case/timetable').send({
					'case-management-conference-due-date-day': '15',
					'case-management-conference-due-date-month': '05',
					'case-management-conference-due-date-year': '2027'
				});

				nock('http://test/').get('/appeals/1?include=all').reply(200, genericAppeal);
				const response = await request.get(
					'/appeals-service/appeal-details/1/start-case/select-procedure/check-and-confirm'
				);

				expect(response.statusCode).toBe(200);
				const parsed = parseHtml(response.text, { skipPrettyPrint: true });
				const html = parsed.innerHTML;

				expect(parsed.querySelectorAll('dl.govuk-summary-list')).toHaveLength(1);
				expect(html).toContain('Inquiry date');
				expect(html).toContain('20 July 2027');
				expect(html).toContain('Inquiry time');
				expect(html).toContain('9:30am');
				expect(html).toContain('4 days');
				expect(html).toContain('Do you know the address of where the inquiry will take place?');
				expect(html).toContain('Case management conference due');
				expect(html).toContain('15 May 2027');
			});

			it('should persist inquiry details and timetable via POST /appeals/:id/inquiry when starting generic inquiry case', async () => {
				nock('http://test/').get('/appeals/1?include=all').reply(200, genericAppeal);
				await request
					.post('/appeals-service/appeal-details/1/start-case/select-procedure')
					.send({ appealProcedure: APPEAL_CASE_PROCEDURE.INQUIRY });

				nock('http://test/').get('/appeals/1?include=all').reply(200, genericAppeal);
				nock('http://test/').post('/appeals/validate-business-date').reply(200, { result: true });
				await request.post('/appeals-service/appeal-details/1/inquiry/setup/date').send({
					'inquiry-date-day': '20',
					'inquiry-date-month': '07',
					'inquiry-date-year': '2027',
					'inquiry-time-hour': '09',
					'inquiry-time-minute': '30'
				});

				nock('http://test/').get('/appeals/1?include=all').reply(200, genericAppeal);
				await request.post('/appeals-service/appeal-details/1/inquiry/setup/estimation').send({
					inquiryEstimationYesNo: 'yes',
					inquiryEstimationDays: '4'
				});

				nock('http://test/').get('/appeals/1?include=all').reply(200, genericAppeal);
				await request
					.post('/appeals-service/appeal-details/1/inquiry/setup/address')
					.send({ addressKnown: 'yes' });

				nock('http://test/').get('/appeals/1?include=all').reply(200, genericAppeal);
				await request.post('/appeals-service/appeal-details/1/inquiry/setup/address-details').send({
					addressLine1: '10 Downing Street',
					town: 'London',
					postCode: 'SW1A 2AA'
				});

				nock('http://test/').get('/appeals/1?include=all').reply(200, genericAppeal);
				nock('http://test/').post('/appeals/validate-business-date').reply(200, { result: true });
				await request.post('/appeals-service/appeal-details/1/start-case/timetable').send({
					'lpa-statement-due-date-day': '15',
					'lpa-statement-due-date-month': '05',
					'lpa-statement-due-date-year': '2027'
				});

				nock('http://test/').get('/appeals/1?include=all').reply(200, genericAppeal);

				/** @type {any} */
				let inquiryBody;
				const mockInquiryApi = nock('http://test/')
					.post('/appeals/1/inquiry', (body) => {
						inquiryBody = body;
						return true;
					})
					.reply(201, { appealId: 1 });

				const response = await request.post(
					'/appeals-service/appeal-details/1/start-case/select-procedure/check-and-confirm'
				);

				expect(response.statusCode).toBe(302);
				expect(response.text).toBe('Found. Redirecting to /appeals-service/appeal-details/1');
				expect(mockInquiryApi.isDone()).toBe(true);
				expect(inquiryBody).toMatchObject({
					isStartCase: true,
					estimatedDays: '4',
					statementDueDate: '2027-05-15T00:00:00.000Z',
					address: {
						addressLine1: '10 Downing Street',
						town: 'London',
						postcode: 'SW1A 2AA'
					}
				});
				expect(inquiryBody.inquiryStartTime).toContain('2027-07-20');
			});
		});
	});
});
