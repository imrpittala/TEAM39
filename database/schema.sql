-- Database Schema Documentation for Synergia Weekly Report System
-- Generated during folder reorganization

CREATE TABLE users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    email TEXT UNIQUE NOT NULL,
    password_hash TEXT NOT NULL,
    role TEXT CHECK(role IN ('admin', 'coordinator', 'faculty')) NOT NULL,
    department TEXT NOT NULL,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE weeks (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    week_start DATE NOT NULL,
    week_end DATE NOT NULL,
    department TEXT NOT NULL,
    status TEXT CHECK(status IN ('draft', 'submitted', 'approved')) DEFAULT 'draft',
    college_name TEXT DEFAULT 'VIDYA JYOTHI INSTITUTE OF TECHNOLOGY',
    college_address TEXT DEFAULT 'Aziz Nagar Gate, C.B. Post, Hyderabad - 500075, Telangana',
    created_by INTEGER NOT NULL,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY(created_by) REFERENCES users(id)
);

CREATE TABLE entries (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    section_id INTEGER NOT NULL,
    week_id INTEGER NOT NULL,
    data_json TEXT NOT NULL,
    created_by INTEGER NOT NULL,
    updated_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY(week_id) REFERENCES weeks(id),
    FOREIGN KEY(created_by) REFERENCES users(id)
);

-- Note: The active SQLite database file (synergia.db) is managed by the backend server.
