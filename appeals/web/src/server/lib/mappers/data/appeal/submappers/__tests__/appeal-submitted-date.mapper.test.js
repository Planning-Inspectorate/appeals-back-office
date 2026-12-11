// @ts-nocheck
import { mapAppealSubmittedDate } from '#lib/mappers/data/appeal/submappers/appeal-submitted-date.mapper.js';
import { APPEAL_TYPE } from '@pins/appeals/constants/common.js';

describe('appeal-submitted-date.mapper', () => {
	it('should contain formatted date and Change link for generic appeal when user has updateCase permission', () => {
		const mappedData = mapAppealSubmittedDate({
			appealDetails: {
				appealType: APPEAL_TYPE.TREE_PRESERVATION_ORDER,
				createdAt: '2026-09-19T00:00:00.000Z'
			},
			currentRoute: '/appeals-service/appeal-details/1',
			userHasUpdateCasePermission: true
		});

		expect(mappedData).toEqual({
			id: 'appeal-submitted-date',
			display: {
				summaryListItem: {
					key: {
						text: 'Appeal submitted date'
					},
					value: {
						text: '19 September 2026'
					},
					actions: {
						items: [
							{
								href: '/appeals-service/appeal-details/1/appeal-submitted-date/change',
								text: 'Change',
								visuallyHiddenText: 'Appeal submitted date',
								attributes: {
									'data-cy': 'change-appeal-submitted-date'
								}
							}
						]
					},
					classes: 'appeal-submitted-date'
				}
			}
		});
	});

	it('should not contain actions for non-generic appeal even when user has updateCase permission', () => {
		const mappedData = mapAppealSubmittedDate({
			appealDetails: {
				appealType: APPEAL_TYPE.S78,
				createdAt: '2026-09-19T00:00:00.000Z'
			},
			currentRoute: '/appeals-service/appeal-details/1',
			userHasUpdateCasePermission: true
		});

		expect(mappedData.display.summaryListItem.actions.items).toEqual([]);
	});

	it('should not contain actions when user lacks updateCase permission', () => {
		const mappedData = mapAppealSubmittedDate({
			appealDetails: {
				appealType: APPEAL_TYPE.TREE_PRESERVATION_ORDER,
				createdAt: '2026-09-19T00:00:00.000Z'
			},
			currentRoute: '/appeals-service/appeal-details/1',
			userHasUpdateCasePermission: false
		});

		expect(mappedData.display.summaryListItem.actions.items).toEqual([]);
	});

	it('should return "No date" when createdAt is not present', () => {
		const mappedData = mapAppealSubmittedDate({
			appealDetails: {
				appealType: APPEAL_TYPE.TREE_PRESERVATION_ORDER
			},
			currentRoute: '/appeals-service/appeal-details/1',
			userHasUpdateCasePermission: false
		});

		expect(mappedData.display.summaryListItem.value.text).toBe('No date');
	});
});
