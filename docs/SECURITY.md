# InternFlow Security Implementation

## 1. Authentication Security

| Control | Implementation |
|---------|---------------|
| Password hashing | bcryptjs with 12 salt rounds |
| Token storage | httpOnly, Secure, SameSite=Strict cookie |
| Token algorithm | HS256 JWT with short expiry (15 min) + refresh token |
| Password policy | Min 8 chars, enforced via Zod + Mongoose |
| Generic errors | "Invalid credentials" (no account enumeration) |
| Rate limiting | 5 requests / 60s sliding window on /auth/* |
| Session fixation | New token issued on login; old cleared on logout |

## 2. Authorization Security

- Server validates JWT on every protected route
- Role-based access control middleware (`requireRole`)
- Resource ownership: `studentId === req.user.id` for student resources
- Faculty scoping: faculty can only access students where `faculty_mentor === req.user.id`
- Admin-only routes: user management, audit logs, system settings
- Client-submitted roles are NEVER trusted; role comes from JWT payload / DB

## 3. Request & Input Security

- **Helmet.js**: CSP, HSTS, X-Frame-Options: DENY, X-Content-Type-Options, Referrer-Policy, Permissions-Policy
- **CORS**: Restricted to `FRONTEND_URL` origin with credentials
- **express-validator**: Schema validation + sanitization on all body/query/params
- **express-rate-limit**: Global + per-route sliding window limits
- **NoSQL injection**: Mongoose casts prevent operator injection ($gt, $ne, etc.)
- **File upload**: Multer + magic-byte verification (PDF/PNG/JPEG only), 10 MB cap, UUID storage paths
- **Request size**: `express.json()` limit 10kb; `express.urlencoded()` limit 10kb

## 4. Data Security

- MongoDB connection via Mongoose with schema validation
- `select: false` on password field (excluded by default)
- Audit log model: no update/delete methods exposed; append-only
- Sensitive fields stripped in `toJSON` transform

## 5. Transport Security

- Enforce HTTPS in production (HSTS `max-age=63072000; includeSubDomains; preload`)
- Secure cookie flag in production
- SameSite=Strict/Laxs to mitigate CSRF

## 6. Security Test Checklist

- [ ] Invalid credentials return generic message
- [ ] Rate limit triggers after 5 failed login attempts
- [ ] JWT missing → 401
- [ ] Wrong role → 403
- [ ] Student accessing another student's record → 403
- [ ] Faculty accessing unassigned student → 403
- [ ] File with spoofed extension rejected (magic byte check)
- [ ] File > 10 MB rejected
- [ ] Audit log cannot be updated/deleted via API
- [ ] Security headers present on all responses
