# 🚀 Synergia — Complete System Walkthrough

**Collaborative Weekly Report Management System for Colleges**

Built by 4 sequential agents: System Architect → Frontend Engineer → Backend Engineer → QA+Optimizer

---

## 📸 System Screenshots

````carousel
![Login Page — Dark glassmorphism design with animated background effects, demo credentials, and JWT authentication](C:/Users/P Raghavendra/.gemini/antigravity/brain/eb505321-b5ff-4824-be59-96b7bc6759fa/login_page_1774940458816.png)
<!-- slide -->
![Dashboard — Week selector, KPI cards (completion %, entries, status), and 17 section cards with entry counts](C:/Users/P Raghavendra/.gemini/antigravity/brain/eb505321-b5ff-4824-be59-96b7bc6759fa/dashboard_page_1774940485649.png)
<!-- slide -->
![Placements Section — Dynamic table with Add Entry, Edit, Delete actions and "Added By" attribution](C:/Users/P Raghavendra/.gemini/antigravity/brain/eb505321-b5ff-4824-be59-96b7bc6759fa/placements_section_1774940553186.png)
<!-- slide -->
![Report Header — Official college document format with institution name, accreditations, and WEEKLY REPORT heading](C:/Users/P Raghavendra/.gemini/antigravity/brain/eb505321-b5ff-4824-be59-96b7bc6759fa/report_top_view_1774940795106.png)
<!-- slide -->
![Report Sections — Professional table formatting for all 17 sections including Faculty Events, Student Events, etc.](C:/Users/P Raghavendra/.gemini/antigravity/brain/eb505321-b5ff-4824-be59-96b7bc6759fa/report_mid_final_test_1774941017474.png)
<!-- slide -->
![Report Footer — Sections 14-17 (VEDIC Programs, Placements, MoUs, Skill Development) with generation timestamp](C:/Users/P Raghavendra/.gemini/antigravity/brain/eb505321-b5ff-4824-be59-96b7bc6759fa/report_preview_bottom_1774940574841.png)
````

---

## 🏗️ Architecture Overview

```mermaid
graph TD
    A["React SPA<br/>Vite + Tailwind CSS"] -->|REST API via Proxy| B["Express.js Server<br/>Port 5000"]
    B --> C["SQLite Database<br/>sql.js"]
    B --> D["JWT Middleware"]
    A --> E["Report Generator"]
    E --> F["Print to PDF"]
    E --> G["DOCX Export"]
```

| Layer | Technology |
|---|---|
| **Frontend** | React 18 + Vite 6 + Tailwind CSS v3 + React Router v6 |
| **Backend** | Node.js + Express.js |
| **Database** | SQLite via sql.js (pure JS, no native build required) |
| **Auth** | JWT (jsonwebtoken + bcryptjs) |
| **Icons** | Lucide React |
| **Export** | docx.js (DOCX) + window.print() (PDF) |

---

## 📁 Project Structure

```
d:\synergia\
├── client/                     # React Frontend
│   ├── src/
│   │   ├── components/
│   │   │   ├── Layout.jsx      # Main layout with responsive sidebar
│   │   │   ├── Sidebar.jsx     # Navigation with 17 section links
│   │   │   └── Toast.jsx       # Toast notification system
│   │   ├── config/
│   │   │   └── sections.js     # All 17 section definitions (single source of truth)
│   │   ├── context/
│   │   │   └── AuthContext.jsx  # JWT auth state management
│   │   ├── pages/
│   │   │   ├── Login.jsx       # Premium login page
│   │   │   ├── Dashboard.jsx   # Week selector + KPI cards + section grid
│   │   │   ├── SectionPage.jsx # Dynamic form + data table for any section
│   │   │   ├── ReportPreview.jsx # Official report format + PDF/DOCX export
│   │   │   └── ManageUsers.jsx # Admin user management
│   │   ├── services/
│   │   │   └── api.js          # API client with JWT injection
│   │   ├── App.jsx             # Root component with routing
│   │   └── index.css           # Tailwind + custom utilities
│   └── ...config files
├── server/                     # Express Backend
│   ├── middleware/
│   │   └── auth.js             # JWT auth + role-based authorization
│   ├── routes/
│   │   ├── auth.js             # Login/Register/Me
│   │   ├── weeks.js            # Week CRUD + overlap detection
│   │   ├── entries.js          # Entry CRUD with ownership checks
│   │   ├── reports.js          # Full report aggregation
│   │   └── users.js            # Admin user management
│   ├── db.js                   # SQLite initialization + helpers
│   ├── seed.js                 # Demo data seeder
│   └── index.js                # Express entry point
├── .gitignore
├── README.md
└── package.json                # Root scripts (concurrent dev)
```

---

## ✅ All 17 Report Sections

| # | Section | Fields | Status |
|---|---|---|---|
| 1 | General Points | Point, Details | ✅ |
| 2 | Faculty Joined / Relieved | Name, Designation, Department, Date, Status | ✅ |
| 3 | Faculty Achievements | Faculty Name, Achievement, Details, Date | ✅ |
| 4 | Student Achievements | Student Name, Class/Year, Achievement, Details, Date | ✅ |
| 5 | Department Achievements | Achievement, Details, Date | ✅ |
| 6 | Faculty Events Conducted | Event Name, Organized By, Date, Venue, Participants | ✅ |
| 7 | Student Events Conducted | Event Name, Organized By, Date, Venue, Participants | ✅ |
| 8 | Non-Technical Events | Event Name, Type, Date, Venue, Participants | ✅ |
| 9 | Industry / College Visits | Place, Date, Students Count, Faculty Coordinator | ✅ |
| 10 | Hackathons / External | Name, Event, Organized By, Date, Result | ✅ |
| 11 | Faculty FDP / Certifications | Faculty, Program, Platform, Duration, Date | ✅ |
| 12 | Faculty Visits | Faculty Name, Place, Purpose, Date | ✅ |
| 13 | Patents Published | Faculty Name, Patent Title, Application No, Date | ✅ |
| 14 | VEDIC Programs | Name, Student/Faculty, Program, Details, Date | ✅ |
| 15 | Placements | Student Name, Company, Package, Date | ✅ |
| 16 | MoUs Signed | Organization, Purpose, Duration, Date | ✅ |
| 17 | Skill Development Programs | Program Name, Conducted By, Duration, Participants, Date | ✅ |

---

## 🔐 User Roles & Permissions

| Capability | Admin | Coordinator | Faculty |
|---|---|---|---|
| Login & view dashboard | ✅ | ✅ | ✅ |
| Add/edit/delete own entries | ✅ | ✅ | ✅ |
| Edit others' entries | ✅ | ✅ | ❌ |
| Create/manage weeks | ✅ | ✅ | ❌ |
| Submit for review | ✅ | ✅ | ❌ |
| View reports | ✅ | ✅ | ✅ |
| Export PDF/DOCX | ✅ | ✅ | ✅ |
| Manage users | ✅ | ❌ | ❌ |
| View all departments | ✅ | ❌ | ❌ |

---

## 🗄️ Database Schema

```mermaid
erDiagram
    USERS {
        int id PK
        text name
        text email UK
        text password_hash
        text role
        text department
    }
    WEEKS {
        int id PK
        date week_start
        date week_end
        text department
        text status
        text college_name
        text college_address
        int created_by FK
    }
    ENTRIES {
        int id PK
        int section_id
        int week_id FK
        text data_json
        int created_by FK
        datetime updated_at
    }
    USERS ||--o{ WEEKS : creates
    USERS ||--o{ ENTRIES : creates
    WEEKS ||--o{ ENTRIES : contains
```

---

## 🚀 How to Run

```bash
# 1. Install everything
npm run install:all

# 2. Seed demo data
npm run seed

# 3. Start both servers
npm run dev
```

| Service | URL |
|---|---|
| Frontend | http://localhost:5173 |
| Backend API | http://localhost:5000 |

### Demo Credentials
- **Admin**: admin@college.edu / password123
- **Coordinator**: coordinator@cse.edu / password123
- **Faculty**: faculty1@cse.edu / password123

---

## 🎬 Demo Recordings

![Full login flow demo](C:/Users/P Raghavendra/.gemini/antigravity/brain/eb505321-b5ff-4824-be59-96b7bc6759fa/synergia_login_test_1774940422958.webp)

![Add entry and report verification](C:/Users/P Raghavendra/.gemini/antigravity/brain/eb505321-b5ff-4824-be59-96b7bc6759fa/final_verification_1774940967404.webp)
