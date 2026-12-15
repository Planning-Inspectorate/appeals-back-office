import { buttonComponent, textareaInput, wrapComponents } from '#lib/mappers/index.js';
import { REVERT_BUTTON_TEXT } from '@pins/appeals/constants/common.js';
import { escape } from 'lodash-es';

/** @typedef {import("#appeals/appeal-details/representations/types.js").Representation} Representation */

/**
 * Text the redact buttons script reads back with textContent. `hidden` keeps it
 * off screen and away from screen readers.
 * @param {string} id
 * @param {string | null | undefined} text
 * @returns {string}
 */
const hiddenText = (id, text) => `<p hidden id="${id}">${escape(text ?? '')}</p>`;

/**
 * @param {Object} params
 * @param {Representation} params.representation
 * @param {string} [params.labelText]
 * @param {import('express-session').Session & Record<string, string>} [params.session]
 * @param {string} [params.redactedRepresentation]
 * @param {string} [params.buttonText]
 * @returns {PageComponent[]}
 */
export const redactInput = ({
	representation,
	labelText,
	session,
	redactedRepresentation,
	buttonText
}) => [
	wrapComponents(
		[
			buttonComponent(buttonText || REVERT_BUTTON_TEXT.DEFAULT_TEXT, {
				id: 'revert-button',
				classes: 'govuk-button--secondary'
			})
		],
		{
			opening: '<div class="govuk-button-group">',
			closing: '</div>'
		}
	),
	textareaInput({
		name: 'redactedRepresentation',
		id: 'redact-textarea',
		readonly: true,
		labelText: labelText || 'Redacted representation',
		labelClasses: 'govuk-label--s',
		value:
			redactedRepresentation ||
			session?.redactedRepresentation ||
			representation.redactedRepresentation ||
			representation.originalRepresentation
	}),
	wrapComponents(
		[
			buttonComponent('Redact selected text', {
				id: 'redact-button',
				classes: 'govuk-button--secondary'
			}),
			buttonComponent('Undo changes', {
				id: 'undo-button',
				classes: 'govuk-button--secondary'
			})
		],
		{
			opening: '<div class="govuk-button-group">',
			closing:
				'</div>' +
				hiddenText(
					'saved-textarea',
					representation.redactedRepresentation || representation.originalRepresentation
				) +
				hiddenText('original-text', representation.originalRepresentation)
		}
	)
];
