# Project Camp Backend

A RESTful API service designed to support collaborative project management. The system enables teams to organize projects, manage tasks with subtasks, maintain project notes, and handle user authentication with role-based access control.

## Table of Contents

- [Features](#features)
- [Tech Stack](#tech-stack)
- [Prerequisites](#prerequisites)
- [Installation](#installation)
- [Environment Variables](#environment-variables)
- [Running the Application](#running-the-application)
- [API Endpoints](#api-endpoints)
  - [Authentication Routes](#authentication-routes)
  - [Project Routes](#project-routes)
  - [Task Routes](#task-routes)
  - [Note Routes](#note-routes)
  - [Health Check](#health-check)
- [Permission Matrix](#permission-matrix)
- [Data Models](#data-models)
- [Security Features](#security-features)
- [File Management](#file-management)
- [Contributing](#contributing)
- [License](#license)

## Features

### User Authentication & Authorization
- User Registration with email verification
- User Login with JWT tokens
- Password Management (change password, forgot/reset password)
- Email Verification via email tokens
- Token Management with access token refresh mechanism
- Role-Based Access Control (Admin, Project Admin, Member)

### Project Management
- Project Creation with name and description
- Project Listing with member count
- Project Details access
- Project Updates (Admin only)
- Project Deletion (Admin only)

### Team Member Management
- Member Addition via email invitation
- Member Listing
- Role Management (Admin only)
- Member Removal (Admin only)

### Task Management
- Task Creation with title, description, and assignee
- Task Listing within projects
- Task Details access
- Task Updates
- Task Deletion
- File Attachments support
- Task Assignment to team members
- Status Tracking (Todo, In Progress, Done)

### Subtask Management
- Subtask Creation
- Subtask Updates
- Subtask Deletion (Admin/Project Admin only)
- Member Completion marking

### Project Notes
- Note Creation (Admin only)
- Note Listing
- Note Details access
- Note Updates (Admin only)
- Note Deletion (Admin only)

### System Health
- Health Check endpoint for system status monitoring

## Tech Stack

- **Runtime Environment**: Node.js
- **Framework**: Express.js
- **Database**: MongoDB with Mongoose
- **Authentication**: JWT (JSON Web Tokens)
- **Validation**: express-validator
- **Password Security**: bcrypt
- **Email Service**: Nodemailer with Mailtrap
- **File Handling**: Multer
- **Environment Management**: dotenv
- **CORS Handling**: cors
- **Cookie Parsing**: cookie-parser

## Prerequisites

- Node.js (v14 or higher)
- MongoDB (v4.4 or higher)
- npm or yarn package manager

## Installation

1. Clone the repository:
   ```bash
   git clone <repository-url>
   ```

2. Navigate to the project directory:
   ```bash
   cd projectmanagement
   ```

3. Install dependencies:
   ```bash
   npm install
   ```

## Environment Variables

Create a `.env` file in the root directory with the following variables:

```env
MONGO_URI=mongodb+srv://Dev:6388Dev@cluster0.hz38sfq.mongodb.net/projmanage
PORT=8000
CORS_ORIGIN=http://localhost:5123
ACCESS_TOKEN_SECRET=test
ACCESS_TOKEN_EXPIRY=1d
REFRESH_TOKEN_SECRET=test
REFRESH_TOKEN_EXPIRY=10d
MAILTRAP_SMTP_HOST=sandbox.smtp.mailtrap.io
MAILTRAP_SMTP_PORT=2525
MAILTRAP_SMTP_USER=518e2987ccee81
MAILTRAP_SMTP_PASS=ef2e6f9b295a64
FORGOT_PASSWORD_REDIRECT_URL=http://localhost:3000/forgot-password
```

## Running the Application

### Development Mode
```bash
npm run dev
```

### Production Mode
```bash
npm start
```

The server will start on port 8000 or the port specified in the `.env` file.

## API Endpoints

### Authentication Routes (`/api/v1/auth/`)

- `POST /register` - User registration
- `POST /login` - User authentication
- `POST /logout` - User logout (secured)
- `GET /current-user` - Get current user info (secured)
- `POST /change-password` - Change user password (secured)
- `POST /refresh-token` - Refresh access token
- `GET /verify-email/:verificationToken` - Email verification
- `POST /forgot-password` - Request password reset
- `POST /reset-password/:resetToken` - Reset forgotten password
- `POST /resend-email-verification` - Resend verification email (secured)

### Project Routes (`/api/v1/projects/`)

- `GET /` - List user projects (secured)
- `POST /` - Create project (secured)
- `GET /:projectId` - Get project details (secured, role-based)
- `PUT /:projectId` - Update project (secured, Admin only)
- `DELETE /:projectId` - Delete project (secured, Admin only)
- `GET /:projectId/members` - List project members (secured)
- `POST /:projectId/members` - Add project member (secured, Admin only)
- `PUT /:projectId/members/:userId` - Update member role (secured, Admin only)
- `DELETE /:projectId/members/:userId` - Remove member (secured, Admin only)

### Task Routes (`/api/v1/tasks/`)

- `GET /:projectId` - List project tasks (secured, role-based)
- `POST /:projectId` - Create task (secured, Admin/Project Admin)
- `GET /:projectId/t/:taskId` - Get task details (secured, role-based)
- `PUT /:projectId/t/:taskId` - Update task (secured, Admin/Project Admin)
- `DELETE /:projectId/t/:taskId` - Delete task (secured, Admin/Project Admin)
- `POST /:projectId/t/:taskId/subtasks` - Create subtask (secured, Admin/Project Admin)
- `PUT /:projectId/st/:subTaskId` - Update subtask (secured, role-based)
- `DELETE /:projectId/st/:subTaskId` - Delete subtask (secured, Admin/Project Admin)

### Note Routes (`/api/v1/notes/`)

- `GET /:projectId` - List project notes (secured, role-based)
- `POST /:projectId` - Create note (secured, Admin only)
- `GET /:projectId/n/:noteId` - Get note details (secured, role-based)
- `PUT /:projectId/n/:noteId` - Update note (secured, Admin only)
- `DELETE /:projectId/n/:noteId` - Delete note (secured, Admin only)

### Health Check (`/api/v1/healthcheck/`)

- `GET /` - System health status

## Permission Matrix

| Feature                    | Admin | Project Admin | Member |
| -------------------------- | ----- | ------------- | ------ |
| Create Project             | ✓     | ✗             | ✗      |
| Update/Delete Project      | ✓     | ✗             | ✗      |
| Manage Project Members     | ✓     | ✗             | ✗      |
| Create/Update/Delete Tasks | ✓     | ✓             | ✗      |
| View Tasks                 | ✓     | ✓             | ✓      |
| Update Subtask Status      | ✓     | ✓             | ✓      |
| Create/Delete Subtasks     | ✓     | ✓             | ✗      |
| Create/Update/Delete Notes | ✓     | ✗             | ✗      |
| View Notes                 | ✓     | ✓             | ✓      |

## Data Models

### User Roles
- `admin` - Full system access
- `project_admin` - Project-level administrative access
- `member` - Basic project member access

### Task Status
- `todo` - Task not started
- `in_progress` - Task currently being worked on
- `done` - Task completed

## Security Features

- JWT-based authentication with refresh tokens
- Role-based authorization middleware
- Input validation on all endpoints
- Email verification for account security
- Secure password reset functionality
- File upload security with Multer middleware
- CORS configuration for cross-origin requests

## File Management

- Support for multiple file attachments on tasks
- Files stored in public/images directory
- File metadata tracking (URL, MIME type, size)
- Secure file upload handling

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## License

This project is licensed under the ISC License - see the [LICENSE](LICENSE) file for details.

## Author

Dev Hari Ojha
