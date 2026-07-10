# Placement Preparation Tracker

A web application to track placement preparation progress.

## Features

- User authentication (signup/login)
- Dashboard with progress summary
- DSA topic tracking
- Daily task management
- Certification tracking
- Notes section

## Installation

1. Clone the repository
2. Install dependencies: `npm install`
3. Set up MongoDB and update .env
4. Run the server: `npm start` or `npm run dev`
5. Open http://localhost:3000

## API Endpoints

- POST /api/auth/signup
- POST /api/auth/login
- GET /api/dashboard
- GET/POST/PUT/DELETE /api/tasks
- GET/POST/PUT/DELETE /api/topics
- GET/POST/PUT/DELETE /api/certifications
- GET/POST/PUT/DELETE /api/notes