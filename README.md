# <img src="./frontend/public/Todo-icon.png" alt="Logo" width="32" align="absmiddle"/> TaskFlow — MERN Task Management System

A full-stack task management application with JWT authentication, role-based permissions, and an admin dashboard.

<p>
  <img src="https://img.shields.io/badge/React-19-149eca?logo=react" alt="React 19" />
  <img src="https://img.shields.io/badge/Node.js-24-339933?logo=nodedotjs&logoColor=white" alt="Node.js 24" />
  <img src="https://img.shields.io/badge/Express-5-000000?logo=express" alt="Express 5" />
  <img src="https://img.shields.io/badge/MongoDB-Atlas-47A248?logo=mongodb&logoColor=white" alt="MongoDB Atlas" />
  <img src="https://img.shields.io/badge/License-MIT-blue.svg" alt="MIT License" />
</p>

**Live Demo:** [TaskFlow](https://todo-api-frontend-fnzb.onrender.com)  
**Backend API:** [Todo API](https://todo-api-backend-poo2.onrender.com)  
**Source Code:** [GitHub Repository](https://github.com/vijaykumar2858/todo-api-mern)

---

## 1. Demo

**Live Application:** https://todo-api-frontend-fnzb.onrender.com

**Backend API:** https://todo-api-backend-poo2.onrender.com

### Login and Signup

| Login                                     | Signup                                      |
| ----------------------------------------- | ------------------------------------------- |
| ![Login Page](docs/screenshots/login.png) | ![Signup Page](docs/screenshots/signup.png) |

### Task Dashboard

![Task Dashboard](docs/screenshots/tasks-dashboard.png)

### Task List

![Task List](docs/screenshots/task-list.png)

### Admin Dashboard

![Admin Dashboard](docs/screenshots/admin-dashboard.png)

### Admin User Management

![Admin User Management](docs/screenshots/admin-user-management.png)

### Dark Theme

| Admin Dashboard                                                | Task List                                                |
| -------------------------------------------------------------- | -------------------------------------------------------- |
| ![Admin Dark Theme](docs/screenshots/admin-dashboard-dark.png) | ![Tasks Dark Theme](docs/screenshots/task-list-dark.png) |

---

## 2. Goal

TaskFlow provides an authenticated place to create and manage personal tasks. It also demonstrates role-based access control, where moderators and administrators can manage todos across users, while administrators can manage user accounts and roles.

---

## 3. Features

### Authentication

- User signup and login with JWT-based authentication and bcrypt password hashing.
- Authenticated user verification through the `/auth/me` endpoint.
- Frontend authentication state managed with React Context and a token stored in localStorage.

### Task Management

- Create, view, update, and delete tasks.
- Mark tasks as completed or pending.
- Search tasks by task name and limit the number of results.
- Combine search and limit query parameters.

### Authorization and Validation

- Three roles: `user`, `moderator`, and `admin`.
- Permission-based access to own todos or todos belonging to any user.
- Zod validation for API request bodies and frontend forms.
- MongoDB ObjectId validation and centralized API error handling.

### User Interface

- React single-page application with protected routes.
- Admin-only dashboard for listing, creating, editing, deleting users, and changing roles.
- Light and dark themes with the selected theme stored in localStorage.
- Loading, error, and empty states in the task and user interfaces.

---

## 4. Tech Stack

| Layer            | Technology                  | Purpose                                    |
| ---------------- | --------------------------- | ------------------------------------------ |
| Frontend         | React 19                    | User interface                             |
| Build tool       | Vite 8                      | Frontend development and production build  |
| Styling          | Tailwind CSS 4              | Utility-first styling                      |
| Routing          | React Router DOM 7          | Client-side routes and protected pages     |
| State            | React Context API and hooks | Authentication, theme, and component state |
| Backend          | Node.js 24, Express 5       | REST API server                            |
| Database         | MongoDB Atlas               | Persistent data storage                    |
| ODM              | Mongoose 9                  | MongoDB schemas and queries                |
| Authentication   | jsonwebtoken                | JWT creation and verification              |
| Password hashing | bcrypt 6                    | Password hashing and comparison            |
| Validation       | Zod 4                       | Request and form validation                |
| Middleware       | CORS                        | Cross-origin frontend access               |
| Code quality     | ESLint 10                   | Frontend linting                           |

---

## 5. Architecture

The React client sends HTTP requests to the Express API. The API authenticates the request, checks permissions, validates input, and delegates data operations to services and Mongoose models. MongoDB stores users and todos.

```mermaid
flowchart TD
    A[React Client] --> B[React Router / Pages / Components]
    B --> C[API Requests]
    C --> D[Express API]
    D --> E[JWT Authentication]
    E --> F[Permission and Validation Middleware]
    F --> G[Controllers]
    G --> H[Services]
    H --> I[Mongoose Models]
    I --> J[(MongoDB Atlas)]
    J --> I
    I --> H
    H --> G
    G --> D
    D --> C
    C --> A
```

---

## 6. Folder Structure

```text
 todo-api-mern/
 ├── backend/
 │   ├── authorization/    # Role-to-permission mapping
 │   ├── config/           # MongoDB connection
 │   ├── controllers/      # HTTP request handlers
 │   ├── errors/           # Custom application error
 │   ├── middleware/       # Authentication, permissions and validation
 │   ├── model/            # Mongoose User and Todo models
 │   ├── routes/            # Auth, Todo and User API routes
 │   ├── services/         # Database and business operations
 │   ├── utils/             # JWT and password utilities
 │   ├── validation/       # Backend Zod schemas
 │   ├── server.js          # Express entry point
 │   └── package.json
 │
 ├── frontend/
 │   ├── public/            # Static assets
 │   ├── src/
 │   │   ├── components/    # Shared, protected and admin components
 │   │   ├── pages/         # Login, signup, tasks and admin pages
 │   │   ├── utils/         # API base URL and request helper
 │   │   ├── validation/    # Frontend Zod schemas and validator
 │   │   ├── App.jsx        # Routes and application layout
 │   │   ├── AuthContext.jsx
 │   │   ├── ThemeContext.jsx
 │   │   ├── useTodos.js    # Todo data and actions
 │   │   └── main.jsx       # React entry point
 │   ├── vite.config.js
 │   └── package.json
 │
 ├── docs/
 │   └── screenshots/       # README screenshots
 ├── .gitignore
 └── README.md
```

---

## 7. API Documentation

**Production API base URL:** `https://todo-api-backend-poo2.onrender.com`  
**Local API base URL:** `http://localhost:3000`

Protected endpoints require this header:

```http
Authorization: Bearer <JWT_TOKEN>
```

### Authentication

| Method | Endpoint       | Auth required | Description                             |
| ------ | -------------- | ------------- | --------------------------------------- |
| POST   | `/auth/signup` | No            | Register a user account                 |
| POST   | `/auth/login`  | No            | Verify credentials and return a JWT     |
| GET    | `/auth/me`     | Yes           | Return the authenticated user's details |

### Todos

| Method | Endpoint     | Auth required | Description                                 |
| ------ | ------------ | ------------- | ------------------------------------------- |
| GET    | `/todos`     | Yes           | List todos allowed by the user's role       |
| GET    | `/todos/:id` | Yes           | Get one todo, subject to permission checks  |
| POST   | `/todos`     | Yes           | Create a todo for the authenticated user    |
| PATCH  | `/todos/:id` | Yes           | Update a todo's task or completion status   |
| DELETE | `/todos/:id` | Yes           | Delete a todo, subject to permission checks |

Supported query parameters for `GET /todos`:

| Parameter | Description                                           | Example               |
| --------- | ----------------------------------------------------- | --------------------- |
| `search`  | Case-insensitive task-name search                     | `/todos?search=react` |
| `limit`   | Maximum number of results; must be a positive integer | `/todos?limit=5`      |

Parameters can be combined:

```http
GET /todos?search=react&limit=5
```

### User Management

All `/users` endpoints require authentication and the `admin` role.

| Method | Endpoint          | Auth required | Description                     |
| ------ | ----------------- | ------------- | ------------------------------- |
| GET    | `/users`          | Yes — Admin   | List users                      |
| GET    | `/users/:id`      | Yes — Admin   | Get one user                    |
| POST   | `/users`          | Yes — Admin   | Create a user and assign a role |
| PATCH  | `/users/:id`      | Yes — Admin   | Update user profile fields      |
| PATCH  | `/users/:id/role` | Yes — Admin   | Change a user's role            |
| DELETE | `/users/:id`      | Yes — Admin   | Delete a user account           |

### API Health Check

| Method | Endpoint | Auth required | Description               |
| ------ | -------- | ------------- | ------------------------- |
| GET    | `/`      | No            | Return API running status |

---

## 8. Roles and Permissions

| Capability                     | User | Moderator | Admin |
| ------------------------------ | ---: | --------: | ----: |
| Create todos                   |  Yes |       Yes |   Yes |
| Read own todos                 |  Yes |       Yes |   Yes |
| Read all users' todos          |   No |       Yes |   Yes |
| Update own todos               |  Yes |       Yes |   Yes |
| Update all users' todos        |   No |       Yes |   Yes |
| Delete own todos               |  Yes |       Yes |   Yes |
| Delete all users' todos        |   No |       Yes |   Yes |
| Manage user accounts and roles |   No |        No |   Yes |

The backend enforces these permissions through middleware. The frontend also restricts the Admin page to users whose role is `admin`.

---

## 9. Database Schema

The application uses two Mongoose models. Mongoose creates the `users` and `todos` collections.

### Users — `users`

| Field      | Type     | Details                                                          |
| ---------- | -------- | ---------------------------------------------------------------- |
| `_id`      | ObjectId | MongoDB document identifier                                      |
| `name`     | String   | Required                                                         |
| `email`    | String   | Required and unique                                              |
| `password` | String   | Required; excluded from query results by default                 |
| `role`     | String   | Required; enum: `user`, `moderator`, `admin`; defaults to `user` |

### Todos — `todos`

| Field       | Type     | Details                               |
| ----------- | -------- | ------------------------------------- |
| `_id`       | ObjectId | MongoDB document identifier           |
| `task`      | String   | Required                              |
| `completed` | Boolean  | Defaults to `false`                   |
| `userId`    | ObjectId | Required reference to the owning user |

**Relationship:** One user can own multiple todos. Each todo stores its owner's ID in `userId`.

```mermaid
erDiagram
    USER ||--o{ TODO : owns
    USER {
        ObjectId _id
        String name
        String email
        String password
        String role
    }
    TODO {
        ObjectId _id
        String task
        Boolean completed
        ObjectId userId
    }
```

---

## 10. Environment Variables

Create separate environment files. Do not commit real `.env` or `.env.local` files.

### Backend — `backend/.env.local`

| Variable      | Description                         | Example                                                |
| ------------- | ----------------------------------- | ------------------------------------------------------ |
| `PORT`        | Express server port                 | `3000`                                                 |
| `MONGODB_URI` | MongoDB connection URI              | `mongodb+srv://<user>:<password>@<cluster>/<database>` |
| `JWT_SECRET`  | Secret used to sign and verify JWTs | `replace_with_a_long_random_secret`                    |
| `CLIENT_URL`  | Allowed frontend origin for CORS    | `http://localhost:5173`                                |

### Frontend — `frontend/.env.local`

| Variable       | Description          | Example                 |
| -------------- | -------------------- | ----------------------- |
| `VITE_API_URL` | Backend API base URL | `http://localhost:3000` |

Vite exposes variables prefixed with `VITE_` to browser code. Do not put secrets in frontend environment variables.

---

## 11. Getting Started

### Prerequisites

- Node.js `v24.13.1` (the version used for this project)
- npm
- A MongoDB database, such as MongoDB Atlas
- Git

### 1. Clone the repository

```bash
git clone https://github.com/vijaykumar2858/todo-api-mern.git
cd todo-api-mern
```

### 2. Install backend dependencies

```bash
cd backend
npm install
```

### 3. Configure the backend

Create `backend/.env.local` and add your own values:

```env
PORT=3000
MONGODB_URI=mongodb+srv://<user>:<password>@<cluster>/<database>
JWT_SECRET=replace_with_a_long_random_secret
CLIENT_URL=http://localhost:5173
```

### 4. Start the backend

Development mode:

```bash
npm run dev
```

Start mode:

```bash
npm start
```

The API is available at `http://localhost:3000` unless another `PORT` is configured.

### 5. Install frontend dependencies

Open a second terminal from the repository root:

```bash
cd frontend
npm install
```

### 6. Configure the frontend

Create `frontend/.env.local`:

```env
VITE_API_URL=http://localhost:3000
```

### 7. Start the frontend

```bash
npm run dev
```

Vite prints the local frontend URL in the terminal (normally `http://localhost:5173`).

---

## 12. Available Scripts

Run each command from its respective directory.

### Backend (`backend/`)

| Command       | Description                                                                   |
| ------------- | ----------------------------------------------------------------------------- |
| `npm run dev` | Start the API with Nodemon and load `.env.local`                              |
| `npm start`   | Start the API with Node.js and load `.env.local`                              |
| `npm test`    | Currently a placeholder; exits with an error because tests are not configured |

### Frontend (`frontend/`)

| Command           | Description                          |
| ----------------- | ------------------------------------ |
| `npm run dev`     | Start the Vite development server    |
| `npm run build`   | Build the frontend for production    |
| `npm run preview` | Preview the production build locally |
| `npm run lint`    | Run ESLint                           |

---

## 13. Testing

No automated unit or integration tests are currently configured. The backend `npm test` script is a placeholder. Frontend linting is available:

```bash
cd frontend
npm run lint
```

---

## 14. Deployment

The application is deployed on Render, with MongoDB Atlas as the database provider.

| Component   | Platform      | URL                                                                                |
| ----------- | ------------- | ---------------------------------------------------------------------------------- |
| Frontend    | Render        | [todo-api-frontend-fnzb.onrender.com](https://todo-api-frontend-fnzb.onrender.com) |
| Backend API | Render        | [todo-api-backend-poo2.onrender.com](https://todo-api-backend-poo2.onrender.com)   |
| Database    | MongoDB Atlas | Managed database; connection URI is private                                        |

The deployed frontend must use the backend URL as `VITE_API_URL`. The backend's `CLIENT_URL` must match the deployed frontend origin.

---

## 15. Challenges and Technical Learnings

- **Role-based authorization:** Mapped roles to explicit permissions and applied middleware to distinguish own-resource access from all-resource access.
- **Resource ownership:** Stored the creator's ObjectId on each todo and checked ownership before user-level read, update, and delete operations.
- **Authentication state:** Used a React Context provider to restore a stored JWT, verify the current user through `/auth/me`, and handle unauthorized responses.
- **Frontend URL state:** Used React Router search parameters to represent todo search and limit filters in the URL.

---

## 16. Future Improvements

- Add automated backend unit and API integration tests, plus frontend component tests.
- Add pagination and sorting for large todo and user lists.
- Define a cleanup strategy for todos when their owning user is deleted.
- Add rate limiting and additional protections for authentication endpoints.
- Consider HttpOnly cookie-based token storage and a refresh-token flow.

---

## 17. Author and License

**Vijay Kumar**  
GitHub: [@vijaykumar2858](https://github.com/vijaykumar2858)  
LinkedIn: [vijaykumar08](https://www.linkedin.com/in/vijaykumar08)  
Email: [vijaykashyap2858@gmail.com](mailto:vijaykashyap2858@gmail.com)

This project is licensed under the [MIT License](LICENSE).
