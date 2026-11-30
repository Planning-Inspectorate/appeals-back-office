import {
	ACTION_CHANGE_PROCEDURE_TYPE,
	VALIDATION_OUTCOME_CANCEL,
	VALIDATION_OUTCOME_COMPLETE,
	VALIDATION_OUTCOME_INCOMPLETE,
	VALIDATION_OUTCOME_INVALID,
	VALIDATION_OUTCOME_VALID
} from '@pins/appeals/constants/support.js';
import {
	APPEAL_CASE_PROCEDURE,
	APPEAL_CASE_STATUS,
	APPEAL_CASE_TYPE
} from '@planning-inspectorate/data-model';
import { interpret } from 'xstate';
import createStateMachine from '../create-state-machine';

/**
 * Function to get the next state for HAS appeals based on the initial state and event.
 * @param {string} initial - The initial state of the appeal.
 * @param {string} event - The event that triggers the state transition.
 * @param {boolean} [eventElapsed] - Whether the event has elapsed.
 * @return {import('xstate').StateValue} - The next state of the appeal.
 **/
const nextStateHAS = (initial, event, eventElapsed = false) => {
	const machine = createStateMachine(
		APPEAL_CASE_TYPE.D,
		APPEAL_CASE_PROCEDURE.WRITTEN,
		initial,
		eventElapsed
	);
	const service = interpret(machine).start();

	service.send(event);
	return service.state.value;
};

/**
 * Function to get the next state for FPA appeals based on the initial state and event.
 * @param {string} initial - The initial state of the appeal.
 * @param {string} event - The event that triggers the state transition.
 * @param {string} procedureType - The event that triggers the state transition.
 * @param {boolean} [eventElapsed] - Whether the event has elapsed.
 * @param {boolean} [ldcEnforcementDiscontinuance] - Whether the case type is ldc, enforcement, elb or discontinuance
 * @return {import('xstate').StateValue} - The next state of the appeal.
 **/
const nextStateFPA = (
	initial,
	event,
	procedureType,
	eventElapsed = false,
	ldcEnforcementDiscontinuance = false
) => {
	const machine = createStateMachine(
		APPEAL_CASE_TYPE.W,
		procedureType,
		initial,
		eventElapsed,
		ldcEnforcementDiscontinuance
	);
	const service = interpret(machine).start();

	service.send(event);
	return service.state.value;
};

describe('State Machine Transitions', () => {
	describe('Assign case office transitions', () => {
		test.each([
			[
				APPEAL_CASE_STATUS.ASSIGN_CASE_OFFICER,
				APPEAL_CASE_STATUS.VALIDATION,
				APPEAL_CASE_STATUS.VALIDATION,
				APPEAL_CASE_STATUS.VALIDATION,
				APPEAL_CASE_STATUS.VALIDATION,
				APPEAL_CASE_STATUS.VALIDATION
			],
			[
				APPEAL_CASE_STATUS.ASSIGN_CASE_OFFICER,
				APPEAL_CASE_STATUS.CLOSED,
				APPEAL_CASE_STATUS.CLOSED,
				APPEAL_CASE_STATUS.CLOSED,
				APPEAL_CASE_STATUS.CLOSED,
				APPEAL_CASE_STATUS.CLOSED
			],
			[
				APPEAL_CASE_STATUS.ASSIGN_CASE_OFFICER,
				APPEAL_CASE_STATUS.AWAITING_TRANSFER,
				APPEAL_CASE_STATUS.AWAITING_TRANSFER,
				APPEAL_CASE_STATUS.AWAITING_TRANSFER,
				APPEAL_CASE_STATUS.AWAITING_TRANSFER,
				APPEAL_CASE_STATUS.AWAITING_TRANSFER
			],
			[
				APPEAL_CASE_STATUS.ASSIGN_CASE_OFFICER,
				APPEAL_CASE_STATUS.WITHDRAWN,
				APPEAL_CASE_STATUS.WITHDRAWN,
				APPEAL_CASE_STATUS.WITHDRAWN,
				APPEAL_CASE_STATUS.WITHDRAWN,
				APPEAL_CASE_STATUS.WITHDRAWN
			],
			[
				APPEAL_CASE_STATUS.ASSIGN_CASE_OFFICER,
				VALIDATION_OUTCOME_INVALID,
				APPEAL_CASE_STATUS.INVALID,
				APPEAL_CASE_STATUS.INVALID,
				APPEAL_CASE_STATUS.INVALID,
				APPEAL_CASE_STATUS.INVALID
			]
		])(
			'correctly transitions from %s state on %s event to %s state',
			(initial, event, expectedHAS, expectedFPAWritten, expectedFPAHearing, expectedFPAInquiry) => {
				expect(nextStateHAS(initial, event)).toBe(expectedHAS);
				expect(nextStateFPA(initial, event, APPEAL_CASE_PROCEDURE.WRITTEN)).toBe(
					expectedFPAWritten
				);
				expect(nextStateFPA(initial, event, APPEAL_CASE_PROCEDURE.HEARING)).toBe(
					expectedFPAHearing
				);
				expect(nextStateFPA(initial, event, APPEAL_CASE_PROCEDURE.INQUIRY)).toBe(
					expectedFPAInquiry
				);
			}
		);
	});

	describe('Validation transitions', () => {
		test.each([
			[
				APPEAL_CASE_STATUS.VALIDATION,
				VALIDATION_OUTCOME_VALID,
				APPEAL_CASE_STATUS.READY_TO_START,
				APPEAL_CASE_STATUS.READY_TO_START,
				APPEAL_CASE_STATUS.READY_TO_START,
				APPEAL_CASE_STATUS.READY_TO_START
			],
			[
				APPEAL_CASE_STATUS.VALIDATION,
				VALIDATION_OUTCOME_INVALID,
				APPEAL_CASE_STATUS.INVALID,
				APPEAL_CASE_STATUS.INVALID,
				APPEAL_CASE_STATUS.INVALID,
				APPEAL_CASE_STATUS.INVALID
			],
			[
				APPEAL_CASE_STATUS.VALIDATION,
				VALIDATION_OUTCOME_INCOMPLETE,
				APPEAL_CASE_STATUS.VALIDATION,
				APPEAL_CASE_STATUS.VALIDATION,
				APPEAL_CASE_STATUS.VALIDATION,
				APPEAL_CASE_STATUS.VALIDATION
			],
			[
				APPEAL_CASE_STATUS.VALIDATION,
				APPEAL_CASE_STATUS.CLOSED,
				APPEAL_CASE_STATUS.CLOSED,
				APPEAL_CASE_STATUS.CLOSED,
				APPEAL_CASE_STATUS.CLOSED,
				APPEAL_CASE_STATUS.CLOSED
			],
			[
				APPEAL_CASE_STATUS.VALIDATION,
				APPEAL_CASE_STATUS.AWAITING_TRANSFER,
				APPEAL_CASE_STATUS.AWAITING_TRANSFER,
				APPEAL_CASE_STATUS.AWAITING_TRANSFER,
				APPEAL_CASE_STATUS.AWAITING_TRANSFER,
				APPEAL_CASE_STATUS.AWAITING_TRANSFER
			],
			[
				APPEAL_CASE_STATUS.VALIDATION,
				APPEAL_CASE_STATUS.WITHDRAWN,
				APPEAL_CASE_STATUS.WITHDRAWN,
				APPEAL_CASE_STATUS.WITHDRAWN,
				APPEAL_CASE_STATUS.WITHDRAWN,
				APPEAL_CASE_STATUS.WITHDRAWN
			]
		])(
			'correctly transitions from %s state on %s event to %s state',
			(initial, event, expectedHAS, expectedFPAWritten, expectedFPAHearing, expectedFPAInquiry) => {
				expect(nextStateHAS(initial, event)).toBe(expectedHAS);
				expect(nextStateFPA(initial, event, APPEAL_CASE_PROCEDURE.WRITTEN)).toBe(
					expectedFPAWritten
				);
				expect(nextStateFPA(initial, event, APPEAL_CASE_PROCEDURE.HEARING)).toBe(
					expectedFPAHearing
				);
				expect(nextStateFPA(initial, event, APPEAL_CASE_PROCEDURE.INQUIRY)).toBe(
					expectedFPAInquiry
				);
			}
		);
	});

	describe('Ready to start transitions', () => {
		test.each([
			[
				APPEAL_CASE_STATUS.READY_TO_START,
				APPEAL_CASE_STATUS.LPA_QUESTIONNAIRE,
				APPEAL_CASE_STATUS.LPA_QUESTIONNAIRE,
				APPEAL_CASE_STATUS.LPA_QUESTIONNAIRE,
				APPEAL_CASE_STATUS.LPA_QUESTIONNAIRE,
				APPEAL_CASE_STATUS.LPA_QUESTIONNAIRE
			],
			[
				APPEAL_CASE_STATUS.READY_TO_START,
				APPEAL_CASE_STATUS.CLOSED,
				APPEAL_CASE_STATUS.CLOSED,
				APPEAL_CASE_STATUS.CLOSED,
				APPEAL_CASE_STATUS.CLOSED,
				APPEAL_CASE_STATUS.CLOSED
			],
			[
				APPEAL_CASE_STATUS.READY_TO_START,
				APPEAL_CASE_STATUS.AWAITING_TRANSFER,
				APPEAL_CASE_STATUS.AWAITING_TRANSFER,
				APPEAL_CASE_STATUS.AWAITING_TRANSFER,
				APPEAL_CASE_STATUS.AWAITING_TRANSFER,
				APPEAL_CASE_STATUS.AWAITING_TRANSFER
			],
			[
				APPEAL_CASE_STATUS.READY_TO_START,
				APPEAL_CASE_STATUS.WITHDRAWN,
				APPEAL_CASE_STATUS.WITHDRAWN,
				APPEAL_CASE_STATUS.WITHDRAWN,
				APPEAL_CASE_STATUS.WITHDRAWN,
				APPEAL_CASE_STATUS.WITHDRAWN
			]
		])(
			'correctly transitions from %s state on %s event to %s state',
			(initial, event, expectedHAS, expectedFPAWritten, expectedFPAHearing, expectedFPAInquiry) => {
				expect(nextStateHAS(initial, event)).toBe(expectedHAS);
				expect(nextStateFPA(initial, event, APPEAL_CASE_PROCEDURE.WRITTEN)).toBe(
					expectedFPAWritten
				);
				expect(nextStateFPA(initial, event, APPEAL_CASE_PROCEDURE.HEARING)).toBe(
					expectedFPAHearing
				);
				expect(nextStateFPA(initial, event, APPEAL_CASE_PROCEDURE.INQUIRY)).toBe(
					expectedFPAInquiry
				);
			}
		);
	});

	describe('LPA questionnaire transitions', () => {
		test.each([
			[
				APPEAL_CASE_STATUS.LPA_QUESTIONNAIRE,
				VALIDATION_OUTCOME_COMPLETE,
				APPEAL_CASE_STATUS.EVENT,
				APPEAL_CASE_STATUS.STATEMENTS,
				APPEAL_CASE_STATUS.STATEMENTS,
				APPEAL_CASE_STATUS.STATEMENTS
			],
			[
				APPEAL_CASE_STATUS.LPA_QUESTIONNAIRE,
				APPEAL_CASE_STATUS.CLOSED,
				APPEAL_CASE_STATUS.CLOSED,
				APPEAL_CASE_STATUS.CLOSED,
				APPEAL_CASE_STATUS.CLOSED,
				APPEAL_CASE_STATUS.CLOSED
			],
			[
				APPEAL_CASE_STATUS.LPA_QUESTIONNAIRE,
				APPEAL_CASE_STATUS.AWAITING_TRANSFER,
				APPEAL_CASE_STATUS.AWAITING_TRANSFER,
				APPEAL_CASE_STATUS.AWAITING_TRANSFER,
				APPEAL_CASE_STATUS.AWAITING_TRANSFER,
				APPEAL_CASE_STATUS.AWAITING_TRANSFER
			],
			[
				APPEAL_CASE_STATUS.LPA_QUESTIONNAIRE,
				APPEAL_CASE_STATUS.WITHDRAWN,
				APPEAL_CASE_STATUS.WITHDRAWN,
				APPEAL_CASE_STATUS.WITHDRAWN,
				APPEAL_CASE_STATUS.WITHDRAWN,
				APPEAL_CASE_STATUS.WITHDRAWN
			],
			[
				APPEAL_CASE_STATUS.LPA_QUESTIONNAIRE,
				VALIDATION_OUTCOME_INVALID,
				APPEAL_CASE_STATUS.INVALID,
				APPEAL_CASE_STATUS.INVALID,
				APPEAL_CASE_STATUS.INVALID,
				APPEAL_CASE_STATUS.INVALID
			]
		])(
			'correctly transitions from %s state on %s event to %s state',
			(initial, event, expectedHAS, expectedFPAWritten, expectedFPAHearing, expectedFPAInquiry) => {
				expect(nextStateHAS(initial, event)).toBe(expectedHAS);
				expect(nextStateFPA(initial, event, APPEAL_CASE_PROCEDURE.WRITTEN)).toBe(
					expectedFPAWritten
				);
				expect(nextStateFPA(initial, event, APPEAL_CASE_PROCEDURE.HEARING)).toBe(
					expectedFPAHearing
				);
				expect(nextStateFPA(initial, event, APPEAL_CASE_PROCEDURE.INQUIRY)).toBe(
					expectedFPAInquiry
				);
			}
		);
	});

	describe('Statements transitions', () => {
		test.each([
			[
				APPEAL_CASE_STATUS.STATEMENTS,
				VALIDATION_OUTCOME_COMPLETE,
				APPEAL_CASE_STATUS.FINAL_COMMENTS,
				APPEAL_CASE_STATUS.EVENT,
				APPEAL_CASE_STATUS.EVIDENCE
			],
			[
				APPEAL_CASE_STATUS.STATEMENTS,
				APPEAL_CASE_STATUS.CLOSED,
				APPEAL_CASE_STATUS.CLOSED,
				APPEAL_CASE_STATUS.CLOSED,
				APPEAL_CASE_STATUS.CLOSED
			],
			[
				APPEAL_CASE_STATUS.STATEMENTS,
				APPEAL_CASE_STATUS.AWAITING_TRANSFER,
				APPEAL_CASE_STATUS.AWAITING_TRANSFER,
				APPEAL_CASE_STATUS.AWAITING_TRANSFER,
				APPEAL_CASE_STATUS.AWAITING_TRANSFER
			],
			[
				APPEAL_CASE_STATUS.STATEMENTS,
				APPEAL_CASE_STATUS.WITHDRAWN,
				APPEAL_CASE_STATUS.WITHDRAWN,
				APPEAL_CASE_STATUS.WITHDRAWN,
				APPEAL_CASE_STATUS.WITHDRAWN
			],
			[
				APPEAL_CASE_STATUS.STATEMENTS,
				VALIDATION_OUTCOME_INVALID,
				APPEAL_CASE_STATUS.INVALID,
				APPEAL_CASE_STATUS.INVALID,
				APPEAL_CASE_STATUS.INVALID
			]
		])(
			'correctly transitions from %s state on %s event to %s state for FPA - non ldcEnfDiscontinuance',
			(initial, event, expectedFPAWritten, expectedFPAHearing, expectedFPAInquiry) => {
				expect(nextStateFPA(initial, event, APPEAL_CASE_PROCEDURE.WRITTEN)).toBe(
					expectedFPAWritten
				);
				expect(nextStateFPA(initial, event, APPEAL_CASE_PROCEDURE.HEARING)).toBe(
					expectedFPAHearing
				);
				expect(nextStateFPA(initial, event, APPEAL_CASE_PROCEDURE.INQUIRY)).toBe(
					expectedFPAInquiry
				);
			}
		);

		test.each([
			[
				APPEAL_CASE_STATUS.STATEMENTS,
				VALIDATION_OUTCOME_COMPLETE,
				APPEAL_CASE_STATUS.FINAL_COMMENTS,
				APPEAL_CASE_STATUS.FINAL_COMMENTS,
				APPEAL_CASE_STATUS.FINAL_COMMENTS
			],
			[
				APPEAL_CASE_STATUS.STATEMENTS,
				APPEAL_CASE_STATUS.CLOSED,
				APPEAL_CASE_STATUS.CLOSED,
				APPEAL_CASE_STATUS.CLOSED,
				APPEAL_CASE_STATUS.CLOSED
			],
			[
				APPEAL_CASE_STATUS.STATEMENTS,
				APPEAL_CASE_STATUS.AWAITING_TRANSFER,
				APPEAL_CASE_STATUS.AWAITING_TRANSFER,
				APPEAL_CASE_STATUS.AWAITING_TRANSFER,
				APPEAL_CASE_STATUS.AWAITING_TRANSFER
			],
			[
				APPEAL_CASE_STATUS.STATEMENTS,
				APPEAL_CASE_STATUS.WITHDRAWN,
				APPEAL_CASE_STATUS.WITHDRAWN,
				APPEAL_CASE_STATUS.WITHDRAWN,
				APPEAL_CASE_STATUS.WITHDRAWN
			],
			[
				APPEAL_CASE_STATUS.STATEMENTS,
				VALIDATION_OUTCOME_INVALID,
				APPEAL_CASE_STATUS.INVALID,
				APPEAL_CASE_STATUS.INVALID,
				APPEAL_CASE_STATUS.INVALID
			]
		])(
			'correctly transitions from %s state on %s event to %s state for FPA - ldcEnfDiscontinuance',
			(initial, event, expectedFPAWritten, expectedFPAHearing, expectedFPAInquiry) => {
				expect(nextStateFPA(initial, event, APPEAL_CASE_PROCEDURE.WRITTEN, false, true)).toBe(
					expectedFPAWritten
				);
				expect(nextStateFPA(initial, event, APPEAL_CASE_PROCEDURE.HEARING, false, true)).toBe(
					expectedFPAHearing
				);
				expect(nextStateFPA(initial, event, APPEAL_CASE_PROCEDURE.INQUIRY, false, true)).toBe(
					expectedFPAInquiry
				);
			}
		);

		test.each([
			[APPEAL_CASE_STATUS.STATEMENTS, VALIDATION_OUTCOME_COMPLETE, APPEAL_CASE_STATUS.STATEMENTS],
			[APPEAL_CASE_STATUS.STATEMENTS, APPEAL_CASE_STATUS.CLOSED, APPEAL_CASE_STATUS.STATEMENTS],
			[
				APPEAL_CASE_STATUS.STATEMENTS,
				APPEAL_CASE_STATUS.AWAITING_TRANSFER,
				APPEAL_CASE_STATUS.STATEMENTS
			],
			[APPEAL_CASE_STATUS.STATEMENTS, APPEAL_CASE_STATUS.WITHDRAWN, APPEAL_CASE_STATUS.STATEMENTS]
		])('correctly remains at %s state for HAS', (initial, event, expectedHAS) => {
			expect(nextStateHAS(initial, event)).toBe(expectedHAS);
		});
	});

	describe('Final comments transitions', () => {
		test.each([
			[APPEAL_CASE_STATUS.FINAL_COMMENTS, VALIDATION_OUTCOME_COMPLETE, APPEAL_CASE_STATUS.EVENT],
			[APPEAL_CASE_STATUS.FINAL_COMMENTS, APPEAL_CASE_STATUS.CLOSED, APPEAL_CASE_STATUS.CLOSED],
			[
				APPEAL_CASE_STATUS.FINAL_COMMENTS,
				APPEAL_CASE_STATUS.AWAITING_TRANSFER,
				APPEAL_CASE_STATUS.AWAITING_TRANSFER
			],
			[
				APPEAL_CASE_STATUS.FINAL_COMMENTS,
				APPEAL_CASE_STATUS.WITHDRAWN,
				APPEAL_CASE_STATUS.WITHDRAWN
			]
		])(
			'correctly transitions from %s state on %s event to %s state for FPA - written',
			(initial, event, expectedFPAWritten) => {
				expect(nextStateFPA(initial, event, APPEAL_CASE_PROCEDURE.WRITTEN)).toBe(
					expectedFPAWritten
				);
			}
		);

		test.each([
			[APPEAL_CASE_STATUS.FINAL_COMMENTS, VALIDATION_OUTCOME_COMPLETE, APPEAL_CASE_STATUS.EVENT],
			[APPEAL_CASE_STATUS.FINAL_COMMENTS, APPEAL_CASE_STATUS.CLOSED, APPEAL_CASE_STATUS.CLOSED],
			[
				APPEAL_CASE_STATUS.FINAL_COMMENTS,
				APPEAL_CASE_STATUS.AWAITING_TRANSFER,
				APPEAL_CASE_STATUS.AWAITING_TRANSFER
			],
			[
				APPEAL_CASE_STATUS.FINAL_COMMENTS,
				APPEAL_CASE_STATUS.WITHDRAWN,
				APPEAL_CASE_STATUS.WITHDRAWN
			]
		])(
			'correctly transitions from %s state on %s event to %s state for FPA - hearing ldcEnfDisc, event not elapsed',
			(initial, event, expectedFPAHearing) => {
				expect(nextStateFPA(initial, event, APPEAL_CASE_PROCEDURE.HEARING, false, true)).toBe(
					expectedFPAHearing
				);
			}
		);

		test.each([
			[APPEAL_CASE_STATUS.FINAL_COMMENTS, VALIDATION_OUTCOME_COMPLETE, APPEAL_CASE_STATUS.EVIDENCE],
			[APPEAL_CASE_STATUS.FINAL_COMMENTS, APPEAL_CASE_STATUS.CLOSED, APPEAL_CASE_STATUS.CLOSED],
			[
				APPEAL_CASE_STATUS.FINAL_COMMENTS,
				APPEAL_CASE_STATUS.AWAITING_TRANSFER,
				APPEAL_CASE_STATUS.AWAITING_TRANSFER
			],
			[
				APPEAL_CASE_STATUS.FINAL_COMMENTS,
				APPEAL_CASE_STATUS.WITHDRAWN,
				APPEAL_CASE_STATUS.WITHDRAWN
			]
		])(
			'correctly transitions from %s state on %s event to %s state for FPA - inquiry ldcEnfDisc, event not elapsed',
			(initial, event, expectedFPAInquiry) => {
				expect(nextStateFPA(initial, event, APPEAL_CASE_PROCEDURE.INQUIRY, false, true)).toBe(
					expectedFPAInquiry
				);
			}
		);

		test('should transition to EVENT if site visit has NOT elapsed - written', () => {
			const initialState = APPEAL_CASE_STATUS.FINAL_COMMENTS;
			const event = VALIDATION_OUTCOME_COMPLETE;
			const procedure = APPEAL_CASE_PROCEDURE.WRITTEN;
			const siteVisitElapsed = false;

			const expectedState = APPEAL_CASE_STATUS.EVENT;

			expect(nextStateFPA(initialState, event, procedure, siteVisitElapsed)).toBe(expectedState);
		});

		test('should transition to EVENT if event has NOT elapsed - hearing ldcEnfDisc', () => {
			const initialState = APPEAL_CASE_STATUS.FINAL_COMMENTS;
			const event = VALIDATION_OUTCOME_COMPLETE;
			const hearing = APPEAL_CASE_PROCEDURE.HEARING;
			const eventElapsed = false;
			const isLdcEnfDisc = true;

			const expectedState = APPEAL_CASE_STATUS.EVENT;

			expect(nextStateFPA(initialState, event, hearing, eventElapsed, isLdcEnfDisc)).toBe(
				expectedState
			);
		});

		test('should transition to ISSUE_DETERMINATION if site visit HAS elapsed - written', () => {
			const initialState = APPEAL_CASE_STATUS.FINAL_COMMENTS;
			const event = VALIDATION_OUTCOME_COMPLETE;
			const procedure = APPEAL_CASE_PROCEDURE.WRITTEN;
			const siteVisitElapsed = true;

			const expectedState = APPEAL_CASE_STATUS.ISSUE_DETERMINATION;

			expect(nextStateFPA(initialState, event, procedure, siteVisitElapsed)).toBe(expectedState);
		});

		test('should transition to ISSUE_DETERMINATION if event HAS elapsed - hearing ldcEnfDisc', () => {
			const initialState = APPEAL_CASE_STATUS.FINAL_COMMENTS;
			const event = VALIDATION_OUTCOME_COMPLETE;
			const hearing = APPEAL_CASE_PROCEDURE.HEARING;
			const eventElapsed = true;
			const isLdcEnfDisc = true;

			const expectedState = APPEAL_CASE_STATUS.ISSUE_DETERMINATION;

			expect(nextStateFPA(initialState, event, hearing, eventElapsed, isLdcEnfDisc)).toBe(
				expectedState
			);
		});

		test('should transition to EVIDENCE if event HAS elapsed - inquiry ldcEnfDisc', () => {
			const initialState = APPEAL_CASE_STATUS.FINAL_COMMENTS;
			const event = VALIDATION_OUTCOME_COMPLETE;
			const inquiry = APPEAL_CASE_PROCEDURE.INQUIRY;
			const eventElapsed = true;
			const isLdcEnfDisc = true;

			const expectedState = APPEAL_CASE_STATUS.EVIDENCE;

			expect(nextStateFPA(initialState, event, inquiry, eventElapsed, isLdcEnfDisc)).toBe(
				expectedState
			);
		});

		test.each([
			[
				APPEAL_CASE_STATUS.FINAL_COMMENTS,
				VALIDATION_OUTCOME_COMPLETE,
				APPEAL_CASE_STATUS.FINAL_COMMENTS,
				APPEAL_CASE_STATUS.FINAL_COMMENTS,
				APPEAL_CASE_STATUS.FINAL_COMMENTS
			],
			[
				APPEAL_CASE_STATUS.FINAL_COMMENTS,
				APPEAL_CASE_STATUS.CLOSED,
				APPEAL_CASE_STATUS.FINAL_COMMENTS,
				APPEAL_CASE_STATUS.FINAL_COMMENTS,
				APPEAL_CASE_STATUS.FINAL_COMMENTS
			],
			[
				APPEAL_CASE_STATUS.FINAL_COMMENTS,
				APPEAL_CASE_STATUS.AWAITING_TRANSFER,
				APPEAL_CASE_STATUS.FINAL_COMMENTS,
				APPEAL_CASE_STATUS.FINAL_COMMENTS,
				APPEAL_CASE_STATUS.FINAL_COMMENTS
			],
			[
				APPEAL_CASE_STATUS.FINAL_COMMENTS,
				APPEAL_CASE_STATUS.WITHDRAWN,
				APPEAL_CASE_STATUS.FINAL_COMMENTS,
				APPEAL_CASE_STATUS.FINAL_COMMENTS,
				APPEAL_CASE_STATUS.FINAL_COMMENTS
			],
			[
				APPEAL_CASE_STATUS.FINAL_COMMENTS,
				VALIDATION_OUTCOME_INVALID,
				APPEAL_CASE_STATUS.INVALID,
				APPEAL_CASE_STATUS.INVALID,
				APPEAL_CASE_STATUS.INVALID
			]
		])(
			'correctly remains at %s state for HAS and FPA - hearing and inquiry (non-ldcEnfDisc)',
			(initial, event, expectedHAS, expectedFPAHearing, expectedFPAInquiry) => {
				expect(nextStateHAS(initial, event)).toBe(expectedHAS);
				expect(nextStateFPA(initial, event, APPEAL_CASE_PROCEDURE.HEARING)).toBe(
					expectedFPAHearing
				);
				expect(nextStateFPA(initial, event, APPEAL_CASE_PROCEDURE.INQUIRY)).toBe(
					expectedFPAInquiry
				);
			}
		);
	});
	describe('Event transitions', () => {
		test.each([
			[
				APPEAL_CASE_STATUS.EVENT,
				VALIDATION_OUTCOME_COMPLETE,
				APPEAL_CASE_STATUS.AWAITING_EVENT,
				APPEAL_CASE_STATUS.AWAITING_EVENT,
				APPEAL_CASE_STATUS.AWAITING_EVENT,
				APPEAL_CASE_STATUS.AWAITING_EVENT
			],
			[
				APPEAL_CASE_STATUS.EVENT,
				VALIDATION_OUTCOME_INCOMPLETE,
				APPEAL_CASE_STATUS.EVENT,
				APPEAL_CASE_STATUS.EVENT,
				APPEAL_CASE_STATUS.EVENT,
				APPEAL_CASE_STATUS.EVENT
			],
			[
				APPEAL_CASE_STATUS.EVENT,
				APPEAL_CASE_STATUS.CLOSED,
				APPEAL_CASE_STATUS.CLOSED,
				APPEAL_CASE_STATUS.CLOSED,
				APPEAL_CASE_STATUS.CLOSED,
				APPEAL_CASE_STATUS.CLOSED
			],
			[
				APPEAL_CASE_STATUS.EVENT,
				APPEAL_CASE_STATUS.WITHDRAWN,
				APPEAL_CASE_STATUS.WITHDRAWN,
				APPEAL_CASE_STATUS.WITHDRAWN,
				APPEAL_CASE_STATUS.WITHDRAWN,
				APPEAL_CASE_STATUS.WITHDRAWN
			],
			[
				APPEAL_CASE_STATUS.EVENT,
				VALIDATION_OUTCOME_INVALID,
				APPEAL_CASE_STATUS.INVALID,
				APPEAL_CASE_STATUS.INVALID,
				APPEAL_CASE_STATUS.INVALID,
				APPEAL_CASE_STATUS.INVALID
			]
		])(
			'correctly transitions from %s state on %s event to %s state',
			(initial, event, expectedHAS, expectedFPAWritten, expectedFPAHearing, expectedFPAInquiry) => {
				expect(nextStateHAS(initial, event)).toBe(expectedHAS);
				expect(nextStateFPA(initial, event, APPEAL_CASE_PROCEDURE.WRITTEN)).toBe(
					expectedFPAWritten
				);
				expect(nextStateFPA(initial, event, APPEAL_CASE_PROCEDURE.HEARING)).toBe(
					expectedFPAHearing
				);
				expect(nextStateFPA(initial, event, APPEAL_CASE_PROCEDURE.INQUIRY)).toBe(
					expectedFPAInquiry
				);
			}
		);
	});

	describe('Evidence transitions', () => {
		test.each([
			[
				APPEAL_CASE_STATUS.EVIDENCE,
				VALIDATION_OUTCOME_COMPLETE,
				APPEAL_CASE_STATUS.EVIDENCE,
				APPEAL_CASE_STATUS.EVIDENCE,
				APPEAL_CASE_STATUS.EVIDENCE,
				APPEAL_CASE_STATUS.EVENT
			],
			[
				APPEAL_CASE_STATUS.EVIDENCE,
				VALIDATION_OUTCOME_INCOMPLETE,
				APPEAL_CASE_STATUS.EVIDENCE,
				APPEAL_CASE_STATUS.EVIDENCE,
				APPEAL_CASE_STATUS.EVIDENCE,
				APPEAL_CASE_STATUS.EVIDENCE
			],
			[
				APPEAL_CASE_STATUS.EVIDENCE,
				APPEAL_CASE_STATUS.CLOSED,
				APPEAL_CASE_STATUS.EVIDENCE,
				APPEAL_CASE_STATUS.EVIDENCE,
				APPEAL_CASE_STATUS.EVIDENCE,
				APPEAL_CASE_STATUS.CLOSED
			],
			[
				APPEAL_CASE_STATUS.EVIDENCE,
				APPEAL_CASE_STATUS.AWAITING_TRANSFER,
				APPEAL_CASE_STATUS.EVIDENCE,
				APPEAL_CASE_STATUS.EVIDENCE,
				APPEAL_CASE_STATUS.EVIDENCE,
				APPEAL_CASE_STATUS.AWAITING_TRANSFER
			],
			[
				APPEAL_CASE_STATUS.EVIDENCE,
				APPEAL_CASE_STATUS.WITHDRAWN,
				APPEAL_CASE_STATUS.EVIDENCE,
				APPEAL_CASE_STATUS.EVIDENCE,
				APPEAL_CASE_STATUS.EVIDENCE,
				APPEAL_CASE_STATUS.WITHDRAWN
			],
			[
				APPEAL_CASE_STATUS.EVIDENCE,
				VALIDATION_OUTCOME_INVALID,
				APPEAL_CASE_STATUS.INVALID,
				APPEAL_CASE_STATUS.INVALID,
				APPEAL_CASE_STATUS.INVALID,
				APPEAL_CASE_STATUS.INVALID
			]
		])(
			'transitions from %s on %s to %s',
			(initial, event, expectedHAS, expectedFPAWritten, expectedFPAHearing, expectedFPAInquiry) => {
				expect(nextStateHAS(initial, event)).toBe(expectedHAS);
				expect(nextStateFPA(initial, event, APPEAL_CASE_PROCEDURE.WRITTEN)).toBe(
					expectedFPAWritten
				);
				expect(nextStateFPA(initial, event, APPEAL_CASE_PROCEDURE.HEARING)).toBe(
					expectedFPAHearing
				);
				expect(nextStateFPA(initial, event, APPEAL_CASE_PROCEDURE.INQUIRY)).toBe(
					expectedFPAInquiry
				);
			}
		);
	});

	describe('Awaiting event transitions', () => {
		test('should transition to AWAITING_EVENT if site visit has NOT elapsed', () => {
			const initialState = APPEAL_CASE_STATUS.AWAITING_EVENT;
			const event = VALIDATION_OUTCOME_COMPLETE;
			const procedure = APPEAL_CASE_PROCEDURE.WRITTEN;
			const siteVisitElapsed = false;

			const expectedState = APPEAL_CASE_STATUS.AWAITING_EVENT;

			expect(nextStateFPA(initialState, event, procedure, siteVisitElapsed)).toBe(expectedState);
			expect(nextStateHAS(initialState, event, siteVisitElapsed)).toBe(expectedState);
		});

		test('should transition to ISSUE_DETERMINATION if site visit HAS elapsed', () => {
			const initialState = APPEAL_CASE_STATUS.AWAITING_EVENT;
			const event = VALIDATION_OUTCOME_COMPLETE;
			const procedure = APPEAL_CASE_PROCEDURE.WRITTEN;
			const siteVisitElapsed = true;

			const expectedState = APPEAL_CASE_STATUS.ISSUE_DETERMINATION;

			expect(nextStateFPA(initialState, event, procedure, siteVisitElapsed)).toBe(expectedState);
			expect(nextStateHAS(initialState, event, siteVisitElapsed)).toBe(expectedState);
		});

		test.each([
			[
				APPEAL_CASE_STATUS.AWAITING_EVENT,
				VALIDATION_OUTCOME_INCOMPLETE,
				APPEAL_CASE_STATUS.EVENT,
				APPEAL_CASE_STATUS.EVENT,
				APPEAL_CASE_STATUS.EVENT,
				APPEAL_CASE_STATUS.EVENT
			],
			[
				APPEAL_CASE_STATUS.AWAITING_EVENT,
				VALIDATION_OUTCOME_CANCEL,
				APPEAL_CASE_STATUS.FINAL_COMMENTS,
				APPEAL_CASE_STATUS.FINAL_COMMENTS,
				APPEAL_CASE_STATUS.EVENT,
				APPEAL_CASE_STATUS.EVENT
			],
			[
				APPEAL_CASE_STATUS.AWAITING_EVENT,
				APPEAL_CASE_STATUS.AWAITING_TRANSFER,
				APPEAL_CASE_STATUS.AWAITING_TRANSFER,
				APPEAL_CASE_STATUS.AWAITING_TRANSFER,
				APPEAL_CASE_STATUS.AWAITING_TRANSFER,
				APPEAL_CASE_STATUS.AWAITING_TRANSFER
			],
			[
				APPEAL_CASE_STATUS.AWAITING_EVENT,
				APPEAL_CASE_STATUS.WITHDRAWN,
				APPEAL_CASE_STATUS.WITHDRAWN,
				APPEAL_CASE_STATUS.WITHDRAWN,
				APPEAL_CASE_STATUS.WITHDRAWN,
				APPEAL_CASE_STATUS.WITHDRAWN
			],
			[
				APPEAL_CASE_STATUS.AWAITING_EVENT,
				VALIDATION_OUTCOME_INVALID,
				APPEAL_CASE_STATUS.INVALID,
				APPEAL_CASE_STATUS.INVALID,
				APPEAL_CASE_STATUS.INVALID,
				APPEAL_CASE_STATUS.INVALID
			]
		])(
			'transitions from %s on %s to %s',
			(initial, event, expectedHAS, expectedFPAWritten, expectedFPAHearing, expectedFPAInquiry) => {
				expect(nextStateHAS(initial, event)).toBe(expectedHAS);
				expect(nextStateFPA(initial, event, APPEAL_CASE_PROCEDURE.WRITTEN)).toBe(
					expectedFPAWritten
				);
				expect(nextStateFPA(initial, event, APPEAL_CASE_PROCEDURE.HEARING)).toBe(
					expectedFPAHearing
				);
				expect(nextStateFPA(initial, event, APPEAL_CASE_PROCEDURE.INQUIRY)).toBe(
					expectedFPAInquiry
				);
			}
		);
	});

	describe('Issue determination transitions', () => {
		test.each([
			[
				APPEAL_CASE_STATUS.ISSUE_DETERMINATION,
				VALIDATION_OUTCOME_INCOMPLETE,
				APPEAL_CASE_STATUS.EVENT,
				APPEAL_CASE_STATUS.EVENT,
				APPEAL_CASE_STATUS.EVENT,
				APPEAL_CASE_STATUS.EVENT
			],
			[
				APPEAL_CASE_STATUS.ISSUE_DETERMINATION,
				APPEAL_CASE_STATUS.COMPLETE,
				APPEAL_CASE_STATUS.COMPLETE,
				APPEAL_CASE_STATUS.COMPLETE,
				APPEAL_CASE_STATUS.COMPLETE,
				APPEAL_CASE_STATUS.COMPLETE
			],
			[
				APPEAL_CASE_STATUS.ISSUE_DETERMINATION,
				APPEAL_CASE_STATUS.CLOSED,
				APPEAL_CASE_STATUS.CLOSED,
				APPEAL_CASE_STATUS.CLOSED,
				APPEAL_CASE_STATUS.CLOSED,
				APPEAL_CASE_STATUS.CLOSED
			],
			[
				APPEAL_CASE_STATUS.ISSUE_DETERMINATION,
				APPEAL_CASE_STATUS.AWAITING_TRANSFER,
				APPEAL_CASE_STATUS.AWAITING_TRANSFER,
				APPEAL_CASE_STATUS.AWAITING_TRANSFER,
				APPEAL_CASE_STATUS.AWAITING_TRANSFER,
				APPEAL_CASE_STATUS.AWAITING_TRANSFER
			],
			[
				APPEAL_CASE_STATUS.ISSUE_DETERMINATION,
				APPEAL_CASE_STATUS.WITHDRAWN,
				APPEAL_CASE_STATUS.WITHDRAWN,
				APPEAL_CASE_STATUS.WITHDRAWN,
				APPEAL_CASE_STATUS.WITHDRAWN,
				APPEAL_CASE_STATUS.WITHDRAWN
			],
			[
				APPEAL_CASE_STATUS.ISSUE_DETERMINATION,
				VALIDATION_OUTCOME_INVALID,
				APPEAL_CASE_STATUS.INVALID,
				APPEAL_CASE_STATUS.INVALID,
				APPEAL_CASE_STATUS.INVALID,
				APPEAL_CASE_STATUS.INVALID
			],
			[
				APPEAL_CASE_STATUS.ISSUE_DETERMINATION,
				APPEAL_CASE_STATUS.INVALID,
				APPEAL_CASE_STATUS.INVALID,
				APPEAL_CASE_STATUS.INVALID,
				APPEAL_CASE_STATUS.INVALID,
				APPEAL_CASE_STATUS.INVALID
			]
		])(
			'transitions from %s on %s to %s',
			(initial, event, expectedHAS, expectedFPAWritten, expectedFPAHearing, expectedFPAInquiry) => {
				expect(nextStateHAS(initial, event)).toBe(expectedHAS);
				expect(nextStateFPA(initial, event, APPEAL_CASE_PROCEDURE.WRITTEN)).toBe(
					expectedFPAWritten
				);
				expect(nextStateFPA(initial, event, APPEAL_CASE_PROCEDURE.HEARING)).toBe(
					expectedFPAHearing
				);
				expect(nextStateFPA(initial, event, APPEAL_CASE_PROCEDURE.INQUIRY)).toBe(
					expectedFPAInquiry
				);
			}
		);
	});

	describe('Awaiting transfer transitions', () => {
		test('transitions from awaiting_transfer on transferred to transferred', () => {
			expect(
				nextStateHAS(APPEAL_CASE_STATUS.AWAITING_TRANSFER, APPEAL_CASE_STATUS.TRANSFERRED)
			).toBe(APPEAL_CASE_STATUS.TRANSFERRED);
			expect(
				nextStateFPA(
					APPEAL_CASE_STATUS.AWAITING_TRANSFER,
					APPEAL_CASE_STATUS.TRANSFERRED,
					APPEAL_CASE_PROCEDURE.WRITTEN
				)
			).toBe(APPEAL_CASE_STATUS.TRANSFERRED);
			expect(
				nextStateFPA(
					APPEAL_CASE_STATUS.AWAITING_TRANSFER,
					APPEAL_CASE_STATUS.TRANSFERRED,
					APPEAL_CASE_PROCEDURE.HEARING
				)
			).toBe(APPEAL_CASE_STATUS.TRANSFERRED);
			expect(
				nextStateFPA(
					APPEAL_CASE_STATUS.AWAITING_TRANSFER,
					APPEAL_CASE_STATUS.TRANSFERRED,
					APPEAL_CASE_PROCEDURE.INQUIRY
				)
			).toBe(APPEAL_CASE_STATUS.TRANSFERRED);
		});
	});

	describe('Expedited (WR Part 1) transitions', () => {
		/**
		 * @param {string} initial
		 * @param {string} event
		 * @param {boolean} [siteVisitElapsed]
		 * @return {import('xstate').StateValue}
		 */
		const nextStateExpedited = (initial, event, siteVisitElapsed = false) => {
			const machine = createStateMachine(
				APPEAL_CASE_TYPE.W,
				APPEAL_CASE_PROCEDURE.WRITTEN_PART_1,
				initial,
				siteVisitElapsed
			);
			const service = interpret(machine).start();

			service.send(event);
			return service.state.value;
		};

		test('transitions from LPA_QUESTIONNAIRE to EVENT on VALIDATION_OUTCOME_COMPLETE if site visit has NOT elapsed', () => {
			expect(
				nextStateExpedited(APPEAL_CASE_STATUS.LPA_QUESTIONNAIRE, VALIDATION_OUTCOME_COMPLETE, false)
			).toBe(APPEAL_CASE_STATUS.EVENT);
		});

		test('transitions from LPA_QUESTIONNAIRE to ISSUE_DETERMINATION on VALIDATION_OUTCOME_COMPLETE if site visit HAS elapsed', () => {
			expect(
				nextStateExpedited(APPEAL_CASE_STATUS.LPA_QUESTIONNAIRE, VALIDATION_OUTCOME_COMPLETE, true)
			).toBe(APPEAL_CASE_STATUS.ISSUE_DETERMINATION);
		});

		test('transitions from LPA_QUESTIONNAIRE to closed and withdrawn states', () => {
			expect(
				nextStateExpedited(APPEAL_CASE_STATUS.LPA_QUESTIONNAIRE, APPEAL_CASE_STATUS.CLOSED)
			).toBe(APPEAL_CASE_STATUS.CLOSED);
			expect(
				nextStateExpedited(APPEAL_CASE_STATUS.LPA_QUESTIONNAIRE, APPEAL_CASE_STATUS.WITHDRAWN)
			).toBe(APPEAL_CASE_STATUS.WITHDRAWN);
			expect(
				nextStateExpedited(APPEAL_CASE_STATUS.LPA_QUESTIONNAIRE, VALIDATION_OUTCOME_INVALID)
			).toBe(APPEAL_CASE_STATUS.INVALID);
		});

		test('transitions from AWAITING_EVENT to EVENT on VALIDATION_OUTCOME_CANCEL', () => {
			expect(nextStateExpedited(APPEAL_CASE_STATUS.AWAITING_EVENT, VALIDATION_OUTCOME_CANCEL)).toBe(
				APPEAL_CASE_STATUS.EVENT
			);
		});

		test('transitions from AWAITING_EVENT to closed and withdrawn states', () => {
			expect(nextStateExpedited(APPEAL_CASE_STATUS.AWAITING_EVENT, APPEAL_CASE_STATUS.CLOSED)).toBe(
				APPEAL_CASE_STATUS.CLOSED
			);
			expect(
				nextStateExpedited(APPEAL_CASE_STATUS.AWAITING_EVENT, APPEAL_CASE_STATUS.WITHDRAWN)
			).toBe(APPEAL_CASE_STATUS.WITHDRAWN);
		});

		test('transitions from AWAITING_EVENT to AWAITING_EVENT on VALIDATION_OUTCOME_COMPLETE if site visit has NOT elapsed', () => {
			expect(
				nextStateExpedited(APPEAL_CASE_STATUS.AWAITING_EVENT, VALIDATION_OUTCOME_COMPLETE, false)
			).toBe(APPEAL_CASE_STATUS.AWAITING_EVENT);
		});

		test('transitions from AWAITING_EVENT to ISSUE_DETERMINATION on VALIDATION_OUTCOME_COMPLETE if site visit HAS elapsed', () => {
			expect(
				nextStateExpedited(APPEAL_CASE_STATUS.AWAITING_EVENT, VALIDATION_OUTCOME_COMPLETE, true)
			).toBe(APPEAL_CASE_STATUS.ISSUE_DETERMINATION);
		});

		test('transitions from EVENT to AWAITING_EVENT on VALIDATION_OUTCOME_COMPLETE unconditionally', () => {
			expect(nextStateExpedited(APPEAL_CASE_STATUS.EVENT, VALIDATION_OUTCOME_COMPLETE, false)).toBe(
				APPEAL_CASE_STATUS.AWAITING_EVENT
			);
			expect(nextStateExpedited(APPEAL_CASE_STATUS.EVENT, VALIDATION_OUTCOME_COMPLETE, true)).toBe(
				APPEAL_CASE_STATUS.AWAITING_EVENT
			);
		});

		test('validates and maps procedure types using isAppealTypeAndProcedureTypeValid guard', () => {
			expect(nextStateExpedited(APPEAL_CASE_STATUS.STATEMENTS, VALIDATION_OUTCOME_COMPLETE)).toBe(
				APPEAL_CASE_STATUS.FINAL_COMMENTS
			);
		});
	});

	describe('Expedited (WR Part 2) transitions', () => {
		/**
		 * @param {string} initial
		 * @param {string} event
		 * @param {boolean} [siteVisitElapsed]
		 * @return {import('xstate').StateValue}
		 */
		const nextStateExpeditedPart2 = (initial, event, siteVisitElapsed = false) => {
			const machine = createStateMachine(
				APPEAL_CASE_TYPE.W,
				APPEAL_CASE_PROCEDURE.WRITTEN_PART_2,
				initial,
				siteVisitElapsed
			);
			const service = interpret(machine).start();

			service.send(event);
			return service.state.value;
		};

		test('validates and maps procedure types using isAppealTypeAndProcedureTypeValid guard', () => {
			expect(
				nextStateExpeditedPart2(APPEAL_CASE_STATUS.STATEMENTS, VALIDATION_OUTCOME_COMPLETE)
			).toBe(APPEAL_CASE_STATUS.FINAL_COMMENTS);
		});
	});

	describe('Change procedure type transitions', () => {
		/**
		 * @param {string} initial
		 * @param {string} currentProcedure
		 * @param {string} targetProcedure
		 * @return {import('xstate').StateValue}
		 */
		const nextStateOnChangeProcedure = (initial, currentProcedure, targetProcedure) => {
			const machine = createStateMachine(
				APPEAL_CASE_TYPE.W,
				currentProcedure,
				initial,
				false,
				false,
				targetProcedure
			);
			const service = interpret(machine).start();

			service.send(ACTION_CHANGE_PROCEDURE_TYPE);
			return service.state.value;
		};
		it.each([
			APPEAL_CASE_STATUS.EVENT,
			APPEAL_CASE_STATUS.AWAITING_EVENT,
			APPEAL_CASE_STATUS.ISSUE_DETERMINATION
		])(
			'transitions from %s to statements when changing Part 1 (DB display string "Part 1") to Written',
			(initial) => {
				expect(nextStateOnChangeProcedure(initial, 'Part 1', APPEAL_CASE_PROCEDURE.WRITTEN)).toBe(
					APPEAL_CASE_STATUS.STATEMENTS
				);
			}
		);

		it('remains in LPA_QUESTIONNAIRE when changing procedure type at LPA_QUESTIONNAIRE stage for Written procedure', () => {
			const machine = createStateMachine(
				APPEAL_CASE_TYPE.W,
				APPEAL_CASE_PROCEDURE.WRITTEN_PART_1,
				APPEAL_CASE_STATUS.LPA_QUESTIONNAIRE,
				false,
				false,
				APPEAL_CASE_PROCEDURE.WRITTEN
			);
			const service = interpret(machine).start();

			service.send(ACTION_CHANGE_PROCEDURE_TYPE);
			expect(service.state.value).toBe(APPEAL_CASE_STATUS.LPA_QUESTIONNAIRE);
		});

		it('transitions to statements using previousProcedureType override when procedureType has already been updated to written', () => {
			const machine = createStateMachine(
				APPEAL_CASE_TYPE.W,
				APPEAL_CASE_PROCEDURE.WRITTEN,
				APPEAL_CASE_STATUS.EVENT,
				false,
				false,
				APPEAL_CASE_PROCEDURE.WRITTEN,
				APPEAL_CASE_PROCEDURE.WRITTEN_PART_1
			);
			const service = interpret(machine).start();

			service.send(ACTION_CHANGE_PROCEDURE_TYPE);
			expect(service.state.value).toBe(APPEAL_CASE_STATUS.STATEMENTS);
		});

		it.each([
			APPEAL_CASE_STATUS.EVENT,
			APPEAL_CASE_STATUS.AWAITING_EVENT,
			APPEAL_CASE_STATUS.ISSUE_DETERMINATION
		])(
			'transitions from %s to statements when changing Part 1 (DB display string "Part 1") to Hearing',
			(initial) => {
				expect(nextStateOnChangeProcedure(initial, 'Part 1', APPEAL_CASE_PROCEDURE.HEARING)).toBe(
					APPEAL_CASE_STATUS.STATEMENTS
				);
			}
		);

		it('remains in LPA_QUESTIONNAIRE when changing procedure type at LPA_QUESTIONNAIRE stage for Hearing procedure', () => {
			const machine = createStateMachine(
				APPEAL_CASE_TYPE.W,
				APPEAL_CASE_PROCEDURE.WRITTEN_PART_1,
				APPEAL_CASE_STATUS.LPA_QUESTIONNAIRE,
				false,
				false,
				APPEAL_CASE_PROCEDURE.HEARING
			);
			const service = interpret(machine).start();

			service.send(ACTION_CHANGE_PROCEDURE_TYPE);
			expect(service.state.value).toBe(APPEAL_CASE_STATUS.LPA_QUESTIONNAIRE);
		});

		it.each([
			APPEAL_CASE_STATUS.EVENT,
			APPEAL_CASE_STATUS.AWAITING_EVENT,
			APPEAL_CASE_STATUS.ISSUE_DETERMINATION
		])(
			'transitions from %s to statements when changing Part 1 (DB display string "Part 1") to Inquiry',
			(initial) => {
				expect(nextStateOnChangeProcedure(initial, 'Part 1', APPEAL_CASE_PROCEDURE.INQUIRY)).toBe(
					APPEAL_CASE_STATUS.STATEMENTS
				);
			}
		);

		it('remains in LPA_QUESTIONNAIRE when changing procedure type at LPA_QUESTIONNAIRE stage for Inquiry procedure', () => {
			const machine = createStateMachine(
				APPEAL_CASE_TYPE.W,
				APPEAL_CASE_PROCEDURE.WRITTEN_PART_1,
				APPEAL_CASE_STATUS.LPA_QUESTIONNAIRE,
				false,
				false,
				APPEAL_CASE_PROCEDURE.INQUIRY
			);
			const service = interpret(machine).start();

			service.send(ACTION_CHANGE_PROCEDURE_TYPE);
			expect(service.state.value).toBe(APPEAL_CASE_STATUS.LPA_QUESTIONNAIRE);
		});
	});
});
