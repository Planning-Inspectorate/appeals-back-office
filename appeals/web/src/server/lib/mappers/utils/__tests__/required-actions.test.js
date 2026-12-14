// @ts-nocheck
/* eslint-disable jest/expect-expect */
import { appealData, appealDataEnforcementNotice } from '#testing/app/fixtures/referencedata.js';
import { APPEAL_TYPE, PROCEDURE_TYPE_NAME } from '@pins/appeals/constants/common.js';
import { APPEAL_CASE_PROCEDURE, APPEAL_CASE_STATUS } from '@planning-inspectorate/data-model';
import { addDays } from 'date-fns';
import { canDisplayAction, getRequiredActionsForAppeal } from '../required-actions.js';
describe('required actions', () => {
	describe('canDisplayAction', () => {
		it('returns true for non-child appeals', () => {
			expect(
				canDisplayAction({
					appealStatus: APPEAL_CASE_STATUS.EVENT,
					appealType: APPEAL_TYPE.ENFORCEMENT_NOTICE,
					isChildAppeal: false
				})
			).toBe(true);
		});
		it.each([
			[
				'true for non-enforcement child appeal in status VALIDATION, validation on each appeal',
				APPEAL_CASE_STATUS.VALIDATION,
				APPEAL_TYPE.S78,
				true
			],
			[
				'false for enforcement notice child appeal in status VALIDATION, validation only on the lead',
				APPEAL_CASE_STATUS.VALIDATION,
				APPEAL_TYPE.ENFORCEMENT_NOTICE,
				false
			],
			[
				'true for child appeal in status AWAITING_TRANSFER, awaiting transfer on each appeal',
				APPEAL_CASE_STATUS.AWAITING_TRANSFER,
				APPEAL_TYPE.ENFORCEMENT_NOTICE,
				true
			],
			[
				'true for non-enforcement child appeal in status LPA_QUESTIONNAIRE, lpaq on each appeal',
				APPEAL_CASE_STATUS.LPA_QUESTIONNAIRE,
				APPEAL_TYPE.S78,
				true
			],
			[
				'false for enforcement notice child appeal in status LPA_QUESTIONNAIRE, lpaq only submitted on the lead',
				APPEAL_CASE_STATUS.LPA_QUESTIONNAIRE,
				APPEAL_TYPE.ENFORCEMENT_NOTICE,
				false
			],
			[
				'false for child appeal in status EVENT, event only set up on the lead',
				APPEAL_CASE_STATUS.EVENT,
				APPEAL_TYPE.S78,
				false
			],
			[
				'false for child appeal in any other status',
				APPEAL_CASE_STATUS.COMPLETE,
				APPEAL_TYPE.S78,
				false
			]
		])('returns %s', (_, appealStatus, appealType, expectedResult) => {
			expect(
				canDisplayAction({
					appealStatus,
					appealType,
					isChildAppeal: true
				})
			).toBe(expectedResult);
		});
	});

	describe('getRequiredActionsForAppeal', () => {
		const pastDate = '2025-01-06T23:59:00.000Z';
		const futureDate = '3000-01-06T23:59:00.000Z';

		it('should return "assignCaseOfficer" if appeal status is "ASSIGN_CASE_OFFICER"', () => {
			expect(
				getRequiredActionsForAppeal(
					{
						...appealData,
						appealStatus: APPEAL_CASE_STATUS.ASSIGN_CASE_OFFICER
					},
					'detail'
				)
			).toEqual(['assignCaseOfficer']);
		});

		it('should return "startAppeal" if appeal status is "READY_TO_START"', () => {
			expect(
				getRequiredActionsForAppeal(
					{
						...appealData,
						appealStatus: APPEAL_CASE_STATUS.READY_TO_START
					},
					'detail'
				)
			).toEqual(['startAppeal']);
		});

		it('should return "startAppeal" if appeal status is "READY_TO_START" and appeal is S78 expedited', () => {
			expect(
				getRequiredActionsForAppeal(
					{
						...appealData,
						appealStatus: APPEAL_CASE_STATUS.READY_TO_START,
						isS78Expedited: true
					},
					'detail'
				)
			).toEqual(['startAppeal']);
		});

		it('should return "addHorizonReference" if appeal status is "AWAITING_TRANSFER"', () => {
			expect(
				getRequiredActionsForAppeal(
					{
						...appealData,
						appealStatus: APPEAL_CASE_STATUS.AWAITING_TRANSFER
					},
					'detail'
				)
			).toEqual(['addHorizonReference']);
		});

		it('should return "arrangeSiteVisit" if appeal status is "EVENT" and no siteVisit exists', () => {
			expect(
				getRequiredActionsForAppeal(
					{
						...appealData,
						siteVisit: undefined,
						appealStatus: APPEAL_CASE_STATUS.EVENT
					},
					'detail'
				)
			).toEqual(['arrangeSiteVisit']);
		});

		it('should return "arrangeSiteVisit" if appeal procedure is null, appeal status is "EVENT" and no siteVisit exists', () => {
			expect(
				getRequiredActionsForAppeal(
					{
						...appealData,
						procedureType: null,
						siteVisit: undefined,
						appealStatus: APPEAL_CASE_STATUS.EVENT
					},
					'detail'
				)
			).toEqual(['arrangeSiteVisit']);
		});

		it('should return "arrangeSiteVisit" if appeal procedure is "writtenPart1", appeal status is "EVENT" and no siteVisit exists', () => {
			expect(
				getRequiredActionsForAppeal(
					{
						...appealData,
						procedureType: 'writtenPart1',
						siteVisit: undefined,
						appealStatus: APPEAL_CASE_STATUS.EVENT
					},
					'detail'
				)
			).toEqual(['arrangeSiteVisit']);
		});

		it('should return "arrangeSiteVisit" if appeal procedure is "writtenPart2", appeal status is "EVENT" and no siteVisit exists', () => {
			expect(
				getRequiredActionsForAppeal(
					{
						...appealData,
						procedureType: 'writtenPart2',
						siteVisit: undefined,
						appealStatus: APPEAL_CASE_STATUS.EVENT
					},
					'detail'
				)
			).toEqual(['arrangeSiteVisit']);
		});

		it('should return "issueDecision" if appeal status is "ISSUE_DETERMINATION"', () => {
			expect(
				getRequiredActionsForAppeal(
					{
						...appealData,
						appealStatus: APPEAL_CASE_STATUS.ISSUE_DETERMINATION
					},
					'detail'
				)
			).toEqual(['issueDecision']);
		});

		it.each(['Planning appeal', 'Planning listed building and conservation area appeal'])(
			'should return "addResidencesNetChange" if number of residences net change has not been provided and is %s',
			(appealType) => {
				expect(
					getRequiredActionsForAppeal(
						{
							...appealData,
							appealType: appealType,
							appealStatus: APPEAL_CASE_STATUS.COMPLETE,
							completedStateList: ['lpa_questionnaire'],
							numberOfResidencesNetChange: null
						},
						'detail'
					)
				).toEqual(['addResidencesNetChange']);
			}
		);

		describe('when appeal status is "VALIDATION"', () => {
			const appealDataWithValidationStatus = {
				...appealData,
				procedureType: null,
				appealStatus: APPEAL_CASE_STATUS.VALIDATION
			};
			it.each([
				['hearing', PROCEDURE_TYPE_NAME.HEARING, 'reviewAppellantCase'],
				['inquiry', PROCEDURE_TYPE_NAME.INQUIRY, 'reviewAppellantCase'],
				[
					'written Part 2',
					PROCEDURE_TYPE_NAME.WRITTEN_PART_2,
					'procedureTypeChangedAwaitingDocuments'
				]
			])(
				'should return %s for an eligible expedited appeal changed to %s',
				(_, procedureType, expectedAction) => {
					expect(
						getRequiredActionsForAppeal(
							{
								...appealDataWithValidationStatus,
								isS78Expedited: true,
								procedureType: procedureType,
								documentationSummary: {
									...appealDataWithValidationStatus.documentationSummary,
									appellantCase: {
										...appealDataWithValidationStatus.documentationSummary.appellantCase,
										dueDate: futureDate,
										status: 'received'
									}
								}
							},
							'detail'
						)
					).toEqual([expectedAction]);
				}
			);

			it('should return "reviewAppellantCase" for an appeal that is not eligible for expedited processing and has not gone through the change to part 2 flow', () => {
				expect(
					getRequiredActionsForAppeal(
						{
							...appealDataWithValidationStatus,
							isS78Expedited: true,
							procedureType: PROCEDURE_TYPE_NAME.WRITTEN,
							documentationSummary: {
								...appealDataWithValidationStatus.documentationSummary,
								appellantCase: {
									...appealDataWithValidationStatus.documentationSummary.appellantCase,
									dueDate: futureDate,
									status: 'received'
								}
							}
						},
						'detail'
					)
				).toEqual(['reviewAppellantCase']);
			});

			it('should return "reviewAppellantCase" for an appeal that is not eligible for expedited processing', () => {
				expect(
					getRequiredActionsForAppeal(
						{
							...appealDataWithValidationStatus,
							isS78Expedited: false,
							procedureTypeId: null,
							documentationSummary: {
								...appealDataWithValidationStatus.documentationSummary,
								appellantCase: {
									...appealDataWithValidationStatus.documentationSummary.appellantCase,
									dueDate: futureDate,
									status: 'received'
								}
							}
						},
						'detail'
					)
				).toEqual(['reviewAppellantCase']);
			});

			it('should return "appellantCaseOverdue" if the appellant case due date has passed', () => {
				expect(
					getRequiredActionsForAppeal(
						{
							...appealDataWithValidationStatus,
							documentationSummary: {
								...appealDataWithValidationStatus.documentationSummary,
								appellantCase: {
									...appealDataWithValidationStatus.documentationSummary.appellantCase,
									dueDate: pastDate
								}
							}
						},
						'detail'
					)
				).toEqual(['appellantCaseOverdue']);
			});

			it('should return "awaitingAppellantUpdate" if the appellant case due date has not passed, and the appellant case is marked as incomplete', () => {
				expect(
					getRequiredActionsForAppeal(
						{
							...appealDataWithValidationStatus,
							documentationSummary: {
								...appealDataWithValidationStatus.documentationSummary,
								appellantCase: {
									...appealDataWithValidationStatus.documentationSummary.appellantCase,
									dueDate: futureDate,
									status: 'Incomplete'
								}
							}
						},
						'detail'
					)
				).toEqual(['awaitingAppellantUpdate']);
			});

			it('should return "reviewAppellantCase" if the appellant case due date has not passed, and the appellant case has been received and is not marked as incomplete', () => {
				expect(
					getRequiredActionsForAppeal(
						{
							...appealDataWithValidationStatus,
							documentationSummary: {
								...appealDataWithValidationStatus.documentationSummary,
								appellantCase: {
									...appealDataWithValidationStatus.documentationSummary.appellantCase,
									dueDate: futureDate,
									status: 'received'
								}
							}
						},
						'detail'
					)
				).toEqual(['reviewAppellantCase']);
			});

			it('should return "enforcementNoticeAppealIncomplete" if: the appeal is an Enforcement Notice, the enforcement notice is invalid, appellant case due date has not passed, and the appellant case is marked as incomplete', async () => {
				expect(
					getRequiredActionsForAppeal(
						{
							...{
								...appealDataEnforcementNotice,
								enforcementNoticeInvalid: 'yes',
								appealStatus: APPEAL_CASE_STATUS.VALIDATION,
								procedureType: null
							},
							documentationSummary: {
								...appealDataWithValidationStatus.documentationSummary,
								appellantCase: {
									...appealDataWithValidationStatus.documentationSummary.appellantCase,
									dueDate: futureDate,
									status: 'Incomplete'
								}
							}
						},
						'detail'
					)
				).toEqual(['enforcementNoticeAppealIncomplete']);
			});
		});

		describe('when appeal status is "LPA_QUESTIONNAIRE"', () => {
			const appealDataWithLPAQuestionnaireStatus = {
				...appealData,
				appealStatus: APPEAL_CASE_STATUS.LPA_QUESTIONNAIRE
			};

			it('should return "reviewLpaQuestionnaire" if the lpa questionnaire has been received, and is not marked as incomplete, and the lpa questionnaire due date has not passed', () => {
				expect(
					getRequiredActionsForAppeal(
						{
							...appealDataWithLPAQuestionnaireStatus,
							documentationSummary: {
								...appealDataWithLPAQuestionnaireStatus.documentationSummary,
								lpaQuestionnaire: {
									...appealDataWithLPAQuestionnaireStatus.documentationSummary.lpaQuestionnaire,
									status: 'received',
									dueDate: futureDate
								}
							}
						},
						'detail'
					)
				).toEqual(['reviewLpaQuestionnaire']);
			});

			it('should return "reviewLpaQuestionnaire" if the lpa questionnaire has been received, and is not marked as incomplete, and the lpa questionnaire due date has passed', () => {
				expect(
					getRequiredActionsForAppeal(
						{
							...appealDataWithLPAQuestionnaireStatus,
							documentationSummary: {
								...appealDataWithLPAQuestionnaireStatus.documentationSummary,
								lpaQuestionnaire: {
									...appealDataWithLPAQuestionnaireStatus.documentationSummary.lpaQuestionnaire,
									status: 'received',
									dueDate: pastDate
								}
							}
						},
						'detail'
					)
				).toEqual(['reviewLpaQuestionnaire']);
			});

			it('should return "awaitingLpaQuestionnaire" if the lpa questionnaire has not been received, and the lpa questionnaire due date has not passed', () => {
				expect(
					getRequiredActionsForAppeal(
						{
							...appealDataWithLPAQuestionnaireStatus,
							documentationSummary: {
								...appealDataWithLPAQuestionnaireStatus.documentationSummary,
								lpaQuestionnaire: {
									...appealDataWithLPAQuestionnaireStatus.documentationSummary.lpaQuestionnaire,
									status: 'not_received',
									dueDate: futureDate
								}
							}
						},
						'detail'
					)
				).toEqual(['awaitingLpaQuestionnaire']);
			});

			it('should return "lpaQuestionnaireOverdue" if the lpa questionnaire has not been received, and the lpa questionnaire due date has passed', () => {
				expect(
					getRequiredActionsForAppeal(
						{
							...appealDataWithLPAQuestionnaireStatus,
							documentationSummary: {
								...appealDataWithLPAQuestionnaireStatus.documentationSummary,
								lpaQuestionnaire: {
									...appealDataWithLPAQuestionnaireStatus.documentationSummary.lpaQuestionnaire,
									status: 'not_received',
									dueDate: pastDate
								}
							}
						},
						'detail'
					)
				).toEqual(['lpaQuestionnaireOverdue']);
			});

			it('should return "awaitingLpaUpdate" if the lpa questionnaire has been received, and is marked as incomplete, and the lpa questionnaire due date has not passed', () => {
				expect(
					getRequiredActionsForAppeal(
						{
							...appealDataWithLPAQuestionnaireStatus,
							documentationSummary: {
								...appealDataWithLPAQuestionnaireStatus.documentationSummary,
								lpaQuestionnaire: {
									...appealDataWithLPAQuestionnaireStatus.documentationSummary.lpaQuestionnaire,
									status: 'Incomplete',
									dueDate: futureDate
								}
							}
						},
						'detail'
					)
				).toEqual(['awaitingLpaUpdate']);
			});
		});

		describe('when appeal status is "STATEMENTS"', () => {
			const appealDataWithStatementsStatus = {
				...appealData,
				appealType: APPEAL_TYPE.ENFORCEMENT_NOTICE,
				appealStatus: APPEAL_CASE_STATUS.STATEMENTS
			};

			describe('shareCommentsAndStatements, progressFromStatements', () => {
				const appealDataWithBothDueDatesPassed = {
					...appealDataWithStatementsStatus,
					appealTimetable: {
						...appealDataWithStatementsStatus.appealTimetable,
						ipCommentsDueDate: pastDate,
						lpaStatementDueDate: pastDate
					}
				};

				it('should return "shareIpComments" if ip comments due date and statements due date have both passed, and there are no ip comments or lpa statement awaiting review, and there are ip comments to share but no lpa statement to share', () => {
					expect(
						getRequiredActionsForAppeal(
							{
								...appealDataWithBothDueDatesPassed,
								documentationSummary: {
									...appealDataWithStatementsStatus.documentationSummary,
									ipComments: {
										status: 'received',
										counts: {
											awaiting_review: 0,
											valid: 1,
											published: 0
										}
									},
									lpaStatement: {
										status: 'not_received',
										receivedAt: null,
										representationStatus: null
									}
								}
							},
							'detail'
						)
					).toEqual(['shareIpComments']);
				});

				it('should return "shareStatements" if ip comments due date and statements due date have both passed, and there are no ip comments or lpa statement awaiting review, and there are no ip comments to share but there is an lpa statement to share', () => {
					expect(
						getRequiredActionsForAppeal(
							{
								...appealDataWithBothDueDatesPassed,
								documentationSummary: {
									...appealDataWithStatementsStatus.documentationSummary,
									ipComments: {
										status: 'not_received',
										counts: {
											awaiting_review: 0,
											valid: 0,
											published: 0
										}
									},
									lpaStatement: {
										status: 'received',
										receivedAt: pastDate,
										representationStatus: 'valid'
									}
								}
							},
							'detail'
						)
					).toEqual(['shareStatements']);
				});

				it('should return "shareCommentsAndStatements" if ip comments due date and statements due date have both passed, and there are no ip comments or lpa statement awaiting review, and there are ip comments to share and an lpa statement to share', () => {
					expect(
						getRequiredActionsForAppeal(
							{
								...appealDataWithBothDueDatesPassed,
								documentationSummary: {
									...appealDataWithStatementsStatus.documentationSummary,
									ipComments: {
										status: 'received',
										counts: {
											awaiting_review: 0,
											valid: 1,
											published: 0
										}
									},
									lpaStatement: {
										status: 'received',
										receivedAt: pastDate,
										representationStatus: 'valid'
									}
								}
							},
							'detail'
						)
					).toEqual(['shareCommentsAndStatements']);
				});

				it('should return "progressFromStatements" if ip comments due date and statements due date have both passed, and there are no ip comments or lpa statement awaiting review, and there are no ip comments or lpa statement to share', () => {
					expect(
						getRequiredActionsForAppeal({
							...appealDataWithBothDueDatesPassed,
							documentationSummary: {
								...appealDataWithStatementsStatus.documentationSummary,
								ipComments: {
									status: 'not_received',
									counts: {
										awaiting_review: 0,
										valid: 0,
										published: 0
									}
								},
								lpaStatement: {
									status: 'not_received',
									receivedAt: null,
									representationStatus: null
								}
							}
						})
					).toEqual(['progressFromStatements']);
				});

				it('should return "shareCommentsAndStatements" and "updateLpaStatement" if ip comments due date and statements due date have both passed, and there are no ip comments or lpa statement awaiting review, and there is an lpa statement to share, and IP comments to share, and the lpa statement is marked as incomplete', () => {
					expect(
						getRequiredActionsForAppeal(
							{
								...appealDataWithBothDueDatesPassed,
								documentationSummary: {
									...appealDataWithStatementsStatus.documentationSummary,
									lpaStatement: {
										status: 'received',
										receivedAt: pastDate,
										representationStatus: 'incomplete'
									},
									ipComments: {
										status: 'received',
										counts: {
											awaiting_review: 0,
											valid: 1,
											published: 0
										}
									}
								}
							},
							'detail'
						)
					).toEqual(['shareCommentsAndStatements', 'updateLpaStatement']);
				});

				it('should return "progressFromStatements" if ip comments due date and statements due date have both passed, and there are no ip comments or lpa statement awaiting review, and there are no ip comments or lpa statement to share and the procedure is inquiry', () => {
					expect(
						getRequiredActionsForAppeal({
							...appealDataWithBothDueDatesPassed,
							procedureType: 'Inquiry',
							documentationSummary: {
								...appealDataWithStatementsStatus.documentationSummary,
								ipComments: {
									status: 'not_received',
									counts: {
										awaiting_review: 0,
										valid: 0,
										published: 0
									}
								},
								lpaStatement: {
									status: 'not_received',
									receivedAt: null,
									representationStatus: null
								}
							}
						})
					).toEqual(['progressFromStatements']);
				});

				it('should return "progressFromStatements" if ip comments due date and statements due date have both passed, and there are no ip comments or lpa statement awaiting review, and there are no ip comments or lpa statement to share and the procedure is hearing', () => {
					expect(
						getRequiredActionsForAppeal({
							...appealDataWithBothDueDatesPassed,
							procedureType: 'Hearing',
							documentationSummary: {
								...appealDataWithStatementsStatus.documentationSummary,
								ipComments: {
									status: 'not_received',
									counts: {
										awaiting_review: 0,
										valid: 0,
										published: 0
									}
								},
								lpaStatement: {
									status: 'not_received',
									receivedAt: null,
									representationStatus: null
								}
							}
						})
					).toEqual(['progressFromStatements']);
				});
			});

			describe('Rule 6 Statements', () => {
				const pastDate = '2025-01-06T23:59:00.000Z';
				const appealDataWithBothDueDatesPassed = {
					...appealDataWithStatementsStatus,
					appealTimetable: {
						...appealDataWithStatementsStatus.appealTimetable,
						ipCommentsDueDate: pastDate,
						lpaStatementDueDate: pastDate
					}
				};
				it('should return "shareCommentsAndStatements" if Rule 6 statement is valid and other reviews completed', () => {
					expect(
						getRequiredActionsForAppeal(
							{
								...appealDataWithBothDueDatesPassed,
								documentationSummary: {
									...appealDataWithStatementsStatus.documentationSummary,
									ipComments: {
										status: 'received',
										counts: { awaiting_review: 0, valid: 1 }
									},
									rule6PartyStatements: [
										{
											status: 'received',
											representationStatus: 'valid'
										}
									]
								}
							},
							'detail'
						)
					).toEqual(['shareCommentsAndStatements']);
				});

				it('should NOT return "shareCommentsAndStatements" if Rule 6 statement is awaiting review', () => {
					const actions = getRequiredActionsForAppeal(
						{
							...appealDataWithBothDueDatesPassed,
							documentationSummary: {
								...appealDataWithStatementsStatus.documentationSummary,
								ipComments: {
									status: 'received',
									counts: { awaiting_review: 0, valid: 1 }
								},
								rule6PartyStatements: [
									{
										status: 'received',
										representationStatus: 'awaiting_review'
									}
								]
							}
						},
						'detail'
					);
					expect(actions).not.toEqual(['shareCommentsAndStatements']);
				});

				it('should return "shareCommentsAndStatements" if Rule 6 statement is incomplete', () => {
					expect(
						getRequiredActionsForAppeal(
							{
								...appealDataWithBothDueDatesPassed,
								documentationSummary: {
									...appealDataWithStatementsStatus.documentationSummary,
									ipComments: {
										status: 'received',
										counts: { awaiting_review: 0, valid: 1 }
									},
									rule6PartyStatements: [
										{
											status: 'received',
											representationStatus: 'incomplete'
										}
									]
								}
							},
							'detail'
						)
					).toEqual(['shareCommentsAndStatements']);
				});

				it('should include "awaitingRule6PartyStatement" if Rule 6 statement is not submitted', () => {
					expect(
						getRequiredActionsForAppeal(
							{
								...appealDataWithBothDueDatesPassed,
								appealTimetable: {
									...appealDataWithBothDueDatesPassed.appealTimetable,
									lpaStatementDueDate: addDays(new Date(), 30)
								},
								documentationSummary: {
									...appealDataWithStatementsStatus.documentationSummary,
									ipComments: {
										status: 'received',
										counts: { awaiting_review: 0, valid: 1 }
									},
									rule6PartyStatements: [
										{
											status: 'not_received',
											representationStatus: 'incomplete'
										}
									]
								}
							},
							'detail'
						)
					).toContain('awaitingRule6PartyStatement');
				});

				it('should include "reviewRule6PartyStatement" if Rule 6 statement is awaiting review', () => {
					expect(
						getRequiredActionsForAppeal(
							{
								...appealDataWithBothDueDatesPassed,
								appealTimetable: {
									...appealDataWithBothDueDatesPassed.appealTimetable,
									lpaStatementDueDate: addDays(new Date(), 30)
								},
								documentationSummary: {
									...appealDataWithStatementsStatus.documentationSummary,
									ipComments: {
										status: 'received',
										counts: { awaiting_review: 0, valid: 1 }
									},
									rule6PartyStatements: [
										{
											status: 'received',
											representationStatus: 'awaiting_review'
										}
									]
								}
							},
							'detail'
						)
					).toContain('reviewRule6PartyStatement');
				});
			});

			describe('reviewIpComments', () => {
				it('should return "reviewIpComments" if there are ip comments awaiting review, and neither the ip comments due date nor the lpa statement due date have passed', () => {
					expect(
						getRequiredActionsForAppeal(
							{
								...appealDataWithStatementsStatus,
								appealTimetable: {
									...appealDataWithStatementsStatus.appealTimetable,
									ipCommentsDueDate: futureDate,
									lpaStatementDueDate: futureDate
								},
								documentationSummary: {
									...appealDataWithStatementsStatus.documentationSummary,
									ipComments: {
										status: 'received',
										counts: {
											awaiting_review: 1,
											valid: 0,
											published: 0
										}
									}
								}
							},
							'detail'
						)
					).toContain('reviewIpComments');
				});

				it('should return "reviewIpComments" if there are ip comments awaiting review, and the ip comments due date has passed but the lpa statement due date has not passed', () => {
					expect(
						getRequiredActionsForAppeal(
							{
								...appealDataWithStatementsStatus,
								appealTimetable: {
									...appealDataWithStatementsStatus.appealTimetable,
									ipCommentsDueDate: pastDate,
									lpaStatementDueDate: futureDate
								},
								documentationSummary: {
									...appealDataWithStatementsStatus.documentationSummary,
									ipComments: {
										status: 'received',
										counts: {
											awaiting_review: 1,
											valid: 0,
											published: 0
										}
									}
								}
							},
							'detail'
						)
					).toContain('reviewIpComments');
				});

				it('should return "reviewIpComments" if there are ip comments awaiting review, and the lpa statement due date has passed but the ip comments due date has not passed', () => {
					expect(
						getRequiredActionsForAppeal(
							{
								...appealDataWithStatementsStatus,
								appealTimetable: {
									...appealDataWithStatementsStatus.appealTimetable,
									ipCommentsDueDate: futureDate,
									lpaStatementDueDate: pastDate
								},
								documentationSummary: {
									...appealDataWithStatementsStatus.documentationSummary,
									ipComments: {
										status: 'received',
										counts: {
											awaiting_review: 1,
											valid: 0,
											published: 0
										}
									}
								}
							},
							'detail'
						)
					).toContain('reviewIpComments');
				});

				it('should return "reviewIpComments" if there are ip comments awaiting review, and both the ip comments due date and the lpa statement due date have passed and the lpa statement is awaiting review', () => {
					expect(
						getRequiredActionsForAppeal(
							{
								...appealDataWithStatementsStatus,
								appealTimetable: {
									...appealDataWithStatementsStatus.appealTimetable,
									ipCommentsDueDate: pastDate,
									lpaStatementDueDate: pastDate
								},
								documentationSummary: {
									...appealDataWithStatementsStatus.documentationSummary,
									ipComments: {
										status: 'received',
										counts: {
											awaiting_review: 1,
											valid: 0,
											published: 0
										}
									},
									lpaStatement: {
										status: 'received',
										receivedAt: pastDate,
										representationStatus: 'awaiting_review'
									}
								}
							},
							'detail'
						)
					).toContain('reviewIpComments');
				});

				it('should return "reviewIpComments" if there are ip comments awaiting review, and both the ip comments due date and the lpa statement due date have passed and the lpa statement has not been received', () => {
					expect(
						getRequiredActionsForAppeal(
							{
								...appealDataWithStatementsStatus,
								appealTimetable: {
									...appealDataWithStatementsStatus.appealTimetable,
									ipCommentsDueDate: pastDate,
									lpaStatementDueDate: pastDate
								},
								documentationSummary: {
									...appealDataWithStatementsStatus.documentationSummary,
									ipComments: {
										status: 'received',
										counts: {
											awaiting_review: 1,
											valid: 0,
											published: 0
										}
									},
									lpaStatement: {
										status: 'not_received',
										receivedAt: null,
										representationStatus: null
									}
								}
							},
							'detail'
						)
					).toContain('reviewIpComments');
				});

				it('should return "reviewIpComments" if there are ip comments awaiting review, and both the ip comments due date and the lpa statement due date have passed and the lpa statement is not awaiting review', () => {
					expect(
						getRequiredActionsForAppeal(
							{
								...appealDataWithStatementsStatus,
								appealTimetable: {
									...appealDataWithStatementsStatus.appealTimetable,
									ipCommentsDueDate: pastDate,
									lpaStatementDueDate: pastDate
								},
								documentationSummary: {
									...appealDataWithStatementsStatus.documentationSummary,
									ipComments: {
										status: 'received',
										counts: {
											awaiting_review: 1,
											valid: 0,
											published: 0
										}
									},
									lpaStatement: {
										status: 'received',
										receivedAt: pastDate,
										representationStatus: 'valid'
									}
								}
							},
							'detail'
						)
					).toContain('reviewIpComments');
				});
			});

			describe('awaitingIpComments', () => {
				it('should return "awaitingIpComments" if there are no ip comments awaiting review, and neither the ip comments due date nor the lpa statement due date has passed', () => {
					const appealDataWithNeitherDueDatePassed = {
						...appealDataWithStatementsStatus,
						appealTimetable: {
							...appealDataWithStatementsStatus.appealTimetable,
							ipCommentsDueDate: futureDate,
							lpaStatementDueDate: futureDate
						}
					};

					expect(
						getRequiredActionsForAppeal(
							{
								...appealDataWithNeitherDueDatePassed,
								documentationSummary: {
									...appealDataWithStatementsStatus.documentationSummary,
									ipComments: {
										status: 'not_received',
										counts: {
											awaiting_review: 0,
											valid: 0,
											published: 0
										}
									}
								}
							},
							'detail'
						)
					).toContain('awaitingIpComments');

					expect(
						getRequiredActionsForAppeal(
							{
								...appealDataWithNeitherDueDatePassed,
								documentationSummary: {
									...appealDataWithStatementsStatus.documentationSummary,
									ipComments: {
										status: 'received',
										counts: {
											awaiting_review: 0,
											valid: 1,
											published: 0
										}
									}
								}
							},
							'detail'
						)
					).toContain('awaitingIpComments');
				});

				it('should return "awaitingIpComments" if there are no ip comments awaiting review, and the lpa statement due date has passed but the ip comments due date has not passed', () => {
					const appealDataWithStatementsDueDatePassed = {
						...appealDataWithStatementsStatus,
						appealTimetable: {
							...appealDataWithStatementsStatus.appealTimetable,
							ipCommentsDueDate: futureDate,
							lpaStatementDueDate: pastDate
						}
					};

					expect(
						getRequiredActionsForAppeal(
							{
								...appealDataWithStatementsDueDatePassed,
								documentationSummary: {
									...appealDataWithStatementsStatus.documentationSummary,
									ipComments: {
										status: 'not_received',
										counts: {
											awaiting_review: 0,
											valid: 0,
											published: 0
										}
									}
								}
							},
							'detail'
						)
					).toContain('awaitingIpComments');

					expect(
						getRequiredActionsForAppeal(
							{
								...appealDataWithStatementsDueDatePassed,
								documentationSummary: {
									...appealDataWithStatementsStatus.documentationSummary,
									ipComments: {
										status: 'received',
										counts: {
											awaiting_review: 0,
											valid: 1,
											published: 0
										}
									}
								}
							},
							'detail'
						)
					).toContain('awaitingIpComments');
				});
			});

			describe('awaitingLpaStatement', () => {
				const documentationSummaryWithLpaStatementNotReceived = {
					...appealDataWithStatementsStatus.documentationSummary,
					lpaStatement: {
						status: 'not_received',
						receivedAt: null,
						representationStatus: null
					}
				};

				it('should return "awaitingLpaStatement" if the lpa statement has not been received, and neither the ip comments due date nor the lpa statement due date have passed', () => {
					expect(
						getRequiredActionsForAppeal(
							{
								...appealDataWithStatementsStatus,
								appealTimetable: {
									...appealDataWithStatementsStatus.appealTimetable,
									ipCommentsDueDate: futureDate,
									lpaStatementDueDate: futureDate
								},
								documentationSummary: {
									...documentationSummaryWithLpaStatementNotReceived
								}
							},
							'detail'
						)
					).toContain('awaitingLpaStatement');
				});

				it('should return "awaitingLpaStatement" if the lpa statement has not been received, and the ip comments due date has passed but the lpa statement due date has not passed', () => {
					expect(
						getRequiredActionsForAppeal(
							{
								...appealDataWithStatementsStatus,
								appealTimetable: {
									...appealDataWithStatementsStatus.appealTimetable,
									ipCommentsDueDate: pastDate,
									lpaStatementDueDate: futureDate
								},
								documentationSummary: {
									...documentationSummaryWithLpaStatementNotReceived
								}
							},
							'detail'
						)
					).toContain('awaitingLpaStatement');
				});

				it('should return "awaitingLpaStatement" if the lpa statement has not been received, and the lpa statement due date has passed but the ip comments due date has not passed', () => {
					expect(
						getRequiredActionsForAppeal(
							{
								...appealDataWithStatementsStatus,
								appealTimetable: {
									...appealDataWithStatementsStatus.appealTimetable,
									ipCommentsDueDate: futureDate,
									lpaStatementDueDate: pastDate
								},
								documentationSummary: {
									...documentationSummaryWithLpaStatementNotReceived
								}
							},
							'detail'
						)
					).toContain('awaitingLpaStatement');
				});

				it('should return "awaitingLpaStatement" if the lpa statement has not been received, and the lpa statement due date and ip comments due date have both passed, but there are ip comments awaiting review', () => {
					expect(
						getRequiredActionsForAppeal(
							{
								...appealDataWithStatementsStatus,
								appealTimetable: {
									...appealDataWithStatementsStatus.appealTimetable,
									ipCommentsDueDate: pastDate,
									lpaStatementDueDate: pastDate
								},
								documentationSummary: {
									...documentationSummaryWithLpaStatementNotReceived,
									ipComments: {
										status: 'received',
										counts: {
											awaiting_review: 1,
											valid: 0,
											published: 0
										}
									}
								}
							},
							'detail'
						)
					).toContain('awaitingLpaStatement');
				});
			});

			describe('reviewLpaStatement', () => {
				const documentationSummaryWithLpaStatementAwaitingReview = {
					...appealDataWithStatementsStatus.documentationSummary,
					lpaStatement: {
						status: 'received',
						receivedAt: pastDate,
						representationStatus: 'awaiting_review'
					}
				};

				it('should return "reviewLpaStatement" if the lpa statement has been received and is awaiting review, and neither the ip comments due date nor the lpa statement due date have passed', () => {
					expect(
						getRequiredActionsForAppeal(
							{
								...appealDataWithStatementsStatus,
								appealTimetable: {
									...appealDataWithStatementsStatus.appealTimetable,
									ipCommentsDueDate: futureDate,
									lpaStatementDueDate: futureDate
								},
								documentationSummary: {
									...documentationSummaryWithLpaStatementAwaitingReview
								}
							},
							'detail'
						)
					).toContain('reviewLpaStatement');
				});

				it('should return "reviewLpaStatement" if the lpa statement has been received and is awaiting review, and the ip comments due date has passed but the lpa statement due date has not passed', () => {
					expect(
						getRequiredActionsForAppeal(
							{
								...appealDataWithStatementsStatus,
								appealTimetable: {
									...appealDataWithStatementsStatus.appealTimetable,
									ipCommentsDueDate: pastDate,
									lpaStatementDueDate: futureDate
								},
								documentationSummary: {
									...documentationSummaryWithLpaStatementAwaitingReview
								}
							},
							'detail'
						)
					).toContain('reviewLpaStatement');
				});

				it('should return "reviewLpaStatement" if the lpa statement has been received and is awaiting review, and the lpa statement due date has passed but the ip comments due date has not passed', () => {
					expect(
						getRequiredActionsForAppeal(
							{
								...appealDataWithStatementsStatus,
								appealTimetable: {
									...appealDataWithStatementsStatus.appealTimetable,
									ipCommentsDueDate: futureDate,
									lpaStatementDueDate: pastDate
								},
								documentationSummary: {
									...documentationSummaryWithLpaStatementAwaitingReview
								}
							},
							'detail'
						)
					).toContain('reviewLpaStatement');
				});

				it('should return "reviewLpaStatement" if the lpa statement has been received and is awaiting review, and both the ip comments due date and the lpa statement due date have passed', () => {
					expect(
						getRequiredActionsForAppeal(
							{
								...appealDataWithStatementsStatus,
								appealTimetable: {
									...appealDataWithStatementsStatus.appealTimetable,
									ipCommentsDueDate: pastDate,
									lpaStatementDueDate: pastDate
								},
								documentationSummary: {
									...documentationSummaryWithLpaStatementAwaitingReview
								}
							},
							'detail'
						)
					).toContain('reviewLpaStatement');
				});
			});

			describe('updateLpaStatement', () => {
				const documentationSummaryWithLpaStatementIncomplete = {
					...appealDataWithStatementsStatus.documentationSummary,
					lpaStatement: {
						status: 'received',
						receivedAt: pastDate,
						representationStatus: 'incomplete'
					}
				};

				it('should return "updateLpaStatement" if the lpa statement has been received and is marked as incomplete, and neither the ip comments due date nor the lpa statement due date have passed', () => {
					expect(
						getRequiredActionsForAppeal(
							{
								...appealDataWithStatementsStatus,
								appealTimetable: {
									...appealDataWithStatementsStatus.appealTimetable,
									ipCommentsDueDate: futureDate,
									lpaStatementDueDate: futureDate
								},
								documentationSummary: {
									...documentationSummaryWithLpaStatementIncomplete
								}
							},
							'detail'
						)
					).toContain('updateLpaStatement');
				});

				it('should return "updateLpaStatement" if the lpa statement has been received and is marked as incomplete, and the ip comments due date has passed but the lpa statement due date has not passed', () => {
					expect(
						getRequiredActionsForAppeal(
							{
								...appealDataWithStatementsStatus,
								appealTimetable: {
									...appealDataWithStatementsStatus.appealTimetable,
									ipCommentsDueDate: pastDate,
									lpaStatementDueDate: futureDate
								},
								documentationSummary: {
									...documentationSummaryWithLpaStatementIncomplete
								}
							},
							'detail'
						)
					).toContain('updateLpaStatement');
				});

				it('should return "updateLpaStatement" if the lpa statement has been received and is marked as incomplete, and the lpa statement due date has passed but the ip comments due date has not passed', () => {
					expect(
						getRequiredActionsForAppeal(
							{
								...appealDataWithStatementsStatus,
								appealTimetable: {
									...appealDataWithStatementsStatus.appealTimetable,
									ipCommentsDueDate: futureDate,
									lpaStatementDueDate: pastDate
								},
								documentationSummary: {
									...documentationSummaryWithLpaStatementIncomplete
								}
							},
							'detail'
						)
					).toContain('updateLpaStatement');
				});

				it('should return "updateLpaStatement" if the lpa statement has been received and is marked as incomplete, and both the ip comments due date and the lpa statement due date have passed', () => {
					expect(
						getRequiredActionsForAppeal(
							{
								...appealDataWithStatementsStatus,
								appealTimetable: {
									...appealDataWithStatementsStatus.appealTimetable,
									ipCommentsDueDate: pastDate,
									lpaStatementDueDate: pastDate
								},
								documentationSummary: {
									...documentationSummaryWithLpaStatementIncomplete
								}
							},
							'detail'
						)
					).toContain('updateLpaStatement');
				});

				it('should return "appellantStatementAwaitingReview", "reviewIpComments" and "reviewLpaStatement" if all three are awaiting review', () => {
					expect(
						getRequiredActionsForAppeal(
							{
								...appealDataWithStatementsStatus,
								appealTimetable: {
									...appealDataWithStatementsStatus.appealTimetable,
									ipCommentsDueDate: futureDate,
									lpaStatementDueDate: futureDate
								},
								documentationSummary: {
									...appealDataWithStatementsStatus.documentationSummary,
									appellantStatement: {
										status: 'received',
										representationStatus: 'awaiting_review'
									},
									ipComments: {
										status: 'received',
										counts: {
											awaiting_review: 1,
											valid: 0,
											published: 0
										}
									},
									lpaStatement: {
										status: 'received',
										receivedAt: pastDate,
										representationStatus: 'awaiting_review'
									}
								}
							},
							'detail'
						)
					).toEqual(
						expect.arrayContaining([
							'appellantStatementAwaitingReview',
							'reviewIpComments',
							'reviewLpaStatement'
						])
					);
				});

				it('should return "updateAppellantStatement" if appellant statement is incomplete', () => {
					expect(
						getRequiredActionsForAppeal(
							{
								...appealDataWithStatementsStatus,
								appealTimetable: {
									...appealDataWithStatementsStatus.appealTimetable,
									ipCommentsDueDate: futureDate,
									lpaStatementDueDate: futureDate
								},
								documentationSummary: {
									...appealDataWithStatementsStatus.documentationSummary,
									appellantStatement: {
										status: 'received',
										representationStatus: 'incomplete'
									}
								}
							},
							'detail'
						)
					).toEqual(expect.arrayContaining(['updateAppellantStatement']));
				});

				it('should not return appellant statement actions for unsupported appeal types', () => {
					expect(
						getRequiredActionsForAppeal(
							{
								...appealDataWithStatementsStatus,
								appealType: APPEAL_TYPE.S78,
								appealTimetable: {
									...appealDataWithStatementsStatus.appealTimetable,
									ipCommentsDueDate: futureDate,
									lpaStatementDueDate: futureDate
								},
								documentationSummary: {
									...appealDataWithStatementsStatus.documentationSummary,
									appellantStatement: {
										status: 'received',
										representationStatus: 'awaiting_review'
									}
								}
							},
							'detail'
						)
					).not.toContain('appellantStatementAwaitingReview');
				});
			});
		});

		describe('when appeal status is "FINAL_COMMENTS"', () => {
			const appealDataWithFinalCommentsStatus = {
				...appealData,
				appealStatus: APPEAL_CASE_STATUS.FINAL_COMMENTS
			};
			const appealDataWithNoFinalCommentsAwaitingReview = {
				...appealDataWithFinalCommentsStatus,
				documentationSummary: {
					...appealDataWithFinalCommentsStatus.documentationSummary,
					appellantFinalComments: {
						status: 'not_received',
						receivedAt: null,
						representationStatus: null
					},
					lpaFinalComments: {
						status: 'not_received',
						receivedAt: null,
						representationStatus: null
					}
				}
			};

			describe('shareFinalComments', () => {
				it('should return "shareFinalComments" if there are no final comments awaiting review, and the final comments due date has passed, and there are appellant final comments to share', () => {
					expect(
						getRequiredActionsForAppeal(
							{
								...appealDataWithNoFinalCommentsAwaitingReview,
								documentationSummary: {
									...appealDataWithNoFinalCommentsAwaitingReview.documentationSummary,
									appellantFinalComments: {
										status: 'received',
										receivedAt: pastDate,
										representationStatus: 'valid'
									}
								}
							},
							'detail'
						)
					).toEqual(['shareFinalComments']);
				});

				it('should return "shareFinalComments" if there are no final comments awaiting review, and the final comments due date has passed, and there are lpa final comments to share', () => {
					expect(
						getRequiredActionsForAppeal(
							{
								...appealDataWithNoFinalCommentsAwaitingReview,
								documentationSummary: {
									...appealDataWithNoFinalCommentsAwaitingReview.documentationSummary,
									lpaFinalComments: {
										status: 'received',
										receivedAt: pastDate,
										representationStatus: 'valid'
									}
								}
							},
							'detail'
						)
					).toEqual(['shareFinalComments']);
				});

				it('should return "shareFinalComments" if there are no final comments awaiting review, and the final comments due date has passed, and there are both appellant and lpa final comments to share', () => {
					expect(
						getRequiredActionsForAppeal(
							{
								...appealDataWithNoFinalCommentsAwaitingReview,
								documentationSummary: {
									...appealDataWithNoFinalCommentsAwaitingReview.documentationSummary,
									appellantFinalComments: {
										status: 'received',
										receivedAt: pastDate,
										representationStatus: 'valid'
									},
									lpaFinalComments: {
										status: 'received',
										receivedAt: pastDate,
										representationStatus: 'valid'
									}
								}
							},
							'detail'
						)
					).toEqual(['shareFinalComments']);
				});
			});

			it('should return "progressFromFinalComments" if there are no final comments awaiting review, and the final comments due date has passed, and there are no final comments to share', () => {
				expect(
					getRequiredActionsForAppeal(
						{
							...appealDataWithNoFinalCommentsAwaitingReview
						},
						'detail'
					)
				).toEqual(['progressFromFinalComments']);
			});

			it('should return "awaitingFinalComments" if there are no final comments awaiting review, and the final comments due date has not passed', () => {
				expect(
					getRequiredActionsForAppeal(
						{
							...appealDataWithNoFinalCommentsAwaitingReview,
							appealTimetable: {
								...appealDataWithNoFinalCommentsAwaitingReview.appealTimetable,
								finalCommentsDueDate: futureDate
							}
						},
						'detail'
					)
				).toEqual(['awaitingFinalComments']);
			});

			it('should return "reviewAppellantFinalComments" if there are appellant final comments awaiting review', () => {
				expect(
					getRequiredActionsForAppeal(
						{
							...appealDataWithNoFinalCommentsAwaitingReview,
							documentationSummary: {
								...appealDataWithNoFinalCommentsAwaitingReview.documentationSummary,
								appellantFinalComments: {
									status: 'received',
									receivedAt: pastDate,
									representationStatus: 'awaiting_review'
								}
							}
						},
						'detail'
					)
				).toEqual(['reviewAppellantFinalComments']);
			});

			it('should return "reviewLpaFinalComments" if there are lpa final comments awaiting review', () => {
				expect(
					getRequiredActionsForAppeal(
						{
							...appealDataWithNoFinalCommentsAwaitingReview,
							documentationSummary: {
								...appealDataWithNoFinalCommentsAwaitingReview.documentationSummary,
								lpaFinalComments: {
									status: 'received',
									receivedAt: pastDate,
									representationStatus: 'awaiting_review'
								}
							}
						},
						'detail'
					)
				).toEqual(['reviewLpaFinalComments']);
			});

			it('should return "reviewAppellantFinalComments" and "reviewLpaFinalComments" if there are both appellant and lpa final comments awaiting review', () => {
				expect(
					getRequiredActionsForAppeal(
						{
							...appealDataWithNoFinalCommentsAwaitingReview,
							documentationSummary: {
								...appealDataWithNoFinalCommentsAwaitingReview.documentationSummary,
								appellantFinalComments: {
									status: 'received',
									receivedAt: pastDate,
									representationStatus: 'awaiting_review'
								},
								lpaFinalComments: {
									status: 'received',
									receivedAt: pastDate,
									representationStatus: 'awaiting_review'
								}
							}
						},
						'detail'
					)
				).toEqual(['reviewAppellantFinalComments', 'reviewLpaFinalComments']);
			});
		});

		describe('when appeal status is "EVENT"', () => {
			it('should return "setup hearing" if appeal status is "EVENT"', () => {
				expect(
					getRequiredActionsForAppeal(
						{
							...appealData,
							hearing: null,
							procedureType: APPEAL_CASE_PROCEDURE.HEARING,
							appealStatus: APPEAL_CASE_STATUS.EVENT
						},
						'detail'
					)
				).toEqual(['setupHearing']);
			});

			it('should return "add hearing address" if appeal status is "EVENT"', () => {
				expect(
					getRequiredActionsForAppeal(
						{
							...appealData,
							hearing: {
								...appealData.hearing,
								addressId: null,
								address: null
							},
							procedureType: APPEAL_CASE_PROCEDURE.HEARING,
							appealStatus: APPEAL_CASE_STATUS.EVENT
						},
						'detail'
					)
				).toEqual(['addHearingAddress']);
			});

			it('should return "setup hearing" if appeal status is "EVENT" and view is summary', () => {
				expect(
					getRequiredActionsForAppeal(
						{
							...appealData,
							procedureType: APPEAL_CASE_PROCEDURE.HEARING,
							appealStatus: APPEAL_CASE_STATUS.EVENT
						},
						'summary'
					)
				).toEqual(['setupHearing']);
			});

			it('should return "add hearing address" if appeal status is "EVENT" and view is summary', () => {
				expect(
					getRequiredActionsForAppeal(
						{
							...appealData,
							isHearingSetup: true,
							hasHearingAddress: null,
							procedureType: APPEAL_CASE_PROCEDURE.HEARING,
							appealStatus: APPEAL_CASE_STATUS.EVENT
						},
						'summary'
					)
				).toEqual(['addHearingAddress']);
			});

			it('should return "arrange site visit" if appeal status is "EVENT" and procedure type is not hearing', () => {
				expect(
					getRequiredActionsForAppeal(
						{
							...appealData,
							siteVisit: undefined,
							appealStatus: APPEAL_CASE_STATUS.EVENT
						},
						'detail'
					)
				).toEqual(['arrangeSiteVisit']);
			});

			it('should return "setup inquiry" if appeal status is "EVENT"', () => {
				expect(
					getRequiredActionsForAppeal(
						{
							...appealData,
							inquiry: null,
							procedureType: APPEAL_CASE_PROCEDURE.INQUIRY,
							appealStatus: APPEAL_CASE_STATUS.EVENT
						},
						'detail'
					)
				).toEqual(['setupInquiry']);
			});

			it('should return "add inquiry address" if appeal status is "EVENT"', () => {
				expect(
					getRequiredActionsForAppeal(
						{
							...appealData,
							inquiry: {
								...appealData.inquiry,
								addressId: null,
								address: null
							},
							procedureType: APPEAL_CASE_PROCEDURE.INQUIRY,
							appealStatus: APPEAL_CASE_STATUS.EVENT
						},
						'detail'
					)
				).toEqual(['addInquiryAddress']);
			});

			it('should return "setup inquiry" if appeal status is "EVENT" and view is summary', () => {
				expect(
					getRequiredActionsForAppeal(
						{
							...appealData,
							procedureType: APPEAL_CASE_PROCEDURE.INQUIRY,
							appealStatus: APPEAL_CASE_STATUS.EVENT
						},
						'summary'
					)
				).toEqual(['setupInquiry']);
			});

			it('should return "add inquiry address" if appeal status is "EVENT" and view is summary', () => {
				expect(
					getRequiredActionsForAppeal(
						{
							...appealData,
							isInquirySetup: true,
							hasInquiryAddress: null,
							procedureType: APPEAL_CASE_PROCEDURE.INQUIRY,
							appealStatus: APPEAL_CASE_STATUS.EVENT
						},
						'summary'
					)
				).toEqual(['addInquiryAddress']);
			});
		});

		describe('when appeal status is "WITHDRAWN"', () => {
			it('should return cost decisions', () => {
				const appealDataWithWithdrawnStatus = {
					...appealData,
					appealStatus: APPEAL_CASE_STATUS.WITHDRAWN,
					costsDecision: {
						awaitingAppellantCostsDecision: true,
						awaitingLpaCostsDecision: true
					}
				};

				expect(
					getRequiredActionsForAppeal(
						{
							...appealDataWithWithdrawnStatus
						},
						'detail'
					)
				).toEqual(['issueAppellantCostsDecision', 'issueLpaCostsDecision']);
			});
		});

		describe('when appeal status is "EVIDENCE"', () => {
			const appealDataWithStatementsStatus = {
				...appealData,
				appealStatus: APPEAL_CASE_STATUS.EVIDENCE
			};
			it('should return "awaitingProofOfEvidenceAndWitnesses" if LPA proof of evidence is not received', () => {
				expect(
					getRequiredActionsForAppeal(
						{
							...appealDataWithStatementsStatus,
							appealTimetable: {
								...appealDataWithStatementsStatus.appealTimetable,
								proofOfEvidenceAndWitnessesDueDate: futureDate
							},
							documentationSummary: {
								...appealDataWithStatementsStatus.documentationSummary,
								lpaProofOfEvidence: {
									status: 'not_received',
									counts: {
										awaiting_review: 1,
										valid: 0,
										published: 0
									}
								},
								appellantProofOfEvidence: {
									status: 'received',
									counts: {
										awaiting_review: 1,
										valid: 0,
										published: 0
									}
								}
							}
						},
						'detail'
					)
				).toEqual(['reviewAppellantProofOfEvidence', 'awaitingLpaProofOfEvidenceAndWitnesses']);
			});

			it('should return "awaitingProofOfEvidenceAndWitnesses" if appellant proof of evidence is not received', () => {
				expect(
					getRequiredActionsForAppeal(
						{
							...appealDataWithStatementsStatus,
							appealTimetable: {
								...appealDataWithStatementsStatus.appealTimetable,
								proofOfEvidenceAndWitnessesDueDate: futureDate
							},
							documentationSummary: {
								...appealDataWithStatementsStatus.documentationSummary,
								lpaProofOfEvidence: {
									status: 'received',
									counts: {
										awaiting_review: 1,
										valid: 0,
										published: 0
									}
								},
								appellantProofOfEvidence: {
									status: 'not_received',
									counts: {
										awaiting_review: 1,
										valid: 0,
										published: 0
									}
								}
							}
						},
						'detail'
					)
				).toEqual(['reviewLpaProofOfEvidence', 'awaitingAppellantProofOfEvidenceAndWitnesses']);
			});

			it('should return "awaitingProofOfEvidenceAndWitnesses" if both LPA and appellant proof of evidence is not received', () => {
				expect(
					getRequiredActionsForAppeal(
						{
							...appealDataWithStatementsStatus,
							appealTimetable: {
								...appealDataWithStatementsStatus.appealTimetable,
								proofOfEvidenceAndWitnessesDueDate: futureDate
							},
							documentationSummary: {
								...appealDataWithStatementsStatus.documentationSummary,
								lpaProofOfEvidence: {
									status: 'not_received',
									counts: {
										awaiting_review: 1,
										valid: 0,
										published: 0
									}
								},
								appellantProofOfEvidence: {
									status: 'not_received',
									counts: {
										awaiting_review: 1,
										valid: 0,
										published: 0
									}
								}
							}
						},
						'detail'
					)
				).toContain('awaitingProofOfEvidenceAndWitnesses');
			});

			it('should not return "awaitingProofOfEvidenceAndWitnesses" if both LPA and appellant proof of evidence are received', () => {
				expect(
					getRequiredActionsForAppeal(
						{
							...appealDataWithStatementsStatus,
							appealTimetable: {
								...appealDataWithStatementsStatus.appealTimetable,
								proofOfEvidenceAndWitnessesDueDate: futureDate
							},
							documentationSummary: {
								...appealDataWithStatementsStatus.documentationSummary,
								lpaProofOfEvidence: {
									status: 'received',
									counts: {
										awaiting_review: 1,
										valid: 0,
										published: 0
									}
								},
								appellantProofOfEvidence: {
									status: 'received',
									counts: {
										awaiting_review: 1,
										valid: 0,
										published: 0
									}
								}
							}
						},
						'detail'
					)
				).not.toContain('awaitingProofOfEvidenceAndWitnesses');
			});

			it('should return "reviewAppellantProofOfEvidence" if LPA POE is received and reviewed but appelant POE is not reviewed', () => {
				const result = getRequiredActionsForAppeal(
					{
						...appealDataWithStatementsStatus,
						appealTimetable: {
							...appealDataWithStatementsStatus.appealTimetable,
							proofOfEvidenceAndWitnessesDueDate: futureDate
						},
						documentationSummary: {
							...appealDataWithStatementsStatus.documentationSummary,
							lpaProofOfEvidence: {
								status: 'received',
								representationStatus: 'valid',
								counts: {
									awaiting_review: 1,
									valid: 1,
									published: 0
								}
							},
							appellantProofOfEvidence: {
								status: 'received',
								counts: {
									awaiting_review: 1,
									valid: 1,
									published: 0
								}
							}
						}
					},
					'detail'
				);
				expect(result).toContain('reviewAppellantProofOfEvidence');
			});

			it('should return "reviewLpaProofOfEvidence" if appellant POE is received and reviewed but appelant POE is not reviewed', () => {
				const result = getRequiredActionsForAppeal(
					{
						...appealDataWithStatementsStatus,
						appealTimetable: {
							...appealDataWithStatementsStatus.appealTimetable,
							proofOfEvidenceAndWitnessesDueDate: futureDate
						},
						documentationSummary: {
							...appealDataWithStatementsStatus.documentationSummary,
							lpaProofOfEvidence: {
								status: 'received',
								counts: {
									awaiting_review: 1,
									valid: 1,
									published: 0
								}
							},
							appellantProofOfEvidence: {
								status: 'received',
								representationStatus: 'valid',
								counts: {
									awaiting_review: 1,
									valid: 0,
									published: 0
								}
							}
						}
					},
					'detail'
				);
				expect(result).toContain('reviewLpaProofOfEvidence');
			});

			it('should return "reviewLpaProofOfEvidence" and "reviewAppellantProofOfEvidence" if appellant and LPA POE are received but not reviewed and is in EVIDENCE state', () => {
				const result = getRequiredActionsForAppeal(
					{
						...appealDataWithStatementsStatus,
						appealTimetable: {
							...appealDataWithStatementsStatus.appealTimetable,
							proofOfEvidenceAndWitnessesDueDate: futureDate
						},
						documentationSummary: {
							...appealDataWithStatementsStatus.documentationSummary,
							lpaProofOfEvidence: {
								status: 'received',
								counts: {
									awaiting_review: 1,
									valid: 1,
									published: 0
								}
							},
							appellantProofOfEvidence: {
								status: 'received',
								counts: {
									awaiting_review: 1,
									valid: 0,
									published: 0
								}
							}
						}
					},
					'detail'
				);
				expect(result).toContain('reviewLpaProofOfEvidence');
				expect(result).toContain('reviewAppellantProofOfEvidence');
			});

			it('should not return "progressToInquiry" if LPA proof of evidence is not received but appellant proof is still awaiting review', () => {
				expect(
					getRequiredActionsForAppeal(
						{
							...appealDataWithStatementsStatus,
							appealTimetable: {
								...appealDataWithStatementsStatus.appealTimetable,
								proofOfEvidenceAndWitnessesDueDate: pastDate
							},
							documentationSummary: {
								...appealDataWithStatementsStatus.documentationSummary,
								lpaProofOfEvidence: {
									status: 'not_received',
									counts: {
										awaiting_review: 1,
										valid: 0,
										published: 0
									}
								},
								appellantProofOfEvidence: {
									status: 'received',
									counts: {
										awaiting_review: 1,
										valid: 0,
										published: 0
									}
								}
							}
						},
						'detail'
					)
				).toEqual(['reviewAppellantProofOfEvidence']);
			});

			it('should not return "progressToInquiry" if appellant proof of evidence is not received but LPA proof is still awaiting review', () => {
				expect(
					getRequiredActionsForAppeal(
						{
							...appealDataWithStatementsStatus,
							appealTimetable: {
								...appealDataWithStatementsStatus.appealTimetable,
								proofOfEvidenceAndWitnessesDueDate: pastDate
							},
							documentationSummary: {
								...appealDataWithStatementsStatus.documentationSummary,
								lpaProofOfEvidence: {
									status: 'received',
									counts: {
										awaiting_review: 1,
										valid: 0,
										published: 0
									}
								},
								appellantProofOfEvidence: {
									status: 'not_received',
									counts: {
										awaiting_review: 1,
										valid: 0,
										published: 0
									}
								}
							}
						},
						'detail'
					)
				).toEqual(['reviewLpaProofOfEvidence']);
			});

			it('should return "progressToInquiry" if both appellant and LPA proof of evidence is not received and proof of evidence dure date has passed', () => {
				expect(
					getRequiredActionsForAppeal(
						{
							...appealDataWithStatementsStatus,
							appealTimetable: {
								...appealDataWithStatementsStatus.appealTimetable,
								proofOfEvidenceAndWitnessesDueDate: pastDate
							},
							documentationSummary: {
								...appealDataWithStatementsStatus.documentationSummary,
								lpaProofOfEvidence: {
									status: 'not_received',
									counts: {
										awaiting_review: 1,
										valid: 0,
										published: 0
									}
								},
								appellantProofOfEvidence: {
									status: 'not_received',
									counts: {
										awaiting_review: 1,
										valid: 0,
										published: 0
									}
								}
							}
						},
						'detail'
					)
				).toContain('progressToInquiry');
			});

			it('should not return "progressToInquiry" if proof of evidence due date has passed but LPA proof is still awaiting review', () => {
				const result = getRequiredActionsForAppeal(
					{
						...appealDataWithStatementsStatus,
						appealTimetable: {
							...appealDataWithStatementsStatus.appealTimetable,
							proofOfEvidenceAndWitnessesDueDate: pastDate
						},
						documentationSummary: {
							...appealDataWithStatementsStatus.documentationSummary,
							lpaProofOfEvidence: {
								status: 'received',
								representationStatus: 'awaiting_review',
								counts: {
									awaiting_review: 1,
									valid: 0,
									published: 0
								}
							},
							appellantProofOfEvidence: {
								status: 'not_received',
								counts: {
									awaiting_review: 1,
									valid: 0,
									published: 0
								}
							}
						}
					},
					'detail'
				);

				expect(result).toContain('reviewLpaProofOfEvidence');
				expect(result).not.toContain('progressToInquiry');
			});

			it('should include "awaitingRule6PartyProofOfEvidence" if Rule 6 proof of evidence is not submitted', () => {
				expect(
					getRequiredActionsForAppeal(
						{
							...appealDataWithStatementsStatus,
							appealTimetable: {
								...appealDataWithStatementsStatus.appealTimetable,
								lpaStatementDueDate: addDays(new Date(), 30)
							},
							documentationSummary: {
								...appealDataWithStatementsStatus.documentationSummary,
								ipComments: {
									status: 'received',
									counts: { awaiting_review: 0, valid: 1 }
								},
								rule6PartyProofs: [
									{
										status: 'not_received',
										representationStatus: 'incomplete'
									}
								]
							}
						},
						'detail'
					)
				).toContain('awaitingRule6PartyProofOfEvidence');
			});

			it('should include "reviewRule6PartyProofOfEvidence" if Rule 6 proof of evidence is awaiting_review', () => {
				expect(
					getRequiredActionsForAppeal(
						{
							...appealDataWithStatementsStatus,
							appealTimetable: {
								...appealDataWithStatementsStatus.appealTimetable,
								lpaStatementDueDate: addDays(new Date(), 30)
							},
							documentationSummary: {
								...appealDataWithStatementsStatus.documentationSummary,
								ipComments: {
									status: 'received',
									counts: { awaiting_review: 0, valid: 1 }
								},
								rule6PartyProofs: [
									{
										status: 'received',
										representationStatus: 'awaiting_review'
									}
								]
							}
						},
						'detail'
					)
				).toContain('reviewRule6PartyProofOfEvidence');
			});
		});
	});

	describe('for generic appeals', () => {
		const genericAppeal = {
			...appealData,
			appealType: 'Tree preservation order',
			appealStatus: APPEAL_CASE_STATUS.READY_TO_START,
			decision: {
				folderId: 1,
				path: 'appeal-decision/case-decision-letter'
			}
		};

		it('should return ["startAppeal", "issueDecision"] when status is READY_TO_START and decision has no outcome', () => {
			expect(getRequiredActionsForAppeal(genericAppeal, 'detail')).toEqual([
				'startAppeal',
				'issueDecision'
			]);
		});

		it('should return ["issueDecision"] when status is LPA_QUESTIONNAIRE and decision has no outcome', () => {
			expect(
				getRequiredActionsForAppeal(
					{ ...genericAppeal, appealStatus: APPEAL_CASE_STATUS.LPA_QUESTIONNAIRE },
					'detail'
				)
			).toEqual(['issueDecision']);
		});

		it('should return ["issueDecision"] when status is ISSUE_DETERMINATION and decision has no outcome', () => {
			expect(
				getRequiredActionsForAppeal(
					{ ...genericAppeal, appealStatus: APPEAL_CASE_STATUS.ISSUE_DETERMINATION },
					'detail'
				)
			).toEqual(['issueDecision']);
		});

		it('should return ["actionRequired"] for summary view (personal list) when non-terminal and decision has no outcome', () => {
			expect(
				getRequiredActionsForAppeal(
					{ ...genericAppeal, appealStatus: APPEAL_CASE_STATUS.STATEMENTS },
					'summary'
				)
			).toEqual(['actionRequired']);
		});

		it('should return [] when decision has an outcome', () => {
			expect(
				getRequiredActionsForAppeal(
					{
						...genericAppeal,
						appealStatus: APPEAL_CASE_STATUS.COMPLETE,
						decision: { ...genericAppeal.decision, outcome: 'allowed' }
					},
					'detail'
				)
			).toEqual([]);
		});

		it.each([
			APPEAL_CASE_STATUS.COMPLETE,
			APPEAL_CASE_STATUS.INVALID,
			APPEAL_CASE_STATUS.WITHDRAWN,
			APPEAL_CASE_STATUS.CLOSED,
			APPEAL_CASE_STATUS.TRANSFERRED
		])('should return [] when status is terminal (%s) even with no decision outcome', (status) => {
			expect(
				getRequiredActionsForAppeal(
					{
						...genericAppeal,
						appealStatus: status
					},
					'detail'
				)
			).toEqual([]);
		});

		it.each([
			APPEAL_CASE_STATUS.COMPLETE,
			APPEAL_CASE_STATUS.WITHDRAWN,
			APPEAL_CASE_STATUS.INVALID,
			APPEAL_CASE_STATUS.CLOSED
		])(
			'should return awaiting costs actions in terminal status (%s) when costs decisions are awaiting',
			(status) => {
				expect(
					getRequiredActionsForAppeal(
						{
							...genericAppeal,
							appealStatus: status,
							decision: { ...genericAppeal.decision, outcome: 'allowed' },
							costsDecision: {
								awaitingAppellantCostsDecision: true,
								awaitingLpaCostsDecision: true
							}
						},
						'detail'
					)
				).toEqual(['issueAppellantCostsDecision', 'issueLpaCostsDecision']);
			}
		);

		it('should return only issueAppellantCostsDecision when only appellant costs decision is awaiting', () => {
			expect(
				getRequiredActionsForAppeal(
					{
						...genericAppeal,
						appealStatus: APPEAL_CASE_STATUS.COMPLETE,
						decision: { ...genericAppeal.decision, outcome: 'allowed' },
						costsDecision: {
							awaitingAppellantCostsDecision: true,
							awaitingLpaCostsDecision: false
						}
					},
					'detail'
				)
			).toEqual(['issueAppellantCostsDecision']);
		});

		it('should return only issueLpaCostsDecision when only LPA costs decision is awaiting', () => {
			expect(
				getRequiredActionsForAppeal(
					{
						...genericAppeal,
						appealStatus: APPEAL_CASE_STATUS.COMPLETE,
						decision: { ...genericAppeal.decision, outcome: 'allowed' },
						costsDecision: {
							awaitingAppellantCostsDecision: false,
							awaitingLpaCostsDecision: true
						}
					},
					'detail'
				)
			).toEqual(['issueLpaCostsDecision']);
		});

		it('should include awaiting costs actions alongside startAppeal and issueDecision when status is READY_TO_START', () => {
			expect(
				getRequiredActionsForAppeal(
					{
						...genericAppeal,
						appealStatus: APPEAL_CASE_STATUS.READY_TO_START,
						costsDecision: {
							awaitingAppellantCostsDecision: true,
							awaitingLpaCostsDecision: true
						}
					},
					'detail'
				)
			).toEqual([
				'startAppeal',
				'issueDecision',
				'issueAppellantCostsDecision',
				'issueLpaCostsDecision'
			]);
		});

		it('should include awaiting costs actions alongside issueDecision when status is LPA_QUESTIONNAIRE', () => {
			expect(
				getRequiredActionsForAppeal(
					{
						...genericAppeal,
						appealStatus: APPEAL_CASE_STATUS.LPA_QUESTIONNAIRE,
						costsDecision: {
							awaitingAppellantCostsDecision: true,
							awaitingLpaCostsDecision: false
						}
					},
					'detail'
				)
			).toEqual(['issueDecision', 'issueAppellantCostsDecision']);
		});
	});
});
