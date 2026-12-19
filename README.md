# TrackFlow — Smart Internship & Job Application Tracker

A full-stack **MERN** web application built to track internship and job applications, manage hiring stages, filter by status, search roles, and store deadlines, compensation details, and interview notes in the cloud.

## Live Demo
- **Frontend (Vercel):** https://trackflow-mern-theta.vercel.app
- **Backend API (Render):** https://trackflow-mern-kxbs.onrender.com
- **API Endpoint:** https://trackflow-mern-kxbs.onrender.com/api/applications
- **GitHub Repository:** https://github.com/HarishAnandDS/trackflow-mern

> *Note: The backend runs on Render's free tier, so the first request after inactivity may take ~30–50 seconds to wake up.*

---

## Features & Functionality
- **Full CRUD Operations:** Add, view, edit, and delete internship and job applications with persistent cloud storage.
- **Stage-Based Status Tracking:** Tag applications as `Applied`, `Assessment`, `Interview`, `Offer`, or `Rejected` with color-coded badges.
- **Filtering & Search:** Quickly filter applications by status chips or search by company name and role title.
- **Detailed Metadata:** Store deadlines, stipend/CTC ranges, job posting URLs, and interview/referral notes.
- **High-Contrast Dark UI:** Responsive stealth-black and crimson interface built for readability and fast scanning.

---

## Technologies Used
- **Frontend:** React.js (Vite), Axios, custom CSS
- **Backend:** Node.js, Express.js, Mongoose ODM
- **Database:** MongoDB Atlas (Cloud NoSQL)
- **AI Development Tool:** Code0 VS Code Extension (`frigga.code0`)
- **Deployment & Version Control:** Vercel (frontend), Render (backend), Git & GitHub

---

## Application Architecture & Data Flow
`React UI (Vercel)` → `Axios REST Requests (VITE_API_URL)` → `Express API (Render)` → `Mongoose ODM` → `MongoDB Atlas`

```text
trackflow-mern/
├── backend/              # Express server, Mongoose models, API routes
│   ├── server.js
│   └── package.json
├── frontend/             # React (Vite) UI components, Axios services, styles
│   └── package.json
├── screenshots/
│   ├── APP-01-dashboard.png
│   └── CODE0-01-schema-review.png
├── .gitignore
└── README.md