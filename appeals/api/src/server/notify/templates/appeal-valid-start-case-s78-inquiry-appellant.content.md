We have reviewed your appeal and supporting documents.

Your appeal started on {{start_date}}. The timetable for the appeal begins from this date.

Your appeal procedure is an inquiry.

{% include 'parts/appeal-details.md' %}

# Timetable

Find out about the [average handling times for appeals](https://www.gov.uk/guidance/appeals-how-long-they-take).

## Local planning authority questionnaire

Due by {{questionnaire_due_date}}.

## Statements from the local planning authority and any Rule 6 groups

Due by {{lpa_statement_deadline}}.

## Interested party comments

Due by {{ip_comments_deadline}}.

## Statement of common ground

{% if statement_of_common_ground_deadline -%}
Send to {{team_email_address}} by {{statement_of_common_ground_deadline}}.
{%- else -%}
We will let you know when you can submit your statement of common ground.
{%- endif %}

{% if planning_obligation_deadline -%}
## Planning obligation

Send to {{team_email_address}} by {{planning_obligation_deadline}}.

[Find out more about planning obligations](https://www.gov.uk/guidance/planning-appeals-procedural-guide-for-appeals-relating-to-applications-dated-on-or-after-1-april-2026#planning-obligations)

{% endif -%}

## Proof of evidence and witnesses

Due by {{proof_of_evidence_and_witnesses_deadline}}.

## Case management conference

{% if case_management_conference_deadline -%}
Date: {{case_management_conference_deadline}}.
{%- else -%}
We will contact you when we set up your case management conference.
{%- endif %}

# Inquiry details

^Date: {{inquiry_date}}
Time: {{inquiry_time}}
{% if inquiry_expected_days -%}
Expected days: {{inquiry_expected_days}}
{% endif -%}
{% if inquiry_address -%}
Venue address: {{inquiry_address}}
{% endif -%}
{% if inspector_name -%}
Inspector: {{inspector_name}}
{% endif %}
The details of the inquiry are subject to change. We will contact you if we make any changes to the inquiry.

Your witnesses should be available for the duration of the inquiry.

# What happens next

We will let you know when you can:

- view information from other parties in the appeals service
- submit your proof of evidence and witnesses

[Find out more about the appeal process](https://www.gov.uk/guidance/planning-appeals-procedural-guide-for-appeals-relating-to-applications-dated-on-or-after-1-april-2026)

# Appeal costs

You may have to pay costs if you:

- behave unreasonably during your own appeal
- withdraw your appeal without good reason
- submit late evidence

[Find out more about appeal costs](https://www.gov.uk/claim-planning-appeal-costs)

Planning Inspectorate
{{team_email_address}} 