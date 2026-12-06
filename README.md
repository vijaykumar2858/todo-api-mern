# <img src="./frontend/public/Todo-icon.png" alt="Logo" width="32" align="absmiddle" /> Todo Management System

A full-stack Todo Management Application built with the MERN stack, featuring JWT authentication, role-based authorization, and an admin dashboard.

![React](https://img.shields.io/badge/React-19-blue)
![Node.js](https://img.shields.io/badge/Node.js-Backend-green)
![Express](https://img.shields.io/badge/Express-5-black)
![MongoDB](https://img.shields.io/badge/MongoDB-Database-green)
![License](https://img.shields.io/badge/License-TODO-lightgrey)

## 1. Demo

**Live Application:** [[TODO: Add frontend deployment URL]](https://todo-api-frontend-fnzb.onrender.com)

**Backend API:** [TODO: Add backend deployment URL](https://todo-api-backend-poo2.onrender.com)

### Screenshots

<!-- Replace these placeholders with actual screenshots -->

![Login Page](screenshots/login.png)
*Login page*

![Todo Dashboard](screenshots/todos.png)
*Todo management dashboard*

![Admin Dashboard](screenshots/admin.png)
*Admin dashboard*

---

## 2. Problem It Solves

Managing daily tasks requires a simple way to create, organize, and track progress.

This application provides personal task management with authentication and an administrative interface for managing users and their permissions.

---

## 3. Features

### Authentication
- User registration and login with JWT-based authentication.
- Authenticated user verification through `/auth/me`.
- Password hashing using bcrypt.
- Automatic logout when an API request returns HTTP 401.

### Core Functionality
- Create, read, update, and delete todos.
- Mark tasks as completed or pending.
- Search todos by task name.
- Limit the number of returned todos.
- Support search and limit parameters together.

### Security and Authorization
- Role-based access control using User, Moderator, and Admin roles.
- Permission-based API authorization.
- Todo ownership verification for regular users.
- Zod request validation.
- MongoDB ObjectId validation.
- Centralized error handling.

### User Interface
- Responsive React interface.
- Light and dark themes.
- Persistent theme preference using localStorage.
- Form validation and error handling.
- Protected frontend routes.
- Admin dashboard for user management.

---

## 4. Tech Stack

| Layer | Technology | Purpose |
|---|---|---|
| Frontend | React 19 | User interface |
| Frontend tooling | Vite 8 | Development server and build |
| Styling | Tailwind CSS 4 | UI styling |
| Routing | React Router 7 | Client-side navigation |
| State Management | React Context API | Authentication and theme state |
| Backend | Node.js | JavaScript runtime |
| Backend Framework | Express 5 | REST API |
| Database | MongoDB | Data storage |
| ODM | Mongoose 9 | Database models and queries |
| Authentication | JSON Web Token | Authentication |
| Password Security | bcrypt 6 | Password hashing |
| Validation | Zod 4 | Request and form validation |
| Code Quality | ESLint 10 | JavaScript linting |

---

## 5. Architecture

The application follows a client-server architecture.

### Request Flow

1. React sends an HTTP request to the Express API.
2. Express processes the request through authentication and validation middleware.
3. Permission middleware checks the user's role and permissions.
4. Controllers handle HTTP requests and responses.
5. Services perform database operations through Mongoose.
6. MongoDB stores and retrieves application data.
7. Express returns the response to React.

### Architecture Diagram

```mermaid
flowchart TD
    A[React Frontend] --> B[React Router]
    B --> C[Pages and Components]
    C --> D[API Requests]

    D --> E[Express Server]

    E --> F[Authentication Middleware]
    F --> G[Validation Middleware]
    G --> H[Permission Middleware]

    H --> I[Controllers]
    I --> J[Services]
    J --> K[Mongoose Models]
    K --> L[(MongoDB)]

    L --> K
    K --> J
    J --> I
    I --> E
    E --> D
    D --> A
```

---

## 6. Folder Structure

```text
Todo-Management-System/
│
├── backend/
│   ├── authorization/
│   │   └── permission.js       # Role permissions
│   │
│   ├── config/
│   │   └── database.js         # MongoDB connection
│   │
│   ├── controllers/
│   │   ├── todo.js             # Todo request handlers
│   │   └── user.js             # User and auth handlers
│   │
│   ├── errors/
│   │   └── AppError.js         # Custom application errors
│   │
│   ├── middleware/
│   │   ├── authenticate.js    # JWT authentication
│   │   ├── checkPermission.js # Permission verification
│   │   ├── checkUser.js       # User existence checks
│   │   ├── generateToken.js   # JWT generation
│   │   ├── password.js        # Password operations
│   │   ├── validate.js        # Zod validation
│   │   └── validation.js      # ObjectId validation
│   │
│   ├── model/
│   │   ├── todo.js             # Todo model
│   │   └── user.js             # User model
│   │
│   ├── routes/
│   │   ├── auth.js             # Authentication routes
│   │   ├── todo.js             # Todo routes
│   │   └── user.js             # User management routes
│   │
│   ├── services/
│   │   ├── todo.js             # Todo business logic
│   │   └── user.js             # User business logic
│   │
│   ├── utils/
│   │   ├── jwt.js              # JWT utilities
│   │   └── password.js         # bcrypt utilities
│   │
│   ├── validation/
│   │   └── auth.js             # Backend Zod schemas
│   │
│   ├── server.js               # Backend entry point
│   └── package.json
│
├── frontend/
│   ├── public/                  # Static assets
│   │
│   ├── src/
│   │   ├── components/
│   │   │   ├── admin/
│   │   │   │   ├── CreateUserForm.jsx
│   │   │   │   ├── EditUserForm.jsx
│   │   │   │   └── UsersTable.jsx
│   │   │   │
│   │   │   ├── ProtectedRoute.jsx
│   │   │   ├── TaskList.jsx
│   │   │   └── TodoForm.jsx
│   │   │
│   │   ├── pages/
│   │   │   ├── AdminDashboard.jsx
│   │   │   ├── login.jsx
│   │   │   ├── Signup.jsx
│   │   │   └── TodoPage.jsx
│   │   │
│   │   ├── utils/
│   │   │   ├── api.js
│   │   │   └── apiRequest.js
│   │   │
│   │   ├── validation/
│   │   │   ├── auth.js
│   │   │   └── validate.js
│   │   │
│   │   ├── App.jsx
│   │   ├── AuthContext.jsx
│   │   ├── ThemeContext.jsx
│   │   ├── useTodos.js
│   │   ├── App.css
│   │   ├── index.css
│   │   └── main.jsx
│   │
│   ├── index.html
│   ├── vite.config.js
│   ├── eslint.config.js
│   └── package.json
│
├── .gitignore
└── README.md
```

---

## 7. API Documentation

Base URL:

```text
http://localhost:3000
```

All protected endpoints require a JWT access token.

Authorization header:

```http
Authorization: Bearer <your_token>
```

### Authentication Endpoints

| Method | Endpoint | Auth Required | Description |
|---|---|---|---|
| POST | `/auth/signup` | No | Register a new user |
| POST | `/auth/login` | No | Authenticate user and receive JWT |
| GET | `/auth/me` | Yes | Get authenticated user details |

### Todo Endpoints

| Method | Endpoint | Auth Required | Description |
|---|---|---|---|
| GET | `/todos` | Yes | Get todos accessible to the user |
| GET | `/todos/:id` | Yes | Get a specific todo |
| POST | `/todos` | Yes | Create a todo |
| PATCH | `/todos/:id` | Yes | Update todo details or completion status |
| DELETE | `/todos/:id` | Yes | Delete a todo |

#### Todo Query Parameters

| Parameter | Description | Example |
|---|---|---|
| search | Search todos by task name | `?search=study` |
| limit | Limit returned results | `?limit=5` |

Both parameters can be used together:

```http
GET /todos?search=study&limit=5
```

### User Management Endpoints

These endpoints require the Admin role.

| Method | Endpoint | Auth Required | Description |
|---|---|---|---|
| GET | `/users` | Yes (Admin) | Get all users |
| GET | `/users/:id` | Yes (Admin) | Get a specific user |
| POST | `/users` | Yes (Admin) | Create a user |
| PATCH | `/users/:id` | Yes (Admin) | Update user details |
| PATCH | `/users/:id/role` | Yes (Admin) | Update user role |
| DELETE | `/users/:id` | Yes (Admin) | Delete a user |

### Health Check

| Method | Endpoint | Auth Required | Description |
|---|---|---|---|
| GET | `/` | No | Check whether the API is running |

---

## 8. Role-Based Authorization

The application implements three user roles.

| Permission | User | Moderator | Admin |
|---|---|---|---|
| Create Todo | Yes | Yes | Yes |
| Read Own Todos | Yes | Yes | Yes |
| Read All Todos | No | Yes | Yes |
| Update Own Todos | Yes | Yes | Yes |
| Update All Todos | No | Yes | Yes |
| Delete Own Todos | Yes | Yes | Yes |
| Delete All Todos | No | Yes | Yes |
| Create Users | No | No | Yes |
| Read Users | No | No | Yes |
| Update Users | No | No | Yes |
| Delete Users | No | No | Yes |
| Update User Roles | No | No | Yes |

Regular users can manage only their own todos.

Moderators and administrators can manage todos belonging to all users.

Only administrators can manage user accounts.

---

## 9. Database Schema

The application uses MongoDB with Mongoose models.

### Users Collection

Model: `users`

| Field | Type | Properties |
|---|---|---|
| _id | ObjectId | Automatically generated |
| name | String | Required |
| email | String | Required, unique |
| password | String | Required, excluded from normal query results |
| role | String | Required, default: user |

Allowed roles:

```text
user
moderator
admin
```

### Todos Collection

Model: `todos`

| Field | Type | Properties |
|---|---|---|
| _id | ObjectId | Automatically generated |
| task | String | Required |
| completed | Boolean | Default: false |
| userId | ObjectId | Required, references User |

### Relationship

Each Todo belongs to a User through the `userId` field.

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

Create separate environment files for the backend and frontend.

### Backend

File: `backend/.env.local`

| Variable | Description | Example |
|---|---|---|
| PORT | Backend server port | `3000` |
| MONGODB_URI | MongoDB connection string | `mongodb://127.0.0.1:27017/TodoDB` |
| JWT_SECRET | Secret used for JWT signing and verification | `replace_with_a_long_random_secret` |
| CLIENT_URL | Allowed frontend origin for CORS | `http://localhost:5173` |

### Frontend

File: `frontend/.env.local`

| Variable | Description | Example |
|---|---|---|
| VITE_API_URL | Backend API base URL | `http://localhost:3000` |

**Important:**
- Never commit `.env.local` files.
- Never expose your JWT secret.
- Use separate environment variables for development and deployment.
- Only expose non-secret configuration through Vite's `VITE_` variables.

---

## 11. Getting Started

### Prerequisites

Install the following:

- Node.js (22.12 or later recommended)
- npm
- MongoDB (local installation or MongoDB Atlas)
- Git

### 1. Clone the Repository

```bash
git clone [TODO: Add repository URL]
```

```bash
cd Todo-Management-System
```

### 2. Install Backend Dependencies

```bash
cd backend
npm install
```

### 3. Configure Backend Environment

Create:

```text
backend/.env.local
```

Add the following configuration:

```env
PORT=3000
MONGODB_URI=mongodb://127.0.0.1:27017/TodoDB
JWT_SECRET=replace_with_a_long_random_secret
CLIENT_URL=http://localhost:5173
```

Replace the example values with your actual configuration.

### 4. Start the Backend

Development mode:

```bash
npm run dev
```

Production start command:

```bash
npm start
```

The backend runs on:

```text
http://localhost:3000
```

### 5. Install Frontend Dependencies

Open another terminal:

```bash
cd frontend
npm install
```

### 6. Configure Frontend Environment

Create:

```text
frontend/.env.local
```

Add:

```env
VITE_API_URL=http://localhost:3000
```

### 7. Start the Frontend

```bash
npm run dev
```

The frontend runs on:

```text
http://localhost:5173
```

Open the frontend URL in your browser.

---

## 12. Available Scripts

### Backend Scripts

Run commands inside the `backend` directory.

| Command | Description |
|---|---|
| `npm run dev` | Start backend with Nodemon |
| `npm start` | Start backend using Node.js |
| `npm test` | Test script placeholder; no tests configured |

### Frontend Scripts

Run commands inside the `frontend` directory.

| Command | Description |
|---|---|
| `npm run dev` | Start Vite development server |
| `npm run build` | Build frontend for production |
| `npm run preview` | Preview production build |
| `npm run lint` | Run ESLint |

---

## 13. Testing

No automated tests are currently included.

The backend test script is a placeholder and exits with an error.

The frontend provides ESLint for static code analysis:

```bash
cd frontend
npm run lint
```

---

## 14. Deployment

Deployment configuration and deployment URLs are not included in the inspected source files.

**Frontend Deployment:** [TODO: Add deployment platform and URL]

**Backend Deployment:** [TODO: Add deployment platform and URL]

**Database Hosting:** [TODO: Add database hosting information]

---

## 15. Challenges and Technical Learnings

- **Authentication:** Implemented JWT authentication with token verification and bcrypt password hashing.
- **Role-Based Authorization:** Designed permission-based middleware to distinguish between own-resource and all-resource access.
- **Backend Architecture:** Separated routes, controllers, services, models, and middleware to organize application responsibilities.
- **Frontend State Management:** Used React Context API for authentication and theme management, along with a custom hook for Todo data fetching.

---

## 16. Future Improvements

- Add automated unit and integration tests for backend APIs and frontend components.
- Implement API rate limiting and additional security protections.
- Add pagination and sorting for Todo and user listings.
- Implement cascading deletion or another cleanup strategy for todos when a user is deleted.
- Improve authentication with refresh-token handling and stronger session management.

---

## 17. Author

**Name:** [TODO: Your Name]

**GitHub:** [TODO: GitHub Profile]

**LinkedIn:** [TODO: LinkedIn Profile]

**Email:** [TODO: Contact Email]

### License

[TODO: Specify the project license]

---
