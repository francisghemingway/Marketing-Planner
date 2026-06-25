# Anthony Nolan – Marketing Services Planning Hub

A planning application for Anthony Nolan's Marketing Services team, replacing Excel spreadsheets.

Built with **Next.js 16 App Router**, **PostgreSQL**, and **Drizzle ORM**.

---

## Prerequisites

- Node.js 20+
- PostgreSQL database (any hosted or local instance)

---

## Environment Variables

Create a `.env` file (or set these in your hosting environment):

| Variable | Description | Required |
|---|---|---|
| `DATABASE_URL` | PostgreSQL connection string — e.g. `postgres://user:password@host:5432/dbname` | ✅ |
| `SESSION_SECRET` | A long random string used to sign session cookies | ✅ |

Example `.env`:

```env
DATABASE_URL=postgres://myuser:mypassword@localhost:5432/marketing_hub
SESSION_SECRET=replace-with-a-long-random-string
```

---

## Local Development

```bash
# 1. Install dependencies
npm install

# 2. Push the database schema (creates tables)
npm run db:push

# 3. Start the development server (Next.js with Turbopack, port 5000)
npm run dev
```

The app will be available at **http://localhost:5000**.

The database is seeded automatically on first startup with sample departments and submissions.

---

## Production Build

```bash
# Build the Next.js app
npm run build

# Start the production server (port 5000)
npm start
```

For production, set `NODE_ENV=production` and ensure `DATABASE_URL` and `SESSION_SECRET` are available in the environment.

---

## Database Migrations

After any schema change in `shared/schema.ts`, run:

```bash
npm run db:push
```

This uses Drizzle Kit to apply the schema diff to your database.

---

## Project Structure

```
app/                    Next.js App Router pages and API route handlers
  api/                  REST API endpoints (departments, submissions, deadlines, studio-brief)
  layout.tsx            Root layout with providers
  page.tsx              Home page (redirects to /login or shows planning hub)
src/
  views/                Page-level React components
  components/           Shared UI components (sidebar, dialogs, providers)
  lib/                  Utilities (React Query client, department context, helpers)
  styles/               Global CSS and Tailwind configuration
shared/
  schema.ts             Drizzle schema — single source of truth for DB + TypeScript types
server/
  db.ts                 Database connection (postgres + drizzle)
  storage.ts            Data access layer (all DB queries)
  seed.ts               Database seeder (runs once on first startup)
  setup.ts              Singleton initialisation guard
public/
  logo.png              Anthony Nolan logo
```

---

## Authentication

The app currently uses a **simulated test login** (no real passwords). Microsoft Single Sign-On (SSO) integration with Entra ID is planned as the next step — test accounts are listed on the login page for development use.

---

## Two User Roles

**Department users** — select their department, submit planning requests, and review their own submissions.

**Marketing Services team (Admin)** — full access: dashboard, approvals queue, calendar, all submissions, deadline management.
