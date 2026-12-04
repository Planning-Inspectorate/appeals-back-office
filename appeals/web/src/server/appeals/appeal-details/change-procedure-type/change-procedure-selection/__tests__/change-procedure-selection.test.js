import { appealData } from '#testing/appeals/appeals.js';
import { createTestEnvironment } from '#testing/index.js';
import config from '@pins/appeals.web/environment/config.js';
import { APPEAL_TYPE } from '@pins/appeals/constants/common.js';
import { isPart2EligibleAppealType } from '@pins/appeals/utils/appeal-type-checks.js';
import { parseHtml } from '@pins/platform/testing/html-parser.js';
import nock from 'nock';
import supertest from 'supertest';

const { app, teardown } = createTestEnvironment();
const request = supertest(app);
const appealDataWithoutStartDate = {
	...appealData,
	startedAt: null
};
const originalFeatureFlags = { ...config.featureFlags };
const appealTypes = [
	{ name: 'S78', appealType: APPEAL_TYPE.S78 },
	{ name: 'S20', appealType: APPEAL_TYPE.PLANNED_LISTED_BUILDING },
	{ name: 'EN', appealType: APPEAL_TYPE.ENFORCEMENT_NOTICE }
];

describe('Change procedure type', () => {
	beforeEach(() => {
		Object.assign(config.featureFlags, {
			featureFlagS20Inquiry: true,
			featureFlagEnforcementNoticeHearing: true,
			featureFlagEnforcementNoticeInquiry: true
		});
	});

	afterEach(() => {
		Object.assign(config.featureFlags, originalFeatureFlags);
		teardown();
	});

	describe.each(appealTypes)(
		'GET /change-appeal-procedure-type/change-selected-procedure-type - $name',
		({ appealType }) => {
			it('should render the select procedure page with the expected content', async () => {
				nock('http://test/')
					.get('/appeals/1?include=all')
					.reply(200, {
						...appealDataWithoutStartDate,
						appealType
					});

				const response = await request.get(
					'/appeals-service/appeal-details/1/change-appeal-procedure-type/change-selected-procedure-type'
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
					'<span class="govuk-caption-l">Appeal 351062 - update appeal procedure</span>'
				);
				expect(unprettifiedElement.innerHTML).toContain('Appeal procedure</h1>');
				const writtenRepresentationsLabel = isPart2EligibleAppealType(appealType)
					? 'Written representations (Part 2)'
					: 'Written representations';
				expect(unprettifiedElement.innerHTML).toContain(
					`<label class="govuk-label govuk-radios__label" for="appeal-procedure"> ${writtenRepresentationsLabel}</label>`
				);
				expect(unprettifiedElement.innerHTML).toContain(
					'name="appealProcedure" type="radio" value="hearing">'
				);
				expect(unprettifiedElement.innerHTML).toContain(
					'name="appealProcedure" type="radio" value="inquiry">'
				);
				expect(unprettifiedElement.innerHTML).toContain('Continue</button>');
			});

			it('should render the select procedure page with the expected back link URL, if the backLink query parameter was passed', async () => {
				nock('http://test/')
					.get('/appeals/1?include=all')
					.reply(200, {
						...appealDataWithoutStartDate,
						appealType
					});

				const response = await request.get(
					'/appeals-service/appeal-details/1/change-appeal-procedure-type/change-selected-procedure-type?backUrl=/test/back/url'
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
					'<span class="govuk-caption-l">Appeal 351062 - update appeal procedure</span>'
				);
				expect(unprettifiedElement.innerHTML).toContain('Appeal procedure</h1>');
				const writtenRepresentationsLabel = isPart2EligibleAppealType(appealType)
					? 'Written representations (Part 2)'
					: 'Written representations';
				expect(unprettifiedElement.innerHTML).toContain(
					`<label class="govuk-label govuk-radios__label" for="appeal-procedure"> ${writtenRepresentationsLabel}</label>`
				);
				expect(unprettifiedElement.innerHTML).toContain(
					'name="appealProcedure" type="radio" value="hearing">'
				);
				expect(unprettifiedElement.innerHTML).toContain(
					'name="appealProcedure" type="radio" value="inquiry">'
				);
				expect(unprettifiedElement.innerHTML).toContain('Continue</button>');
			});

			it('should render the select procedure page with the expected radio option preselected if an appeal procedure is found in the session', async () => {
				nock('http://test/')
					.get('/appeals/1?include=all')
					.reply(200, {
						...appealDataWithoutStartDate,
						appealType,
						procedureType: 'written'
					});

				const selectProcedurePostResponse = await request
					.post(
						'/appeals-service/appeal-details/1/change-appeal-procedure-type/change-selected-procedure-type'
					)
					.send({
						appealProcedure: 'written'
					});

				expect(selectProcedurePostResponse.statusCode).toBe(302);
				expect(selectProcedurePostResponse.text).toBe(
					'Found. Redirecting to /appeals-service/appeal-details/1/change-appeal-procedure-type/written/change-timetable'
				);

				nock('http://test/')
					.get('/appeals/1?include=all')
					.reply(200, {
						...appealDataWithoutStartDate,
						appealType
					});

				const response = await request.get(
					'/appeals-service/appeal-details/1/change-appeal-procedure-type/change-selected-procedure-type'
				);

				expect(response.statusCode).toBe(200);

				const unprettifiedHtml = parseHtml(response.text, { skipPrettyPrint: true }).innerHTML;

				expect(unprettifiedHtml).toContain('Appeal procedure</h1>');
				const isPart2Eligible = isPart2EligibleAppealType(appealType);
				const writtenRepresentationsLabel = isPart2Eligible
					? 'Written representations (Part 2)'
					: 'Written representations';
				expect(unprettifiedHtml).toContain(
					`<label class="govuk-label govuk-radios__label" for="appeal-procedure"> ${writtenRepresentationsLabel}</label>`
				);

				const writtenRepresentationsOptions = isPart2Eligible
					? 'name="appealProcedure" type="radio" value="writtenPart2">'
					: 'name="appealProcedure" type="radio" value="written" checked>';
				expect(unprettifiedHtml).toContain(writtenRepresentationsOptions);
				expect(unprettifiedHtml).toContain('name="appealProcedure" type="radio" value="inquiry">');
			});
		}
	);

	it('should show inquiry for S20 when S20 inquiry is enabled', async () => {
		Object.assign(config.featureFlags, {
			featureFlagS20Inquiry: true
		});

		nock('http://test/')
			.get('/appeals/1?include=all')
			.reply(200, {
				...appealDataWithoutStartDate,
				appealType: APPEAL_TYPE.PLANNED_LISTED_BUILDING
			});

		const response = await request.get(
			'/appeals-service/appeal-details/1/change-appeal-procedure-type/change-selected-procedure-type'
		);

		expect(response.statusCode).toBe(200);
		const unprettifiedElement = parseHtml(response.text, {
			rootElement: 'body',
			skipPrettyPrint: true
		});

		expect(unprettifiedElement.innerHTML).toContain(
			'name="appealProcedure" type="radio" value="inquiry">'
		);
	});

	it('should show inquiry for enforcement notice when enforcement inquiry is enabled', async () => {
		Object.assign(config.featureFlags, {
			featureFlagEnforcementNoticeInquiry: true
		});

		nock('http://test/')
			.get('/appeals/1?include=all')
			.reply(200, {
				...appealDataWithoutStartDate,
				appealType: APPEAL_TYPE.ENFORCEMENT_NOTICE
			});

		const response = await request.get(
			'/appeals-service/appeal-details/1/change-appeal-procedure-type/change-selected-procedure-type'
		);

		expect(response.statusCode).toBe(200);
		const unprettifiedElement = parseHtml(response.text, {
			rootElement: 'body',
			skipPrettyPrint: true
		});

		expect(unprettifiedElement.innerHTML).toContain(
			'name="appealProcedure" type="radio" value="inquiry">'
		);
	});

	it('should hide hearing option for enforcement notice when enforcement hearing flag is disabled', async () => {
		Object.assign(config.featureFlags, {
			featureFlagEnforcementNoticeHearing: false,
			featureFlagEnforcementNoticeInquiry: true
		});

		nock('http://test/')
			.get('/appeals/1?include=all')
			.reply(200, {
				...appealDataWithoutStartDate,
				appealType: APPEAL_TYPE.ENFORCEMENT_NOTICE
			});

		const response = await request.get(
			'/appeals-service/appeal-details/1/change-appeal-procedure-type/change-selected-procedure-type'
		);

		expect(response.statusCode).toBe(200);
		const unprettifiedElement = parseHtml(response.text, {
			rootElement: 'body',
			skipPrettyPrint: true
		});

		expect(unprettifiedElement.innerHTML).not.toContain(
			'name="appealProcedure" type="radio" value="hearing">'
		);
	});

	it('should hide inquiry option for enforcement notice when enforcement inquiry flag is disabled', async () => {
		Object.assign(config.featureFlags, {
			featureFlagEnforcementNoticeHearing: true,
			featureFlagEnforcementNoticeInquiry: false
		});

		nock('http://test/')
			.get('/appeals/1?include=all')
			.reply(200, {
				...appealDataWithoutStartDate,
				appealType: APPEAL_TYPE.ENFORCEMENT_NOTICE
			});

		const response = await request.get(
			'/appeals-service/appeal-details/1/change-appeal-procedure-type/change-selected-procedure-type'
		);

		expect(response.statusCode).toBe(200);
		const unprettifiedElement = parseHtml(response.text, {
			rootElement: 'body',
			skipPrettyPrint: true
		});

		expect(unprettifiedElement.innerHTML).not.toContain(
			'name="appealProcedure" type="radio" value="inquiry">'
		);
	});

	describe.each(appealTypes)(
		'POST /change-appeal-procedure-type/change-selected-procedure-type Written to Written - $name',
		({ appealType }) => {
			it('should re-render the select procedure page with the expected error message if no radio option was selected', async () => {
				nock('http://test/')
					.get('/appeals/1?include=all')
					.reply(200, {
						...appealDataWithoutStartDate,
						appealType
					});

				const response = await request
					.post(
						'/appeals-service/appeal-details/1/change-appeal-procedure-type/change-selected-procedure-type'
					)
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

			it('should redirect to the timetable due page if a existing procedure is Written and change to Written', async () => {
				nock('http://test/')
					.get('/appeals/1?include=all')
					.reply(200, {
						...appealDataWithoutStartDate,
						appealType,
						procedureType: 'written'
					});

				const response = await request
					.post(
						'/appeals-service/appeal-details/1/change-appeal-procedure-type/change-selected-procedure-type'
					)
					.send({
						appealProcedure: 'written'
					});

				expect(response.statusCode).toBe(302);
				expect(response.text).toBe(
					'Found. Redirecting to /appeals-service/appeal-details/1/change-appeal-procedure-type/written/change-timetable'
				);
			});
		}
	);

	describe.each(appealTypes)(
		'POST /change-appeal-procedure-type/change-selected-procedure-type Written to Hearing - $name',
		({ appealType }) => {
			it('should re-render the select procedure page with the expected error message if no radio option was selected', async () => {
				nock('http://test/')
					.get('/appeals/1?include=all')
					.reply(200, {
						...appealDataWithoutStartDate,
						appealType,
						procedureType: 'written'
					});

				const response = await request
					.post(
						'/appeals-service/appeal-details/1/change-appeal-procedure-type/change-selected-procedure-type'
					)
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

			it('should redirect to hearing date-known page if changing from written to hearing', async () => {
				nock('http://test/')
					.get('/appeals/1?include=all')
					.reply(200, {
						...appealDataWithoutStartDate,
						appealType,
						procedureType: 'written'
					});

				const response = await request
					.post(
						'/appeals-service/appeal-details/1/change-appeal-procedure-type/change-selected-procedure-type'
					)
					.send({
						appealProcedure: 'hearing'
					});

				expect(response.statusCode).toBe(302);
				expect(response.text).toBe(
					'Found. Redirecting to /appeals-service/appeal-details/1/change-appeal-procedure-type/hearing/change-event-date-known'
				);
			});
		}
	);

	describe.each(appealTypes)(
		'POST /change-appeal-procedure-type/change-selected-procedure-type Written to Inquiry - $name',
		({ appealType }) => {
			it('should redirect to inquiry date page if changing from written to inquiry', async () => {
				nock('http://test/')
					.get('/appeals/1?include=all')
					.reply(200, {
						...appealDataWithoutStartDate,
						appealType,
						procedureType: 'written'
					});

				const response = await request
					.post(
						'/appeals-service/appeal-details/1/change-appeal-procedure-type/change-selected-procedure-type'
					)
					.send({
						appealProcedure: 'inquiry'
					});

				expect(response.statusCode).toBe(302);
				expect(response.text).toBe(
					'Found. Redirecting to /appeals-service/appeal-details/1/change-appeal-procedure-type/inquiry/date'
				);
			});
		}
	);

	it('should redirect to the Part 2 due date page when Part 2 is selected from the Part 2 entry point', async () => {
		nock('http://test/')
			.get('/appeals/1?include=appealType,appellantCase')
			.reply(200, {
				...appealDataWithoutStartDate,
				appealType: APPEAL_TYPE.S78,
				procedureType: 'written'
			});

		const response = await request
			.post(
				'/appeals-service/appeal-details/1/appellant-case/change-to-part-2/change-selected-procedure-type'
			)
			.send({ appealProcedure: 'writtenPart2' });

		expect(response.statusCode).toBe(302);
		expect(response.text).toBe(
			'Found. Redirecting to /appeals-service/appeal-details/1/appellant-case/change-to-part-2/incomplete/date?backToProcedureSelection=true'
		);
	});

	it('should render a backlink to the appellant case when Part 2 has no saved backlink', async () => {
		nock('http://test/')
			.get('/appeals/1?include=appealType,appellantCase')
			.reply(200, {
				...appealDataWithoutStartDate,
				appealType: APPEAL_TYPE.S78,
				procedureType: 'written'
			});

		const response = await request.get(
			'/appeals-service/appeal-details/1/appellant-case/change-to-part-2/change-selected-procedure-type'
		);

		expect(response.statusCode).toBe(200);
		const html = parseHtml(response.text, { rootElement: 'body', skipPrettyPrint: true }).innerHTML;
		expect(html).toContain(
			'href="/appeals-service/appeal-details/1/appellant-case" class="govuk-back-link">Back</a>'
		);
	});

	it('should preserve the Part 2 backlink when redirecting to the due date page', async () => {
		nock('http://test/')
			.get('/appeals/1?include=appealType,appellantCase')
			.reply(200, {
				...appealDataWithoutStartDate,
				appealType: APPEAL_TYPE.S78,
				procedureType: 'written'
			})
			.persist();
		nock('http://test/').get('/appeals/1/appellant-cases/0').reply(200, {});

		const response = await request
			.post(
				'/appeals-service/appeal-details/1/appellant-case/change-to-part-2/change-selected-procedure-type?backUrl=/appeals-service/appeal-details/1/appellant-case'
			)
			.send({ appealProcedure: 'writtenPart2' });

		expect(response.statusCode).toBe(302);
		expect(response.text).toBe(
			'Found. Redirecting to /appeals-service/appeal-details/1/appellant-case/change-to-part-2/incomplete/date?backUrl=%2Fappeals-service%2Fappeal-details%2F1%2Fappellant-case&backToProcedureSelection=true'
		);

		const dueDatePageResponse = await request.get(response.headers.location);

		expect(dueDatePageResponse.statusCode).toBe(200);
		const dueDatePageHtml = parseHtml(dueDatePageResponse.text, {
			rootElement: 'body',
			skipPrettyPrint: true
		}).innerHTML;
		expect(dueDatePageHtml).toContain('Update appeal due date</h1>');
		expect(dueDatePageHtml).toContain(
			'href="/appeals-service/appeal-details/1/appellant-case/change-to-part-2/change-selected-procedure-type" class="govuk-back-link">Back</a>'
		);

		const selectionPageResponse = await request.get(
			'/appeals-service/appeal-details/1/appellant-case/change-to-part-2/change-selected-procedure-type'
		);
		const selectionPageHtml = parseHtml(selectionPageResponse.text, {
			rootElement: 'body',
			skipPrettyPrint: true
		}).innerHTML;
		expect(selectionPageHtml).toContain(
			'href="/appeals-service/appeal-details/1/appellant-case" class="govuk-back-link">Back</a>'
		);
	});
});
