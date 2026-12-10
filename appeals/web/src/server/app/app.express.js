import config from '@pins/appeals.web/environment/config.js';
import { installRequestLocalsMiddleware } from '@pins/express';
import bodyParser from 'body-parser';
import compression from 'compression';
import cookieParser from 'cookie-parser';
import cors from 'cors';
import express from 'express';
import requestID from 'express-request-id';
import helmet from 'helmet';
import crypto from 'node:crypto';
import responseTime from 'response-time';
import serveStatic from 'serve-static';
import pino from '../lib/logger.js';
import { msalMiddleware } from '../lib/msal.js';
import appRouter from './app.router.js';
import locals from './config/locals.js';
import nunjucksEnvironment from './config/nunjucks.js';
import session from './config/session.js';

// Create a new Express app.
const app = express();
const REQUEST_BODY_LIMIT = '10mb';
const URL_ENCODED_PARAMETER_LIMIT = 50000;

app.use(installRequestLocalsMiddleware());

// Initialize app locals
app.locals = locals;

app.use((request, response, next) => {
	response.once('finish', () => {
		// don't log any HEAD requests, or requests for static assets
		if (
			request.method !== 'HEAD' &&
			!/((\bfonts\b)|(\bimages\b)|(\bstyles\b)|(\bscripts\b))/.test(request.originalUrl)
		) {
			pino.info(
				`[WEB] ${request.method} ${request.originalUrl.toString()} (Response code: ${
					response.statusCode
				})`
			);
		}
	});

	next();
});

// Parse incoming request bodies in a middleware before your handlers, available under the req.body property.
app.use(
	bodyParser.urlencoded({
		extended: true,
		limit: REQUEST_BODY_LIMIT,
		parameterLimit: URL_ENCODED_PARAMETER_LIMIT
	})
);
app.use(bodyParser.json({ limit: REQUEST_BODY_LIMIT }));
// body-parser v2 leaves req.body undefined when the request has no parsed body. So add handling here
app.use((req, res, next) => {
	req.body ??= {};
	next();
});

// Parse Cookie header and populate req.cookies with an object keyed by the cookie names.
app.use(cookieParser());

// Generate the nonce for each request.  The exception is in test to allow for snapshots.
app.use((req, res, next) => {
	if (!config.isTest) {
		res.locals.cspNonce = crypto.randomBytes(16).toString('hex');
	}
	next();
});

/**
 * Middleware to return current nonce
 *
 * @type {import('express').RequestHandler}
 * @returns {string}
 */
const addCSPNonce = (req, res) => `'nonce-${res.locals.cspNonce}'`;

// Google analytics
const scriptSrc = [
	'https://*.googletagmanager.com',
	'https://*.google-analytics.com',
	'https://*.clarity.ms'
];
const imgSrc = [
	'https://*.google-analytics.com',
	'https://*.analytics.google.com',
	'https://*.googletagmanager.com',
	'https://*.clarity.ms'
];
const connectSrc = [
	'https://*.google-analytics.com',
	'https://*.analytics.google.com',
	'https://*.googletagmanager.com',
	'https://*.clarity.ms'
];

// Secure apps by setting various HTTP headers
app.use(helmet());
app.use(
	helmet.contentSecurityPolicy({
		directives: {
			// @ts-ignore
			scriptSrc: ["'self'", ...scriptSrc, addCSPNonce],
			defaultSrc: ["'self'", config.blobStorageUrl],
			'font-src': ["'self'"],
			'img-src': ["'self'", ...imgSrc, config.blobStorageUrl],
			'style-src': ["'self'"],
			'connect-src': ["'self'", ...connectSrc, config.blobStorageUrl]
		}
	})
);

// Enable CORS - Cross Origin Resource Sharing
app.use(cors());

// Enable compression middleware
app.use(compression());

app.use(requestID());

// Response time header
app.use(responseTime());

// MSAL middleware
app.use(msalMiddleware);

// Session middleware
app.use(session);

// Set the express view engine to nunjucks.
nunjucksEnvironment.express(app);
app.set('view engine', 'njk');

// Serve static files (fonts, images, generated CSS and JS, etc)
app.use(serveStatic('src/server/static', { maxAge: config.cacheControl.maxAge }));

// Make current url global for all nunjucks templates
app.use((request, response, next) => {
	response.locals.currentUrl = request.originalUrl;
	next();
});

// Mount all routes on / path.
// All the other subpaths will be defined in the `routes.js` file.
app.use('/', appRouter);

// Error pages
// ! Express middleware executes in order. We should define error handlers last, after all other middleware.
// ! Otherwise, our error handler won't get called.
// Catch all "server" (the ones in the routing flow) errors and and render generic error page
// with the error message if the app runs in dev mode, or geneirc error if running in production.
app.use(
	/** @type {import('express').ErrorRequestHandler} */
	(error, req, res, next) => {
		if (error.options?.method) {
			const apiError = `[API] ${error.options?.method} ${error.options?.url?.pathname}${
				error.options?.url?.search
			} (Response code: ${error.response?.statusCode}) - ${JSON.stringify(
				error.response?.body?.errors || { error: `Error ${error.response?.statusCode}` }
			)}`;

			pino.error(apiError);
		} else {
			const javascriptError = `[WEB] ${error.message || 'Unknown error'} (Response code: ${
				error.statusCode
			})`;

			pino.error(javascriptError);
		}

		if (res.headersSent) {
			next(error);
		}

		switch (error.statusCode) {
			case 401:
				res.status(401);
				return res.render(`app/401.njk`, { error });
			case 403:
				res.status(403);
				return res.render(`app/403.njk`, { error });
			case 404:
				res.status(404);
				return res.render(`app/404.njk`, { error });
			default:
				res.status(500);
				return res.render(`app/500.njk`, { error });
		}
	}
);

// Catch undefined routes (404) and render generic 404 not found page
app.use((request, response) => {
	pino.warn(`[WEB] Page ${response.req.originalUrl} does not exist. Render 404 page`);
	response.status(404).render('app/404.njk');
});

export { app };
