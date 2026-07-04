# Flowline — Project Management Tool

A full-stack project management tool built with **React (Vite)**, **Node.js/Express**, and **MongoDB**. Users can register/log in, create projects, invite team members, assign tasks, set deadlines, track priority, and see live progress bars per project.

## Features
- JWT authentication (register / login)
- Create, view, and delete projects
- Add team members to a project
- Create, assign, and delete tasks within a project
- Set deadlines and priority (Low / Medium / High) on tasks
- Track task status (To Do / In Progress / Done) with automatic progress % per project
- Overdue task highlighting
- Clean, responsive custom UI (no external UI framework required)

## Tech Stack
- **Frontend:** React 18, Vite, React Router, Axios
- **Backend:** Node.js, Express, Mongoose
- **Database:** MongoDB
- **Auth:** JWT + bcrypt password hashing

---

## Project Structure
```
project-management-tool/
├── backend/
│   ├── config/db.js
│   ├── models/          (User, Project, Task)
│   ├── routes/          (auth, projects, tasks)
│   ├── middleware/authMiddleware.js
│   ├── server.js
│   ├── package.json
│   └── .env.example
└── frontend/
    ├── src/
    │   ├── api/api.js
    │   ├── context/AuthContext.jsx
    │   ├── components/
    │   ├── pages/
    │   ├── App.jsx
    │   ├── main.jsx
    │   └── styles.css
    ├── index.html
    ├── package.json
    └── .env.example
```

---

## Prerequisites
Install these before you start:
1. **Node.js** v18+ — https://nodejs.org
2. **MongoDB** — either:
   - Install locally: https://www.mongodb.com/try/download/community, or
   - Use a free cloud cluster at https://www.mongodb.com/cloud/atlas (recommended if you don't want to install MongoDB locally)
3. **VS Code** with the recommended extensions: ESLint (optional)

---

## Setup Instructions

### 1. Open the project
Unzip the folder and open `project-management-tool` in VS Code (`File > Open Folder`). Open **two terminals** in VS Code (Terminal > Split Terminal) — one for the backend, one for the frontend.

### 2. Backend setup
In the first terminal:
```bash
cd backend
npm install
cp .env.example .env
```
Now open the new `.env` file and set your values:
```
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/pmt_db
JWT_SECRET=any_long_random_string_here
```
- If you're using **MongoDB Atlas** instead of a local database, replace `MONGO_URI` with your Atlas connection string (found under "Connect > Drivers" in the Atlas dashboard), e.g.:
  `mongodb+srv://<username>:<password>@cluster0.xxxxx.mongodb.net/pmt_db`

Start the backend:
```bash
npm run dev
```
You should see:
```
MongoDB connected successfully
Server running on http://localhost:5000
```

> If you see a MongoDB connection error, make sure MongoDB is running locally (`mongod`) or that your Atlas connection string/IP allowlist is correct.

### 3. Frontend setup
In the second terminal:
```bash
cd frontend
npm install
cp .env.example .env
npm run dev
```
Vite will print a local URL, typically:
```
http://localhost:5173
```
Open that URL in your browser.

### 4. Using the app
1. Click **Create one** to register a new account.
2. Click **+ New project**, give it a title, description, and deadline.
3. Open the project and click **+ New task** to add tasks — assign them to a team member, set a deadline and priority.
4. Change a task's status from the dropdown on each task row — the project's progress bar updates automatically.

---

## Common Issues & Fixes

| Problem | Fix |
|---|---|
| `MongoServerError` / connection refused | MongoDB isn't running. Start it with `mongod` (local) or check your Atlas URI/network access rules. |
| `EADDRINUSE: address already in use :::5000` | Another process is using port 5000. Change `PORT` in `backend/.env` or stop the other process. |
| Frontend shows "Network Error" on login/register | Backend isn't running, or `VITE_API_URL` in `frontend/.env` doesn't match your backend port. |
| `npm install` fails | Make sure you're running Node.js v18 or later (`node -v`). |
| CORS errors in browser console | Make sure the backend is running — `cors()` is already enabled in `server.js`, so this usually means the backend isn't reachable. |

---

## API Overview (for reference)

| Method | Route | Description |
|---|---|---|
| POST | `/api/auth/register` | Create a new user |
| POST | `/api/auth/login` | Log in and receive a JWT |
| GET | `/api/auth/profile` | Get logged-in user's profile (protected) |
| GET | `/api/auth/users` | List all users (for assigning tasks/members) |
| POST | `/api/projects` | Create a project |
| GET | `/api/projects` | List projects you own or belong to |
| GET | `/api/projects/:id` | Get one project |
| PUT | `/api/projects/:id` | Update a project (owner only) |
| DELETE | `/api/projects/:id` | Delete a project (owner only) |
| POST | `/api/tasks` | Create a task |
| GET | `/api/tasks/project/:projectId` | List tasks for a project |
| PUT | `/api/tasks/:id` | Update a task |
| DELETE | `/api/tasks/:id` | Delete a task |

All protected routes require an `Authorization: Bearer <token>` header, which the frontend already handles automatically after login.

---

Built as a CodSoft internship task submission.
