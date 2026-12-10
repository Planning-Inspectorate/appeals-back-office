/** @param {import('@babel/core').ConfigAPI} api */
export default function (api) {
	const isTest = api.env('test');

	const presets = [
		[
			'@babel/preset-env',
			// some comments
			{
				// Do not transform modules to CJS, Webpack, Rollup will take care of that
				// modules: false,
				// Let Babel infer module support from the Jest caller.
				modules: isTest ? 'auto' : false,
				// Don't log anything on the console
				debug: false,
				// Exclude transforms that make all code slower
				exclude: ['transform-typeof-symbol']
			}
		]
	];

	return {
		presets,
		plugins: []
	};
}
