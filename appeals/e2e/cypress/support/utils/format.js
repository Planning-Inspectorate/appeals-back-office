// @ts-nocheck
/**
 * Removes leading zeros from string number - e.g. '00' becomes '0' and '05' becopmes '5'
 * @param {string} value The value to format
 * @returns {string} The value formatted as a whole number without leading zeros
 */
export function formatAsWholeNumber(value) {
	// remove any leading 0 (e.g. from '00' or '05')
	if (!value) return ''; // if value is empty return as empty string
	return +value + '';
}

/**
 * Takes an object and returns string concatonation of its values using seperator (e.g.  Line1\nLine2)
 * @param {Object} object object containg address fields
 * @param {string} seperator character to use as seperator, defaults as empty string
 * @returns {string} string concatonation of object values using seperator
 */
export function formatObjectAsString(object, seperator = '') {
	cy.log('** object to format ', JSON.stringify(object));
	const formattedString = Object.keys(object)
		.map((key) => object[key])
		.join(seperator);

	return formattedString;
}

/**
 * Formats a camelCase string with spaces - e.g. thisIsAProperty is formatted as 'This is a property'
 * @param {string} value string to format
 * @returns {string} value formatted with spaces
 */
export function formatCamelCaseToWords(value) {
	const spaced = value.replace(/([A-Z])/g, ' $1').trim();
	return spaced.charAt(0).toUpperCase() + spaced.slice(1).toLowerCase();
}

/**
 * Replaces placeholders in a string with actual values.
 * @param {string} text The text containing placeholders, e.g. "Hello {name}, age {age}!".
 * @param {Object} values The object containing values to replace placeholders, e.g., { name: "John", age: 30 }.
 * @returns {string} The text with placeholders replaced by actual values,e.g., "Hello John, age 30!".
 */
export function replacePlaceholders(text, values) {
	if (typeof text !== 'string') return text;

	// Use a regular expression to find placeholders in the format {key} and replace them with corresponding values from the 'values' object
	// If a match for the key is not found in the 'values' object, the placeholder remains unchanged
	// for example, "Hello {name}, age {age}, shoesize {shoesize}!" with values { name: "John", age: 30} becomes "Hello John, age 30, shoesize {shoesize}!"
	return text.replace(/\{(\w+)\}/g, (match, key) => {
		return values[key] !== undefined ? values[key] : match;
	});
}

/**
 * Takes a file name and returns an object containing the file name and extension
 * @param {string} fileName
 * @returns {Object} Object containing the file name and extension
 */
export const getFileProperties = (fileName) => {
	const lastDotIndex = fileName.lastIndexOf('.');

	return {
		fileName: fileName.substring(0, lastDotIndex),
		extension: fileName.substring(lastDotIndex + 1)
	};
};

/**
 * @typedef {Object} FormattedDate
 * @property {string} date - The formatted date. e.g. "22 October 2025"
 * @property {string} shortDate - The short form of the formatted date, e.g "22 Oct 2025".
 * @property {string} time - The formatted time.
 */

/**
Takes a date object and returns formatted date and time.
@param {Date} date - Date to format
@param {boolean} isOrdinal - Whether to use ordinal format (short month, 24-hour time)
@returns {FormattedDate} Formatted date and time containing date, shortDate, and time properties 
@throws {Error} When an invalid date object is provided
*/
export function formatDateAndTime(date, isOrdinal = false) {
	if (!(date instanceof Date)) {
		throw new Error('Invalid date object');
	}

	// Set format options based on ordinal flag
	const dateOptions = {
		day: 'numeric',
		month: 'long',
		year: 'numeric'
	};

	const dateOptionsShort = {
		...dateOptions,
		month: 'short'
	};

	const timeOptions = {
		hour: 'numeric',
		minute: 'numeric',
		hour12: !isOrdinal
	};

	// Format date (e.g., ""22 October 2025")
	const formattedDate = new Intl.DateTimeFormat('en-GB', dateOptions).format(date);

	// Format date short (e.g., "22 Oct 2025")
	// For some case history entries backoffice uses short date format, however in en-GB (only)
	// 'September' is abbreviated to 'Sept', but 'Sep' is required
	const formattedDateShort = new Intl.DateTimeFormat('en-GB', dateOptionsShort)
		.format(date)
		.replace('Sept', 'Sep');

	// Format time (e.g., "2:31am" or "14:31")
	const formattedTime = new Intl.DateTimeFormat('en-GB', timeOptions)
		.format(date)
		.toLowerCase()
		.replace(' ', '');

	return { date: formattedDate, shortDate: formattedDateShort, time: formattedTime };
}

/**
 * Returns a string with the first letter capitalized and the rest of the string in lowercase
 * @param {string} value string to capitalize
 * @returns {string} string with first letter capitalized and the rest of the string in lowercase
 */
export function capitalize(value) {
	return value.charAt(0).toUpperCase() + value.slice(1);
}

/**
 * Creates a service ID from the serviceUserId in the appealData object.
 * The service ID is created by adding 200000000 to the serviceUserId and converting it to a string.
 * @param {Object} appealData
 * @returns {string} The formatted service ID
 */
export function getServiceUserId(appealData) {
	const baseId = appealData?.appellant?.serviceUserId ?? 0;
	const serviceUserId = baseId + 200000000;

	return serviceUserId.toString();
}

/**
 * Gets date and time values from a Date object
 * @param {Date} date a Date to get date and time values from
 * @returns {Object} Object containing the date and time values
 */
export function getDateAndTimeValues(date) {
	return {
		day: date.getDate() + '',
		month: date.getMonth() + 1 + '', // month is 0-11
		year: date.getFullYear() + '',
		hours: date.getHours() + '',
		minutes: date.getMinutes() + ''
	};
}
