// @ts-nocheck
import { mapAppellantFinalComments } from '#lib/mappers/data/appeal/submappers/appellant-final-comments.mapper.js';
import { mapLPAFinalComments } from '#lib/mappers/data/appeal/submappers/lpa-final-comments.mapper.js';
import { APPEAL_TYPE } from '@pins/appeals/constants/common.js';

describe('appellant-final-comments.mapper', () => {
	const mockRequest = {
		originalUrl: '/appeals-service/appeal-details/8526',
		query: {},
		params: { appealId: 8526 }
	};
	const data = {
		currentRoute: '/test',
		appealDetails: {
			appealId: 8526,
			appealReference: '6008526',
			appealType: 'Planning appeal',
			createdAt: '2025-06-09T10:54:51.201Z',
			validAt: '2024-08-09T10:54:41.225Z',
			startedAt: '2025-06-08T23:00:00.000Z',
			documentationSummary: {
				appellantCase: {
					status: 'Valid',
					dueDate: null,
					receivedAt: '2025-06-09T10:54:51.201Z'
				},
				appellantFinalComments: {
					status: 'not_received',
					receivedAt: null,
					representationStatus: null
				}
			}
		},
		request: mockRequest
	};

	it('should display appellant final comments row if the procedure type is written', () => {
		data.appealDetails.procedureType = 'Written';
		const result = mapAppellantFinalComments(data);
		expect(result).toEqual(
			expect.objectContaining({
				display: {
					tableItem: [
						{ text: 'Appellant final comments' },
						{ text: 'Awaiting final comments' },
						{ text: 'Due by ' },
						expect.objectContaining({
							classes: 'govuk-!-text-align-right',
							html: ''
						})
					]
				},
				id: 'appellant-final-comments'
			})
		);
	});

	it('should not display appellant final comments row if the procedure type is hearing - non ldcEnfDisc', () => {
		data.appealDetails.procedureType = 'Hearing';
		const result = mapAppellantFinalComments(data);
		expect(result).toEqual({ id: 'start-case-date', display: {} });
	});

	test.each([
		[APPEAL_TYPE.ENFORCEMENT_NOTICE],
		[APPEAL_TYPE.ENFORCEMENT_LISTED_BUILDING],
		[APPEAL_TYPE.LAWFUL_DEVELOPMENT_CERTIFICATE]
	])(
		`should display appellant final comments row if the procedure type is hearing - %s`,
		(appealType) => {
			data.appealDetails.procedureType = 'Hearing';
			data.appealDetails.appealType = appealType;
			const result = mapAppellantFinalComments(data);
			expect(result).toEqual(
				expect.objectContaining({
					display: {
						tableItem: [
							{ text: 'Appellant final comments' },
							{ text: 'Awaiting final comments' },
							{ text: 'Due by ' },
							expect.objectContaining({
								classes: 'govuk-!-text-align-right',
								html: ''
							})
						]
					},
					id: 'appellant-final-comments'
				})
			);
		}
	);
	test.each([
		[APPEAL_TYPE.DISCONTINUANCE_NOTICE],
		[APPEAL_TYPE.TREE_PRESERVATION_ORDER],
		[APPEAL_TYPE.TREE_REPLACEMENT_NOTICE],
		[APPEAL_TYPE.HIGH_HEDGES],
		[APPEAL_TYPE.HEDGEROWS],
		[APPEAL_TYPE.ENVIRONMENTAL]
	])(
		'should display appellant final comments row if the procedure type is hearing %s',
		(appealType) => {
			data.appealDetails.procedureType = 'Hearing';
			data.appealDetails.appealType = appealType;
			const result = mapLPAFinalComments(data);
			expect(result.id).toBe('lpa-final-comments');
			expect(result.display.tableItem[1]).toEqual({ text: 'No documents' });
			expect(result.display.tableItem[1]).not.toEqual({ text: expect.stringContaining('Date') });
		}
	);
});
