# Employee Management System (MERN Stack)

A full-stack Employee Management System built with MongoDB, Express, React, and Node.js. Includes JWT-based authentication, complete employee CRUD operations, search, filtering, sorting, pagination, input validation, and Redux Toolkit for state management.

- **Repository (fork/assignment):** https://github.com/Codejame/employee-management-system
- **Original upstream repository:** https://github.com/ishanshinde738/employee-management-system
- **Pull Request (Merged):** https://github.com/Codejame/employee-management-system/pull/1 (`docs/project-documentation` -> `main`, merge commit `c7e65cb`)

---

## Features

### Authentication
- User registration and login with normalized email/name handling
- Password hashing using `bcryptjs`
- JWT-based authentication with protected API routes and strict `Bearer ` token checks
- Persistent sessions via `localStorage` with safe JSON parsing

### Employee Management
- Create, list, view, update, and delete employees
- Search employees by name (with regex special-character escaping)
- Filter by department and designation (dynamically populated from distinct values)
- Sort by any supported column (`fullName`, `email`, `department`, `designation`, `joiningDate`, `createdAt`)
- Pagination (10 employees per page) with automatic fallback when deleting the last record on a page

### Validation & Error Handling
- Client-side validation with trimmed inputs and inline error clearing on edit
- Server-side validation for required fields, email uniqueness, 10-digit mobile numbers, and valid `joiningDate` values
- Consistent HTTP `400` / `401` / `404` responses via centralized error middleware

---

## Tech Stack

- **Frontend:** React 18, Redux Toolkit, React Router v6, Axios, Vite 5
- **Backend:** Node.js, Express 4, MongoDB, Mongoose 8
- **Authentication:** JWT (`jsonwebtoken`), `bcryptjs`
- **Containerization:** Docker, Docker Compose

---

## Project Structure

```text
employee-management-system/
├── backend/
│   ├── config/          # MongoDB connection (db.js)
│   ├── controllers/     # Route handlers (authController, employeeController)
│   ├── middleware/      # JWT auth guard & centralized error handler
│   ├── models/          # Mongoose schemas (User, Employee)
│   ├── routes/          # API route definitions
│   ├── utils/           # JWT token generation
│   ├── .env.example     # Backend environment variable template
│   ├── Dockerfile
│   ├── package.json
│   ├── package-lock.json
│   ├── seed.js          # Optional dummy data seed script
│   └── server.js        # Express entry point
├── frontend/
│   ├── src/
│   │   ├── components/  # Reusable UI components (EmployeeForm, ProtectedRoute)
│   │   ├── pages/       # Route-level pages (Login, Register, List, Add, Edit)
│   │   ├── services/    # Axios API client & interceptors
│   │   ├── store/       # Redux Toolkit store & slices
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── .env.example     # Frontend environment variable template
│   ├── Dockerfile
│   ├── package.json
│   ├── package-lock.json
│   └── vite.config.js
├── docs/
│   ├── GIT_WORKFLOW.md
│   └── PROJECT_SUMMARY.md
├── submission/
│   ├── SUBMISSION_CHECKLIST.md
│   └── evidence/
├── docker-compose.yml
└── README.md
```

---

## Setup Instructions

### Prerequisites
- Node.js v18+
- npm
- MongoDB (local installation or MongoDB Atlas cluster)

### 1. Clone the repository
```bash
git clone https://github.com/Codejame/employee-management-system.git
cd employee-management-system
```

### 2. Backend setup
```bash
cd backend
npm install
cp .env.example .env
```
Edit `backend/.env` with your local values (never commit `.env`), then start the server:
```bash
npm run dev
```
By default, the backend runs on `http://localhost:5000` (configure `PORT` in `.env` if port `5000` is occupied).

### 3. Frontend setup
Open a second terminal:
```bash
cd frontend
npm install
cp .env.example .env
npm run dev
```
By default, the frontend runs on `http://localhost:5173`. Ensure `VITE_API_BASE_URL` matches the backend port and `CLIENT_URL` matches the frontend origin.

### 4. (Optional) Seed sample data
```bash
cd backend
node seed.js
```

---

## Environment Variables

Use `.env.example` in both `backend/` and `frontend/` as templates.

### Backend (`backend/.env`)

| Variable | Description | Example |
|---|---|---|
| `PORT` | Port the Express server listens on | `5000` |
| `MONGO_URI` | MongoDB connection string | `mongodb://localhost:27017/employee_management` |
| `JWT_SECRET` | Secret key used to sign JWT tokens | `<long-random-secret>` |
| `JWT_EXPIRES_IN` | JWT token expiry duration | `7d` |
| `CLIENT_URL` | Allowed frontend origin for CORS | `http://localhost:5173` |

### Frontend (`frontend/.env`)

| Variable | Description | Example |
|---|---|---|
| `VITE_API_BASE_URL` | Base URL for backend API requests | `http://localhost:5000/api` |

---

## Running with Docker

```bash
docker compose up --build
```
Ensure `backend/.env` exists before running Docker Compose. Stop with:
```bash
docker compose down
```

---

## API Overview

Base URL: `http://localhost:5000/api` (or your configured `PORT`).

### Auth Routes

| Method | Endpoint | Access | Description |
|---|---|---|---|
| `POST` | `/auth/register` | Public | Register a new user (`name`, `email`, `password`) |
| `POST` | `/auth/login` | Public | Login (`email`, `password`), returns JWT token |
| `GET` | `/auth/me` | Private | Get logged-in user profile |

### Employee Routes
All employee routes require `Authorization: Bearer <token>`.

| Method | Endpoint | Description |
|---|---|---|
| `GET` | `/employees` | List employees (`search`, `department`, `designation`, `sortBy`, `order`, `page`, `limit`) |
| `GET` | `/employees/meta/filters` | Distinct departments and designations |
| `GET` | `/employees/:id` | Get a single employee by ID |
| `POST` | `/employees` | Create a new employee |
| `PUT` | `/employees/:id` | Update an existing employee |
| `DELETE` | `/employees/:id` | Delete an employee |

### Health Route

| Method | Endpoint | Description |
|---|---|---|
| `GET` | `/health` | Returns `{ status: "OK", message: "Server is running" }` |

### Employee Fields

| Field | Type | Validation |
|---|---|---|
| `fullName` | String | Required, min 2 characters |
| `email` | String | Required, unique, valid email format |
| `mobileNumber` | String | Required, exactly 10 digits |
| `department` | String | Required |
| `designation` | String | Required |
| `joiningDate` | Date | Required, valid date |

---

## Git Workflow & Feature Branches

Original upstream history (`7c676c6` -> `711ca47`) is preserved intact. Improvements were organized into dedicated branches and merged cleanly into `main`:

| Branch | Commit | Summary |
|---|---|---|
| `feature/authentication-validation` | `dc88814` | Normalize auth inputs, harden `Bearer ` token check, safe `localStorage` parsing |
| `feature/employee-crud-validation` | `a58efe7` | Escape search/filter regex, validate dates, handle `CastError` as `400`, await DB before listen |
| `feature/employee-frontend-improvements` | `ce4183f` | Trim form inputs, inline error clearing, debounced search, pagination fallback on delete |
| `chore/dependency-lockfiles` | `b941550` | Add backend and frontend `package-lock.json` |
| `docs/project-documentation` | *(PR branch)* | Update `README.md`, add `docs/GIT_WORKFLOW.md`, `docs/PROJECT_SUMMARY.md`, and `submission/SUBMISSION_CHECKLIST.md` |

See [`docs/GIT_WORKFLOW.md`](docs/GIT_WORKFLOW.md) for the complete workflow.

---

## Testing & Build Verification

Verified against a live local MongoDB `v8.2.1` instance:
- **End-to-end API, validation & MongoDB persistence suite:** **22/22 checks passed** (health, auth register/login/me, unauthenticated `401`, duplicate checks, invalid mobile/date `400`, regex-escaped search, filter metadata, invalid ObjectId `404`, create/read/update/delete, direct MongoDB persistence assertions)
- **Backend syntax checks (`node --check`):** Passed for modified server, controller, and middleware files
- **Frontend production build (`npm run build`):** Passed cleanly with Vite (`dist/` output generated)

See [`docs/PROJECT_SUMMARY.md`](docs/PROJECT_SUMMARY.md) for full details.

---

## Deployment (Original Author Links)

- **Backend:** https://employee-management-system-qclg.onrender.com
- **Frontend:** https://employee-management-system-two-jade.vercel.app

> Note: The original Render free tier spins down after inactivity; the first request may take 30–60 seconds.

---

## Attribution

- **Original Author:** **Ishan Nandan Shinde** — GitHub [@ishanshinde738](https://github.com/ishanshinde738) · LinkedIn [ishan-shinde-ab420922a](https://www.linkedin.com/in/ishan-shinde-ab420922a)
- **Assignment Repository & Improvements:** [@Codejame](https://github.com/Codejame/employee-management-system)
