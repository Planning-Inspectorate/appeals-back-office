// @ts-nocheck
import { createDateInputValidatorChain } from '../date-input.validator.js';

const runChain = async (middlewares, body = {}) => {
	const req = { body };
	const res = {};
	for (const mw of middlewares) {
		await new Promise((resolve, reject) => {
			mw(req, res, (err) => (err ? reject(err) : resolve()));
		});
	}
	return req.errors;
};

describe('createDateInputValidatorChain', () => {
	it('accepts any real date when constraint is "none"', async () => {
		const chain = createDateInputValidatorChain({
			fieldNamePrefix: 'test-date',
			messageFieldNamePrefix: 'test date',
			constraint: 'none'
		});

		const futureErrors = await runChain(chain, {
			'test-date-day': '15',
			'test-date-month': '6',
			'test-date-year': '2099'
		});
		expect(futureErrors).toBeUndefined();

		const invalidErrors = await runChain(chain, {
			'test-date-day': '31',
			'test-date-month': '2',
			'test-date-year': '2025'
		});
		expect(Object.values(invalidErrors)[0].msg).toContain('must be a real date');
	});

	it('rejects future dates when constraint is "past"', async () => {
		const chain = createDateInputValidatorChain({
			fieldNamePrefix: 'test-date',
			messageFieldNamePrefix: 'test date',
			constraint: 'past'
		});

		const pastErrors = await runChain(chain, {
			'test-date-day': '10',
			'test-date-month': '5',
			'test-date-year': '2020'
		});
		expect(pastErrors).toBeUndefined();

		const futureErrors = await runChain(chain, {
			'test-date-day': '10',
			'test-date-month': '5',
			'test-date-year': '2099'
		});
		expect(Object.values(futureErrors)[0].msg).toContain('must be in the past');
	});

	it('rejects future dates when constraint is "pastOrToday"', async () => {
		const chain = createDateInputValidatorChain({
			fieldNamePrefix: 'test-date',
			messageFieldNamePrefix: 'test date',
			constraint: 'pastOrToday'
		});

		const futureErrors = await runChain(chain, {
			'test-date-day': '10',
			'test-date-month': '5',
			'test-date-year': '2099'
		});
		expect(Object.values(futureErrors)[0].msg).toContain('today or in the past');
	});

	it('rejects past dates when constraint is "future"', async () => {
		const chain = createDateInputValidatorChain({
			fieldNamePrefix: 'test-date',
			messageFieldNamePrefix: 'test date',
			constraint: 'future'
		});

		const futureErrors = await runChain(chain, {
			'test-date-day': '10',
			'test-date-month': '5',
			'test-date-year': '2099'
		});
		expect(futureErrors).toBeUndefined();

		const pastErrors = await runChain(chain, {
			'test-date-day': '10',
			'test-date-month': '5',
			'test-date-year': '2020'
		});
		expect(Object.values(pastErrors)[0].msg).toContain('must be in the future');
	});

	it('includes business day validator when mustBeBusinessDay is true', () => {
		const withoutBusinessDay = createDateInputValidatorChain({
			fieldNamePrefix: 'test-date',
			constraint: 'future',
			mustBeBusinessDay: false
		});
		const withBusinessDay = createDateInputValidatorChain({
			fieldNamePrefix: 'test-date',
			constraint: 'future',
			mustBeBusinessDay: true
		});

		expect(withBusinessDay.length).toBe(withoutBusinessDay.length + 1);
	});
});
