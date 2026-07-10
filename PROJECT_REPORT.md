# Placement Preparation Tracker

## Project Overview

Placement Preparation Tracker is a full-stack web application designed to help students and job-seekers manage their placement preparation journey. The project tracks user authentication, dashboard metrics, coding topics, daily tasks, certifications, and notes.

## Technology Stack

- Node.js
- Express
- MongoDB with Mongoose
- JSON Web Tokens (JWT)
- bcryptjs for password hashing
- dotenv for environment configuration
- cors for cross-origin support
- multer for file upload handling
- nodemon for development auto-reload
- Frontend: static HTML/CSS/JavaScript
- Chart.js for dashboard visualization
- date-fns for date handling

## Project Structure

```
Placement_preparation_tracker/
├─ package.json
├─ server.js
├─ .env
├─ README.md
├─ PROJECT_REPORT.md
├─ controllers/
│  ├─ authController.js
│  ├─ certificationController.js
│  ├─ dashboardController.js
│  ├─ notesController.js
│  ├─ taskController.js
│  └─ topicController.js
├─ middleware/
│  └─ auth.js
├─ models/
│  ├─ Certification.js
│  ├─ Notes.js
│  ├─ Task.js
│  ├─ Topic.js
│  └─ User.js
├─ public/
│  ├─ index.html
│  ├─ css/
│  │  └─ style.css
│  └─ js/
│     └─ app.js
├─ routes/
│  ├─ auth.js
│  ├─ certifications.js
│  ├─ dashboard.js
│  ├─ notes.js
│  ├─ tasks.js
│  └─ topics.js
└─ uploads/
```

## Entry Point: `server.js`

`server.js` is the main application entry point. It performs the following functions:

- Loads environment variables using `dotenv`
- Initializes `express`, `cors`, `mongoose`, and `multer`
- Configures middleware: JSON parsing, CORS, and file serving
- Connects to MongoDB via `process.env.MONGO_URI`
- Serves uploaded files from `uploads/`
- Mounts API routes for authentication, dashboard, tasks, topics, certifications, and notes
- Supplies a file upload endpoint at `/api/upload/avatar`
- Serves static frontend files from `public`
- Uses a catch-all route to serve `public/index.html`
- Starts the server on `process.env.PORT || 5001`

## Environment Configuration

The application requires the following environment variables in `.env`:

- `MONGO_URI` — MongoDB connection string
- `JWT_SECRET` — secret string for JWT signing
- `PORT` — optional server port
- `NODE_ENV` — environment mode

Example `.env`:

```env
MONGO_URI=mongodb://localhost:27017/placementDB
PORT=5001
JWT_SECRET=your_secret_key_here_change_this_in_production_12345
NODE_ENV=development
```

## Authentication and Security

### Routes

- `POST /api/auth/signup` — register a new user
- `POST /api/auth/login` — login and receive JWT token
- `GET /api/auth/profile` — fetch authenticated user profile
- `PUT /api/auth/profile` — update profile fields
- `PUT /api/auth/change-password` — change account password

### Controller Behavior

- `signup` validates inputs, checks duplicates, creates a new user, and returns a JWT token
- `login` validates credentials, verifies password, updates last login, and returns a JWT token
- `getProfile` retrieves the current user profile excluding their password
- `updateProfile` updates fields such as profile links, skills, and avatar URL
- `changePassword` verifies the current password and updates to a new password

### Authentication Middleware

`middleware/auth.js` does the following:

- Requires `JWT_SECRET`
- Reads `Authorization: Bearer <token>` header
- Verifies JWT token
- Loads the user from MongoDB
- Attaches the user object to `req.user`
- Protects all authenticated routes

## Database Models

### `models/User.js`

Fields:

- `username`, `email`, `password`
- profile fields: `firstName`, `lastName`, `bio`, `linkedinUrl`, `githubUrl`, `portfolioUrl`, `avatar`, `phone`, `location`, `skills`, `experience`, `targetRole`, `preferredCompanies`
- `createdAt`, `lastLogin`

Features:

- password hashing before save
- `comparePassword` method for login
- `fullName` virtual getter

### `models/Task.js`

Fields:

- `user`, `title`, `description`, `completed`, `priority`, `dueDate`, `date`

### `models/Topic.js`

Fields:

- `user`, `name`, `status`, `problemsSolved`, `difficulty`, `createdAt`

### `models/Certification.js`

Fields:

- `user`, `courseName`, `platform`, `completionStatus`, `certificateLink`, `completedAt`

### `models/Notes.js`

Fields:

- `user`, `title`, `content`, `createdAt`, `updatedAt`

## API Overview

### Dashboard

- `GET /api/dashboard`
- Returns aggregated metrics for the authenticated user:
  - total problems solved
  - completed topics and total topics
  - completed and total certifications
  - daily, weekly, monthly completed task counts
  - topic difficulty counts
  - recent completed tasks
  - completion percentages

### Tasks

- `GET /api/tasks`
- `POST /api/tasks`
- `PUT /api/tasks/:id`
- `DELETE /api/tasks/:id`

### Topics

- `GET /api/topics`
- `POST /api/topics`
- `PUT /api/topics/:id`
- `DELETE /api/topics/:id`

### Certifications

- `GET /api/certifications`
- `POST /api/certifications`
- `PUT /api/certifications/:id`
- `DELETE /api/certifications/:id`

### Notes

- `GET /api/notes`
- `POST /api/notes`
- `PUT /api/notes/:id`
- `DELETE /api/notes/:id`

### File Uploads

- `POST /api/upload/avatar`
- Uses `multer` to store uploaded avatar files in `uploads/`
- Returns the uploaded file URL

## Frontend Overview

### `public/index.html`

- Authentication screens for login and signup
- Main layout for dashboard, tasks, topics, certifications, notes, calendar, resources, achievements, profile
- Loading overlay, toast notifications, and modal dialog UI
- Theme toggle for light/dark mode

### `public/js/app.js`

Responsibilities:

- token management using `localStorage`
- authentication requests
- protected API calls with JWT token
- switching between application views
- loading and rendering dashboard metrics
- rendering task, topic, certification, and note UI content
- theme switching and toast notifications
- modal handling

Current frontend features:

- login/signup
- dashboard summary UI
- dynamic page switching
- basic data fetching from APIs
- chart rendering using `Chart.js`

## Detailed Description and Working of the Project

The Placement Preparation Tracker is designed to help students stay organized during the placement preparation phase. Placement preparation usually involves many activities at the same time, such as practicing coding questions, completing daily tasks, preparing for interviews, learning new concepts, tracking certifications, and keeping important notes. Students often struggle to manage all of these activities in one place. This project solves that problem by providing a centralized platform where they can log in, plan their work, track their progress, and review their achievements.

The system works in a simple and practical way. When a user signs up or logs in, the application creates a secure session using JWT authentication. After authentication, the user is redirected to a dashboard where they can see an overview of their overall preparation progress. The dashboard displays summary information such as the number of coding topics completed, total problems solved, daily task progress, certification completion, and other measurable indicators. This helps the user understand how much progress they have made and what remains to be done.

The project is divided into several functional modules. The task management section allows the user to add daily tasks, mark them as completed, update them, or delete them. The topic tracking section helps the user manage coding topics by assigning a difficulty level, updating status, and tracking the number of problems solved. The certification section lets users save information about courses, platforms, and certification progress. The notes section enables the user to maintain important study notes and update them whenever needed. Together, these features create a complete preparation workflow that is both organized and easy to use.

From a technical perspective, the project follows a full-stack architecture. The backend is built using Node.js and Express, which handles routing, API logic, authentication, and communication with the database. The data layer uses MongoDB with Mongoose, which provides an efficient and flexible schema-based structure for storing user data and progress records. The frontend is built with HTML, CSS, and JavaScript, and it communicates with the backend through REST APIs. The app also supports image upload for profile avatars and uses Chart.js to provide visual progress indicators on the dashboard.

The working flow of the application is as follows. First, the user registers with their basic information and password. The password is encrypted using bcrypt and stored safely in the database. Once logged in, the server generates a JWT token that is used for authenticated requests. When the user performs any action such as adding a task or updating a topic, the frontend sends a request to the backend API, which validates the user and stores or updates the data in MongoDB. The backend then responds with the updated information, and the frontend refreshes the view so the user can see the changes immediately. This modular architecture ensures that each part of the application performs a specific role clearly and efficiently.

In summary, the project combines planning, tracking, and progress visualization into a single web application. It helps users stay disciplined, monitor their placement preparation journey, and improve their productivity. The system is simple enough for everyday use but strong enough to support multiple useful features for student career development.

## How to Run the Project

### Install dependencies

```bash
npm install
```

### Configure environment

Create or update `.env` with:

```env
MONGO_URI=mongodb://localhost:27017/placementDB
PORT=5001
JWT_SECRET=your_secret_key_here_change_this_in_production_12345
NODE_ENV=development
```

### Start the app

```bash
npm run dev
```

### Access in browser

http://localhost:5001

### Notes

- Use `npm run dev`, not `npm start dev`
- If port `5001` is occupied, stop the process and restart the app

## Current Status

- Backend server starts successfully
- Local MongoDB connection active
- JWT-based auth is enabled
- APIs for tasks, topics, certifications, notes exist
- Frontend UI loads via `public/index.html`
- Dashboard analytics are computed server-side

## Improvement Suggestions

1. Add data validation middleware (e.g. `Joi` or `express-validator`)
2. Add structured error response format
3. Add tests for controllers and routes
4. Add real activity log endpoints for dashboard
5. Replace static frontend with React/Vue for better maintenance
6. Secure secrets and production deployment setup
7. Add HTTPS support for production

## Project Summary

Placement Preparation Tracker is a cohesive preparation management app with authentication, task tracking, topic progress, certification tracking, and note storage. It uses a Node/Express backend with MongoDB and a static JavaScript-powered frontend. The app is ready to run locally and can be further improved with better validation, testing, and frontend architecture.
