We have updated your timetable.

{% include 'parts/appeal-details.md' %}

# Timetable

## Local planning authority questionnaire
Due by {{lpa_questionnaire_due_date}}.

## Statements from the local planning authority and any Rule 6 groups
Due by {{lpa_statement_due_date}}.

## Interested party comments
Due by {{ip_comments_due_date}}.

## Statement of common ground
{% if statement_of_common_ground_due_date -%}
Send to {{team_email_address}} by {{statement_of_common_ground_due_date}}.
{% else -%}
We will let you know when you can submit your statement of common ground.
{% endif %}

{%- if planning_obligation_due_date %}
## Planning obligation
Send to {{team_email_address}} by {{planning_obligation_due_date}}.
[Find out more about planning obligations]({{planning_obligation_url}}).
{% endif %}
## Proof of evidence and witnesses
Due by {{proof_of_evidence_and_witnesses_due_date}}.

## Case management conference
{% if case_management_conference_due_date -%}
Date: {{case_management_conference_due_date}}.
{% else -%}
We will contact you when we set up your case management conference.
{% endif %}
Planning Inspectorate
{{team_email_address}}
