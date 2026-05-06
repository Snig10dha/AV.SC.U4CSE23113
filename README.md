# Campus Hiring Evaluation - Notifications System

**Candidate ID**: AV.SC.U4CSE23113

## Projects

This repository contains two main projects:

1. **`logging_middleware`**: A generic Node.js/TypeScript middleware library for centralized logging.
2. **`notification_app`**: A Next.js 14 frontend application implementing a Campus Notifications UI.

## Technology Stack

- **Frontend**: Next.js 14 (App Router), TypeScript, Material UI, Axios, TanStack Query, Zustand.
- **Middleware**: TypeScript, Axios, Dotenv.
- **Rules strictly followed**: NO Tailwind CSS, NO ShadCN, NO Bootstrap, NO `console.log`.

## Running Locally

### 1. Logging Middleware

\`\`\`bash
cd logging_middleware
npm install
npm run build
\`\`\`

### 2. Notification App

Ensure you build the `logging_middleware` first so that the Next.js app can consume it locally.

\`\`\`bash
cd notification_app
npm install
npm run dev
\`\`\`

## Features & Architecture

- **Clean Nordic Enterprise UI**: Full light-mode redesign using Material UI v5.
- **Priority Algorithm**: Custom Min-Heap implementation (`O(log N)`) to sort the top 10 notifications (`Placement > Result > Event`).
- **Responsive Navigation**: Automatic collapsing drawer for mobile views.
- **Robust State Management**: Built with `Zustand` (for viewed IDs) and `TanStack React Query` (for asynchronous fetching and pagination).
- **CORS Bypass**: Next.js proxy rewrite actively routing `/api/evaluation/*` to the remote evaluation server.

*(The dashboard successfully parses and filters Event, Result, and Placement notifications flawlessly.)*
