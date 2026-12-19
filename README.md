# TrackFlow — Smart Internship & Job Application Tracker

A full-stack **MERN** web application built to track job and internship applications, manage statuses, filter by stage, and store deadlines, compensation details, and interview notes.

## Live Demo
- **Frontend (Vercel):** https://trackflow-mern-theta.vercel.app
- **Backend API (Render):** https://trackflow-mern-kxbs.onrender.com
- **GitHub Repository:** https://github.com/HarishAnandDS/trackflow-mern

> *Note: The backend runs on Render's free tier, so the first request after inactivity may take ~30–50 seconds to wake up.*

## Features
- **Full CRUD:** Add, edit, and delete job/internship applications.
- **Status Tracking:** Tag applications as `Applied`, `Assessment`, `Interview`, `Offer`, or `Rejected`.
- **Filtering & Search:** Quickly filter by status chips or search by company/role.
- **Persistent Cloud Database:** Powered by MongoDB Atlas with Express & Mongoose REST APIs.

## Tech Stack
- **Frontend:** React.js (Vite), Axios, custom dark crimson UI
- **Backend:** Node.js, Express.js, Mongoose
- **Database:** MongoDB Atlas
- **Deployment:** Vercel (frontend), Render (backend)

## Screenshots
### Dashboard UI
![TrackFlow Dashboard](screenshots/APP-01-dashboard.png)

### Schema Review
![Code0 Schema Review](screenshots/CODE0-01-schema-review.png)

## Local Setup

### 1. Backend
```bash
cd backend
npm install