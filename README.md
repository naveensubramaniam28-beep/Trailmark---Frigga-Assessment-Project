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

The app has no authentication, so use a private database for personal data. Pagination is currently a visual placeholder; all matching records are returned. The sample data is deliberately read-only and is not persisted.

## Screenshots and demonstration

Screenshots are included in the [`screenshots/`](screenshots/) folder and are also available in this [Google Drive folder](https://drive.google.com/drive/folders/1yEX8WhPCqA0kqcrWYfNTk1NoPolSMMdv?usp=drive_link).

![Trailmark screenshot 1](screenshots/Screenshot%202026-12-22%20091549.png)

![Trailmark screenshot 2](screenshots/Screenshot%202026-12-22%20091611.png)

![Trailmark screenshot 3](screenshots/Screenshot%202026-12-22%20091638.png)

![Trailmark screenshot 4](screenshots/Screenshot%202026-12-22%20091738.png)

![Trailmark screenshot 5](screenshots/Screenshot%202026-12-22%20091849.png)

![Trailmark screenshot 6](screenshots/Screenshot%202026-12-22%20091946.png)

![Trailmark screenshot 7](screenshots/Screenshot%202026-12-22%20092012.png)

![Trailmark screenshot 8](screenshots/Screenshot%202026-12-22%20092037.png)

## AI development experience: Code0

Code0 was used for code understanding and review. The activities below were analysis only; Code0 did not edit project files.

1. **Architecture and data flow:** Asked Code0 to explain how the React client, Express routes, Mongoose schema, and MongoDB fit together. It identified the CRUD endpoints, stored fields, validation layers, and client request flow. I checked those descriptions against `src/App.jsx`, `server/routes/applications.js`, `server/models/Application.js`, and `server/index.js`. One detail needed correction: an array POST body does not bypass the required field checks; `validateInput` sees missing `company` and `role` and reports them. The route also does not explicitly reject non-object request bodies.
2. **Form workflow and accessibility:** Asked Code0 to trace add/edit submission, including client checks, POST/PATCH requests, error handling, and refresh after success. It suggested announcing dynamic errors with an ARIA live region and ensuring explicit labels. I checked the form and submit handler in `src/App.jsx`; this was a review suggestion only and was not implemented in this session.
3. **Validation edge cases:** Asked Code0 to review missing fields, status values, field lengths, dates, IDs, and unexpected bodies. Its useful confirmed concern is that `Date.parse` can normalize impossible calendar dates rather than reject them. I checked the route’s use of `Date.parse` and the separate ID checks. Treat proposed edge cases as review findings until reproduced with HTTP requests; no production changes were made from this review.
4. **Test and debugging review:** Asked Code0 to run the existing test suite when no specific failure was available, then explain what the tests cover and miss. Code0 reported 2 passing tests. I independently ran `npm test` and `npm run build`; both passed. The current tests inspect source text and do not exercise live HTTP responses, database operations, or browser interactions.

Code0’s suggestions are review notes, not claims of implemented fixes. In particular, its later claim that array request bodies pass the required checks conflicts with the actual `validateInput` logic and was not adopted.

## GitHub submission

Create a public repository in your GitHub account, then add it as a remote and push this project. Repository link: **add your public GitHub repository URL here**. Screenshots: [Google Drive folder](https://drive.google.com/drive/folders/1yEX8WhPCqA0kqcrWYfNTk1NoPolSMMdv?usp=drive_link). Add a hosted demo URL here if you deploy the app.
