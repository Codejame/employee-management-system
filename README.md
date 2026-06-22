# Employee Management System (MERN Stack)

A full-stack Employee Management System built with MongoDB, Express, React, and Node.js. Includes JWT-based authentication, complete employee CRUD operations, search, filtering, sorting, pagination, and Redux Toolkit for state management.

## Features

### Authentication
- User registration and login
- JWT-based authentication with protected routes
- Persistent sessions via localStorage

### Employee Management
- Add, update, delete, and view employees
- Search employees by name
- Filter by department and designation
- Sort by any column (name, email, department, designation, joining date)
- Pagination (10 employees per page)

### Tech Stack
- **Frontend:** React, Redux Toolkit, React Router, Axios, Vite
- **Backend:** Node.js, Express.js, MongoDB (Mongoose)
- **Auth:** JWT, bcrypt
- **Containerization:** Docker, Docker Compose

---

## Project Structure
employee-management-system/

├── backend/

│   ├── config/          # Database connection

│   ├── controllers/     # Route handlers (auth, employee)

│   ├── middleware/      # JWT auth guard, error handling

│   ├── models/          # Mongoose schemas (User, Employee)

│   ├── routes/          # API route definitions

│   ├── utils/           # JWT token generation

│   ├── seed.js          # Dummy data seed script

│   └── server.js        # Express app entry point

├── frontend/

│   ├── src/

│   │   ├── components/  # Reusable UI components

│   │   ├── pages/       # Route-level pages

│   │   ├── store/       # Redux Toolkit store and slices

│   │   ├── services/    # Axios API client

│   │   └── App.jsx

├── docker-compose.yml

└── README.md

---

## Setup Instructions

### Prerequisites
- Node.js (v18 or higher)
- npm
- MongoDB (local install or a free [MongoDB Atlas](https://www.mongodb.com/cloud/atlas) cluster)

### 1. Clone the repository
```bash
git clone https://github.com/ishanshinde738/employee-management-system.git
cd employee-management-system
```

### 2. Backend setup
```bash
cd backend
npm install
cp .env.example .env
```
Edit `.env` and fill in your values (see [Environment Variables](#environment-variables) below).

```bash
npm run dev
```
Backend runs on `http://localhost:5000`.

### 3. Frontend setup
Open a new terminal:
```bash
cd frontend
npm install
cp .env.example .env
npm run dev
```
Frontend runs on `http://localhost:5173`.

### 4. (Optional) Seed dummy data
To populate the database with sample employees for testing search, filter, sort, and pagination:
```bash
cd backend
node seed.js
```

---

## Environment Variables

### Backend (`backend/.env`)

| Variable | Description | Example |
|---|---|---|
| `PORT` | Port the Express server runs on | `5000` |
| `MONGO_URI` | MongoDB connection string | `mongodb+srv://user:pass@cluster.mongodb.net/employee_management` |
| `JWT_SECRET` | Secret key used to sign JWT tokens | any long random string |
| `JWT_EXPIRES_IN` | JWT token expiry duration | `7d` |
| `CLIENT_URL` | Frontend origin, used for CORS | `http://localhost:5173` |

### Frontend (`frontend/.env`)

| Variable | Description | Example |
|---|---|---|
| `VITE_API_BASE_URL` | Base URL of the backend API | `http://localhost:5000/api` |

---

## Running with Docker

The project includes Docker support for both backend and frontend.

```bash
docker compose up --build
```

This builds and runs both services together:
- Backend on `http://localhost:5000`
- Frontend on `http://localhost:5173`

The backend container reads environment variables from `backend/.env`, so make sure that file exists and is filled in before running Docker.

To stop the containers:
```bash
docker compose down
```

---

## API Documentation

Base URL: `http://localhost:5000/api`

### Auth Routes

| Method | Endpoint | Access | Description |
|---|---|---|---|
| POST | `/auth/register` | Public | Register a new user. Body: `{ name, email, password }` |
| POST | `/auth/login` | Public | Login. Body: `{ email, password }`. Returns JWT token |
| GET | `/auth/me` | Private | Get current logged-in user's profile |

### Employee Routes
All employee routes require a valid JWT in the `Authorization: Bearer <token>` header.

| Method | Endpoint | Description |
|---|---|---|
| GET | `/employees` | Get employees. Supports query params: `search`, `department`, `designation`, `sortBy`, `order`, `page`, `limit` |
| GET | `/employees/meta/filters` | Get distinct department and designation values (for filter dropdowns) |
| GET | `/employees/:id` | Get a single employee by ID |
| POST | `/employees` | Create a new employee. Body: `{ fullName, email, mobileNumber, department, designation, joiningDate }` |
| PUT | `/employees/:id` | Update an existing employee |
| DELETE | `/employees/:id` | Delete an employee |

**Example: Get employees with search, sort, and pagination**

**Example response:**
```json
{
  "employees": [...],
  "pagination": {
    "totalCount": 25,
    "totalPages": 3,
    "currentPage": 1,
    "limit": 10,
    "hasNextPage": true,
    "hasPrevPage": false
  }
}
```

---

## Employee Fields

| Field | Type | Validation |
|---|---|---|
| Full Name | String | Required, min 2 characters |
| Email | String | Required, unique, valid email format |
| Mobile Number | String | Required, exactly 10 digits |
| Department | String | Required |
| Designation | String | Required |
| Joining Date | Date | Required |

---

## Deployment

- **Backend:** https://employee-management-system-qclg.onrender.com
- **Frontend:** https://employee-management-system-two-jade.vercel.app

> Note: The backend is hosted on Render's free tier, which spins down after inactivity. The first request after idle time may take 30-60 seconds to respond — this is expected behaviour, not a bug.

---

## Author

**Ishan Nandan Shinde**
- GitHub: [@ishanshinde738](https://github.com/ishanshinde738)
- LinkedIn: [ishan-shinde-ab420922a](https://www.linkedin.com/in/ishan-shinde-ab420922a)