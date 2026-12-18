# Student Management API

A RESTful Student Management API built with **Node.js, Express.js, PostgreSQL, and Prisma ORM**. The application provides secure authentication, role-based authorization, student management, search, filtering, and statistics.

## Features

- User registration and login
- Password hashing using bcrypt
- JWT-based authentication
- Role-based authorization (Admin and Regular User)
- PostgreSQL database integration
- Prisma ORM for database operations
- Student CRUD operations
- Search and filtering by name, course, status, and GPA
- Student statistics and GPA calculations
- Input validation using express-validator
- Centralized error handling
- Request logging
- Database seeding for the admin account

## Technologies Used

| Technology | Purpose |
|---|---|
| Node.js | JavaScript runtime |
| Express.js | Backend web framework |
| PostgreSQL | Relational database |
| Prisma ORM | Database access and management |
| JWT | User authentication |
| bcryptjs | Password hashing |
| dotenv | Environment variable management |
| express-validator | Request validation |
| Nodemon | Development server |

## Requirements

Install the following before running the project:

- Node.js and npm
- PostgreSQL
- Visual Studio Code
- Postman (for API testing)

## Installation and Setup

### 1. Clone the Repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

### 2. Open the Project Folder

```bash
cd student-management-api-postgresql-prisma
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Create the PostgreSQL Database

Open pgAdmin or PostgreSQL and create a database named:

```text
student_management_db
```

### 5. Configure Environment Variables

Create a `.env` file in the project root directory.

Add the following configuration:

```env
DATABASE_URL="postgresql://postgres:YOUR_PASSWORD@localhost:5432/student_management_db?schema=public"

JWT_SECRET="your_strong_secret_key"
JWT_EXPIRES_IN="1d"

PORT=5000

ADMIN_NAME="System Administrator"
ADMIN_EMAIL="admin@example.com"
ADMIN_PASSWORD="your_admin_password"
```

Replace the example values with your own database password and secure credentials.

### 6. Generate Prisma Client

```bash
npx prisma generate
```

### 7. Run Database Migrations

```bash
npx prisma migrate dev --name init
```

This creates the database tables based on the Prisma schema.

### 8. Seed the Admin Account

```bash
npm run seed
```

This creates the administrator account using the environment variables. If the account already exists, its credentials and admin role are updated.

### 9. Start the Development Server

```bash
npm run dev
```

The API will run at:

```text
http://localhost:5000
```

### 10. Start the Production Server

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
| GET | `/api/auth/me` | Get the current user's profile | Authenticated |
| POST | `/api/auth/logout` | Log out and request token removal | Authenticated |

### Student Management Endpoints

| Method | Endpoint | Description | Access |
|---|---|---|---|
| GET | `/api/students` | Get all students | Admin, User |
| GET | `/api/students/:id` | Get a student by ID | Admin, User |
| GET | `/api/students/stats` | Get student statistics | Admin |
| POST | `/api/students` | Create a student | Admin |
| PUT | `/api/students/:id` | Update all student fields | Admin |
| PATCH | `/api/students/:id` | Partially update a student | Admin |
| DELETE | `/api/students/:id` | Delete a student | Admin |

## Search and Filtering

The student listing endpoint supports query parameters.

### Search by Name

```http
GET /api/students?name=Amina
```

### Filter by Course

```http
GET /api/students?course=Software%20Engineering
```

### Filter by Status

```http
GET /api/students?status=Active
```

### Filter by Minimum GPA

```http
GET /api/students?minGpa=3.5
```

### Combine Multiple Filters

```http
GET /api/students?course=Software%20Engineering&minGpa=3.5&status=Active
```

Multiple filters can be used together to find students matching all the specified conditions.

## Authentication and Authorization

The API uses JSON Web Tokens (JWT) to protect private endpoints.

### How Authentication Works

1. A user registers an account.
2. The user logs in using their email and password.
3. The server verifies the credentials.
4. The server generates and returns a JWT.
5. The client sends the token when accessing protected endpoints.

### How to Use the Token in Postman

1. Open the Authorization tab.
2. Select **Bearer Token**.
3. Paste the JWT received during login.
4. Send the request.

The authorization header is:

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

### HTTP Status Codes

| Status Code | Meaning |
|---|---|
| 200 | Request successful |
| 201 | Resource created |
| 400 | Invalid request or validation error |
| 401 | Authentication required or invalid credentials |
| 403 | Access forbidden |
| 404 | Resource not found |
| 409 | Duplicate record |
| 500 | Internal server error |

## Database and Prisma

The project uses PostgreSQL to store user and student records.

Prisma ORM handles database queries, record creation, updates, deletion, and statistics.

### Database Models

**User**
- id
- name
- email
- password
- role
- createdAt
- updatedAt

**Student**
- id
- name
- email
- age
- course
- gpa
- status
- createdAt
- updatedAt

### Useful Prisma Commands

Generate Prisma Client:

```bash
npx prisma generate
```

Create a migration:

```bash
npx prisma migrate dev --name migration_name
```

Open Prisma Studio:

```bash
npx prisma studio
```

## Project Structure

```text
student-management-api-postgresql-prisma/
│
├── config/
│   └── prisma.js
│
├── controllers/
│   ├── authController.js
│   └── studentController.js
│
├── middleware/
│   ├── authMiddleware.js
│   ├── errorHandler.js
│   ├── logger.js
│   ├── roleMiddleware.js
│   ├── validateAuth.js
│   └── validateStudent.js
│
├── prisma/
│   ├── migrations/
│   ├── schema.prisma
│   └── seed.js
│
├── routes/
│   ├── authRoutes.js
│   └── studentRoutes.js
│
├── services/
│   ├── authService.js
│   └── studentService.js
│
├── utils/
│   ├── generateToken.js
│   └── hashPassword.js
│
├── .env.example
├── .gitignore
├── package.json
├── package-lock.json
├── README.md
└── server.js
```

### Folder Responsibilities

- **config:** Database connection configuration.
- **controllers:** Handle incoming requests and responses.
- **middleware:** Authentication, authorization, validation, logging, and error handling.
- **prisma:** Database schema, migrations, and seed script.
- **routes:** Define API endpoints.
- **services:** Contain application and database logic.
- **utils:** Reusable helper functions.
- **server.js:** Configures and starts the Express server.

## Testing

The API was tested using Postman.

The following features were tested:

- User registration and login
- Duplicate email registration
- Invalid login credentials
- JWT authentication
- Access without an authentication token
- Admin and regular user permissions
- Student creation and retrieval
- Student updates using PUT and PATCH
- Student deletion
- Search and filtering
- Combined query filters
- Student statistics
- Input validation
- Authentication and authorization errors

## Security Notes

- Passwords are hashed before being stored.
- JWT protects private endpoints.
- Role-based middleware restricts administrative operations.
- Environment variables protect sensitive configuration.
- The `.env` file must never be committed to GitHub.

**Note:** The logout endpoint instructs the client to remove its JWT. The current implementation does not maintain a server-side token blacklist, so an existing token remains valid until it expires.
