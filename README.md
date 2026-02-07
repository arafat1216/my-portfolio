# Portfolio App

Dynamic portfolio website built with Next.js, MongoDB, and NextAuth credentials auth. Includes an admin dashboard for managing content, projects, and uploads.

## Requirements

- Node.js 20+
- Docker (for production-like runs with MongoDB)

## Environment

Copy and edit the example env file for local runs:

```bash
copy .env.example .env
```

Key variables:

- `MONGODB_URI`
- `NEXTAUTH_SECRET`
- `ADMIN_EMAIL`
- `ADMIN_PASSWORD`

## Run With Docker (Recommended)

This starts the app + MongoDB with persistent storage for uploads and database data.

```bash
docker compose up --build
```

Open:

- App: http://localhost:3000
- Admin: http://localhost:3000/admin/login

## Run Locally (Node)

Start MongoDB separately (Docker or local install), then:

```bash
npm install
npm run dev
```

Open http://localhost:3000

## Admin Setup

The first login seeds the admin user using:

- `ADMIN_EMAIL`
- `ADMIN_PASSWORD`

Go to http://localhost:3000/admin/login, sign in, then edit content under:

- `/admin/site`
- `/admin/projects`

Uploads (photo, resume, screenshots) are stored in `public/uploads` and persisted when using Docker volumes.

## Build & Start (Production)

```bash
npm run build
npm run start
```
