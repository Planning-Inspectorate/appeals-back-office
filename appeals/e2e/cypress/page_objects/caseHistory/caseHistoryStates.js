// This file defines the different states of the case history for testing purposes.
// Each state is represented as an array of objects, where each object contains details about a specific event in the case history,
// including the detail text, whether an email link is present, and the expected email subject and body.
// Placeholders in the detail text (e.g., {caseRef}) and email content are replaced with actual values during test execution.
export const CASE_HISTORY_STATES = Object.freeze({
	completedState: [
		{
			detail: 'Appeal decision: {caseRef} sent to LPA',
			emailLink: 'yes',
			emailSubject: 'Subject: Appeal decision: {caseRef}',
			emailBody: 'We have made a decision on this appeal.'
		},
		{
			detail: 'Appeal decision: {caseRef} sent to agent',
			emailLink: 'yes',
			emailSubject: 'Subject: Appeal decision: {caseRef}',
			emailBody: 'We have also informed the local planning authority of the decision.'
		},
		{
			detail: 'Case progressed to Complete',
			emailLink: 'no',
			emailSubject: '',
			emailBody: ''
		},
		{
			detail: 'Decision issued: Allowed',
			emailLink: 'no',
			emailSubject: '',
			emailBody: ''
		}
	],
	completedEnforcementSplit: [
		{
			detail: 'Appeal decision: {caseRef} sent to LPA',
			emailLink: 'yes',
			emailSubject: 'Subject: Appeal decision: {caseRef}',
			emailBody: 'We have made a decision on the following appeals:'
		},
		{
			detail: 'Appeal decision: {caseRef} sent to agent',
			emailLink: 'yes',
			emailSubject: 'Subject: Appeal decision: {caseRef}',
			emailBody: 'We have also informed the local planning authority of the decision'
		},
		{
			detail: 'Case progressed to Complete',
			emailLink: 'no',
			emailSubject: '',
			emailBody: ''
		},
		{
			detail: 'Decision issued: Split decision',
			emailLink: 'no',
			emailSubject: '',
			emailBody: ''
		}
	],
	completedAppeal: [
		{
			detail: 'Appeal decision: {caseRef} sent to LPA',
			emailLink: 'yes',
			emailSubject: 'Subject: Appeal decision: {caseRef}',
			emailBody: '{emailBodyLPA}'
		},
		{
			detail: 'Appeal decision: {caseRef} sent to agent',
			emailLink: 'yes',
			emailSubject: 'Subject: Appeal decision: {caseRef}',
			emailBody: '{emailBodyAgent}'
		},
		{
			detail: 'Case progressed to Complete',
			emailLink: 'no',
			emailSubject: '',
			emailBody: ''
		},
		{
			detail: 'Decision issued: {decision}',
			emailLink: 'no',
			emailSubject: '',
			emailBody: ''
		}
	],
	unaccompaniedSiteVisitScheduled: [
		{
			detail: 'Inspector visit to appeal site: {caseRef} sent to agent',
			emailLink: 'yes',
			emailSubject: 'Subject: Inspector visit to appeal site: {caseRef}',
			emailBody: 'We have now arranged for our inspector (or their representative) to visit'
		},
		{
			detail: 'The site visit was arranged',
			emailLink: 'no',
			emailSubject: '',
			emailBody: ''
		}
	],
	accessRequiredSiteVisitScheduled: [
		{
			detail: 'Inspector visit to appeal site: {caseRef} sent to agent',
			emailLink: 'yes',
			emailSubject: 'Subject: Inspector visit to appeal site: {caseRef}',
			emailBody: 'The inspector (or their representative) will visit'
		},
		{
			detail: 'The site visit was arranged',
			emailLink: 'no',
			emailSubject: '',
			emailBody: ''
		}
	],
	accompaniedSiteVisitScheduled: [
		{
			detail: 'Inspector visit to appeal site: {caseRef} sent to agent',
			emailLink: 'yes',
			emailSubject: 'Subject: Inspector visit to appeal site: {caseRef}',
			emailBody: 'Our inspector (or their representative) will visit'
		},
		{
			detail: 'Inspector visit to appeal site: {caseRef} sent to LPA',
			emailLink: 'yes',
			emailSubject: 'Subject: Inspector visit to appeal site: {caseRef}',
			emailBody: 'Our inspector (or their representative) will visit'
		},
		{
			detail: 'The site visit was arranged',
			emailLink: 'no',
			emailSubject: '',
			emailBody: ''
		}
	],
	missedSiteVisit: [
		{
			detail: 'Missed site visit: {caseRef} sent to agent',
			emailLink: 'yes',
			emailSubject: 'Subject: Missed site visit: {caseRef}',
			emailBody: 'Nobody was at the site to give the inspector access.'
		},
		{
			detail: 'Appellant missed the site visit',
			emailLink: 'no',
			emailSubject: '',
			emailBody: ''
		}
	],
	shareFinalComments: [
		{
			detail: `We have received the appellant's final comments: {caseRef} sent to LPA`,
			emailLink: 'yes',
			emailSubject: `Subject: We have received the appellant's final comments: {caseRef}`,
			emailBody: `We have received the appellant's final comments.`
		},
		{
			detail: `We have received the local planning authority's final comments: {caseRef} sent to agent`,
			emailLink: 'yes',
			emailSubject: `Subject: We have received the local planning authority's final comments: {caseRef}`,
			emailBody: `We have received the local planning authority's final comments.`
		},
		{
			detail: 'Final comments shared',
			emailLink: 'no',
			emailSubject: '',
			emailBody: ''
		}
	]
});

export const STATE_KEYS = Object.freeze(Object.keys(CASE_HISTORY_STATES));
