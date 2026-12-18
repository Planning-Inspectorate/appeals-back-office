/** @typedef {import('#mappers/mapper-factory.js').MappingRequest} MappingRequest */
/** @typedef {import('@pins/appeals.api').Appeals.StateStub} StateStub */
/** @typedef {import('@pins/appeals.api').Schema.AppealStatus} AppealStatus */

/**
 *
 * @param {{ appeal: { appealStatus?: Pick<AppealStatus, 'status' | 'valid' | 'isDeleted'>[] } }} data
 * @returns {string[]}
 */
export function mapCompletedStateList(data) {
	return (
		data.appeal.appealStatus
			?.filter(({ valid, isDeleted }) => !valid && !isDeleted)
			.map(({ status }) => status) || []
	);
}
