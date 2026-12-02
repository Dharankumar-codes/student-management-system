# CampusDesk — MERN Student Management System

A full-stack **Student Management System** built with **MongoDB, Express.js, React.js (Vite), Node.js, and Tailwind CSS v4**. Designed for academic coordinators and institutions to manage student enrollments, maintain verified records, and monitor real-time enrollment analytics.

- **GitHub Repository:** `https://github.com/<your-username>/student-management-system`
- **Live Frontend (Vercel):** `https://your-frontend-app.vercel.app`
- **Live Backend API (Vercel):** `https://your-backend-app.vercel.app/api/health`

---

## Problem Statement

Academic coordinators often manage student rosters across disconnected spreadsheets, leading to duplicate records, manual ID tracking errors, poor searchability, and zero visibility into enrollment trends. **CampusDesk** solves this with a centralized, multi-tenant MERN web application featuring automated student ID generation, server-side search/filter/pagination, role-scoped data isolation, and database-driven analytics.

---

## Key Features

### Authentication & Security
- User registration and login with **bcryptjs** password hashing (12 salt rounds)
- **JWT** authentication delivered via `httpOnly` cookies (with `Bearer` header support for API clients)
- Authentication rate limiting (`express-rate-limit`) on `/api/auth/register` and `/api/auth/login`
- Protected frontend routes (`ProtectedRoute`) and Express auth middleware (`protect`)
- Record-level ownership enforcement (`createdBy` scoping) so users can only view, edit, or delete their own student records
- Duplicate email prevention for both user accounts and per-user student records

### Student Enrollment Management
- Complete **CRUD** operations backed by MongoDB Atlas & Mongoose
- Atomic auto-generated student IDs (`STU-YYYY-XXXX`) via MongoDB `$inc` counter
- Server-side **search** (by name, email, or student ID), **filtering** (course & status), **sorting**, and **pagination**
- Client-side & server-side input validation with inline field error messages
- Confirmation dialog before permanent deletion and accessible toast notifications

### Analytics Dashboard & UI/UX
- Live **MongoDB Aggregation** analytics (`$facet`, `$group`) rendered with **Recharts**:
  - Total students, active students, inactive students, and courses represented
  - Course-wise student distribution bar chart
  - Active vs. inactive status donut chart
  - 6-month enrollment trend area chart
  - Recent 5 enrollments list and quick action links
- Collapsible desktop sidebar, responsive mobile drawer, light/dark mode toggle, loading indicators, empty states, and 404 page

---

## Technology Stack

| Layer | Technologies |
| --- | --- |
| **Frontend** | React 19, Vite, Tailwind CSS v4, React Router v7, Context API, React Icons, Recharts, Fetch API (`async/await`) |
| **Backend** | Node.js, Express.js (ES Modules), Mongoose, JWT (`jsonwebtoken`), `bcryptjs`, `cookie-parser`, `cors`, `dotenv`, `express-rate-limit` |
| **Database** | MongoDB Atlas |
| **Testing & Deployment** | Postman, Git/GitHub, Vercel (SPA + Serverless Express) |

---

## Project Architecture & Folder Structure

```text
Student-Management-System/
├── .gitignore
├── README.md
├── postman/
│   └── Student_Management_System.postman_collection.json
├── backend/
│   ├── api/
│   │   └── index.js                # Vercel serverless handler
│   ├── config/
│   │   ├── db.js                   # Cached MongoDB connection for serverless reuse
│   │   └── env.js                  # Environment variable loader
│   ├── controllers/                # HTTP request/response orchestration
│   ├── middleware/                 # Auth, rate limiting, and centralized error handling
│   ├── models/                     # Mongoose schemas (User, Student)
│   ├── routes/                     # Express route definitions
│   ├── services/                   # Business logic & MongoDB aggregations
│   ├── utils/                      # ApiError, asyncHandler, token/ID generators, validators
│   ├── app.js                      # Express app setup (CORS, JSON, routes)
│   ├── server.js                   # Local HTTP server entry point
│   ├── vercel.json                 # Vercel rewrite config for serverless routing
│   └── .env.example
└── frontend/
    ├── src/
    │   ├── assets/
    │   ├── components/             # Common UI, layout, student forms/tables, charts
    │   ├── context/                # AuthContext, ThemeContext, ToastContext
    │   ├── hooks/                  # useAuth, useTheme, useToast, useDebounce
    │   ├── layouts/                # AuthLayout, DashboardLayout
    │   ├── pages/                  # Login, Register, Dashboard, Students, Add/Edit/Details, Profile, 404
    │   ├── routes/                 # ProtectedRoute, PublicRoute
    │   ├── services/               # Fetch API client and endpoint services
    │   └── utils/                  # Constants, formatters, form validators
    ├── index.html
    ├── vite.config.js
    ├── vercel.json                 # SPA rewrite for React Router refresh support
    └── .env.example
```

---

## Local Installation & Setup

### Prerequisites
- **Node.js** v20+ and **npm**
- A **MongoDB Atlas** cluster (or local MongoDB instance)

### 1. Clone and Install Dependencies
```bash
git clone https://github.com/<your-username>/student-management-system.git
cd student-management-system

cd backend && npm install
cd ../frontend && npm install
```

### 2. Configure Environment Variables

Create `backend/.env` from `backend/.env.example`:
```env
PORT=5000
NODE_ENV=development
MONGODB_URI=mongodb+srv://<username>:<password>@<cluster-url>/student_management?retryWrites=true&w=majority
JWT_SECRET=replace_with_a_strong_32_plus_char_random_secret
JWT_EXPIRES_IN=7d
CLIENT_URL=http://localhost:5173
COOKIE_SAMESITE=lax
```

Create `frontend/.env` from `frontend/.env.example`:
```env
VITE_API_URL=http://localhost:5000/api
```

### 3. Run Locally
Start the backend in development mode (`nodemon`):
```bash
cd backend
npm run dev
```

In a second terminal, start the frontend (`vite`):
```bash
cd frontend
npm run dev
```

Open `http://localhost:5173` in your browser.

---

## API Endpoint Documentation

### Health
| Method | Endpoint | Access | Description |
| --- | --- | --- | --- |
| `GET` | `/api/health` | Public | Verify API server status |

### Authentication (`/api/auth`)
| Method | Endpoint | Access | Description |
| --- | --- | --- | --- |
| `POST` | `/api/auth/register` | Public (Rate-limited) | Register a new account and set auth cookie |
| `POST` | `/api/auth/login` | Public (Rate-limited) | Authenticate user and issue JWT |
| `POST` | `/api/auth/logout` | Public | Clear authentication cookie |
| `GET` | `/api/auth/profile` | Protected | Fetch authenticated user's profile |
| `PUT` | `/api/auth/profile` | Protected | Update authenticated user's name and department |

### Students (`/api/students`)
| Method | Endpoint | Access | Description |
| --- | --- | --- | --- |
| `GET` | `/api/students` | Protected | List user's students (`search`, `course`, `status`, `sortBy`, `sortOrder`, `page`, `limit`) |
| `POST` | `/api/students` | Protected | Enroll a new student with auto-generated `studentId` |
| `GET` | `/api/students/:id` | Protected | Get single student details (owner-scoped) |
| `PUT` | `/api/students/:id` | Protected | Update student record (owner-scoped) |
| `DELETE` | `/api/students/:id` | Protected | Delete student record (owner-scoped) |

### Dashboard (`/api/dashboard`)
| Method | Endpoint | Access | Description |
| --- | --- | --- | --- |
| `GET` | `/api/dashboard/stats` | Protected | Aggregate counts, course breakdown, monthly trend, and recent enrollments |

Import `postman/Student_Management_System.postman_collection.json` into Postman to test every endpoint.

---

## Deployment Guide (MongoDB Atlas + Vercel)

### 1. MongoDB Atlas Setup
1. Create a free M0 cluster in [MongoDB Atlas](https://www.mongodb.com/atlas).
2. Create a database user with read/write permissions.
3. Under **Network Access**, allow Vercel serverless IPs (`0.0.0.0/0` for dynamic serverless functions, secured by strong DB credentials + TLS).
4. Copy the driver connection string (`mongodb+srv://...`) and specify the database name (e.g., `/student_management`).

### 2. Deploy Backend to Vercel
1. Push this repository to GitHub.
2. In Vercel, click **Add New Project**, import your repo, and set **Root Directory** to `backend`.
3. Add Environment Variables:
   - `NODE_ENV` = `production`
   - `MONGODB_URI` = your Atlas connection string
   - `JWT_SECRET` = strong random secret (e.g., 64 hex chars)
   - `JWT_EXPIRES_IN` = `7d`
   - `CLIENT_URL` = `https://your-frontend-project.vercel.app`
   - `COOKIE_SAMESITE` = `none`
4. Deploy and verify `https://your-backend-project.vercel.app/api/health`.

### 3. Deploy Frontend to Vercel
1. Create a second Vercel project importing the same repo, setting **Root Directory** to `frontend`.
2. Add Environment Variable:
   - `VITE_API_URL` = `https://your-backend-project.vercel.app/api`
3. Deploy. Update `CLIENT_URL` on the backend Vercel project if your final frontend domain changed, then redeploy the backend.

---

## Screenshots

> Add actual screenshots of your verified Login, Dashboard, Student Directory, and Student Details screens in `docs/screenshots/` after deployment.
