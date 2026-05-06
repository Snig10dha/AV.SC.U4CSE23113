# Logging Middleware

Centralized, production-ready logging middleware for the Campus Hiring Evaluation.

## Setup
1. Define your `.env` file from the `.env.example`.
2. Run `npm install` and then `npm run build`.

## Environment Variables
- `NODE_ENV`: environment mode
- `LOG_API_ENDPOINT`: Remote server URL for logs
- `ACCESS_TOKEN`: The bearer token used to authenticate logs

## How Logging Works
The library provides a reusable `Log` function and an `apiClient` instance with interceptors.

### Manual Logging
You can log manually anywhere in your frontend application. The strict parameter order is `(stack, level, package, message)`.
\`\`\`ts
import { Log } from 'logging_middleware';

await Log('frontend', 'info', 'component', 'Dashboard loaded');
\`\`\`

### API Interceptors
We provide an `axiosInstance.ts` and `setupLoggingInterceptors` to automatically hook into all API calls and report errors or successes smoothly without any `console.log`.

## API Details
All logs are `POST` requests to `LOG_API_ENDPOINT` and securely include the `Authorization` Bearer token. Error responses are gracefully swallowed inside the package so your main app never crashes from a logging failure.
