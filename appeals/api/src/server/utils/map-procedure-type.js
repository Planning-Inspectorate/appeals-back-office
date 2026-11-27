import { PROCEDURE_TYPE_KEY, PROCEDURE_TYPE_LABEL } from '@pins/appeals/constants/common.js';

/**
 * @param {string} procedureType
 * @returns {string}
 */
export const mapProcedureTypeForTemplate = (procedureType) => {
	switch (procedureType) {
		case PROCEDURE_TYPE_KEY.WRITTEN:
			return PROCEDURE_TYPE_LABEL.WRITTEN.toLowerCase();
		case PROCEDURE_TYPE_KEY.WRITTEN_PART_1:
			return PROCEDURE_TYPE_LABEL.WRITTEN_PART_1.toLowerCase();
		case PROCEDURE_TYPE_KEY.WRITTEN_PART_2:
			return PROCEDURE_TYPE_LABEL.WRITTEN_PART_2.toLowerCase();
		case PROCEDURE_TYPE_KEY.HEARING:
			return PROCEDURE_TYPE_LABEL.HEARING.toLowerCase();
		case PROCEDURE_TYPE_KEY.INQUIRY:
			return PROCEDURE_TYPE_LABEL.INQUIRY.toLowerCase();
		default:
			throw new Error(`Unsupported procedure type for notification template: ${procedureType}`);
	}
};
