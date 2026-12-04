# InternFlow API Documentation

Base URL: `http://localhost:5000/api` (development)  
Auth: Bearer JWT in `Authorization` header or httpOnly cookie.

## Authentication

### POST /auth/register
Register a new user. Self-registration limited to STUDENT role.
```json
{
  "email": "student@university.edu",
  "password": "SecurePass123!",
  "full_name": "Jane Doe",
  "role": "STUDENT",
  "department": "Computer Science",
  "student_id": "CS2026001"
}
```

### POST /auth/login
Login and receive JWT.
```json
{
  "email": "student@university.edu",
  "password": "SecurePass123!"
}
```
Response: `{ user, token }`

### POST /auth/logout
Clear session.

### GET /auth/me
Get current authenticated user.

## Users (Admin only unless noted)

### GET /users
List users (supports `role` and `status` query filters).

### GET /users/:id
Get a user by ID.

### PATCH /users/:id
Update user (role, status, department). Admin only.

### DELETE /users/:id
Deactivate a user (soft delete via status). Admin only.

## Internship Applications

### GET /applications
List applications. Filter by `student`, `status`, `faculty_mentor`.

### POST /applications
Create an application (Student). Multipart: offer letter file.

### PATCH /applications/:id
Update status + coordinator comments (Coordinator). Assign faculty mentor.

### DELETE /applications/:id
Delete own pending application (Student).

## NOC Requests

### GET /noc-requests
List NOC requests.

### POST /noc-requests
Create NOC request (Student).

### PATCH /noc-requests/:id
Approve/reject + faculty comments (Faculty mentor for assigned students).

## Progress Logs

### GET /progress-logs
List progress logs (filter by student, week).

### POST /progress-logs
Create weekly log (Student). Multipart: report file.

### PATCH /progress-logs/:id
Add faculty feedback + marks (Faculty mentor for assigned students).

## Audit Logs (Admin only)

### GET /audit-logs
List audit logs (append-only, immutable).

### GET /audit-logs/export
Export audit logs to CSV.

## Security Headers

All responses include:
- `Strict-Transport-Security`
- `X-Frame-Options: DENY`
- `X-Content-Type-Options: nosniff`
- `Content-Security-Policy`
- `Referrer-Policy: strict-origin-when-cross-origin`
- `Permissions-Policy`