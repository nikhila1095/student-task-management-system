# StudyFlow — Student Task Management System

StudyFlow is a MERN-stack application designed to help students organize assignments, study goals, and daily tasks. It provides a simple task management dashboard where users can create, update, delete, search, filter, and track tasks based on their status and priority.

## Project Objectives

- Keep academic tasks and due dates organized in one place.
- Make task progress easy to monitor.
- Provide a simple and responsive task management interface.
- Demonstrate full-stack development using React, Express, Node.js, and MongoDB.
- Validate task information in both the frontend and backend.

## Features

- Create, view, edit, and delete tasks.
- Add task titles and descriptions.
- Set task priority: Low, Medium, or High.
- Track task status: Pending, In Progress, or Completed.
- Assign due dates to tasks.
- Search tasks by title and description.
- Filter tasks by status.
- View dashboard counts for total, pending, in-progress, and completed tasks.
- Frontend form validation.
- Backend API validation and error handling.
- Database connection health checking.
- Responsive user interface.

## Technology Stack

| Technology | Purpose |
|---|---|
| React 18 | Frontend interface and application state |
| Vite | Frontend development server and tooling |
| Node.js | Backend JavaScript runtime |
| Express.js | REST API and middleware |
| MongoDB | Database for storing tasks |
| Mongoose | MongoDB schema, models, and validation |
| express-validator | API request validation |
| HTML5 | Application structure |
| CSS3 | Application styling |
| JavaScript | Application functionality |

## Project Architecture

```text
student-task-management-system/
│
├── client/
│   ├── src/
│   │   ├── components/
│   │   │   ├── TaskForm.jsx
│   │   │   └── TaskCard.jsx
│   │   ├── App.jsx
│   │   ├── api.js
│   │   ├── taskValidation.js
│   │   └── styles.css
│   │
│   └── test/
│       └── taskValidation.test.mjs
│
├── server/
│   ├── src/
│   │   ├── middleware/
│   │   ├── models/
│   │   ├── routes/
│   │   ├── health.js
│   │   └── server.js
│   │
│   └── test/
│       └── taskRoutes.test.mjs
│
├── screenshots/
│   ├── dashboard.png
│   ├── add-task.png
│   ├── task-list.png
│   └── search-filter.png
│
├── package.json
└── README.md
```

The React frontend communicates with the Express backend through REST API requests. The backend validates incoming requests and uses Mongoose to interact with MongoDB.

The API provides task management endpoints under `/api/tasks` and a database-aware health endpoint at `/api/health`.

## Requirements

- Windows 10 or later.
- Node.js and npm compatible with the project dependencies.
- MongoDB Community Server running locally or a MongoDB Atlas connection URI.
- Visual Studio Code or another code editor.

## Installation and Setup

### Step 1: Clone the Repository

```bash
git clone https://github.com/nikhila1095/student-task-management-system.git
```

### Step 2: Open the Project Folder

```bash
cd student-task-management-system
```

### Step 3: Install Dependencies

Open PowerShell in the project root folder and execute:

```powershell
npm.cmd install
npm.cmd run install:all
```

### Step 4: Configure Environment Variables

Create the backend environment file:

```powershell
Copy-Item server\.env.example server\.env
```

Configure the following values in `server/.env`:

```env
PORT=5000
MONGODB_URI=mongodb://127.0.0.1:27017/student_task_manager
CLIENT_ORIGIN=http://localhost:5173
```

Make sure MongoDB is running before starting the application.

**Security note:** Never upload passwords, access tokens, or private database credentials to GitHub. Keep your actual `.env` file private.

## Running the Application

Start the frontend and backend together from the project root:

```powershell
npm.cmd run dev
```

Alternatively, start them separately.

**Backend:**

```powershell
npm.cmd run server
```

**Frontend:**

```powershell
npm.cmd run client
```

### Application URLs

| Service | URL |
|---|---|
| Frontend | http://localhost:5173 |
| Backend API | http://localhost:5000 |
| Health Check | http://localhost:5000/api/health |

## API Endpoints

| HTTP Method | Endpoint | Description |
|---|---|---|
| GET | `/api/health` | Check API and database health |
| GET | `/api/tasks` | Retrieve all tasks |
| GET | `/api/tasks/:id` | Retrieve a specific task |
| POST | `/api/tasks` | Create a new task |
| PUT | `/api/tasks/:id` | Update an existing task |
| DELETE | `/api/tasks/:id` | Delete a task |

The task listing endpoint also supports optional `status` and `search` query parameters.

## Automated Testing

The project includes automated tests using Node.js's built-in test runner.

Run the tests from the project root:

```powershell
npm.cmd test
```

### Testing Coverage

- Task form validation.
- Required and whitespace-only title validation.
- Title and description length limits.
- Priority and status validation.
- Due-date validation.
- Task creation and retrieval.
- Task updating and deletion.
- Invalid task IDs and request payloads.
- Search and filtering.
- API error handling.
- Mongoose model validation.
- Database health response.

### Latest Test Results

| Test Result | Count |
|---|---:|
| Total Tests | 15 |
| Passed | 15 |
| Failed | 0 |
| Skipped | 0 |

**Result: All 15 automated tests passed successfully.**

Backend API tests use mocked Mongoose model operations. They do not connect to or modify the actual MongoDB database.

## Application Screenshots

### 1. Dashboard

![StudyFlow Dashboard](screenshots/dashboard.png)

### 2. Add Task

![Add Task Form](screenshots/add-task.png)

### 3. Task List

![Task List](screenshots/task-list.png)

### 4. Search and Filter

![Search and Filter](screenshots/search-filter.png)

## CodeZero Development Activities

The following activities were completed using the CodeZero VS Code extension as part of the project development and improvement process.

| Activity | Task / Objective | Files / Areas | Work Completed | Outcome |
|---|---|---|---|---|
| 1. Project Code Review | Review the existing MERN application | Frontend, backend, database | Reviewed project structure, validation, API handling, security, and possible improvements. | Identified improvement areas. |
| 2. Frontend Form Validation | Improve task form validation | `client/src/components/TaskForm.jsx` | Added required-field checks, length limits, date validation, and field-level error messages. | Improved form input validation. |
| 3. Backend API Validation | Improve API validation and error handling | `taskRoutes.js`, `errorMiddleware.js`, `Task.js`, `server.js` | Added request validation, invalid ID handling, consistent API errors, and database-aware health checks. | Improved backend reliability. |
| 4. Automated Testing | Add automated application tests | `package.json`, frontend and backend test files, `health.js`, `TaskForm.jsx` | Added dependency-free frontend, API, and health-check tests. | 15 tests passed, 0 failed. |
| 5. Project Documentation | Improve project documentation | `README.md` | Added project overview, features, architecture, installation instructions, screenshots, testing information, and limitations. | Improved project documentation. |

## Known Limitations

- The application currently does not include user registration or login.
- Tasks are displayed on a shared task board.
- Task listing is not paginated.
- Search and filtering operate on the loaded task list.
- Production deployment requires environment-specific database configuration and appropriate CORS settings.

## Future Improvements

- Add user registration and authentication.
- Introduce individual task ownership.
- Implement pagination for large task collections.
- Add more advanced search and filtering.
- Expand integration testing using a dedicated test database.
- Deploy the application to a production hosting platform.

## GitHub Repository

**Project Repository:**

https://github.com/nikhila1095/student-task-management-system

## Conclusion

StudyFlow demonstrates a full-stack Student Task Management System developed using the MERN technology stack. It provides essential task management features, frontend and backend validation, database integration, automated testing, and project documentation.

The project helped demonstrate practical skills in React, Node.js, Express.js, MongoDB, API development, debugging, testing, and documentation.

---

**Project Name:** StudyFlow – Student Task Management System

**Development Stack:** MERN (MongoDB, Express.js, React, Node.js)

**Repository:** [GitHub – Student Task Management System](https://github.com/nikhila1095/student-task-management-system)