# InternFlow — Smart Internship & Placement Management System

Professional, award-winning full-stack Internship & Placement Management System for universities. Built with **React 19**, **Express.js**, **MongoDB**, **Tailwind CSS**, and **Framer Motion** with glassmorphism UI and enterprise-grade security.

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | React 19 + Vite + TypeScript |
| Styling | Tailwind CSS |
| Animations | Framer Motion |
| Icons | Lucide React |
| Forms | React Hook Form + Zod |
| Backend | Express.js (Node.js) + TypeScript |
| Database | MongoDB + Mongoose |
| Auth | JWT (httpOnly cookies) + bcrypt |
| Security | Helmet, CORS, express-rate-limit, express-validator |

## Project Structure

```
internflow/
├── frontend/              # React 19 + Vite + Tailwind CSS
├── backend/               # Express.js + MongoDB
├── database/              # MongoDB connection, models, seeds
└── docs/                  # Documentation
```

## Quick Start

### Prerequisites
- Node.js 18+
- MongoDB 7+ (local or MongoDB Atlas)

### 1. Install Dependencies

```bash
# Backend
cd backend
npm install

# Frontend
cd ../frontend
npm install
```

### 2. Configure Environment

```bash
# Backend
cd backend
cp .env.example .env
# Edit .env with your MongoDB URI and JWT secrets

# Frontend
cd ../frontend
cp .env.example .env
```

### 3. Seed Database

```bash
cd backend
node database/seeds/seed.js
```

### 4. Run Development

Terminal 1 — Backend:
```bash
cd backend
npm run dev
```

Terminal 2 — Frontend:
```bash
cd frontend
npm run dev
```

Open: `http://localhost:5173`

### Demo Accounts (after seeding)

| Role | Email | Password |
|------|-------|----------|
| Student | student.demo@university.edu | InternFlow!2026 |
| Faculty | faculty.demo@university.edu | InternFlow!2026 |
| Coordinator | coordinator.demo@university.edu | InternFlow!2026 |
| Admin | admin.demo@university.edu | InternFlow!2026 |

## Available Scripts

### Frontend (`frontend/`)
| Script | Description |
|--------|-------------|
| `npm run dev` | Start Vite dev server |
| `npm run build` | Build for production |
| `npm run preview` | Preview production build |
| `npm run typecheck` | TypeScript type check |

### Backend (`backend/`)
| Script | Description |
|--------|-------------|
| `npm run dev` | Start with tsx watch |
| `npm run build` | TypeScript compile |
| `npm run start` | Run compiled output |
| `npm run typecheck` | TypeScript type check |

## Documentation

- `docs/PROJECT_DESCRIPTION.md` — Full project description
- `docs/API_DOCUMENTATION.md` — API endpoint reference
- `docs/ARCHITECTURE.md` — System architecture
- `docs/SECURITY.md` — Security architecture
- `docs/SETUP.md` — Setup & deployment guide

## Security

- JWT access tokens in httpOnly, Secure, SameSite cookies
- bcrypt password hashing (12 rounds)
- Sliding-window rate limiting on auth endpoints
- Helmet.js security headers (CSP, HSTS, X-Frame-Options, etc.)
- express-validator input validation
- File magic-byte verification (PDF/PNG/JPEG only, 10 MB max)
- Append-only audit logs

See `docs/SECURITY.md` for details.
# student-internship-system
