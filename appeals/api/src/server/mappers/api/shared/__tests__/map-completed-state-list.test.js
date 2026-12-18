import { mapCompletedStateList } from '../map-completed-state-list.js';

describe('mapCompletedStateList', () => {
	it('returns an empty list when appealStatus is missing', () => {
		expect(mapCompletedStateList({ appeal: {} })).toEqual([]);
	});

	it('returns statuses that are invalid and not deleted', () => {
		const data = {
			appeal: {
				appealStatus: [
					{ status: 'assign_case_officer', valid: false, isDeleted: false },
					{ status: 'validation', valid: false, isDeleted: true },
					{ status: 'ready_to_start', valid: true, isDeleted: false }
				]
			}
		};

		expect(mapCompletedStateList(data)).toEqual(['assign_case_officer']);
	});

	it('excludes valid statuses', () => {
		const data = {
			appeal: {
				appealStatus: [
					{ status: 'assign_case_officer', valid: false, isDeleted: false },
					{ status: 'validation', valid: true, isDeleted: false }
				]
			}
		};

		expect(mapCompletedStateList(data)).toEqual(['assign_case_officer']);
	});

	it('excludes deleted statuses', () => {
		const data = {
			appeal: {
				appealStatus: [
					{ status: 'assign_case_officer', valid: false, isDeleted: true },
					{ status: 'validation', valid: false, isDeleted: false }
				]
			}
		};

		expect(mapCompletedStateList(data)).toEqual(['validation']);
	});

	it('returns an empty list when appealStatus is empty', () => {
		const data = { appeal: { appealStatus: [] } };

		expect(mapCompletedStateList(data)).toEqual([]);
	});
});
