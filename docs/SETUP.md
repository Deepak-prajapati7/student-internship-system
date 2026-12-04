# InternFlow Setup & Deployment

## Prerequisites

- Node.js 18+
- MongoDB 7+ (local or MongoDB Atlas)
- Git

## 1. Clone & Install

```bash
# Backend
cd backend
npm install

# Frontend
cd ../frontend
npm install
```

## 2. Environment Configuration

### Backend (`.env`)
```env
PORT=5000
NODE_ENV=development
MONGODB_URI=mongodb://127.0.0.1:27017/internflow
JWT_ACCESS_SECRET=your_access_secret_min_32_chars
JWT_REFRESH_SECRET=your_refresh_secret_min_32_chars
JWT_ACCESS_EXPIRY=15m
JWT_REFRESH_EXPIRY=7d
FRONTEND_URL=http://localhost:5173
BCRYPT_SALT_ROUNDS=12
MAX_FILE_SIZE=10485760
```

### Frontend (`.env`)
```env
VITE_API_URL=http://localhost:5000/api
```

## 3. Seed Database

```bash
cd backend
node database/seeds/seed.js
```

Demo accounts (password: `InternFlow!2026`):
- student.demo@university.edu
- faculty.demo@university.edu
- coordinator.demo@university.edu
- admin.demo@university.edu

## 4. Run Development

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

## 5. Build for Production

```bash
cd backend && npm run build
cd frontend && npm run build
```

Serve backend with `node dist/app.js`. Serve frontend static files via nginx/Vercel/Netlify.

## 6. Security Checklist (Pre-Deploy)

- [ ] Replace default JWT secrets with strong random values
- [ ] Set `NODE_ENV=production`
- [ ] Configure MongoDB with authentication enabled
- [ ] Set `FRONTEND_URL` to production domain
- [ ] Enable HTTPS / TLS termination at reverse proxy
- [ ] Review CORS allowed origins
- [ ] Run `npm run lint` and `npm run typecheck` on both packages