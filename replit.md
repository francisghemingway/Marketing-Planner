# Anthony Nolan Marketing Services Planning Hub

## Overview
A planning application for Anthony Nolan's Marketing Services team, replacing Excel spreadsheets that departments previously used to submit their requirements for studio, email, and web support. Each department can submit planning requests through a guided form, and the consolidated view replaces the manual "Service function work mapping" spreadsheet.

## Architecture
- **Frontend**: React + TypeScript + Vite, Shadcn UI components, TanStack React Query, Wouter routing
- **Backend**: Express.js with TypeScript
- **Database**: PostgreSQL with Drizzle ORM
- **Styling**: Tailwind CSS with custom design tokens

## Key Features
1. **Dashboard** - Overview of all submissions with stats by function (Studio/Email/Web), department breakdown
2. **New Request Form** - Guided form replacing the Excel spreadsheet, with conditional sections for Email/Web/Studio details
3. **All Submissions** - Filterable/searchable list of all planning requests with detail dialogs
4. **Work Mapping** - Consolidated view grouped by department, similar to the service function work mapping spreadsheet

## Project Structure
- `shared/schema.ts` - Drizzle schema for departments and submissions
- `server/db.ts` - Database connection
- `server/storage.ts` - Storage layer (DatabaseStorage class)
- `server/routes.ts` - API routes
- `server/seed.ts` - Database seeding with realistic Anthony Nolan data
- `client/src/pages/` - Dashboard, SubmitRequest, Submissions, WorkMapping
- `client/src/components/` - AppSidebar, ThemeToggle
- `client/src/lib/constants.ts` - Department names, work types, functions, etc.

## Departments
Brand, CT&LS, EDI, Finance, Fundraising, Marketing, Patient Information, Patient Services, People Team, PPA, Register Development, Strategy & Planning, Youth & Supporter

## API Endpoints
- GET /api/departments - List all departments
- GET /api/departments/:id - Get single department
- GET /api/submissions - List all submissions
- GET /api/submissions/:id - Get single submission
- POST /api/submissions - Create new submission
- DELETE /api/submissions/:id - Delete submission
