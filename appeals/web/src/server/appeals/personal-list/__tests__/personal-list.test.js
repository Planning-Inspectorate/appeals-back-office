// @ts-nocheck
import usersService from '#appeals/appeal-users/users-service.js';
import { mapActionLinksForAppeal } from '#appeals/personal-list/personal-list.mapper.js';
import { getRequiredActionsForAppeal } from '#lib/mappers/utils/required-actions.js';
import {
	activeDirectoryUsersData,
	appealData,
	appealDataToGetRequiredActions,
	assignedAppealsPage1,
	assignedAppealsPage2,
	assignedAppealsPage3,
	baseAppealDataToGetRequiredActions
} from '#testing/app/fixtures/referencedata.js';
import { createTestEnvironment } from '#testing/index.js';
import { jest } from '@jest/globals';
import { APPEAL_TYPE } from '@pins/appeals/constants/common.js';
import { parseHtml } from '@pins/platform/testing/html-parser.js';
import { APPEAL_CASE_PROCEDURE, APPEAL_CASE_STATUS } from '@planning-inspectorate/data-model';
import nock from 'nock';
import supertest from 'supertest';

const { app, installMockApi, teardown } = createTestEnvironment();
const request = supertest(app);
const baseUrl = '/appeals-service/personal-list';

describe('personal-list', () => {
	beforeEach(() => {
		installMockApi();
		// @ts-ignore
		usersService.getUsersByRole = jest.fn().mockResolvedValue(activeDirectoryUsersData);
		// @ts-ignore
		usersService.getUserById = jest.fn().mockResolvedValue(activeDirectoryUsersData[4]);
	});
	afterEach(teardown);

	describe('GET /', () => {
		it('should render the first page of the personal list with the expected content and pagination', async () => {
			nock('http://test/')
				.get('/appeals/personal-list?pageNumber=1&pageSize=5')
				.reply(200, assignedAppealsPage1);

			const response = await request.get(`${baseUrl}${'?pageNumber=1&pageSize=5'}`);
			const element = parseHtml(response.text);

			expect(element.innerHTML).toMatchSnapshot();
			expect(element.innerHTML).toContain('Your appeals</h1>');
			expect(element.innerHTML).toContain('View another case officer’s appeals</a>');

			const unprettifiedElement = parseHtml(response.text, { skipPrettyPrint: true });

			expect(unprettifiedElement.innerHTML).toContain('Filters</span>');
			expect(unprettifiedElement.innerHTML).toContain('Show cases with status</label>');
			expect(unprettifiedElement.innerHTML).toContain('<option value="all"');
			expect(unprettifiedElement.innerHTML).toContain('<option value="final_comments"');
			expect(unprettifiedElement.innerHTML).toContain('<option value="lpa_questionnaire"');
			expect(unprettifiedElement.innerHTML).toContain('<option value="statements"');
			expect(unprettifiedElement.innerHTML).toContain('<option value="ready_to_start"');
			expect(unprettifiedElement.innerHTML).toContain('<option value="validation"');
			expect(unprettifiedElement.innerHTML).toContain('Apply</button>');
			expect(unprettifiedElement.innerHTML).toContain('Clear filter</a>');
			expect(unprettifiedElement.innerHTML).toContain('Appeal reference</th>');
			expect(unprettifiedElement.innerHTML).toContain('Lead or child</th>');
			expect(unprettifiedElement.innerHTML).toContain('Action required</th>');
			expect(unprettifiedElement.innerHTML).toContain('Due by</th>');
			expect(unprettifiedElement.innerHTML).toContain('Case status</th>');
			expect(unprettifiedElement.innerHTML).toContain(
				'<nav class="govuk-pagination" aria-label="Pagination">'
			);
			expect(unprettifiedElement.innerHTML).toContain(
				'aria-label="Page 1" aria-current="page"> 1</a>'
			);
			expect(unprettifiedElement.innerHTML).toContain('aria-label="Page 2"> 2</a>');
			expect(unprettifiedElement.innerHTML).toContain(
				'<span class="govuk-pagination__link-title"> Next'
			);
		});

		it('should render the second page of the personal list with the expected content and pagination', async () => {
			nock('http://test/')
				.get('/appeals/personal-list?pageNumber=2&pageSize=5')
				.reply(200, assignedAppealsPage2);

			const response = await request.get(`${baseUrl}${'?pageNumber=2&pageSize=5'}`);
			const element = parseHtml(response.text);

			expect(element.innerHTML).toMatchSnapshot();
			expect(element.innerHTML).toContain('Your appeals</h1>');
			expect(element.innerHTML).toContain('View another case officer’s appeals</a>');

			const unprettifiedElement = parseHtml(response.text, { skipPrettyPrint: true });

			expect(unprettifiedElement.innerHTML).toContain('Filters</span>');
			expect(unprettifiedElement.innerHTML).toContain('Show cases with status');
			expect(unprettifiedElement.innerHTML).toContain('<option value="all"');
			expect(unprettifiedElement.innerHTML).toContain('<option value="awaiting_transfer"');
			expect(unprettifiedElement.innerHTML).toContain('<option value="event"');
			expect(unprettifiedElement.innerHTML).toContain('<option value="lpa_questionnaire"');
			expect(unprettifiedElement.innerHTML).toContain('<option value="final_comments"');
			expect(unprettifiedElement.innerHTML).toContain('Apply</button>');
			expect(unprettifiedElement.innerHTML).toContain('Clear filter</a>');
			expect(unprettifiedElement.innerHTML).toContain('Appeal reference</th>');
			expect(unprettifiedElement.innerHTML).toContain('Lead or child</th>');
			expect(unprettifiedElement.innerHTML).toContain('Action required</th>');
			expect(unprettifiedElement.innerHTML).toContain('Due by</th>');
			expect(unprettifiedElement.innerHTML).toContain('Case status</th>');
			expect(unprettifiedElement.innerHTML).toContain(
				'<nav class="govuk-pagination" aria-label="Pagination">'
			);
			expect(unprettifiedElement.innerHTML).toContain(
				'<span class="govuk-pagination__link-title"> Previous'
			);
			expect(unprettifiedElement.innerHTML).toContain('aria-label="Page 1"> 1</a>');
			expect(unprettifiedElement.innerHTML).toContain(
				'aria-label="Page 2" aria-current="page"> 2</a>'
			);
		});

		it('should render the second page of the personal list with applied filter, the expected content and pagination', async () => {
			nock('http://test/')
				.get('/appeals/personal-list?pageNumber=2&pageSize=1&status=lpa_questionnaire')
				.reply(200, assignedAppealsPage2);

			const response = await request.get(
				`${baseUrl}${'?pageNumber=2&pageSize=1&appealStatusFilter=lpa_questionnaire'}`
			);
			const element = parseHtml(response.text);

			expect(element.innerHTML).toMatchSnapshot();
			expect(element.innerHTML).toContain('Your appeals</h1>');
			expect(element.innerHTML).toContain('View another case officer’s appeals</a>');

			const unprettifiedElement = parseHtml(response.text, { skipPrettyPrint: true });

			expect(unprettifiedElement.innerHTML).toContain('Filters</span>');
			expect(unprettifiedElement.innerHTML).toContain('Show cases with status</label>');
			expect(unprettifiedElement.innerHTML).toContain('<option value="all"');
			expect(unprettifiedElement.innerHTML).toContain('<option value="awaiting_transfer"');
			expect(unprettifiedElement.innerHTML).toContain('<option value="event"');
			expect(unprettifiedElement.innerHTML).toContain('<option value="lpa_questionnaire" selected');
			expect(unprettifiedElement.innerHTML).toContain('<option value="final_comments"');
			expect(unprettifiedElement.innerHTML).toContain('Apply</button>');
			expect(unprettifiedElement.innerHTML).toContain('Clear filter</a>');
			expect(unprettifiedElement.innerHTML).toContain('Appeal reference</th>');
			expect(unprettifiedElement.innerHTML).toContain('Lead or child</th>');
			expect(unprettifiedElement.innerHTML).toContain('Action required</th>');
			expect(unprettifiedElement.innerHTML).toContain('Due by</th>');
			expect(unprettifiedElement.innerHTML).toContain('Case status</th>');
			expect(unprettifiedElement.innerHTML).toContain(
				'<nav class="govuk-pagination" aria-label="Pagination">'
			);
			expect(unprettifiedElement.innerHTML).toContain(
				'<span class="govuk-pagination__link-title"> Previous'
			);
			expect(unprettifiedElement.innerHTML).toContain('aria-label="Page 1"> 1</a>');
			expect(unprettifiedElement.innerHTML).toContain(
				'aria-label="Page 2" aria-current="page"> 2</a>'
			);
		});

		it('should render the first page of the personal list with applied filter when filter is applied from the second page', async () => {
			nock('http://test/')
				.get(
					'/appeals/personal-list?pageNumber=2&pageSize=30&caseOfficerId=abac693e-4332-4a02-bb21-af05b9fee854&status=awaiting_event'
				)
				.reply(200, assignedAppealsPage2);

			const secondPageResponse = await request.get(
				`${baseUrl}${'?pageNumber=2&pageSize=30&caseOfficerId=abac693e-4332-4a02-bb21-af05b9fee854&appealStatusFilter=awaiting_event'}`
			);
			const secondPageHtml = parseHtml(secondPageResponse.text, {
				skipPrettyPrint: true
			}).innerHTML;

			expect(secondPageHtml).not.toContain('name="pageNumber"');
			expect(secondPageHtml).not.toContain('name="pageSize"');
			expect(secondPageHtml).toContain(
				'<input type="hidden" name="caseOfficerId" value="abac693e-4332-4a02-bb21-af05b9fee854">'
			);
			expect(secondPageHtml).toContain('aria-label="Page 2" aria-current="page"> 2</a>');

			nock('http://test/')
				.get('/appeals/personal-list')
				.query({
					pageNumber: 1,
					pageSize: 30,
					caseOfficerId: 'abac693e-4332-4a02-bb21-af05b9fee854',
					status: 'lpa_questionnaire'
				})
				.reply(200, assignedAppealsPage1);

			const filteredResponse = await request.get(
				`${baseUrl}${'?caseOfficerId=abac693e-4332-4a02-bb21-af05b9fee854&appealStatusFilter=lpa_questionnaire'}`
			);
			const filteredHtml = parseHtml(filteredResponse.text, { skipPrettyPrint: true }).innerHTML;

			expect(filteredHtml).toContain('Appeals assigned to McTest, George</h1>');
			expect(filteredHtml).toContain('<option value="lpa_questionnaire" selected');
			expect(filteredHtml).toContain('aria-label="Page 1" aria-current="page"> 1</a>');
			expect(filteredHtml).toContain('aria-label="Page 2"> 2</a>');
			expect(filteredHtml).toContain('caseOfficerId=abac693e-4332-4a02-bb21-af05b9fee854');
		});

		it('should render the header with navigation containing links to the personal list (with active modifier class), national list, and sign out route', async () => {
			nock('http://test/')
				.get('/appeals/personal-list?pageNumber=1&pageSize=30')
				.reply(200, assignedAppealsPage1);

			const response = await request.get(baseUrl);
			const element = parseHtml(response.text, { rootElement: 'header' });

			expect(element.innerHTML).toMatchSnapshot();

			const headerNavigationHtml = parseHtml(response.text, {
				rootElement: '.pins-header-navigation',
				skipPrettyPrint: true
			}).innerHTML;

			expect(headerNavigationHtml).toContain(
				'<li class="govuk-header__navigation-item govuk-header__navigation-item--active"><a class="govuk-header__link" href="/appeals-service/personal-list">Assigned to me</a>'
			);
			expect(headerNavigationHtml).toContain('href="/appeals-service/all-cases">All cases</a>');
			expect(headerNavigationHtml).toContain(
				'href="/appeals-service/create-a-case">Create a case</a>'
			);
			expect(headerNavigationHtml).toContain('href="/auth/signout">Sign out</a>');
		});

		it('should render a lead status tag in the lead or child column, for appeals linked as a parent', async () => {
			nock('http://test/')
				.get('/appeals/personal-list?pageNumber=1&pageSize=30')
				.reply(200, assignedAppealsPage1);

			const response = await request.get(`${baseUrl}${'?pageNumber=1&pageSize=30'}`);
			const element = parseHtml(response.text);

			expect(element.innerHTML).toMatchSnapshot();
			expect(element.innerHTML).toContain('Your appeals</h1>');
			expect(element.innerHTML).toContain('View another case officer’s appeals</a>');

			const unprettifiedElement = parseHtml(response.text, { skipPrettyPrint: true });

			expect(unprettifiedElement.innerHTML).toContain(
				'href=/appeals-service/appeal-details/28535?backUrl=%2Fappeals-service%2Fpersonal-list%3FpageNumber%3D1%26pageSize%3D30 ' +
					'aria-label="6 0 2 8 5 3 5">6028535</a>' +
					'</strong></td>' +
					'<td class="govuk-table__cell">' +
					'<strong class="govuk-tag govuk-tag--grey">Lead</strong>'
			);
		});

		it('should render a child status tag in the lead or child column, for appeals linked as a child', async () => {
			nock('http://test/')
				.get('/appeals/personal-list?pageNumber=1&pageSize=30')
				.reply(200, assignedAppealsPage1);

			const response = await request.get(`${baseUrl}${'?pageNumber=1&pageSize=30'}`);
			const element = parseHtml(response.text);

			expect(element.innerHTML).toMatchSnapshot();
			expect(element.innerHTML).toContain('Your appeals</h1>');
			expect(element.innerHTML).toContain('View another case officer’s appeals</a>');

			const unprettifiedElement = parseHtml(response.text, { skipPrettyPrint: true });

			expect(unprettifiedElement.innerHTML).toContain(
				'href=/appeals-service/appeal-details/28524?backUrl=%2Fappeals-service%2Fpersonal-list%3FpageNumber%3D1%26pageSize%3D30 ' +
					'aria-label="6 0 2 8 5 2 4">6028524</a>' +
					'</strong></td>' +
					'<td class="govuk-table__cell">' +
					'<strong class="govuk-tag govuk-tag--grey">Child</strong>'
			);
		});

		it('should render an empty cell in the lead or child column, for appeals with no linked appeals (neither parent nor child)', async () => {
			nock('http://test/')
				.get('/appeals/personal-list?pageNumber=1&pageSize=30')
				.reply(200, assignedAppealsPage1);

			const response = await request.get(`${baseUrl}${'?pageNumber=1&pageSize=30'}`);
			const element = parseHtml(response.text);

			expect(element.innerHTML).toMatchSnapshot();
			expect(element.innerHTML).toContain('Your appeals</h1>');
			expect(element.innerHTML).toContain('View another case officer’s appeals</a>');

			const unprettifiedElement = parseHtml(response.text, { skipPrettyPrint: true });

			expect(unprettifiedElement.innerHTML).toContain(
				'/appeals-service/appeal-details/28526?backUrl=%2Fappeals-service%2Fpersonal-list%3FpageNumber%3D1%26pageSize%3D30 ' +
					'aria-label="6 0 2 8 5 2 6">6028526</a>' +
					'</strong></td>' +
					'<td class="govuk-table__cell"></td>'
			);
		});

		it('should render a message when there are no cases assigned to the user', async () => {
			nock('http://test/')
				.get('/appeals/personal-list?pageNumber=1&pageSize=5')
				.reply(200, { items: [], totalItems: 0, page: 1, totalPages: 1, pageSize: 5 });

			const response = await request.get(`${baseUrl}?pageNumber=1&pageSize=5`);
			const element = parseHtml(response.text);

			expect(element.innerHTML).toMatchSnapshot();
			expect(element.innerHTML).toContain('You are not assigned to any appeals</h1>');
			expect(element.innerHTML).toContain('View another case officer’s appeals</a>');

			expect(element.innerHTML).toContain('Search all cases</a>');
		});

		it('should render the first page of another case officer personal list with the expected content and pagination', async () => {
			nock('http://test/')
				.get(
					'/appeals/personal-list?pageNumber=1&pageSize=5&caseOfficerId=abac693e-4332-4a02-bb21-af05b9fee854'
				)
				.reply(200, assignedAppealsPage3);

			const response = await request.get(
				`${baseUrl}${'?pageNumber=1&pageSize=5&caseOfficerId=abac693e-4332-4a02-bb21-af05b9fee854'}`
			);
			const element = parseHtml(response.text);

			expect(element.innerHTML).toMatchSnapshot();
			expect(element.innerHTML).toContain('Appeals assigned to McTest, George</h1>');
			expect(element.innerHTML).toContain('View another case officer’s appeals</a>');

			const unprettifiedElement = parseHtml(response.text, { skipPrettyPrint: true });

			expect(unprettifiedElement.innerHTML).toContain('Filters</span>');
			expect(unprettifiedElement.innerHTML).toContain('Show cases with status</label>');
			expect(unprettifiedElement.innerHTML).toContain('<option value="all"');
			expect(unprettifiedElement.innerHTML).toContain('<option value="lpa_questionnaire"');
			expect(unprettifiedElement.innerHTML).toContain('Apply</button>');
			expect(unprettifiedElement.innerHTML).toContain('Clear filter</a>');
			expect(unprettifiedElement.innerHTML).toContain('Appeal reference</th>');
			expect(unprettifiedElement.innerHTML).toContain('Lead or child</th>');
			expect(unprettifiedElement.innerHTML).toContain('Action required</th>');
			expect(unprettifiedElement.innerHTML).toContain('Due by</th>');
			expect(unprettifiedElement.innerHTML).toContain('Case status</th>');
		});

		it('should render the first page of another case officer personal list with applied filter, the expected content and pagination', async () => {
			nock('http://test/')
				.get(
					'/appeals/personal-list?pageNumber=2&pageSize=1&caseOfficerId=abac693e-4332-4a02-bb21-af05b9fee854&status=lpa_questionnaire'
				)
				.reply(200, assignedAppealsPage2);

			const response = await request.get(
				`${baseUrl}${'?pageNumber=2&pageSize=1&caseOfficerId=abac693e-4332-4a02-bb21-af05b9fee854&appealStatusFilter=lpa_questionnaire'}`
			);
			const element = parseHtml(response.text);

			expect(element.innerHTML).toMatchSnapshot();
			expect(element.innerHTML).toContain('Appeals assigned to McTest, George</h1>');
			expect(element.innerHTML).toContain('View another case officer’s appeals</a>');

			const unprettifiedElement = parseHtml(response.text, { skipPrettyPrint: true });

			expect(unprettifiedElement.innerHTML).toContain('Filters</span>');
			expect(unprettifiedElement.innerHTML).toContain('Show cases with status</label>');
			expect(unprettifiedElement.innerHTML).toContain('<option value="all"');
			expect(unprettifiedElement.innerHTML).toContain('<option value="awaiting_transfer"');
			expect(unprettifiedElement.innerHTML).toContain('<option value="event"');
			expect(unprettifiedElement.innerHTML).toContain('<option value="lpa_questionnaire" selected');
			expect(unprettifiedElement.innerHTML).toContain('<option value="final_comments"');
			expect(unprettifiedElement.innerHTML).toContain('Apply</button>');
			expect(unprettifiedElement.innerHTML).toContain('Clear filter</a>');
			expect(unprettifiedElement.innerHTML).toContain('Appeal reference</th>');
			expect(unprettifiedElement.innerHTML).toContain('Lead or child</th>');
			expect(unprettifiedElement.innerHTML).toContain('Action required</th>');
			expect(unprettifiedElement.innerHTML).toContain('Due by</th>');
			expect(unprettifiedElement.innerHTML).toContain('Case status</th>');
			expect(unprettifiedElement.innerHTML).toContain(
				'<nav class="govuk-pagination" aria-label="Pagination">'
			);
			expect(unprettifiedElement.innerHTML).toContain(
				'<span class="govuk-pagination__link-title"> Previous'
			);
			expect(unprettifiedElement.innerHTML).toContain('aria-label="Page 1"> 1</a>');
			expect(unprettifiedElement.innerHTML).toContain(
				'aria-label="Page 2" aria-current="page"> 2</a>'
			);
		});

		it('should render the first page of another case officer personal list that has no appeals assigned', async () => {
			nock('http://test/')
				.get(
					'/appeals/personal-list?pageNumber=1&pageSize=5&caseOfficerId=abac693e-4332-4a02-bb21-af05b9fee854'
				)
				.reply(200, { items: [], totalItems: 0, page: 1, totalPages: 1, pageSize: 5 });

			const response = await request.get(
				`${baseUrl}${'?pageNumber=1&pageSize=5&caseOfficerId=abac693e-4332-4a02-bb21-af05b9fee854'}`
			);
			const element = parseHtml(response.text);

			expect(element.innerHTML).toMatchSnapshot();

			expect(element.innerHTML).toContain('McTest, George is not assigned to any appeals</h1>');
			expect(element.innerHTML).toContain('View another case officer’s appeals</a>');

			expect(element.innerHTML).toContain('Search all cases</a>');
		});
	});

	describe('mapActionLinksForAppeal', () => {
		const appealId = 1;
		const lpaQuestionnaireId = 1;
		const testCases = [
			{
				name: 'Mark as transferred',
				requiredAction: 'addHorizonReference',
				expectedHtml: {
					caseOfficer: `<a class="govuk-link" href="/appeals-service/appeal-details/${appealId}/change-appeal-type/add-horizon-reference?backUrl=%2Fappeals-service%2Fpersonal-list">Mark as transferred<span class="govuk-visually-hidden"> for appeal ${appealId}</span></a>`
				}
			},
			{
				name: 'Set up site visit',
				requiredAction: 'arrangeSiteVisit',
				expectedHtml: {
					caseOfficer: `<a class="govuk-link" href="/appeals-service/appeal-details/${appealId}/site-visit/schedule-visit?backUrl=%2Fappeals-service%2Fpersonal-list">Set up site visit<span class="govuk-visually-hidden"> for appeal ${appealId}</span></a>`
				}
			},
			{
				name: 'Awaiting appellant update',
				requiredAction: 'awaitingAppellantUpdate',
				expectedHtml: {
					caseOfficer: `<a class="govuk-link" href="/appeals-service/appeal-details/${appealId}/appellant-case?backUrl=%2Fappeals-service%2Fpersonal-list">Awaiting appellant update<span class="govuk-visually-hidden"> for appeal ${appealId}</span></a>`,
					nonCaseOfficer: 'Awaiting appellant update'
				}
			},
			{
				name: 'Awaiting appellant update (procedure type changed during validation via /change-to-part-2 route)',
				requiredAction: 'procedureTypeChangedAwaitingDocuments',
				expectedHtml: {
					caseOfficer: `<a class="govuk-link" href="/appeals-service/appeal-details/${appealId}/appellant-case?backUrl=%2Fappeals-service%2Fpersonal-list">Awaiting appellant update<span class="govuk-visually-hidden"> for appeal ${appealId}</span></a>`,
					nonCaseOfficer: 'Awaiting appellant update'
				}
			},
			{
				name: 'Awaiting final comments',
				requiredAction: 'awaitingFinalComments',
				expectedHtml: {
					caseOfficer: 'Awaiting final comments'
				}
			},
			{
				name: 'Awaiting IP comments',
				requiredAction: 'awaitingIpComments',
				expectedHtml: {
					caseOfficer: `<a class="govuk-link" href="/appeals-service/appeal-details/${appealId}/interested-party-comments?backUrl=%2Fappeals-service%2Fpersonal-list">Awaiting IP comments<span class="govuk-visually-hidden"> for appeal ${appealId}</span></a>`
				}
			},
			{
				name: 'Awaiting LPA questionnaire',
				requiredAction: 'awaitingLpaQuestionnaire',
				expectedHtml: {
					caseOfficer: 'Awaiting LPA questionnaire',
					childAppeal: 'Awaiting LPA questionnaire',
					childEnforcementAppeal: ''
				}
			},
			{
				name: 'Awaiting LPA statement',
				requiredAction: 'awaitingLpaStatement',
				expectedHtml: {
					caseOfficer: `<span>Awaiting LPA statement<span class="govuk-visually-hidden"> for appeal ${appealId}</span></span>`
				}
			},
			{
				name: 'Update questionnaire',
				requiredAction: 'awaitingLpaUpdate',
				expectedHtml: {
					caseOfficer: `<a class="govuk-link" href="/appeals-service/appeal-details/${appealId}/lpa-questionnaire/${lpaQuestionnaireId}?backUrl=%2Fappeals-service%2Fpersonal-list">Update questionnaire<span class="govuk-visually-hidden"> for appeal ${appealId}</span></a>`,
					nonCaseOfficer: 'Update questionnaire',
					childEnforcementAppeal: ''
				}
			},
			{
				name: 'Issue decision',
				requiredAction: 'issueDecision',
				expectedHtml: {
					caseOfficer: `<a class="govuk-link" href="/appeals-service/appeal-details/${appealId}/issue-decision/decision?backUrl=%2Fappeals-service%2Fpersonal-list">Issue decision<span class="govuk-visually-hidden"> for appeal ${appealId}</span></a>`
				}
			},
			{
				name: 'LPA questionnaire overdue',
				requiredAction: 'lpaQuestionnaireOverdue',
				expectedHtml: {
					caseOfficer: 'LPA questionnaire overdue',
					childAppeal: 'LPA questionnaire overdue',
					childEnforcementAppeal: ''
				}
			},
			{
				name: 'Progress case',
				requiredAction: 'progressFromFinalComments',
				expectedHtml: {
					caseOfficer: `<a class="govuk-link" href="/appeals-service/appeal-details/${appealId}/share?backUrl=%2Fappeals-service%2Fpersonal-list">Progress case</a>`
				}
			},
			{
				name: 'Progress to final comments',
				requiredAction: 'progressFromStatements',
				expectedHtml: {
					caseOfficer: `<a class="govuk-link" href="/appeals-service/appeal-details/${appealId}/share?backUrl=%2Fappeals-service%2Fpersonal-list">Progress to final comments<span class="govuk-visually-hidden"> for appeal ${appealId}</span></a>`
				}
			},
			{
				name: 'Review appellant case',
				requiredAction: 'reviewAppellantCase',
				expectedHtml: {
					caseOfficer: `<a class="govuk-link" href="/appeals-service/appeal-details/${appealId}/appellant-case?backUrl=%2Fappeals-service%2Fpersonal-list">Review appellant case<span class="govuk-visually-hidden"> for appeal ${appealId}</span></a>`
				}
			},
			{
				name: 'Review appellant final comments',
				requiredAction: 'reviewAppellantFinalComments',
				expectedHtml: {
					caseOfficer: `<a class="govuk-link" href="/appeals-service/appeal-details/${appealId}/final-comments/appellant?backUrl=%2Fappeals-service%2Fpersonal-list">Review appellant final comments<span class="govuk-visually-hidden"> for appeal ${appealId}</span></a>`
				}
			},
			{
				name: 'Review IP comments',
				requiredAction: 'reviewIpComments',
				expectedHtml: {
					caseOfficer: `<a class="govuk-link" href="/appeals-service/appeal-details/${appealId}/interested-party-comments?backUrl=%2Fappeals-service%2Fpersonal-list">Review IP comments<span class="govuk-visually-hidden"> for appeal ${appealId}</span></a>`
				}
			},
			{
				name: 'Review LPA final comments',
				requiredAction: 'reviewLpaFinalComments',
				expectedHtml: {
					caseOfficer: `<a class="govuk-link" href="/appeals-service/appeal-details/${appealId}/final-comments/lpa?backUrl=%2Fappeals-service%2Fpersonal-list">Review LPA final comments<span class="govuk-visually-hidden"> for appeal ${appealId}</span></a>`
				}
			},
			{
				name: 'Review LPA questionnaire',
				requiredAction: 'reviewLpaQuestionnaire',
				expectedHtml: {
					caseOfficer: `<a class="govuk-link" href="/appeals-service/appeal-details/${appealId}/lpa-questionnaire/${lpaQuestionnaireId}?backUrl=%2Fappeals-service%2Fpersonal-list">Review LPA questionnaire<span class="govuk-visually-hidden"> for appeal ${appealId}</span></a>`,
					nonCaseOfficer: 'Review LPA questionnaire'
				}
			},
			{
				name: 'Review LPA statement',
				requiredAction: 'reviewLpaStatement',
				expectedHtml: {
					caseOfficer: `<a class="govuk-link" href="/appeals-service/appeal-details/${appealId}/lpa-statement?backUrl=%2Fappeals-service%2Fpersonal-list">Review LPA statement<span class="govuk-visually-hidden"> for appeal ${appealId}</span></a>`
				}
			},
			{
				name: 'Share final comments',
				requiredAction: 'shareFinalComments',
				expectedHtml: {
					caseOfficer: `<a class="govuk-link" href="/appeals-service/appeal-details/${appealId}/share?backUrl=%2Fappeals-service%2Fpersonal-list">Share final comments</a>`
				}
			},
			{
				name: 'Share IP comments and statements',
				requiredAction: 'shareCommentsAndStatements',
				expectedHtml: {
					caseOfficer: `<a class="govuk-link" href="/appeals-service/appeal-details/${appealId}/share?backUrl=%2Fappeals-service%2Fpersonal-list">Share comments and statements<span class="govuk-visually-hidden"> for appeal ${appealId}</span></a>`
				}
			},
			{
				name: 'Start case',
				requiredAction: 'startAppeal',
				expectedHtml: {
					caseOfficer: `<a class="govuk-link" href="/appeals-service/appeal-details/${appealId}/start-case/add?backUrl=%2Fappeals-service%2Fpersonal-list">Start case<span class="govuk-visually-hidden"> for appeal ${appealId}</span></a>`,
					nonCaseOfficer: 'Start case',
					childAppeal: ''
				}
			},
			{
				name: 'Update LPA statement',
				requiredAction: 'updateLpaStatement',
				expectedHtml: {
					caseOfficer: `<a class="govuk-link" href="/appeals-service/appeal-details/${appealId}/lpa-statement?backUrl=%2Fappeals-service%2Fpersonal-list">Update LPA statement<span class="govuk-visually-hidden"> for appeal ${appealId}</span></a>`
				}
			},
			{
				name: 'Add number of residential units S78',
				requiredAction: 'addResidencesNetChangeS78',
				expectedHtml: {
					caseOfficer: `<a class="govuk-link" href="/appeals-service/appeal-details/${appealId}/residential-units/new?backUrl=%2Fappeals-service%2Fpersonal-list">Add number of residential units<span class="govuk-visually-hidden"> for appeal ${appealId}</span></a>`
				}
			},
			{
				name: 'Add number of residential units S20',
				requiredAction: 'addResidencesNetChangeS20',
				expectedHtml: {
					caseOfficer: `<a class="govuk-link" href="/appeals-service/appeal-details/${appealId}/residential-units/new?backUrl=%2Fappeals-service%2Fpersonal-list">Add number of residential units<span class="govuk-visually-hidden"> for appeal ${appealId}</span></a>`
				}
			},
			{
				name: 'Awaiting proof of evidence and witnesses',
				requiredAction: 'awaitingProofOfEvidenceAndWitnesses',
				expectedHtml: {
					caseOfficer: 'Awaiting proof of evidence and witnesses'
				}
			},
			{
				name: 'Awaiting LPA proof of evidence and witnesses',
				requiredAction: 'awaitingLpaProofOfEvidenceAndWitnesses',
				expectedHtml: {
					caseOfficer: 'Awaiting LPA proof of evidence and witnesses'
				}
			},
			{
				name: 'Awaiting appellant proof of evidence and witnesses',
				requiredAction: 'awaitingAppellantProofOfEvidenceAndWitnesses',
				expectedHtml: {
					caseOfficer: 'Awaiting appellant proof of evidence and witnesses'
				}
			},
			{
				name: 'Progress to inquiry',
				requiredAction: 'progressToInquiry',
				expectedHtml: {
					caseOfficer: `<a class="govuk-link" href="/appeals-service/appeal-details/${appealId}/share?backUrl=%2Fappeals-service%2Fpersonal-list">Progress to inquiry<span class="govuk-visually-hidden"> for appeal ${appealId}</span></a>`
				}
			},
			{
				name: 'Set up inquiry',
				requiredAction: 'setupInquiry',
				expectedHtml: {
					caseOfficer: `<a class="govuk-link" href="/appeals-service/appeal-details/${appealId}/inquiry/setup/date?backUrl=%2Fappeals-service%2Fpersonal-list">Set up inquiry</a>`
				}
			},
			{
				name: 'Add inquiry address',
				requiredAction: 'addInquiryAddress',
				expectedHtml: {
					caseOfficer: `<a class="govuk-link" href="/appeals-service/appeal-details/${appealId}/inquiry/change/address-details?backUrl=%2Fappeals-service%2Fpersonal-list">Add inquiry address<span class="govuk-visually-hidden"> for appeal ${appealId}</span></a>`
				}
			},
			{
				name: 'Awaiting inquiry',
				requiredAction: 'awaitingEvent',
				expectedHtml: {
					caseOfficer: 'Awaiting inquiry'
				}
			},
			{
				name: 'Awaiting appellant statement',
				requiredAction: 'awaitingAppellantStatement',
				expectedHtml: {
					caseOfficer: 'Awaiting appellant statement'
				}
			},
			{
				name: 'Review appellant statement',
				requiredAction: 'appellantStatementAwaitingReview',
				expectedHtml: {
					caseOfficer: `<a class="govuk-link" href="/appeals-service/appeal-details/${appealId}/appellant-statement?backUrl=%2Fappeals-service%2Fpersonal-list">Review appellant statement</a>`
				}
			},
			{
				name: 'Awaiting Rule 6 partyTest Organisation statement',
				requiredAction: 'awaitingRule6PartyStatement',
				expectedHtml: {
					caseOfficer: 'Awaiting Test Organisation statement'
				}
			},
			{
				name: 'Review Test Organisation Rule 6 party statement',
				requiredAction: 'reviewRule6PartyStatement',
				expectedHtml: {
					caseOfficer: `<a class="govuk-link" href="/appeals-service/appeal-details/${appealId}/rule-6-party-statement/1?backUrl=%2Fappeals-service%2Fpersonal-list">Review Test Organisation statement</a>`
				}
			},
			{
				name: 'Awaiting Rule 6 party Test Organisation proof of evidence and witnesses',
				requiredAction: 'awaitingRule6PartyProofOfEvidence',
				expectedHtml: {
					caseOfficer: 'Awaiting Test Organisation proof of evidence and witnesses'
				}
			},
			{
				name: 'Review Rule 6 party proof of evidence',
				requiredAction: 'reviewRule6PartyProofOfEvidence',
				expectedHtml: {
					caseOfficer: `<a class="govuk-link" href="/appeals-service/appeal-details/${appealId}/proof-of-evidence/rule-6-party/1?backUrl=%2Fappeals-service%2Fpersonal-list">Review Test Organisation proof of evidence and witnesses</a>`
				}
			},
			{
				name: 'Enforcement notice appeal incomplete',
				requiredAction: 'enforcementNoticeAppealIncomplete',
				expectedHtml: {
					caseOfficer: `Enforcement notice invalid<br><a class="govuk-link" href="/appeals-service/appeal-details/${appealId}/appellant-case?backUrl=%2Fappeals-service%2Fpersonal-list">Update case</a>`
				}
			},
			{
				name: 'Enforcement notice appeal incomplete',
				requiredAction: 'enforcementNoticeAppealIncomplete',
				expectedHtml: {
					caseOfficer: `Enforcement notice invalid<br><a class="govuk-link" href="/appeals-service/appeal-details/${appealId}/appellant-case?backUrl=%2Fappeals-service%2Fpersonal-list">Update case</a>`
				}
			}
		];

		for (const testCase of testCases) {
			it(`should return the expected "${testCase.name}" action link HTML when getRequiredActionsForAppeal returns "${testCase.requiredAction}" and "isCaseOfficer" is true`, async () => {
				const result = mapActionLinksForAppeal(
					appealDataToGetRequiredActions[testCase.requiredAction],
					true,
					{ originalUrl: baseUrl }
				);

				expect(result).toContain(testCase.expectedHtml.caseOfficer);
			});

			if ('nonCaseOfficer' in testCase.expectedHtml) {
				it(`should return the expected "${testCase.name}" action link HTML when getRequiredActionsForAppeal returns "${testCase.requiredAction}" and "isCaseOfficer" is false`, async () => {
					const result = mapActionLinksForAppeal(
						appealDataToGetRequiredActions[testCase.requiredAction],
						false,
						{ originalUrl: baseUrl }
					);

					expect(result).toBe(testCase.expectedHtml.nonCaseOfficer);
				});
			}

			if ('childAppeal' in testCase.expectedHtml) {
				it(`should not return an action link HTML when getRequiredActionsForAppeal returns "${testCase.requiredAction}" and "isChildAppeal" is true`, async () => {
					const result = mapActionLinksForAppeal(
						{ ...appealDataToGetRequiredActions[testCase.requiredAction], isChildAppeal: true },
						true,
						{ originalUrl: baseUrl }
					);

					expect(result).toBe(testCase.expectedHtml.childAppeal);
				});
			}

			if ('childEnforcementAppeal' in testCase.expectedHtml) {
				it(`should not return an action link HTML when getRequiredActionsForAppeal returns "${testCase.requiredAction}" and is an enforcement child appeal`, async () => {
					const result = mapActionLinksForAppeal(
						{
							...appealDataToGetRequiredActions[testCase.requiredAction],
							isChildAppeal: true,
							appealType: APPEAL_TYPE.ENFORCEMENT_NOTICE
						},
						true,
						{ originalUrl: baseUrl }
					);

					expect(result).toBe(testCase.expectedHtml.childEnforcementAppeal);
				});
			}
		}

		it('should return an empty string if appealId is undefined', async () => {
			const result = mapActionLinksForAppeal(
				{
					...baseAppealDataToGetRequiredActions,
					appealId: undefined
				},
				true,
				{ originalUrl: baseUrl }
			);

			expect(result).toBe('');
		});

		it('should return an empty string if getRequiredActionsForAppeal returns "reviewLpaQuestionnaire" but lpaQuestionnaireId is null or undefined', async () => {
			const resultForNull = mapActionLinksForAppeal(
				{
					...baseAppealDataToGetRequiredActions,
					lpaQuestionnaireId: null
				},
				true,
				{ originalUrl: baseUrl }
			);

			expect(resultForNull).toBe('');

			const resultForUndefined = mapActionLinksForAppeal(
				{
					...baseAppealDataToGetRequiredActions,
					lpaQuestionnaireId: undefined
				},
				true,
				{ originalUrl: baseUrl }
			);

			expect(resultForUndefined).toBe('');
		});

		describe.each([
			APPEAL_TYPE.S78,
			APPEAL_TYPE.PLANNED_LISTED_BUILDING,
			APPEAL_TYPE.ADVERTISEMENT
		])('Appeal type %s', (appealType) => {
			it.each([
				[APPEAL_CASE_PROCEDURE.WRITTEN, false, 'final comments'],
				[APPEAL_CASE_PROCEDURE.HEARING, false, 'hearing ready to set up'],
				[APPEAL_CASE_PROCEDURE.HEARING, true, 'awaiting hearing'],
				[APPEAL_CASE_PROCEDURE.INQUIRY, false, 'proof of evidence and witnesses']
			])(
				'should return progressFromStatements link with correct copy when procedure type is %s and hearing set up is %s and there are no statements or comments',
				(procedureType, hearingSetUp, expectedText) => {
					const appealData = appealDataToGetRequiredActions['progressFromStatements'];

					const expectedHtml = {
						caseOfficer:
							`<a class="govuk-link" href="/appeals-service/appeal-details/${appealData.appealId}/share?backUrl=%2Fappeals-service%2Fpersonal-list">Progress to ` +
							expectedText +
							`<span class="govuk-visually-hidden"> for appeal ${appealData.appealId}</span></a>`
					};

					const result = mapActionLinksForAppeal(
						{
							...appealData,
							appealType: appealType,
							procedureType: procedureType,
							appealStatus: APPEAL_CASE_STATUS.STATEMENTS,
							isHearingSetup: hearingSetUp,
							documentationSummary: {}
						},
						true,
						{ originalUrl: baseUrl }
					);

					expect(result).toContain(expectedHtml.caseOfficer);
				}
			);
		});

		describe.each([
			APPEAL_TYPE.ENFORCEMENT_NOTICE,
			APPEAL_TYPE.ENFORCEMENT_LISTED_BUILDING,
			APPEAL_TYPE.LAWFUL_DEVELOPMENT_CERTIFICATE
		])('Appeal type %s', (appealType) => {
			it.each([
				[APPEAL_CASE_PROCEDURE.WRITTEN, false, 'final comments'],
				[APPEAL_CASE_PROCEDURE.HEARING, false, 'final comments'],
				[APPEAL_CASE_PROCEDURE.HEARING, true, 'final comments'],
				[APPEAL_CASE_PROCEDURE.INQUIRY, false, 'final comments']
			])(
				'should return progressFromStatements banner with correct copy when procedure type is %s and hearing set up is %s and there are no statements or comments',
				(procedureType, hearingSetUp, expectedText) => {
					const appealData = appealDataToGetRequiredActions['progressFromStatements'];

					const expectedHtml = {
						caseOfficer:
							`<a class="govuk-link" href="/appeals-service/appeal-details/${appealData.appealId}/share?backUrl=%2Fappeals-service%2Fpersonal-list">Progress to ` +
							expectedText +
							`<span class="govuk-visually-hidden"> for appeal ${appealData.appealId}</span></a>`
					};

					const result = mapActionLinksForAppeal(
						{
							...appealData,
							appealType: appealType,
							procedureType: procedureType,
							appealStatus: APPEAL_CASE_STATUS.STATEMENTS,
							isHearingSetup: hearingSetUp,
							documentationSummary: {}
						},
						true,
						{ originalUrl: baseUrl }
					);

					expect(result).toContain(expectedHtml.caseOfficer);
				}
			);
		});
	});

	describe('getRequiredActionsForAppeal', () => {
		it('should return the "addHearingAddress" ("Add hearing address") action for both the "detail" and "summary" views when hearing data is present but no hearing address has been added', () => {
			const appealWithHearingButNoAddress = {
				...appealData,
				appealStatus: APPEAL_CASE_STATUS.EVENT,
				procedureType: APPEAL_CASE_PROCEDURE.HEARING,
				// used by the "detail" view
				hearing: {
					...appealData.hearing,
					addressId: null,
					address: null
				},
				// used by the "summary" view
				isHearingSetup: true,
				hasHearingAddress: false
			};

			const detailActions = getRequiredActionsForAppeal(appealWithHearingButNoAddress, 'detail');
			const summaryActions = getRequiredActionsForAppeal(appealWithHearingButNoAddress, 'summary');

			expect(detailActions).toEqual(['addHearingAddress']);
			expect(summaryActions).toEqual(['addHearingAddress']);
			expect(detailActions).toEqual(summaryActions);
		});
	});
});
