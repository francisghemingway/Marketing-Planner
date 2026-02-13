# Anthony Nolan Marketing Services Planning Hub

## Overview
A planning application for Anthony Nolan's Marketing Services team, replacing Excel spreadsheets. Two distinct user experiences:
- **Department users** select their department and can submit planning requests and view their own submissions
- **Marketing Services team** (admin) get full planning tools to manage workload across all departments

## Architecture
- **Frontend**: React + TypeScript + Vite, Shadcn UI components, TanStack React Query, Wouter routing
- **Backend**: Express.js with TypeScript
- **Database**: PostgreSQL with Drizzle ORM
- **Styling**: Tailwind CSS with custom design tokens, Sora + Plus Jakarta Sans fonts

## Two User Experiences

### Department Users
- Select department on landing page (stored in localStorage)
- Simple sidebar: "My Submissions" + "New Request"
- Home page shows their own submissions list with duplicate/delete actions
- Submit form with department auto-filled and locked
- "Submit & Add Another" for rapid bulk entry

### Marketing Services Team (Admin)
- Click "Marketing Services Team Login" on landing page
- Full sidebar: Dashboard, All Submissions, Calendar, Work Mapping
- Dashboard with stats across all departments (total, confirmed, tentative, by function)
- Calendar: 12-month Gantt-style timeline with dept/function/status filters
- Work Mapping: submissions grouped by department in table format
- All Submissions: filterable/searchable with detail dialogs

## Project Structure
- `shared/schema.ts` - Drizzle schema for departments and submissions
- `server/db.ts` - Database connection
- `server/storage.ts` - Storage layer (DatabaseStorage class)
- `server/routes.ts` - API routes
- `server/seed.ts` - Database seeding with realistic Anthony Nolan data
- `client/src/App.tsx` - Two routers: AdminRouter and DeptRouter
- `client/src/lib/department-context.tsx` - Department/admin context with localStorage
- `client/src/pages/department-select.tsx` - Landing page for dept/admin selection
- `client/src/pages/department-home.tsx` - Department user home (their submissions)
- `client/src/pages/submit-request.tsx` - Request form with duplicate & add-another support
- `client/src/pages/dashboard.tsx` - Admin planning dashboard
- `client/src/pages/submissions.tsx` - Admin all-submissions view
- `client/src/pages/calendar.tsx` - Admin calendar planning view
- `client/src/pages/work-mapping.tsx` - Admin work mapping table
- `client/src/components/app-sidebar.tsx` - Context-aware sidebar (dept vs admin nav)

## Departments
Brand, CT&LS, EDI, Finance, Fundraising, Marketing, Patient Information, Patient Services, People Team, PPA, Register Development, Strategy & Planning, Youth & Supporter

## API Endpoints
- GET /api/departments - List all departments
- GET /api/departments/:id - Get single department
- GET /api/submissions - List all submissions
- GET /api/submissions/:id - Get single submission
- POST /api/submissions - Create new submission
- DELETE /api/submissions/:id - Delete submission
