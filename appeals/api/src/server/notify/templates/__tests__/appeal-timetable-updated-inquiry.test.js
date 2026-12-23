import { notifySend } from '#notify/notify-send.js';
import { jest } from '@jest/globals';

describe('appeal-timetable-updated-inquiry.content.md', () => {
	test('should render correct content with all optional dates', async () => {
		const notifySendData = {
			doNotMockNotifySend: true,
			templateName: 'appeal-timetable-updated-inquiry',
			notifyClient: {
				sendEmail: jest.fn()
			},
			recipientEmail: 'test@136s7.com',
			personalisation: {
				appeal_reference_number: '134526',
				lpa_reference: '48269/APP/2021/1482',
				site_address: '96 The Avenue, Leftfield, Maidstone, Kent, MD21 5XY, United Kingdom',
				lpa_questionnaire_due_date: '01 January 2025',
				lpa_statement_due_date: '10 January 2025',
				ip_comments_due_date: '20 January 2025',
				statement_of_common_ground_due_date: '24 January 2025',
				proof_of_evidence_and_witnesses_due_date: '26 January 2025',
				planning_obligation_due_date: '23 January 2025',
				planning_obligation_url:
					'https://www.gov.uk/guidance/planning-appeals-procedural-guide-for-appeals-relating-to-applications-dated-on-or-after-1-april-2026#planning-obligations',
				case_management_conference_due_date: '27 January 2025',
				team_email_address: 'caseofficers@planninginspectorate.gov.uk'
			}
		};

		const expectedContent = [
			'We have updated your timetable.',
			'',
			'# Appeal details',
			'',
			'^Appeal reference number: 134526',
			'Address: 96 The Avenue, Leftfield, Maidstone, Kent, MD21 5XY, United Kingdom',
			'Planning application reference: 48269/APP/2021/1482',
			'',
			'# Timetable',
			'',
			'## Local planning authority questionnaire',
			'Due by 01 January 2025.',
			'',
			'## Statements from the local planning authority and any Rule 6 groups',
			'Due by 10 January 2025.',
			'',
			'## Interested party comments',
			'Due by 20 January 2025.',
			'',
			'## Statement of common ground',
			'Send to caseofficers@planninginspectorate.gov.uk by 24 January 2025.',
			'',
			'## Planning obligation',
			'Send to caseofficers@planninginspectorate.gov.uk by 23 January 2025.',
			'[Find out more about planning obligations](https://www.gov.uk/guidance/planning-appeals-procedural-guide-for-appeals-relating-to-applications-dated-on-or-after-1-april-2026#planning-obligations).',
			'',
			'## Proof of evidence and witnesses',
			'Due by 26 January 2025.',
			'',
			'## Case management conference',
			'Date: 27 January 2025.',
			'',
			'Planning Inspectorate',
			'caseofficers@planninginspectorate.gov.uk'
		].join('\n');

		await notifySend(notifySendData);

		expect(notifySendData.notifyClient.sendEmail).toHaveBeenCalledWith(
			{ id: 'mock-appeal-generic-id' },
			'test@136s7.com',
			{
				content: expectedContent,
				subject: 'We have updated your timetable: 134526'
			}
		);
	});

	test('should render correct content without optional dates', async () => {
		const notifySendData = {
			doNotMockNotifySend: true,
			templateName: 'appeal-timetable-updated-inquiry',
			notifyClient: {
				sendEmail: jest.fn()
			},
			recipientEmail: 'test@136s7.com',
			personalisation: {
				appeal_reference_number: '134526',
				lpa_reference: '48269/APP/2021/1482',
				site_address: '96 The Avenue, Leftfield, Maidstone, Kent, MD21 5XY, United Kingdom',
				lpa_questionnaire_due_date: '01 January 2025',
				lpa_statement_due_date: '10 January 2025',
				ip_comments_due_date: '20 January 2025',
				statement_of_common_ground_due_date: '',
				proof_of_evidence_and_witnesses_due_date: '26 January 2025',
				planning_obligation_due_date: '',
				case_management_conference_due_date: '27 January 2025',
				team_email_address: 'caseofficers@planninginspectorate.gov.uk'
			}
		};

		const expectedContent = [
			'We have updated your timetable.',
			'',
			'# Appeal details',
			'',
			'^Appeal reference number: 134526',
			'Address: 96 The Avenue, Leftfield, Maidstone, Kent, MD21 5XY, United Kingdom',
			'Planning application reference: 48269/APP/2021/1482',
			'',
			'# Timetable',
			'',
			'## Local planning authority questionnaire',
			'Due by 01 January 2025.',
			'',
			'## Statements from the local planning authority and any Rule 6 groups',
			'Due by 10 January 2025.',
			'',
			'## Interested party comments',
			'Due by 20 January 2025.',
			'',
			'## Statement of common ground',
			'We will let you know when you can submit your statement of common ground.',
			'',
			'## Proof of evidence and witnesses',
			'Due by 26 January 2025.',
			'',
			'## Case management conference',
			'Date: 27 January 2025.',
			'',
			'Planning Inspectorate',
			'caseofficers@planninginspectorate.gov.uk'
		].join('\n');

		await notifySend(notifySendData);

		expect(notifySendData.notifyClient.sendEmail).toHaveBeenCalledWith(
			{ id: 'mock-appeal-generic-id' },
			'test@136s7.com',
			{
				content: expectedContent,
				subject: 'We have updated your timetable: 134526'
			}
		);
	});
});
