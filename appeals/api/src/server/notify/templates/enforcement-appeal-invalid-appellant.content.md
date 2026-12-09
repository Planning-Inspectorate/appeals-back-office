We have reviewed the appeal and it is not valid.

# Appeal details

^Appeal reference number: {{appeal_reference_number}}
Address: {{site_address}}
Enforcement notice reference: {{enforcement_reference}}

{% if reasons.length -%}
# Why the appeal is invalid
{% if reasons.length > 1 -%}
{%- for reason in reasons -%}
- {{ reason }}
{% endfor %}
{%- else -%}
{{ reasons[0] }}
{% endif %}
{% endif -%}
{% if ground_a_barred -%}

# Ground (a) barred
You cannot appeal under ground (a):
- if the enforcement notice was issued on or after 25 April 2024
- if you had already made a related planning application, and
- if the enforcement notice was issued either within the time allowed for determining that application, or within 2 years of the date the application stopped being considered.

Find more detailed information about [ground (a) in the enforcement appeals procedural guide](https://www.gov.uk/government/publications/enforcement-appeals-procedural-guide).

{% endif -%}

# What happens next
Your appeal is now closed.  We have told the local planning authority.

{%- if other_live_appeals %}
The enforcement notice will not take effect unless we dismiss the other appeal or someone withdraws it.
{%- else %}
The compliance period for the enforcement notice starts from {{effective_date}}.
{%- endif %}

Planning Inspectorate
{{team_email_address}}