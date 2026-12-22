import { getCostDocumentCounts } from '#endpoints/documents/documents.service.js';
import { isGenericAppealType } from '@pins/appeals/utils/appeal-type-checks.js';
import { APPEAL_CASE_STATUS } from '@planning-inspectorate/data-model';

/** @typedef {import('@pins/appeals.api').Schema.Appeal} Appeal */
/** @typedef {import('@pins/appeals').CostsDecision} CostsDecision */
/** @typedef {import('#db-client/models.ts').AppealModel } AppealModel */
/** @typedef {import('#db-client/models.ts').AppealStatusModel } AppealStatusModel */

/**
 * @param {{id: AppealModel['id'], currentStatus: string, appealType?: { key?: string | null } | null }} appeal
 * @returns {Promise<CostsDecision>}
 * */
export const formatCostsDecision = async (appeal) => {
	const costsFolderCounts = await getCostDocumentCounts(appeal.id);
	const costsDecision = costsFolderCounts.reduce((costsDecision, folder) => {
		const costsType = folder.path.replace('costs/', '');
		const documentCount = folder._count.documents;
		return { ...costsDecision, [costsType]: documentCount };
	}, {});
	const appealIsCompleteOrWithdrawn =
		appeal.currentStatus === APPEAL_CASE_STATUS.COMPLETE ||
		appeal.currentStatus === APPEAL_CASE_STATUS.WITHDRAWN;
	const isGeneric = isGenericAppealType(appeal.appealType?.key);

	const {
		// @ts-ignore
		appellantCostsApplication = 0,
		// @ts-ignore
		appellantCostsWithdrawal = 0,
		// @ts-ignore
		appellantCostsDecisionLetter = 0,
		// @ts-ignore
		lpaCostsApplication = 0,
		// @ts-ignore
		lpaCostsWithdrawal = 0,
		// @ts-ignore
		lpaCostsDecisionLetter = 0
	} = ((appealIsCompleteOrWithdrawn || isGeneric) && costsDecision) || {};

	const awaitingAppellantCostsDecision =
		appellantCostsDecisionLetter === 0 && appellantCostsApplication > appellantCostsWithdrawal;
	const awaitingLpaCostsDecision =
		lpaCostsDecisionLetter === 0 && lpaCostsApplication > lpaCostsWithdrawal;

	return { awaitingAppellantCostsDecision, awaitingLpaCostsDecision };
};
