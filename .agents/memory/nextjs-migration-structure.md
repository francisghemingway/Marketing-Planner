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
- `src/styles/` — global CSS and Tailwind configuration
- `shared/` — Drizzle schema (single source of truth for DB + TypeScript types)
- `server/` — storage layer only (db.ts, storage.ts, seed.ts, setup.ts)
- `public/` — static assets (logo.png)

## Key decisions
- `src/views/` naming: avoids Next.js auto-detecting a Pages Router at `src/pages/`
- Auth: 100% client-side localStorage via DepartmentProvider; SSO is a separate future step
- localStorage in DepartmentProvider: must initialise state to null/false (SSR fallbacks) then sync from localStorage via useEffect — NOT in useState() initializer, which would cause SSR hydration mismatch
- Seeding: `server/setup.ts` exports `ensureInitialized()` singleton — called at top of each API route handler
- Next.js 16 async params: route handlers must `await params` — `{ params: Promise<{ id: string }> }`
- `app/layout.tsx` `<head>`: needs `suppressHydrationWarning` to suppress Replit devtools script injection mismatch

## Path aliases (tsconfig)
- `@/*` → `./src/*`
- `@shared/*` → `./shared/*`
- `@server/*` → `./server/*`

## Packages removed during migration
Replit/Vite-specific packages removed: @replit/vite-plugin-*, @tailwindcss/vite, @vitejs/plugin-react, vite, wouter.
Retained: express and passport packages are still in package.json (unused by Next.js layer but harmless — clean up if desired).

## CSS: Tailwind v3 + Turbopack
Moved all `@layer utilities` hover/elevation CSS to plain CSS to avoid ::after::after Turbopack bug. See nextjs-css-turbopack.md.

## Legacy cleanup
Deleted: client/ (old Vite SPA), server/index.ts, server/routes.ts, server/vite.ts, server/static.ts, vite.config.ts, script/build.ts.
