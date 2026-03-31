# 🚀 Synergia — Collaborative Weekly Report Management System

A full-stack web application for engineering colleges to collaboratively manage, fill, and generate structured weekly departmental reports.

## Features

- **17 Structured Report Sections** — from General Points to Skill Development Programs
- **Multi-user Collaboration** — multiple faculty can contribute entries simultaneously
- **Role-based Access Control** — Admin, Coordinator, Faculty roles with appropriate permissions
- **Dynamic Data Entry** — Add, edit, delete rows with real-time updates
- **Week-based Isolation** — Each week's data is kept separate and organized
- **Completion Tracking** — Dashboard shows which sections are filled across the team
- **Report Generation** — Professional college-formatted report preview with Print-to-PDF and DOCX export
- **Entry Attribution** — Track who added each entry

## Tech Stack

| Layer | Technology |
|---|---|
| Frontend | React 18 + Vite + Tailwind CSS v3 |
| Backend | Node.js + Express.js |
| Database | SQLite (sql.js) |
| Auth | JWT + bcryptjs |
| Icons | Lucide React |
| Export | docx.js (DOCX) + Print (PDF) |

## Quick Start

### 1. Install all dependencies
```bash
npm run install:all
```

### 2. Seed the database with sample data
```bash
npm run seed
```

### 3. Start both servers
```bash
npm run dev
```

- Frontend: http://localhost:5173
- Backend API: http://localhost:5000

### Demo Credentials

| Role | Email | Password |
|---|---|---|
| Admin | admin@college.edu | password123 |
| Coordinator | coordinator@cse.edu | password123 |
| Faculty | faculty1@cse.edu | password123 |
| Faculty | faculty2@cse.edu | password123 |

## Project Structure

```
synergia/
├── client/                 # React frontend (Vite)
│   ├── src/
│   │   ├── components/     # Reusable UI components
│   │   ├── config/         # Section definitions (single source of truth)
│   │   ├── context/        # React contexts (Auth)
│   │   ├── pages/          # Route pages
│   │   └── services/       # API client
│   └── ...
├── server/                 # Express backend
│   ├── middleware/          # JWT auth middleware
│   ├── routes/             # API route handlers
│   ├── db.js               # SQLite database layer
│   ├── seed.js             # Database seeder
│   └── index.js            # Server entry point
└── package.json            # Root scripts
```

## 17 Report Sections

1. General Points
2. Faculty Joined / Relieved
3. Faculty Achievements
4. Student Achievements
5. Department Achievements
6. Faculty Events Conducted
7. Student Events Conducted
8. Non-Technical Events
9. Industry / College Visits
10. Hackathons / External Participation
11. Faculty FDP / Certifications
12. Faculty Visits
13. Patents Published
14. VEDIC Programs
15. Placements
16. MoUs Signed
17. Skill Development Programs

## API Reference

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/auth/login` | User login |
| POST | `/api/auth/register` | Create user (admin) |
| GET | `/api/auth/me` | Current user profile |
| GET | `/api/weeks` | List weekly reports |
| POST | `/api/weeks` | Create new week |
| PUT | `/api/weeks/:id` | Update week status |
| GET | `/api/entries` | List entries (filtered) |
| POST | `/api/entries` | Create entry |
| PUT | `/api/entries/:id` | Update entry |
| DELETE | `/api/entries/:id` | Delete entry |
| GET | `/api/reports/:weekId` | Full report data |

## License

MIT
