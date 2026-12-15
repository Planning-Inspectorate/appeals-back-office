export const SELECTORS = {
	REDACT_BUTTON_IDENTIFIER: '#redact-button',
	UNDO_BUTTON_IDENTIFIER: '#undo-button',
	TEXTAREA_IDENTIFIER: '#redact-textarea',
	REVERT_BUTTON: '#revert-button',
	SAVED_TEXTAREA: '#saved-textarea',
	ORIGINAL_TEXT: '#original-text'
};

/**
 * @param {HTMLTextAreaElement} textarea
 * @returns {HTMLButtonElement['onclick']}
 */
export const generateOnClick = (textarea) => (event) => {
	// Stop the form submitting
	event.preventDefault();

	const { selectionStart, selectionEnd, value } = textarea;

	// Return early if nothing is selected
	if (selectionStart === selectionEnd) {
		return;
	}

	const startBlock = value.substring(0, selectionStart);
	const endBlock = value.substring(selectionEnd);
	const replacement = '█'.repeat(selectionEnd - selectionStart);

	textarea.value = startBlock + replacement + endBlock;
};

/**
 * @param {HTMLTextAreaElement} textarea
 * @param {string} redactedText
 * @returns {HTMLButtonElement['onclick']}
 * */
export const setAreaText = (textarea, redactedText) => (event) => {
	event.preventDefault();
	textarea.value = redactedText;
};

/**
 * @param {Element} element
 * @returns {element is HTMLTextAreaElement}
 */
export const isHTMLTextAreaElement = (element) => element instanceof HTMLTextAreaElement;
/**
 * @param {Element} element
 * @returns {element is HTMLButtonElement}
 */
export const isHTMLButtonElement = (element) => element instanceof HTMLButtonElement;

/**
 * Reads the text the server rendered into a hidden element. Never read the
 * displayed original (#original-comment): other scripts, such as show more,
 * rewrite it.
 * @param {Element | null} element
 * @returns {string}
 */
const getHiddenText = (element) => (element?.textContent ?? '').replace(/\r\n?/g, '\n');

export const initRedactButtons = () => {
	const originalText = document.querySelector(SELECTORS.ORIGINAL_TEXT);
	const redactButton = document.querySelector(SELECTORS.REDACT_BUTTON_IDENTIFIER);
	const undoButton = document.querySelector(SELECTORS.UNDO_BUTTON_IDENTIFIER);
	const revertButton = document.querySelector(SELECTORS.REVERT_BUTTON);
	const textarea = document.querySelector(SELECTORS.TEXTAREA_IDENTIFIER);
	const savedTextarea = document.querySelector(SELECTORS.SAVED_TEXTAREA);

	if (!(
		originalText &&
		redactButton &&
		textarea &&
		undoButton &&
		revertButton &&
		isHTMLButtonElement(redactButton) &&
		isHTMLButtonElement(revertButton) &&
		isHTMLButtonElement(undoButton) &&
		isHTMLTextAreaElement(textarea)
	)) {
		return;
	}

	redactButton.onclick = generateOnClick(textarea);
	undoButton.onclick = setAreaText(textarea, getHiddenText(savedTextarea).trim());
	revertButton.onclick = setAreaText(textarea, getHiddenText(originalText));
};
