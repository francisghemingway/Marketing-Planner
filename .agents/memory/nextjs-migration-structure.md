---
name: Vite+Express to Next.js App Router migration structure
description: Key decisions and directory layout for migrating the Anthony Nolan Marketing Hub from Vite+Express to Next.js 16 App Router.
---

# Vite → Next.js 16 App Router Migration

## Directory layout
- `src/views/` — page component files (renamed from src/pages/ to avoid Next.js Pages Router detection)
- `app/` — Next.js App Router pages (thin wrappers that import from src/views/)
- `app/api/` — Next.js route handlers (replace Express routes.ts)
- `src/components/` — shared components
- `src/lib/` — utilities (queryClient, department-context, utils)
- `server/` — storage layer only (no Express; db.ts, storage.ts, seed.ts, setup.ts)
- `client/` — OLD Vite SPA, excluded via tsconfig "exclude": ["client"] (NOT deleted yet)

## Key decisions
- `src/views/` naming: avoids Next.js auto-detecting a Pages Router at `src/pages/`
- tsconfig exclude `client/` to prevent old Vite files from causing TS errors
- Old `client/` directory left in place (not deleted) — see Task #8 for cleanup
- Auth: 100% client-side localStorage via DepartmentProvider; SSO planned separately (Task #6)
- Seeding: `server/setup.ts` exports `ensureInitialized()` singleton — called at top of each API route handler
- Next.js 16 async params: route handlers must `await params` — `{ params: Promise<{ id: string }> }`

## Path aliases (tsconfig)
- `@/*` → `./src/*`
- `@shared/*` → `./shared/*`
- `@server/*` → `./server/*`

## CSS: Tailwind v3 + Turbopack
Moved all `@layer utilities` hover/elevation CSS to plain CSS to avoid ::after::after Turbopack bug. See nextjs-css-turbopack.md.
