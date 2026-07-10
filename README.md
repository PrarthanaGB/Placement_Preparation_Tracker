# Placement Preparation Tracker

Placement Preparation Tracker is a full-stack web application designed to help students and job seekers plan, organize, and monitor their placement preparation journey. It brings together authentication, task management, topic tracking, certification tracking, and notes management into a single centralized dashboard.

## Project Description

The goal of this project is to solve the challenge of scattered preparation work. Students often track tasks, coding topics, certifications, and notes across multiple apps or paper notes. This project provides a single platform where users can:

- Sign up and log in securely
- Track daily preparation tasks
- Manage coding topics and progress
- Record certifications and course progress
- Store important preparation notes
- View preparation progress via a dashboard

The application is built with a Node.js and Express backend, MongoDB for data persistence, and a responsive frontend using HTML, CSS, and vanilla JavaScript.

## Detailed Methodology

### 1. Requirement Analysis

- Identified the key user needs: authentication, task tracking, topic progress, certification tracking, and note storage.
- Defined the required features and the data models needed to support them.
- Determined the APIs needed for the frontend to interact with the backend.

### 2. Architecture and Design

- Chose a full-stack architecture with a RESTful backend and static frontend.
- Designed MongoDB schemas for users, tasks, topics, certifications, and notes.
- Decoupled the application into modules:
  - `controllers` for request handling
  - `routes` for API endpoints
  - `models` for database schema definitions
  - `middleware` for authentication

### 3. Backend Implementation

- Used `Express` to build the REST API.
- Used `Mongoose` to define MongoDB schemas and handle database queries.
- Implemented authentication using `jsonwebtoken` (JWT) and `bcryptjs` for password hashing.
- Secured protected routes with middleware that validates JWT tokens and loads the current user.
- Added file upload support with `multer` for profile avatars.

### 4. Frontend Implementation

- Built the frontend interface using static `HTML`, `CSS`, and `JavaScript`.
- Implemented login and signup forms, as well as the main application layout.
- Used `fetch` API to call protected backend endpoints and pass the JWT token.
- Added UI helpers for loading state, toast notifications, modal dialogs, and theme toggling.
- Used `Chart.js` for visual progress indicators on the dashboard.

### 5. Data Flow and User Experience

- User signs up or logs in through the authentication form.
- Backend validates credentials and returns a JWT token.
- Frontend stores the token in `localStorage` and uses it for all authenticated API calls.
- When the user performs operations (add task, update topic, add note), the frontend sends requests to the backend API.
- The backend updates MongoDB and returns updated data to the frontend.
- The dashboard aggregates metrics from tasks, topics, and certifications to show progress.

### 6. Testing and Maintenance

- Tested the backend routes manually with the frontend to ensure correct behavior.
- Verified JWT authentication and protected route access.
- Checked MongoDB connectivity and fixed environment configuration issues.
- Verified port usage and ensured the server starts cleanly.

## Features

- User authentication (signup/login)
- Dashboard with progress summary and analytics
- Task management with create/read/update/delete operations
- Topic tracking with status and problems solved
- Certification tracking with completion status
- Notes management for study materials
- Profile management and avatar upload
- Responsive user interface with notifications

## Installation

1. Clone the repository
2. Install dependencies:
   ```bash
   npm install
   ```
3. Create a `.env` file and configure MongoDB and JWT secret:
   ```env
   MONGO_URI=mongodb://localhost:27017/placementDB
   PORT=5001
   JWT_SECRET=your_secret_key_here_change_this_in_production_12345
   NODE_ENV=development
   ```
4. Start the server:
   ```bash
   npm run dev
   ```
5. Open the app in your browser:
   ```text
   http://localhost:5001
   ```

## API Endpoints

- `POST /api/auth/signup`
- `POST /api/auth/login`
- `POST /api/auth/forgot-password`
- `GET /api/auth/profile`
- `PUT /api/auth/profile`
- `PUT /api/auth/change-password`
- `GET /api/dashboard`
- `GET/POST/PUT/DELETE /api/tasks`
- `GET/POST/PUT/DELETE /api/topics`
- `GET/POST/PUT/DELETE /api/certifications`
- `GET/POST/PUT/DELETE /api/notes`

## Usage

- Sign up or log in to access the dashboard.
- Add daily tasks and mark them completed.
- Track your coding topics and problem-solving progress.
- Add certifications and update completion status.
- Store and edit notes related to preparation.
- Use the dashboard to view progress summaries and stay on track.

## Repository

https://github.com/PrarthanaGB/Placement_Preparation_Tracker
