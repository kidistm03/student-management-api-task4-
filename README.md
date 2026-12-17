# Student Management REST API

## Project Overview

Student Management REST API built with Node.js and Express.js.

The system allows administrators to manage student records and regular users to view student information.

It also provides secure user authentication using JSON Web Tokens (JWT) and password hashing with bcrypt.

## Main Features

- User registration and login
- Secure password hashing
- JWT authentication
- Role-based authorization (Admin and User)
- Create, read, update, and delete students
- Search and filter students
- Student statistics
- Input validation
- Centralized error handling
- Request logging
## Technologies Used

- **Node.js** – JavaScript runtime environment
- **Express.js** – Backend web framework
- **bcryptjs** – Password hashing
- **jsonwebtoken (JWT)** – User authentication
- **dotenv** – Environment variable management
- **express-validator** – Request validation
- **Nodemon** – Automatic server restart during development

## Requirements

Before running the project, install:

- Node.js
- npm
- Postman (for API testing)
- Visual Studio Code 
## Installation and Setup

### 1. Clone the Repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

### 2. Open the Project Folder

```bash
cd task3_student-management-api
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Configure Environment Variables

Create a `.env` file in the project root directory.

Add the following variables:

```env
PORT=5000

JWT_SECRET=your_strong_secret_key
JWT_EXPIRES_IN=1h

ADMIN_NAME=Project Admin
ADMIN_EMAIL=admin@example.com
ADMIN_PASSWORD=your_admin_password
```

Replace the example secret and admin password with your own secure values.

**Important:** Never upload your `.env` file to GitHub.

### 5. Start the Development Server

```bash
npm run dev
```

The server will run at:

```text
http://localhost:5000
```

### 6. Start the Production Server

```bash
npm start
```

## API Endpoints

Base URL:

```text
http://localhost:5000
```

### Authentication Endpoints

| Method | Endpoint | Description | Access |
|---|---|---|---|
| POST | `/api/auth/register` | Register a new user | Public |
| POST | `/api/auth/login` | Log in and receive a JWT | Public |
| GET | `/api/auth/me` | Get current user information | Authenticated |
| POST | `/api/auth/logout` | Log out by removing the client token | Authenticated |

### Student Management Endpoints

| Method | Endpoint | Description | Access |
|---|---|---|---|
| GET | `/api/students` | Get all students | Admin, User |
| GET | `/api/students/:id` | Get a student by ID | Admin, User |
| GET | `/api/students/search` | Search and filter students | Admin, User |
| GET | `/api/students/stats` | Get student statistics | Admin |
| POST | `/api/students` | Create a new student | Admin |
| PUT | `/api/students/:id` | Update a student | Admin |
| PATCH | `/api/students/:id` | Partially update a student | Admin |
| DELETE | `/api/students/:id` | Delete a student | Admin |

### Search and Filtering Examples

Search students by name:

```http
GET /api/students/search?name=Amina
```

Filter students by course:

```http
GET /api/students/search?course=Software%20Engineering
```

Filter students by status:

```http
GET /api/students/search?status=Active
```

Combine multiple filters:

```http
GET /api/students/search?course=Software%20Engineering&status=Active
```

## Authentication and Authorization

The API uses JSON Web Tokens (JWT) to protect private endpoints.

### How Authentication Works

1. A user registers an account.
2. The user logs in with their email and password.
3. The server verifies the credentials.
4. The server returns a JWT token.
5. The client includes the token when accessing protected endpoints.

### How to Send the Token

In Postman:

1. Open the Authorization tab.
2. Select Bearer Token.
3. Paste your JWT token.
4. Send the request.

The request includes this authorization header:

```http
Authorization: Bearer YOUR_JWT_TOKEN
```

### User Roles

**Admin**
- Create students.
- View students.
- Update students.
- Delete students.
- Search and filter students.
- View student statistics.

**Regular User**
- View students.
- Search and filter students.
- Cannot create, update, or delete students.
- Cannot access admin-only statistics.

### Authorization Status Codes

| Status Code | Meaning |
|---|---|
| 401 | Authentication required or token invalid |
| 403 | User does not have permission |

## Project Structure

```text
task3_student-management-api/
│
├── controllers/
│   ├── authController.js
│   ├── studentController.js
│   └── userController.js
│
├── data/
│   ├── students.js
│   └── users.js
│
├── middleware/
│   ├── authMiddleware.js
│   ├── errorHandler.js
│   ├── logger.js
│   ├── roleMiddleware.js
│   ├── validateAuth.js
│   └── validateStudent.js
│
├── routes/
│   ├── authRoutes.js
│   ├── studentRoutes.js
│   └── userRoutes.js
│
├── services/
│   ├── authService.js
│   └── studentService.js
│
├── utils/
│   ├── generateToken.js
│   └── hashPassword.js
│
├── .env
├── .gitignore
├── package.json
├── package-lock.json
├── README.md
└── server.js
```

### Folder Responsibilities

- **controllers:** Handle incoming requests and send responses.
- **data:** Store user and student information.
- **middleware:** Handle authentication, authorization, validation, logging, and errors.
- **routes:** Define API endpoints.
- **services:** Contain application logic.
- **utils:** Provide reusable helper functions.
- **server.js:** Configures and starts the Express server.

## Testing

The API was tested using Postman.

The following features were tested:

- User registration and login
- JWT authentication
- Admin and regular user permissions
- Student creation and retrieval
- Student updates using PUT and PATCH
- Student deletion
- Student search and filtering
- Student statistics
- Input validation
- Unauthorized and forbidden requests
- Error handling
