We have updated your timetable.

{% include 'parts/appeal-details.md' %}

# Timetable

## Local planning authority questionnaire
Due by {{lpa_questionnaire_due_date}}.

## Statements
Due by {{lpa_statement_due_date}}.

## Interested party comments
Due by {{ip_comments_due_date}}.

{% if appeal_procedure == 'inquiry'-%}
## Statement of common ground
{% if statement_of_common_ground_due_date -%}
Send to {{team_email_address}} by {{statement_of_common_ground_due_date}}.
{% else -%}
We will let you know when you can submit your statement of common ground.
{% endif %}
{% endif -%}
{% if appellant and planning_obligation_due_date -%}
## Planning obligation
Send to {{team_email_address}} by {{planning_obligation_due_date}}.

[Find out more about planning obligations](https://www.gov.uk/government/publications/enforcement-appeals-procedural-guide/procedural-guide-enforcement-notice-appeals-england#planning-obligations).

{% endif -%}
{% if final_comments_due_date -%}
## Final comments
Due by {{final_comments_due_date}}.

{% endif -%}
{% if appeal_procedure == 'inquiry' and proof_of_evidence_and_witnesses_due_date -%}
## Proof of evidence and witnesses
Due by {{proof_of_evidence_and_witnesses_due_date}}.

{% endif -%}
{% if appeal_procedure == 'inquiry' -%}
## Case management conference

{% if case_management_conference_due_date -%}
Date: {{case_management_conference_due_date}}.
{% else -%}
We will contact you when we set up your case management conference.
{% endif %}
{% endif -%}

Planning Inspectorate
{{team_email_address}}