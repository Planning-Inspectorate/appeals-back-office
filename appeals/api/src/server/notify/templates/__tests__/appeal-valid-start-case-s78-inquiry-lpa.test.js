import { notifySend } from '#notify/notify-send.js';
import { jest } from '@jest/globals';

describe('appeal-valid-start-case-s78-inquiry-lpa.content.md', () => {
	test('should call notify sendEmail with the correct data when there is not any of the optional content', async () => {
		const notifySendData = {
			doNotMockNotifySend: true,
			templateName: 'appeal-valid-start-case-s78-inquiry-lpa',
			notifyClient: {
				sendEmail: jest.fn()
			},
			recipientEmail: 'test@136s7.com',
			personalisation: {
				inspector_name: null,
				lpa_reference: '48269/APP/2021/1482',
				appeal_reference_number: '134526',
				site_address: '96 The Avenue, Leftfield, Maidstone, Kent, MD21 5XY, United Kingdom',
				start_date: '01 January 2025',
				local_planning_authority: 'Bristol City Council',
				appeal_type: 'Planning',
				procedure_type: 'written representations',
				questionnaire_due_date: '01 January 2025',
				lpa_statement_deadline: '10 January 2025',
				ip_comments_deadline: '20 January 2025',
				final_comments_deadline: '30 January 2025',
				team_email_address: 'caseofficers@planninginspectorate.gov.uk',
				inquiry_date: '20 January 2999',
				inquiry_time: '1:00pm',
				inquiry_address: undefined,
				inquiry_expected_days: undefined,
				statement_of_common_ground_deadline: '',
				planning_obligation_deadline: '',
				case_management_conference_deadline: '',
				proof_of_evidence_and_witnesses_deadline: '26 January 2025'
			},
			appeal: {
				id: 'mock-appeal-generic-id',
				reference: '134526'
			},
			startDate: new Date('2025-01-01')
		};

		const expectedContent = [
			'You have a new planning appeal against the application 48269/APP/2021/1482.',
			'',
			'We will decide the appeal by an inquiry. You can tell us if you think a different procedure is more appropriate in the questionnaire.',
			'',
			'# Appeal details',
			'',
			'^Appeal reference number: 134526',
			'Address: 96 The Avenue, Leftfield, Maidstone, Kent, MD21 5XY, United Kingdom',
			'Planning application reference: 48269/APP/2021/1482',
			'Start date: 01 January 2025',
			'',
			'# Timetable',
			'',
			'Find out about the [average handling times for appeals](https://www.gov.uk/guidance/appeals-how-long-they-take).',
			'',
			'## Local planning authority questionnaire',
			'',
			'Due by 01 January 2025.',
			'',
			'## Statements from the local planning authority and any Rule 6 groups',
			'',
			'Due by 10 January 2025.',
			'',
			'## Interested party comments',
			'',
			'Due by 20 January 2025.',
			'',
			'## Statement of common ground',
			'',
			'We will let you know when you can submit your statement of common ground.',
			'',
			'## Proof of evidence and witnesses',
			'',
			'Due by 26 January 2025.',
			'',
			'## Case management conference',
			'',
			'We will contact you when we set up your case management conference.',
			'',
			'# Inquiry details',
			'',
			'^Date: 20 January 2999',
			'Time: 1:00pm',
			'',
			'The details of the inquiry are subject to change. We will contact you if we make any changes to the inquiry.',
			'',
			'Your witnesses should be available for the duration of the inquiry.',
			'',
			'# What happens next',
			'',
			'[Submit your questionnaire and other documents](/mock-front-office-url/manage-appeals/134526), including your appeal notification letter and a list of those notified by 01 January 2025.',
			'',
			'Email caseofficers@planninginspectorate.gov.uk to confirm the venue address for the inquiry.',
			'',
			'[Find out more about your responsibilities in the appeal process](https://www.gov.uk/guidance/planning-appeals-procedural-guide-for-appeals-relating-to-applications-dated-on-or-after-1-april-2026)',
			'',
			'# Notifications',
			'',
			'You must [notify parties about the appeal](https://www.gov.uk/government/collections/planning-appeals-model-notification-letters-for-local-planning-authorities).',
			'',
			'# Appeal costs',
			'',
			'You may have to pay costs if you:',
			'',
			'- behave unreasonably during the appeal',
			'- submit late evidence',
			'',
			'[Find out more about appeal costs](https://www.gov.uk/claim-planning-appeal-costs)',
			'',
			'Planning Inspectorate',
			'caseofficers@planninginspectorate.gov.uk'
		].join('\n');

		await notifySend(notifySendData);

		expect(notifySendData.notifyClient.sendEmail).toHaveBeenCalledWith(
			{
				id: 'mock-appeal-generic-id'
			},
			'test@136s7.com',
			{
				content: expectedContent,
				subject: 'New planning appeal: 134526'
			}
		);
	});

	test('should call notify sendEmail with the correct data when there is a statement of common ground', async () => {
		const notifySendData = {
			doNotMockNotifySend: true,
			templateName: 'appeal-valid-start-case-s78-inquiry-lpa',
			notifyClient: {
				sendEmail: jest.fn()
			},
			recipientEmail: 'test@136s7.com',
			personalisation: {
				inspector_name: null,
				lpa_reference: '48269/APP/2021/1482',
				appeal_reference_number: '134526',
				site_address: '96 The Avenue, Leftfield, Maidstone, Kent, MD21 5XY, United Kingdom',
				start_date: '01 January 2025',
				local_planning_authority: 'Bristol City Council',
				appeal_type: 'Planning',
				procedure_type: 'written representations',
				questionnaire_due_date: '01 January 2025',
				lpa_statement_deadline: '10 January 2025',
				ip_comments_deadline: '20 January 2025',
				final_comments_deadline: '30 January 2025',
				team_email_address: 'caseofficers@planninginspectorate.gov.uk',
				inquiry_date: '20 January 2999',
				inquiry_time: '1:00pm',
				inquiry_address: undefined,
				inquiry_expected_days: undefined,
				proof_of_evidence_and_witnesses_deadline: '26 January 2025',
				statement_of_common_ground_deadline: '15 January 2025',
				planning_obligation_deadline: '',
				case_management_conference_deadline: ''
			},
			appeal: {
				id: 'mock-appeal-generic-id',
				reference: '134526'
			},
			startDate: new Date('2025-01-01')
		};

		const expectedContent = [
			'You have a new planning appeal against the application 48269/APP/2021/1482.',
			'',
			'We will decide the appeal by an inquiry. You can tell us if you think a different procedure is more appropriate in the questionnaire.',
			'',
			'# Appeal details',
			'',
			'^Appeal reference number: 134526',
			'Address: 96 The Avenue, Leftfield, Maidstone, Kent, MD21 5XY, United Kingdom',
			'Planning application reference: 48269/APP/2021/1482',
			'Start date: 01 January 2025',
			'',
			'# Timetable',
			'',
			'Find out about the [average handling times for appeals](https://www.gov.uk/guidance/appeals-how-long-they-take).',
			'',
			'## Local planning authority questionnaire',
			'',
			'Due by 01 January 2025.',
			'',
			'## Statements from the local planning authority and any Rule 6 groups',
			'',
			'Due by 10 January 2025.',
			'',
			'## Interested party comments',
			'',
			'Due by 20 January 2025.',
			'',
			'## Statement of common ground',
			'',
			'Send to caseofficers@planninginspectorate.gov.uk by 15 January 2025.',
			'',
			'## Proof of evidence and witnesses',
			'',
			'Due by 26 January 2025.',
			'',
			'## Case management conference',
			'',
			'We will contact you when we set up your case management conference.',
			'',
			'# Inquiry details',
			'',
			'^Date: 20 January 2999',
			'Time: 1:00pm',
			'',
			'The details of the inquiry are subject to change. We will contact you if we make any changes to the inquiry.',
			'',
			'Your witnesses should be available for the duration of the inquiry.',
			'',
			'# What happens next',
			'',
			'[Submit your questionnaire and other documents](/mock-front-office-url/manage-appeals/134526), including your appeal notification letter and a list of those notified by 01 January 2025.',
			'',
			'Email caseofficers@planninginspectorate.gov.uk to confirm the venue address for the inquiry.',
			'',
			'[Find out more about your responsibilities in the appeal process](https://www.gov.uk/guidance/planning-appeals-procedural-guide-for-appeals-relating-to-applications-dated-on-or-after-1-april-2026)',
			'',
			'# Notifications',
			'',
			'You must [notify parties about the appeal](https://www.gov.uk/government/collections/planning-appeals-model-notification-letters-for-local-planning-authorities).',
			'',
			'# Appeal costs',
			'',
			'You may have to pay costs if you:',
			'',
			'- behave unreasonably during the appeal',
			'- submit late evidence',
			'',
			'[Find out more about appeal costs](https://www.gov.uk/claim-planning-appeal-costs)',
			'',
			'Planning Inspectorate',
			'caseofficers@planninginspectorate.gov.uk'
		].join('\n');

		await notifySend(notifySendData);

		expect(notifySendData.notifyClient.sendEmail).toHaveBeenCalledWith(
			{
				id: 'mock-appeal-generic-id'
			},
			'test@136s7.com',
			{
				content: expectedContent,
				subject: 'New planning appeal: 134526'
			}
		);
	});

	test('should call notify sendEmail with the correct data when there is a planning obligation', async () => {
		const notifySendData = {
			doNotMockNotifySend: true,
			templateName: 'appeal-valid-start-case-s78-inquiry-lpa',
			notifyClient: {
				sendEmail: jest.fn()
			},
			recipientEmail: 'test@136s7.com',
			personalisation: {
				inspector_name: null,
				lpa_reference: '48269/APP/2021/1482',
				appeal_reference_number: '134526',
				site_address: '96 The Avenue, Leftfield, Maidstone, Kent, MD21 5XY, United Kingdom',
				start_date: '01 January 2025',
				local_planning_authority: 'Bristol City Council',
				appeal_type: 'Planning',
				procedure_type: 'written representations',
				questionnaire_due_date: '01 January 2025',
				lpa_statement_deadline: '10 January 2025',
				ip_comments_deadline: '20 January 2025',
				final_comments_deadline: '30 January 2025',
				team_email_address: 'caseofficers@planninginspectorate.gov.uk',
				inquiry_date: '20 January 2999',
				inquiry_time: '1:00pm',
				inquiry_address: undefined,
				inquiry_expected_days: undefined,
				statement_of_common_ground_deadline: '',
				planning_obligation_deadline: '23 January 2025',
				case_management_conference_deadline: '',
				proof_of_evidence_and_witnesses_deadline: '26 January 2025'
			},
			appeal: {
				id: 'mock-appeal-generic-id',
				reference: '134526'
			},
			startDate: new Date('2025-01-01')
		};

		const expectedContent = [
			'You have a new planning appeal against the application 48269/APP/2021/1482.',
			'',
			'We will decide the appeal by an inquiry. You can tell us if you think a different procedure is more appropriate in the questionnaire.',
			'',
			'# Appeal details',
			'',
			'^Appeal reference number: 134526',
			'Address: 96 The Avenue, Leftfield, Maidstone, Kent, MD21 5XY, United Kingdom',
			'Planning application reference: 48269/APP/2021/1482',
			'Start date: 01 January 2025',
			'',
			'# Timetable',
			'',
			'Find out about the [average handling times for appeals](https://www.gov.uk/guidance/appeals-how-long-they-take).',
			'',
			'## Local planning authority questionnaire',
			'',
			'Due by 01 January 2025.',
			'',
			'## Statements from the local planning authority and any Rule 6 groups',
			'',
			'Due by 10 January 2025.',
			'',
			'## Interested party comments',
			'',
			'Due by 20 January 2025.',
			'',
			'## Statement of common ground',
			'',
			'We will let you know when you can submit your statement of common ground.',
			'',
			'## Planning obligation',
			'',
			'Send to caseofficers@planninginspectorate.gov.uk by 23 January 2025.',
			'',
			'[Find out more about planning obligations](https://www.gov.uk/guidance/planning-appeals-procedural-guide-for-appeals-relating-to-applications-dated-on-or-after-1-april-2026#planning-obligations)',
			'',
			'## Proof of evidence and witnesses',
			'',
			'Due by 26 January 2025.',
			'',
			'## Case management conference',
			'',
			'We will contact you when we set up your case management conference.',
			'',
			'# Inquiry details',
			'',
			'^Date: 20 January 2999',
			'Time: 1:00pm',
			'',
			'The details of the inquiry are subject to change. We will contact you if we make any changes to the inquiry.',
			'',
			'Your witnesses should be available for the duration of the inquiry.',
			'',
			'# What happens next',
			'',
			'[Submit your questionnaire and other documents](/mock-front-office-url/manage-appeals/134526), including your appeal notification letter and a list of those notified by 01 January 2025.',
			'',
			'Email caseofficers@planninginspectorate.gov.uk to confirm the venue address for the inquiry.',
			'',
			'[Find out more about your responsibilities in the appeal process](https://www.gov.uk/guidance/planning-appeals-procedural-guide-for-appeals-relating-to-applications-dated-on-or-after-1-april-2026)',
			'',
			'# Notifications',
			'',
			'You must [notify parties about the appeal](https://www.gov.uk/government/collections/planning-appeals-model-notification-letters-for-local-planning-authorities).',
			'',
			'# Appeal costs',
			'',
			'You may have to pay costs if you:',
			'',
			'- behave unreasonably during the appeal',
			'- submit late evidence',
			'',
			'[Find out more about appeal costs](https://www.gov.uk/claim-planning-appeal-costs)',
			'',
			'Planning Inspectorate',
			'caseofficers@planninginspectorate.gov.uk'
		].join('\n');

		await notifySend(notifySendData);

		expect(notifySendData.notifyClient.sendEmail).toHaveBeenCalledWith(
			{
				id: 'mock-appeal-generic-id'
			},
			'test@136s7.com',
			{
				content: expectedContent,
				subject: 'New planning appeal: 134526'
			}
		);
	});

	test('should call notify sendEmail with the correct data when there is a case management conference', async () => {
		const notifySendData = {
			doNotMockNotifySend: true,
			templateName: 'appeal-valid-start-case-s78-inquiry-lpa',
			notifyClient: {
				sendEmail: jest.fn()
			},
			recipientEmail: 'test@136s7.com',
			personalisation: {
				inspector_name: null,
				lpa_reference: '48269/APP/2021/1482',
				appeal_reference_number: '134526',
				site_address: '96 The Avenue, Leftfield, Maidstone, Kent, MD21 5XY, United Kingdom',
				start_date: '01 January 2025',
				local_planning_authority: 'Bristol City Council',
				appeal_type: 'Planning',
				procedure_type: 'written representations',
				questionnaire_due_date: '01 January 2025',
				lpa_statement_deadline: '10 January 2025',
				ip_comments_deadline: '20 January 2025',
				final_comments_deadline: '30 January 2025',
				team_email_address: 'caseofficers@planninginspectorate.gov.uk',
				inquiry_date: '20 January 2999',
				inquiry_time: '1:00pm',
				inquiry_address: undefined,
				inquiry_expected_days: undefined,
				statement_of_common_ground_deadline: '',
				planning_obligation_deadline: '',
				proof_of_evidence_and_witnesses_deadline: '26 January 2025',
				case_management_conference_deadline: '15 January 2025'
			},
			appeal: {
				id: 'mock-appeal-generic-id',
				reference: '134526'
			},
			startDate: new Date('2025-01-01')
		};

		const expectedContent = [
			'You have a new planning appeal against the application 48269/APP/2021/1482.',
			'',
			'We will decide the appeal by an inquiry. You can tell us if you think a different procedure is more appropriate in the questionnaire.',
			'',
			'# Appeal details',
			'',
			'^Appeal reference number: 134526',
			'Address: 96 The Avenue, Leftfield, Maidstone, Kent, MD21 5XY, United Kingdom',
			'Planning application reference: 48269/APP/2021/1482',
			'Start date: 01 January 2025',
			'',
			'# Timetable',
			'',
			'Find out about the [average handling times for appeals](https://www.gov.uk/guidance/appeals-how-long-they-take).',
			'',
			'## Local planning authority questionnaire',
			'',
			'Due by 01 January 2025.',
			'',
			'## Statements from the local planning authority and any Rule 6 groups',
			'',
			'Due by 10 January 2025.',
			'',
			'## Interested party comments',
			'',
			'Due by 20 January 2025.',
			'',
			'## Statement of common ground',
			'',
			'We will let you know when you can submit your statement of common ground.',
			'',
			'## Proof of evidence and witnesses',
			'',
			'Due by 26 January 2025.',
			'',
			'## Case management conference',
			'',
			'Date: 15 January 2025.',
			'',
			'# Inquiry details',
			'',
			'^Date: 20 January 2999',
			'Time: 1:00pm',
			'',
			'The details of the inquiry are subject to change. We will contact you if we make any changes to the inquiry.',
			'',
			'Your witnesses should be available for the duration of the inquiry.',
			'',
			'# What happens next',
			'',
			'[Submit your questionnaire and other documents](/mock-front-office-url/manage-appeals/134526), including your appeal notification letter and a list of those notified by 01 January 2025.',
			'',
			'Email caseofficers@planninginspectorate.gov.uk to confirm the venue address for the inquiry.',
			'',
			'[Find out more about your responsibilities in the appeal process](https://www.gov.uk/guidance/planning-appeals-procedural-guide-for-appeals-relating-to-applications-dated-on-or-after-1-april-2026)',
			'',
			'# Notifications',
			'',
			'You must [notify parties about the appeal](https://www.gov.uk/government/collections/planning-appeals-model-notification-letters-for-local-planning-authorities).',
			'',
			'# Appeal costs',
			'',
			'You may have to pay costs if you:',
			'',
			'- behave unreasonably during the appeal',
			'- submit late evidence',
			'',
			'[Find out more about appeal costs](https://www.gov.uk/claim-planning-appeal-costs)',
			'',
			'Planning Inspectorate',
			'caseofficers@planninginspectorate.gov.uk'
		].join('\n');

		await notifySend(notifySendData);

		expect(notifySendData.notifyClient.sendEmail).toHaveBeenCalledWith(
			{
				id: 'mock-appeal-generic-id'
			},
			'test@136s7.com',
			{
				content: expectedContent,
				subject: 'New planning appeal: 134526'
			}
		);
	});

	test('should call notify sendEmail with the correct data when there are expected days for the inquiry', async () => {
		const notifySendData = {
			doNotMockNotifySend: true,
			templateName: 'appeal-valid-start-case-s78-inquiry-lpa',
			notifyClient: {
				sendEmail: jest.fn()
			},
			recipientEmail: 'test@136s7.com',
			personalisation: {
				inspector_name: null,
				lpa_reference: '48269/APP/2021/1482',
				appeal_reference_number: '134526',
				site_address: '96 The Avenue, Leftfield, Maidstone, Kent, MD21 5XY, United Kingdom',
				start_date: '01 January 2025',
				local_planning_authority: 'Bristol City Council',
				appeal_type: 'Planning',
				procedure_type: 'written representations',
				questionnaire_due_date: '01 January 2025',
				lpa_statement_deadline: '10 January 2025',
				ip_comments_deadline: '20 January 2025',
				final_comments_deadline: '30 January 2025',
				team_email_address: 'caseofficers@planninginspectorate.gov.uk',
				inquiry_date: '20 January 2999',
				inquiry_time: '1:00pm',
				inquiry_expected_days: '3',
				planning_obligation_deadline: '',
				inquiry_address: undefined,
				statement_of_common_ground_deadline: '',
				case_management_conference_deadline: '',
				proof_of_evidence_and_witnesses_deadline: '26 January 2025'
			},
			appeal: {
				id: 'mock-appeal-generic-id',
				reference: '134526'
			},
			startDate: new Date('2025-01-01')
		};

		const expectedContent = [
			'You have a new planning appeal against the application 48269/APP/2021/1482.',
			'',
			'We will decide the appeal by an inquiry. You can tell us if you think a different procedure is more appropriate in the questionnaire.',
			'',
			'# Appeal details',
			'',
			'^Appeal reference number: 134526',
			'Address: 96 The Avenue, Leftfield, Maidstone, Kent, MD21 5XY, United Kingdom',
			'Planning application reference: 48269/APP/2021/1482',
			'Start date: 01 January 2025',
			'',
			'# Timetable',
			'',
			'Find out about the [average handling times for appeals](https://www.gov.uk/guidance/appeals-how-long-they-take).',
			'',
			'## Local planning authority questionnaire',
			'',
			'Due by 01 January 2025.',
			'',
			'## Statements from the local planning authority and any Rule 6 groups',
			'',
			'Due by 10 January 2025.',
			'',
			'## Interested party comments',
			'',
			'Due by 20 January 2025.',
			'',
			'## Statement of common ground',
			'',
			'We will let you know when you can submit your statement of common ground.',
			'',
			'## Proof of evidence and witnesses',
			'',
			'Due by 26 January 2025.',
			'',
			'## Case management conference',
			'',
			'We will contact you when we set up your case management conference.',
			'',
			'# Inquiry details',
			'',
			'^Date: 20 January 2999',
			'Time: 1:00pm',
			'Expected days: 3',
			'',
			'The details of the inquiry are subject to change. We will contact you if we make any changes to the inquiry.',
			'',
			'Your witnesses should be available for the duration of the inquiry.',
			'',
			'# What happens next',
			'',
			'[Submit your questionnaire and other documents](/mock-front-office-url/manage-appeals/134526), including your appeal notification letter and a list of those notified by 01 January 2025.',
			'',
			'Email caseofficers@planninginspectorate.gov.uk to confirm the venue address for the inquiry.',
			'',
			'[Find out more about your responsibilities in the appeal process](https://www.gov.uk/guidance/planning-appeals-procedural-guide-for-appeals-relating-to-applications-dated-on-or-after-1-april-2026)',
			'',
			'# Notifications',
			'',
			'You must [notify parties about the appeal](https://www.gov.uk/government/collections/planning-appeals-model-notification-letters-for-local-planning-authorities).',
			'',
			'# Appeal costs',
			'',
			'You may have to pay costs if you:',
			'',
			'- behave unreasonably during the appeal',
			'- submit late evidence',
			'',
			'[Find out more about appeal costs](https://www.gov.uk/claim-planning-appeal-costs)',
			'',
			'Planning Inspectorate',
			'caseofficers@planninginspectorate.gov.uk'
		].join('\n');

		await notifySend(notifySendData);

		expect(notifySendData.notifyClient.sendEmail).toHaveBeenCalledWith(
			{
				id: 'mock-appeal-generic-id'
			},
			'test@136s7.com',
			{
				content: expectedContent,
				subject: 'New planning appeal: 134526'
			}
		);
	});

	test('should call notify sendEmail with the correct data when there is a venue for the inquiry', async () => {
		const notifySendData = {
			doNotMockNotifySend: true,
			templateName: 'appeal-valid-start-case-s78-inquiry-lpa',
			notifyClient: {
				sendEmail: jest.fn()
			},
			recipientEmail: 'test@136s7.com',
			personalisation: {
				inspector_name: null,
				lpa_reference: '48269/APP/2021/1482',
				appeal_reference_number: '134526',
				site_address: '96 The Avenue, Leftfield, Maidstone, Kent, MD21 5XY, United Kingdom',
				start_date: '01 January 2025',
				local_planning_authority: 'Bristol City Council',
				appeal_type: 'Planning',
				procedure_type: 'written representations',
				questionnaire_due_date: '01 January 2025',
				lpa_statement_deadline: '10 January 2025',
				ip_comments_deadline: '20 January 2025',
				final_comments_deadline: '30 January 2025',
				team_email_address: 'caseofficers@planninginspectorate.gov.uk',
				inquiry_date: '20 January 2999',
				inquiry_time: '1:00pm',
				planning_obligation_deadline: '',
				inquiry_address: '96 The Avenue, Leftfield, Maidstone, Kent, MD21 5XY, United Kingdom',
				inquiry_expected_days: undefined,
				statement_of_common_ground_deadline: '',
				case_management_conference_deadline: '',
				proof_of_evidence_and_witnesses_deadline: '26 January 2025'
			},
			appeal: {
				id: 'mock-appeal-generic-id',
				reference: '134526'
			},
			startDate: new Date('2025-01-01')
		};

		const expectedContent = [
			'You have a new planning appeal against the application 48269/APP/2021/1482.',
			'',
			'We will decide the appeal by an inquiry. You can tell us if you think a different procedure is more appropriate in the questionnaire.',
			'',
			'# Appeal details',
			'',
			'^Appeal reference number: 134526',
			'Address: 96 The Avenue, Leftfield, Maidstone, Kent, MD21 5XY, United Kingdom',
			'Planning application reference: 48269/APP/2021/1482',
			'Start date: 01 January 2025',
			'',
			'# Timetable',
			'',
			'Find out about the [average handling times for appeals](https://www.gov.uk/guidance/appeals-how-long-they-take).',
			'',
			'## Local planning authority questionnaire',
			'',
			'Due by 01 January 2025.',
			'',
			'## Statements from the local planning authority and any Rule 6 groups',
			'',
			'Due by 10 January 2025.',
			'',
			'## Interested party comments',
			'',
			'Due by 20 January 2025.',
			'',
			'## Statement of common ground',
			'',
			'We will let you know when you can submit your statement of common ground.',
			'',
			'## Proof of evidence and witnesses',
			'',
			'Due by 26 January 2025.',
			'',
			'## Case management conference',
			'',
			'We will contact you when we set up your case management conference.',
			'',
			'# Inquiry details',
			'',
			'^Date: 20 January 2999',
			'Time: 1:00pm',
			'Venue address: 96 The Avenue, Leftfield, Maidstone, Kent, MD21 5XY, United Kingdom',
			'',
			'The details of the inquiry are subject to change. We will contact you if we make any changes to the inquiry.',
			'',
			'Your witnesses should be available for the duration of the inquiry.',
			'',
			'# What happens next',
			'',
			'[Submit your questionnaire and other documents](/mock-front-office-url/manage-appeals/134526), including your appeal notification letter and a list of those notified by 01 January 2025.',
			'',
			'[Find out more about your responsibilities in the appeal process](https://www.gov.uk/guidance/planning-appeals-procedural-guide-for-appeals-relating-to-applications-dated-on-or-after-1-april-2026)',
			'',
			'# Notifications',
			'',
			'You must [notify parties about the appeal](https://www.gov.uk/government/collections/planning-appeals-model-notification-letters-for-local-planning-authorities).',
			'',
			'# Appeal costs',
			'',
			'You may have to pay costs if you:',
			'',
			'- behave unreasonably during the appeal',
			'- submit late evidence',
			'',
			'[Find out more about appeal costs](https://www.gov.uk/claim-planning-appeal-costs)',
			'',
			'Planning Inspectorate',
			'caseofficers@planninginspectorate.gov.uk'
		].join('\n');

		await notifySend(notifySendData);

		expect(notifySendData.notifyClient.sendEmail).toHaveBeenCalledWith(
			{
				id: 'mock-appeal-generic-id'
			},
			'test@136s7.com',
			{
				content: expectedContent,
				subject: 'New planning appeal: 134526'
			}
		);
	});

	test('should call notify sendEmail with the correct data when there is an inspector', async () => {
		const notifySendData = {
			doNotMockNotifySend: true,
			templateName: 'appeal-valid-start-case-s78-inquiry-lpa',
			notifyClient: {
				sendEmail: jest.fn()
			},
			recipientEmail: 'test@136s7.com',
			personalisation: {
				lpa_reference: '48269/APP/2021/1482',
				appeal_reference_number: '134526',
				site_address: '96 The Avenue, Leftfield, Maidstone, Kent, MD21 5XY, United Kingdom',
				start_date: '01 January 2025',
				local_planning_authority: 'Bristol City Council',
				appeal_type: 'Planning',
				procedure_type: 'written representations',
				questionnaire_due_date: '01 January 2025',
				lpa_statement_deadline: '10 January 2025',
				ip_comments_deadline: '20 January 2025',
				final_comments_deadline: '30 January 2025',
				team_email_address: 'caseofficers@planninginspectorate.gov.uk',
				inquiry_date: '20 January 2999',
				inquiry_time: '1:00pm',
				inspector_name: 'J Smith',
				inquiry_address: undefined,
				inquiry_expected_days: undefined,
				statement_of_common_ground_deadline: '',
				case_management_conference_deadline: '',
				planning_obligation_deadline: '',
				proof_of_evidence_and_witnesses_deadline: '26 January 2025'
			},
			appeal: {
				id: 'mock-appeal-generic-id',
				reference: '134526'
			},
			startDate: new Date('2025-01-01')
		};

		const expectedContent = [
			'You have a new planning appeal against the application 48269/APP/2021/1482.',
			'',
			'We will decide the appeal by an inquiry. You can tell us if you think a different procedure is more appropriate in the questionnaire.',
			'',
			'# Appeal details',
			'',
			'^Appeal reference number: 134526',
			'Address: 96 The Avenue, Leftfield, Maidstone, Kent, MD21 5XY, United Kingdom',
			'Planning application reference: 48269/APP/2021/1482',
			'Start date: 01 January 2025',
			'',
			'# Timetable',
			'',
			'Find out about the [average handling times for appeals](https://www.gov.uk/guidance/appeals-how-long-they-take).',
			'',
			'## Local planning authority questionnaire',
			'',
			'Due by 01 January 2025.',
			'',
			'## Statements from the local planning authority and any Rule 6 groups',
			'',
			'Due by 10 January 2025.',
			'',
			'## Interested party comments',
			'',
			'Due by 20 January 2025.',
			'',
			'## Statement of common ground',
			'',
			'We will let you know when you can submit your statement of common ground.',
			'',
			'## Proof of evidence and witnesses',
			'',
			'Due by 26 January 2025.',
			'',
			'## Case management conference',
			'',
			'We will contact you when we set up your case management conference.',
			'',
			'# Inquiry details',
			'',
			'^Date: 20 January 2999',
			'Time: 1:00pm',
			'Inspector: J Smith',
			'',
			'The details of the inquiry are subject to change. We will contact you if we make any changes to the inquiry.',
			'',
			'Your witnesses should be available for the duration of the inquiry.',
			'',
			'# What happens next',
			'',
			'[Submit your questionnaire and other documents](/mock-front-office-url/manage-appeals/134526), including your appeal notification letter and a list of those notified by 01 January 2025.',
			'',
			'Email caseofficers@planninginspectorate.gov.uk to confirm the venue address for the inquiry.',
			'',
			'[Find out more about your responsibilities in the appeal process](https://www.gov.uk/guidance/planning-appeals-procedural-guide-for-appeals-relating-to-applications-dated-on-or-after-1-april-2026)',
			'',
			'# Notifications',
			'',
			'You must [notify parties about the appeal](https://www.gov.uk/government/collections/planning-appeals-model-notification-letters-for-local-planning-authorities).',
			'',
			'# Appeal costs',
			'',
			'You may have to pay costs if you:',
			'',
			'- behave unreasonably during the appeal',
			'- submit late evidence',
			'',
			'[Find out more about appeal costs](https://www.gov.uk/claim-planning-appeal-costs)',
			'',
			'Planning Inspectorate',
			'caseofficers@planninginspectorate.gov.uk'
		].join('\n');

		await notifySend(notifySendData);

		expect(notifySendData.notifyClient.sendEmail).toHaveBeenCalledWith(
			{
				id: 'mock-appeal-generic-id'
			},
			'test@136s7.com',
			{
				content: expectedContent,
				subject: 'New planning appeal: 134526'
			}
		);
	});

	test('should call notify sendEmail with the correct data when there is all of the optional content', async () => {
		const notifySendData = {
			doNotMockNotifySend: true,
			templateName: 'appeal-valid-start-case-s78-inquiry-lpa',
			notifyClient: {
				sendEmail: jest.fn()
			},
			recipientEmail: 'test@136s7.com',
			personalisation: {
				lpa_reference: '48269/APP/2021/1482',
				appeal_reference_number: '134526',
				site_address: '96 The Avenue, Leftfield, Maidstone, Kent, MD21 5XY, United Kingdom',
				start_date: '01 January 2025',
				local_planning_authority: 'Bristol City Council',
				appeal_type: 'Planning',
				procedure_type: 'written representations',
				questionnaire_due_date: '01 January 2025',
				lpa_statement_deadline: '10 January 2025',
				ip_comments_deadline: '20 January 2025',
				final_comments_deadline: '30 January 2025',
				team_email_address: 'caseofficers@planninginspectorate.gov.uk',
				inquiry_date: '20 January 2999',
				inquiry_time: '1:00pm',
				inquiry_address:
					'Court 2, 24 Court Street, Test Town, Test County, AB12 3CD, United Kingdom',
				statement_of_common_ground_deadline: '24 January 2025',
				planning_obligation_deadline: '23 January 2025',
				proof_of_evidence_and_witnesses_deadline: '26 January 2025',
				case_management_conference_deadline: '27 January 2025',
				is_lpa: true,
				inquiry_expected_days: '5',
				inspector_name: 'J Smith'
			},
			appeal: {
				id: 'mock-appeal-generic-id',
				reference: '134526'
			},
			startDate: new Date('2025-01-01')
		};

		const expectedContent = [
			'You have a new planning appeal against the application 48269/APP/2021/1482.',
			'',
			'We will decide the appeal by an inquiry. You can tell us if you think a different procedure is more appropriate in the questionnaire.',
			'',
			'# Appeal details',
			'',
			'^Appeal reference number: 134526',
			'Address: 96 The Avenue, Leftfield, Maidstone, Kent, MD21 5XY, United Kingdom',
			'Planning application reference: 48269/APP/2021/1482',
			'Start date: 01 January 2025',
			'',
			'# Timetable',
			'',
			'Find out about the [average handling times for appeals](https://www.gov.uk/guidance/appeals-how-long-they-take).',
			'',
			'## Local planning authority questionnaire',
			'',
			'Due by 01 January 2025.',
			'',
			'## Statements from the local planning authority and any Rule 6 groups',
			'',
			'Due by 10 January 2025.',
			'',
			'## Interested party comments',
			'',
			'Due by 20 January 2025.',
			'',
			'## Statement of common ground',
			'',
			'Send to caseofficers@planninginspectorate.gov.uk by 24 January 2025.',
			'',
			'## Planning obligation',
			'',
			'Send to caseofficers@planninginspectorate.gov.uk by 23 January 2025.',
			'',
			'[Find out more about planning obligations](https://www.gov.uk/guidance/planning-appeals-procedural-guide-for-appeals-relating-to-applications-dated-on-or-after-1-april-2026#planning-obligations)',
			'',
			'## Proof of evidence and witnesses',
			'',
			'Due by 26 January 2025.',
			'',
			'## Case management conference',
			'',
			'Date: 27 January 2025.',
			'',
			'# Inquiry details',
			'',
			'^Date: 20 January 2999',
			'Time: 1:00pm',
			'Expected days: 5',
			'Venue address: Court 2, 24 Court Street, Test Town, Test County, AB12 3CD, United Kingdom',
			'Inspector: J Smith',
			'',
			'The details of the inquiry are subject to change. We will contact you if we make any changes to the inquiry.',
			'',
			'Your witnesses should be available for the duration of the inquiry.',
			'',
			'# What happens next',
			'',
			'[Submit your questionnaire and other documents](/mock-front-office-url/manage-appeals/134526), including your appeal notification letter and a list of those notified by 01 January 2025.',
			'',
			'[Find out more about your responsibilities in the appeal process](https://www.gov.uk/guidance/planning-appeals-procedural-guide-for-appeals-relating-to-applications-dated-on-or-after-1-april-2026)',
			'',
			'# Notifications',
			'',
			'You must [notify parties about the appeal](https://www.gov.uk/government/collections/planning-appeals-model-notification-letters-for-local-planning-authorities).',
			'',
			'# Appeal costs',
			'',
			'You may have to pay costs if you:',
			'',
			'- behave unreasonably during the appeal',
			'- submit late evidence',
			'',
			'[Find out more about appeal costs](https://www.gov.uk/claim-planning-appeal-costs)',
			'',
			'Planning Inspectorate',
			'caseofficers@planninginspectorate.gov.uk'
		].join('\n');

		await notifySend(notifySendData);

		expect(notifySendData.notifyClient.sendEmail).toHaveBeenCalledWith(
			{
				id: 'mock-appeal-generic-id'
			},
			'test@136s7.com',
			{
				content: expectedContent,
				subject: 'New planning appeal: 134526'
			}
		);
	});
});
