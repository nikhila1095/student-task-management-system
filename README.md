# StudyFlow — Student Task Management System

StudyFlow is a small MERN-stack application that helps students organise assignments, study goals and other tasks in one place.

## Features

- Create, view, edit and delete tasks (CRUD).
- Set a task priority: Low, Medium or High.
- Track task status: Pending, In Progress or Completed.
- Add an optional due date and description.
- Search tasks by title or description.
- Filter tasks by status.
- Dashboard summary counts.
- Form validation, API validation and error messages.
- Responsive React interface.

## Technology stack

- **MongoDB** — stores task documents.
- **Express.js** — REST API.
- **React.js + Vite** — user interface.
- **Node.js** — server runtime.
- **Mongoose** — MongoDB object modelling.
- **express-validator** — request validation.

## Architecture

```text
student-task-management-system/
├── client/
│   └── src/
│       ├── components/       # Task form and task card
│       ├── api.js            # Frontend API requests
│       ├── App.jsx           # Dashboard and application state
│       └── styles.css
├── server/
│   └── src/
│       ├── middleware/       # Not-found and error handling
│       ├── models/           # Mongoose Task model
│       ├── routes/           # REST API endpoints
│       └── server.js
├── package.json
└── README.md
```

The React client sends HTTP requests to the Express API. Express validates requests and uses the Mongoose Task model to read and write documents in MongoDB.

## Requirements

- Node.js 18 or later
- npm
- MongoDB Community Server running locally, or a MongoDB Atlas connection string
- Visual Studio Code

## Installation and execution

1. Extract the ZIP and open the `student-task-management-system` folder in VS Code.
2. Start MongoDB locally, or create a database in MongoDB Atlas.
3. In the `server` folder, copy `.env.example` to `.env`.
4. Edit `server/.env` and set `MONGODB_URI` to your MongoDB connection string.

Example local configuration:

```env
PORT=5000
MONGODB_URI=mongodb://127.0.0.1:27017/student_task_manager
CLIENT_ORIGIN=http://localhost:5173
```

5. Open a terminal in the project root and run:

```bash
npm install
npm run install:all
npm run dev
```

6. Open the frontend at `http://localhost:5173`.
7. The API runs at `http://localhost:5000`. Test `http://localhost:5000/api/health` to check the backend.

If `npm run install:all` is not recognised by your shell, run `npm install` inside both the `server` and `client` folders.

## API endpoints

| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/api/health` | Health check |
| GET | `/api/tasks` | List all tasks |
| GET | `/api/tasks/:id` | Get one task |
| POST | `/api/tasks` | Create a task |
| PUT | `/api/tasks/:id` | Update a task |
| DELETE | `/api/tasks/:id` | Delete a task |

Optional list query parameters: `status` and `search`.

Example create request:

```json
{
  "title": "Complete DBMS assignment",
  "description": "Finish normalisation exercises",
  "priority": "High",
  "status": "Pending",
  "dueDate": "2026-12-27"
}
```

## Testing checklist

Manually verify these workflows before submitting:

- [ ] Create a task with a valid title.
- [ ] Try a title shorter than 2 characters and confirm validation appears.
- [ ] Edit a task and confirm the updated data is displayed.
- [ ] Mark a task Completed, then mark it Pending again.
- [ ] Delete a task and confirm it disappears.
- [ ] Search using a word in a task title and description.
- [ ] Filter tasks by each status.
- [ ] Stop the backend and confirm the frontend displays a connection error.
- [ ] Restart the backend and confirm tasks load from MongoDB.

No automated test suite is included in this starter project. Complete the checklist and add automated tests if time permits.

## Screenshots / demonstration

Add your own screenshots after running the application:

### Dashboard
![Dashboard](screenshots/dashboard.png)

### Add Task
![Add Task](screenshots/add-task.png)

### Task List
![Task List](screenshots/task-list.png)

### Search and Filter
![Search and Filter](screenshots/search-filter.png)


## Code0 development activity log (complete this honestly)

The assessment asks candidates to use the Code0 VS Code extension and document 3–5 activities. Install and use the extension during your own development. Replace the examples below with what you actually did; do not claim an activity you did not perform.

| Activity | What Code0 helped with | What I independently verified | Final outcome |
|---|---|---|---|
| 1. React task form | [Record your actual use] | [What you tested] | [Actual result] |
| 2. Express API | [Record your actual use] | [What you tested] | [Actual result] |
| 3. MongoDB model | [Record your actual use] | [What you tested] | [Actual result] |
| 4. Validation and errors | [Record your actual use] | [What you tested] | [Actual result] |
| 5. UI refinement | [Record your actual use] | [What you tested] | [Actual result] |

## Known limitations

- This learning project does not include user registration or login.
- It is intended as a single shared task board, not a multi-user system.
- No automated unit or integration tests are included yet.
- Configure a production MongoDB URI and restrict CORS before deployment.
- Add pagination and stronger search controls if the task list becomes large.

## Before publishing to GitHub

1. Run the application and test the workflows above.
2. Add screenshots to the `docs` folder and update this README.
3. Complete the Code0 activity log using your real development experience.
4. Make sure `.env` is not committed. Only commit `.env.example`.
5. Create a **public** GitHub repository and push the project.
6. Be prepared to explain the React state, API routes, validation, Mongoose schema and database flow.

