# InternFlow — Smart Internship & Placement Management System

## 1. Project Overview

InternFlow is a professional, award-winning, full-stack **Internship & Placement Management System** designed for universities and academic institutions. It unifies four role-specific portals—**Student**, **Faculty Mentor**, **Internship Coordinator**, and **Administrator**—into a single auditable workspace with strict role boundaries, glassmorphism UI, and enterprise-grade security.

## 2. Problem Statement

Universities typically manage internship approvals, NOC (No Objection Certificate) requests, progress tracking, and faculty evaluations across disconnected spreadsheets, email threads, and paper forms. This leads to:

- Lost paperwork and missed deadlines
- No real-time visibility into bottlenecks
- Weak role-based access control
- No audit trail for accreditation
- Poor student and faculty experience

## 3. Solution

InternFlow provides:

- **Student Portal**: Submit applications, request NOCs, log weekly milestones, upload reports, review evaluations
- **Faculty Portal**: Review assigned students, inspect submissions, provide feedback, submit rubric-based marks
- **Coordinator Portal**: Approve applications, balance faculty workloads, track cohort progress, publish announcements, export reports
- **Admin Portal**: Configure departments, courses, sessions, user roles, institutional policies, inspect immutable audit logs

## 4. Tech Stack

| Layer | Technology | Purpose |
|-------|-----------|---------|
| Frontend | React 19 + Vite | Component-based UI |
| Styling | Tailwind CSS v4 | Utility-first, responsive design |
| Animations | Framer Motion | Glassmorphism, page transitions, micro-interactions |
| Icons | Lucide React | Clean, consistent iconography |
| Notifications | Sonner | Accessible toast notifications |
| Forms | React Hook Form + Zod | Type-safe form validation |
| Backend | Express.js (Node.js) | RESTful API server |
| Database | MongoDB (Mongoose) | Document store with schemas |
| Auth | JWT (httpOnly cookies) + bcrypt | Stateless authentication |
| Security | Helmet, CORS, express-rate-limit, express-validator | Hardened request pipeline |
| File Upload | Multer + file magic-byte verification | Secure document handling |
| Language | TypeScript | Type safety across client & server |

## 5. Project Structure

```
internflow/
├── frontend/              # React 19 + Vite + Tailwind CSS
│   ├── index.html
│   ├── vite.config.ts
│   ├── tailwind.config.js
│   ├── postcss.config.js
│   ├── tsconfig.json
│   ├── src/
│   │   ├── main.tsx
│   │   ├── index.css
│   │   ├── App.tsx
│   │   ├── types/            # TypeScript interfaces
│   │   ├── lib/              # API client, utils
│   │   ├── contexts/         # AuthContext
│   │   ├── components/
│   │   │   ├── ui/           # Base UI (button, card, input, badge)
│   │   │   ├── layout/       # Navbar, AppShell
│   │   │   └── sections/     # Page sections
│   │   └── pages/            # Route pages
├── backend/                # Express.js + MongoDB
│   ├── src/
│   │   ├── app.ts            # Express app bootstrap
│   │   ├── config/           # Environment & DB config
│   │   ├── controllers/      # Route controllers
│   │   ├── middleware/       # Auth, validation, error handling
│   │   ├── models/           # Mongoose schemas
│   │   ├── routes/           # API route definitions
│   │   ├── services/         # Business logic (audit, file, token)
│   │   └── utils/            # Helpers
│   └── package.json
├── database/               # MongoDB layer
│   ├── connection.js
│   ├── models/               # User, InternshipApplication, NOCRequest, ProgressLog, AuditLog
│   └── seeds/                # Demo data seeder
└── docs/                   # Documentation
    ├── PROJECT_DESCRIPTION.md
    ├── API_DOCUMENTATION.md
    ├── ARCHITECTURE.md
    ├── SECURITY.md
    └── SETUP.md
```

## 6. Core Features

### 6.1 Authentication & Authorization
- Role-based registration & login (JWT)
- Password hashing with bcrypt (12 salt rounds)
- httpOnly, Secure, SameSite cookies
- Route guards per role (STUDENT / FACULTY / COORDINATOR / ADMIN)
- Self-registration restricted to STUDENT role; other roles provisioned by ADMIN

### 6.2 Student Portal
- Submit internship application with offer letter upload
- Request NOC (No Objection Certificate)
- Log weekly progress reports with file attachments
- View faculty evaluations and marks
- Profile management

### 6.3 Faculty Mentor Portal
- View assigned students only (scope-enforced)
- Review NOC requests with approve/reject
- Review weekly submissions with feedback
- Submit rubric-based marks (Report, Assignments, Viva, Final)
- Max-mark constraints enforced server-side

### 6.4 Coordinator Portal
- Approve/reject internship applications
- Balance faculty mentor workloads
- Track cohort progress with analytics
- Publish announcements
- Export reports (CSV)

### 6.5 Administrator Portal
- Manage users, departments, courses, sessions
- Configure institutional policies
- Inspect immutable audit logs (append-only)
- System settings

## 7. UI/UX Design Philosophy

- **Glassmorphism**: Frosted-glass panels with backdrop blur, subtle borders, and depth
- **Award-Winning Aesthetics**: Clean typography (Inter + Plus Jakarta Sans), generous whitespace, balanced color system
- **Animations**: Framer Motion page transitions, staggered list reveals, hover lift effects, floating elements, pulse glows
- **Responsive**: Mobile-first design with collapsible sidebar and mobile drawer navigation
- **Dark Mode**: Full dark/light theme support with CSS variables
- **Micro-interactions**: Button press states, focus rings, toast notifications, skeleton loading

## 8. Security Architecture

### 8.1 Authentication Security
- JWT access tokens in httpOnly cookies (no localStorage token exposure)
- bcrypt password hashing (12 rounds)
- Generic error messages (account enumeration resistance)
- Sliding-window rate limiting on auth endpoints (5 requests / 60s)

### 8.2 Authorization Security
- Server-side role resolution from JWT payload (client roles never trusted)
- Per-route middleware enforcing role-based access
- Resource ownership checks (students access own records; faculty access only assigned mentees)
- Immutable audit logs (no UPDATE/DELETE on AuditLog)

### 8.3 Request & Input Security
- Helmet.js security headers (CSP, HSTS, X-Frame-Options, etc.)
- CORS restricted to approved origins
- express-validator for input sanitization & validation
- express-rate-limit for brute-force protection
- NoSQL injection protection via Mongoose schema casting
- File magic-byte verification (PDF, PNG, JPEG only)
- File size limit (10 MB)
- UUID-based storage paths (no original filenames exposed)

### 8.4 Transport Security
- HTTPS enforcement (HSTS preload)
- Secure & SameSite cookies

## 9. API Documentation

See `docs/API_DOCUMENTATION.md` for full endpoint reference.

## 10. Setup

See `docs/SETUP.md` for installation, configuration, and deployment instructions.

## 11. License

MIT License — for educational and institutional use.
