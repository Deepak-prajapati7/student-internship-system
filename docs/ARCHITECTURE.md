# InternFlow System Architecture

## High-Level Architecture

```
┌─────────────────┐      HTTPS/WSS        ┌──────────────────┐
│   React Client  │◄─────────────────────►│  Express Server  │
│  (Port 5173)    │      REST API         │   (Port 5000)    │
└─────────────────┘                       └────────┬─────────┘
                                                   │
                                                   ▼
                                          ┌─────────────────┐
                                          │   MongoDB       │
                                          │  (Port 27017)   │
                                          └─────────────────┘
```

## Frontend Architecture (React 19 + Vite)

- **Vite** for fast dev & production builds
- **React Router** for client-side routing
- **Framer Motion** for animations & glassmorphism transitions
- **Tailwind CSS** for utility-first styling with design tokens
- **React Hook Form + Zod** for form state + schema validation
- **Axios** with JWT interceptor for API calls
- **AuthContext** for global auth state

## Backend Architecture (Express.js)

Layered MVC-style structure:

- `src/app.ts` — Express app bootstrap, middleware, route mounting
- `src/config/` — Environment variables, DB connection, security config
- `src/controllers/` — Request handlers, response shaping
- `src/middleware/` — Auth (JWT verify), role guards, validation, error handling, rate limiting
- `src/models/` — Mongoose schemas (User, Application, NOC, ProgressLog, AuditLog)
- `src/routes/` — Route definitions wired to controllers
- `src/services/` — Business logic (audit logging, file handling, email)
- `src/utils/` — Helpers (response formatting, async wrappers)

## Data Flow

1. Client sends authenticated request (JWT in header/cookie)
2. Express middleware: rate limit → CORS → helmet → auth verify → role guard → validation
3. Controller invokes service / model
4. Mongoose validates schema, queries MongoDB
5. Response returned with security headers

## Security Boundaries

- JWT secret never exposed to client
- Service role / admin operations require `ADMIN` role
- Resource ownership enforced at controller level
- Audit log writes are server-side only, append-only
- File uploads validated by magic bytes before storage