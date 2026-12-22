# Trailmark

Trailmark is a job application tracker for keeping a busy search clear and manageable. Add applications, record their status and details, search and filter the list, and update or remove entries as your search moves forward.

## Features

- Create, edit, delete, and update application status.
- Track company, role, status, application date, location, and notes.
- Search across company, role, and location; filter by status; sort by date.
- Dashboard summary counts for applications, active applications, interviews, and offers.
- Client and server validation with clear API errors.
- Sample data view when the API is unavailable, so the interface can be explored without a database. Sample rows are read-only.

## Technology

- MongoDB and Mongoose
- Node.js and Express
- React 18 and Vite
- Lucide icons
- Node built-in test runner

## Architecture

```text
src/                 React dashboard, forms, and styling
server/index.js      Express app, database connection, and error middleware
server/models/       Mongoose application schema
server/routes/       REST API and input validation
tests/               Lightweight source-level workflow checks
```

The React client calls the Express API under `/api`. Vite proxies those calls to the local server during development. MongoDB stores application records; the Mongoose schema enforces required fields, allowed statuses, and field length limits.

## Setup

Requirements: Node.js 20 or newer, npm, and a running MongoDB instance (local or hosted).

1. Install dependencies: `npm install`
2. Copy `.env.example` to `.env`.
3. Set `MONGODB_URI` in `.env` to your MongoDB connection string. The example uses a local database named `trailmark`.
4. Start both the API and frontend: `npm run dev`
5. Open the Vite URL printed in the terminal (usually `http://localhost:5173`). The API health endpoint is `http://localhost:5000/api/health`.

For a production frontend bundle, run `npm run build`. `npm start` starts the API server; serve the generated `dist` folder separately in production.

## API

| Method | Endpoint | Description |
| --- | --- | --- |
| GET | `/api/health` | API and database status |
| GET | `/api/applications` | List records; optional `status` and `q` query parameters |
| POST | `/api/applications` | Create a record |
| PATCH | `/api/applications/:id` | Update supplied fields |
| DELETE | `/api/applications/:id` | Delete a record |

## Testing and known limitations

Run `npm test` for the included API/client workflow checks. Run `npm run build` to verify the production client bundle. Manually verify the main workflow by adding a record, searching/filtering it, changing its status, editing it, and deleting it with MongoDB connected.

The app has no authentication, so use a private database for personal data. Pagination is currently a visual placeholder; all matching records are returned. The sample data is deliberately read-only and is not persisted. No screenshot or hosted demo is included yet; capture one after running the app with MongoDB configured.

## AI development experience: Code0

The assessment requires using the Code0 VS Code extension. Record your own actual Code0 interactions below before submission; these entries are placeholders and must not be represented as completed work until you have performed and verified the tasks in Code0.

1. **Architecture and API review (complete in Code0):** Ask Code0 to explain the route/model relationship. Independently verify its description against `server/routes/applications.js` and `server/models/Application.js`. Record the prompt, any correction, and the final outcome.
2. **React component assistance (complete in Code0):** Use Code0 to review or improve the application form workflow. Independently inspect required fields, error rendering, and create/edit requests. Record what changed and how it was checked.
3. **Validation and edge case review (complete in Code0):** Ask Code0 to identify API input edge cases. Independently verify invalid status, missing fields, length limits, and malformed IDs in the route implementation. Record the result.
4. **Debugging/testing assistance (complete in Code0):** Use Code0 to help inspect a failing test or a manually observed bug after running the project. Independently reproduce and verify the fix. Record the actual outcome.

Do not claim Code0 generated, edited, or tested code unless you used the extension for that activity. Replace this section with concise, truthful notes from your session.

## GitHub submission

Create a public repository in your GitHub account, then add it as a remote and push this project. Include a screenshot or demo link after you run the application. Repository and demo links: **add your links here**.
