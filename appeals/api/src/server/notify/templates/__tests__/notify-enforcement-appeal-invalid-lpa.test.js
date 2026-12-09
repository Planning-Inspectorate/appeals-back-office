import { notifySend } from '#notify/notify-send.js';
import { jest } from '@jest/globals';

describe('enforcement-appeal-invalid-lpa.content.md', () => {
	test('should call notify sendEmail with the correct content (ground_a_barred: true, other_live_appeals: true)', async () => {
		const notifySendData = {
			doNotMockNotifySend: true,
			templateName: 'enforcement-appeal-invalid-lpa',
			notifyClient: {
				sendEmail: jest.fn()
			},
			recipientEmail: 'test@136s7.com',
			personalisation: {
				appeal_reference_number: 'ABC45678',
				site_address: '10, Test Street',
				enforcement_reference: 'ENF-12345',
				reasons: ['You submitted the appeal outside the allowed time period.'],
				ground_a_barred: true,
				other_live_appeals: true,
				effective_date: '1 January 2026',
				team_email_address: 'caseofficers@planninginspectorate.gov.uk',
				feedback_link: '/mock-feedback-link'
			}
		};

		const expectedContent = [
			'We have reviewed the appeal and it is not valid.',
			'',
			'# Appeal details',
			'',
			'^Appeal reference number: ABC45678',
			'Address: 10, Test Street',
			'Enforcement notice reference: ENF-12345',
			'',
			'# Why the appeal is invalid',
			'You submitted the appeal outside the allowed time period.',
			'',
			'# Ground (a) barred',
			'The appellant cannot appeal under ground (a):',
			'- if the enforcement notice was issued on or after 25 April 2024',
			'- if the appellant had already made a related planning application, and',
			'- if the enforcement notice was issued either within the time allowed for determining that application, or within 2 years of the date the application stopped being considered.',
			'',
			'Find more detailed information about [ground (a) in the enforcement appeals procedural guide](https://www.gov.uk/government/publications/enforcement-appeals-procedural-guide).',
			'',
			'# What happens next',
			'The appeal is now closed.',
			'The enforcement notice will not take effect unless we dismiss the other appeal or someone withdraws it.',
			'',
			'# Feedback',
			'',
			'This is a new service. Help us improve it and [give your feedback (opens in new tab)](/mock-feedback-link).',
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
				subject: 'Appeal invalid: ABC45678'
			}
		);
	});

	test('should call notify sendEmail with the correct content (ground_a_barred: true, other_live_appeals: false)', async () => {
		const notifySendData = {
			doNotMockNotifySend: true,
			templateName: 'enforcement-appeal-invalid-lpa',
			notifyClient: {
				sendEmail: jest.fn()
			},
			recipientEmail: 'test@136s7.com',
			personalisation: {
				appeal_reference_number: 'XYZ12345',
				site_address: '25, Example Road',
				enforcement_reference: 'ENF-67890',
				reasons: ['The appellant does not have sufficient legal interest in the land.'],
				ground_a_barred: true,
				other_live_appeals: false,
				effective_date: '15 February 2026',
				team_email_address: 'enforcement@planninginspectorate.gov.uk',
				feedback_link: '/mock-feedback-link'
			}
		};

		const expectedContent = [
			'We have reviewed the appeal and it is not valid.',
			'',
			'# Appeal details',
			'',
			'^Appeal reference number: XYZ12345',
			'Address: 25, Example Road',
			'Enforcement notice reference: ENF-67890',
			'',
			'# Why the appeal is invalid',
			'The appellant does not have sufficient legal interest in the land.',
			'',
			'# Ground (a) barred',
			'The appellant cannot appeal under ground (a):',
			'- if the enforcement notice was issued on or after 25 April 2024',
			'- if the appellant had already made a related planning application, and',
			'- if the enforcement notice was issued either within the time allowed for determining that application, or within 2 years of the date the application stopped being considered.',
			'',
			'Find more detailed information about [ground (a) in the enforcement appeals procedural guide](https://www.gov.uk/government/publications/enforcement-appeals-procedural-guide).',
			'',
			'# What happens next',
			'The appeal is now closed.',
			'The compliance period for the enforcement notice starts from 15 February 2026.',
			'',
			'# Feedback',
			'',
			'This is a new service. Help us improve it and [give your feedback (opens in new tab)](/mock-feedback-link).',
			'',
			'Planning Inspectorate',
			'enforcement@planninginspectorate.gov.uk'
		].join('\n');

		await notifySend(notifySendData);

		expect(notifySendData.notifyClient.sendEmail).toHaveBeenCalledWith(
			{ id: 'mock-appeal-generic-id' },
			'test@136s7.com',
			{
				content: expectedContent,
				subject: 'Appeal invalid: XYZ12345'
			}
		);
	});

	test('should call notify sendEmail with the correct content (ground_a_barred: false, other_live_appeals: true)', async () => {
		const notifySendData = {
			doNotMockNotifySend: true,
			templateName: 'enforcement-appeal-invalid-lpa',
			notifyClient: {
				sendEmail: jest.fn()
			},
			recipientEmail: 'test@136s7.com',
			personalisation: {
				appeal_reference_number: 'DEF99999',
				site_address: '42, Sample Avenue',
				enforcement_reference: 'ENF-11111',
				reasons: ['The appeal was submitted by someone who is not the appellant.'],
				ground_a_barred: false,
				other_live_appeals: true,
				effective_date: '20 March 2026',
				team_email_address: 'appeals@planninginspectorate.gov.uk',
				feedback_link: '/mock-feedback-link'
			}
		};

		const expectedContent = [
			'We have reviewed the appeal and it is not valid.',
			'',
			'# Appeal details',
			'',
			'^Appeal reference number: DEF99999',
			'Address: 42, Sample Avenue',
			'Enforcement notice reference: ENF-11111',
			'',
			'# Why the appeal is invalid',
			'The appeal was submitted by someone who is not the appellant.',
			'',
			'# What happens next',
			'The appeal is now closed.',
			'The enforcement notice will not take effect unless we dismiss the other appeal or someone withdraws it.',
			'',
			'# Feedback',
			'',
			'This is a new service. Help us improve it and [give your feedback (opens in new tab)](/mock-feedback-link).',
			'',
			'Planning Inspectorate',
			'appeals@planninginspectorate.gov.uk'
		].join('\n');

		await notifySend(notifySendData);

		expect(notifySendData.notifyClient.sendEmail).toHaveBeenCalledWith(
			{ id: 'mock-appeal-generic-id' },
			'test@136s7.com',
			{
				content: expectedContent,
				subject: 'Appeal invalid: DEF99999'
			}
		);
	});

	test('should call notify sendEmail with the correct content (ground_a_barred: false, other_live_appeals: false)', async () => {
		const notifySendData = {
			doNotMockNotifySend: true,
			templateName: 'enforcement-appeal-invalid-lpa',
			notifyClient: {
				sendEmail: jest.fn()
			},
			recipientEmail: 'test@136s7.com',
			personalisation: {
				appeal_reference_number: 'GHI55555',
				site_address: '88, Main Street',
				enforcement_reference: 'ENF-22222',
				reasons: ['Required documents were not provided.'],
				ground_a_barred: false,
				other_live_appeals: false,
				effective_date: '5 April 2026',
				team_email_address: 'support@planninginspectorate.gov.uk',
				feedback_link: '/mock-feedback-link'
			}
		};

		const expectedContent = [
			'We have reviewed the appeal and it is not valid.',
			'',
			'# Appeal details',
			'',
			'^Appeal reference number: GHI55555',
			'Address: 88, Main Street',
			'Enforcement notice reference: ENF-22222',
			'',
			'# Why the appeal is invalid',
			'Required documents were not provided.',
			'',
			'# What happens next',
			'The appeal is now closed.',
			'The compliance period for the enforcement notice starts from 5 April 2026.',
			'',
			'# Feedback',
			'',
			'This is a new service. Help us improve it and [give your feedback (opens in new tab)](/mock-feedback-link).',
			'',
			'Planning Inspectorate',
			'support@planninginspectorate.gov.uk'
		].join('\n');

		await notifySend(notifySendData);

		expect(notifySendData.notifyClient.sendEmail).toHaveBeenCalledWith(
			{ id: 'mock-appeal-generic-id' },
			'test@136s7.com',
			{
				content: expectedContent,
				subject: 'Appeal invalid: GHI55555'
			}
		);
	});

	test('should call notify sendEmail with the correct content with multiple invalid reasons', async () => {
		const notifySendData = {
			doNotMockNotifySend: true,
			templateName: 'enforcement-appeal-invalid-lpa',
			notifyClient: {
				sendEmail: jest.fn()
			},
			recipientEmail: 'test@136s7.com',
			personalisation: {
				appeal_reference_number: 'GHI55555',
				site_address: '88, Main Street',
				enforcement_reference: 'ENF-22222',
				reasons: ['Required documents were not provided.', 'Other: blah'],
				ground_a_barred: false,
				other_live_appeals: false,
				effective_date: '5 April 2026',
				team_email_address: 'support@planninginspectorate.gov.uk',
				feedback_link: '/mock-feedback-link'
			}
		};

		const expectedContent = [
			'We have reviewed the appeal and it is not valid.',
			'',
			'# Appeal details',
			'',
			'^Appeal reference number: GHI55555',
			'Address: 88, Main Street',
			'Enforcement notice reference: ENF-22222',
			'',
			'# Why the appeal is invalid',
			'- Required documents were not provided.',
			'- Other: blah',
			'',
			'# What happens next',
			'The appeal is now closed.',
			'The compliance period for the enforcement notice starts from 5 April 2026.',
			'',
			'# Feedback',
			'',
			'This is a new service. Help us improve it and [give your feedback (opens in new tab)](/mock-feedback-link).',
			'',
			'Planning Inspectorate',
			'support@planninginspectorate.gov.uk'
		].join('\n');

		await notifySend(notifySendData);

		expect(notifySendData.notifyClient.sendEmail).toHaveBeenCalledWith(
			{ id: 'mock-appeal-generic-id' },
			'test@136s7.com',
			{
				content: expectedContent,
				subject: 'Appeal invalid: GHI55555'
			}
		);
	});
});
