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
- Simple sidebar: "My Submissions" + "New Request" + "Brief Studio"
- Home page shows their own submissions organized by status (sent back, pending approval, approved)
- Deadline countdown banners showing when submission windows close
- Submit form with department auto-filled and locked, auto-detects if outside deadline window
- "Submit & Add Another" for rapid bulk entry

### Marketing Services Team (Admin)
- Click "Marketing Team" button on landing page (prominent button, not small link)
- Full sidebar: Dashboard, Approvals, All Submissions, Calendar, Deadlines, Brief Studio
- Dashboard with stats across all departments (total, confirmed, tentative, pending approval, by function)
- Approvals: Queue for reviewing, approving, denying, or sending back late submissions with feedback notes
- Calendar: Weekly Gantt-style timeline grouped by department with expandable rows, weekly columns grouped under month headers (w/c dates), dept/function/status filters, FY quarter quick-navigation (Q1-Q4), capacity tracking summary rows per function
- All Submissions: filterable/searchable with detail dialogs, approval status filter (approved/pending/sent_back/denied), grouping by department/function/none (absorbed Work Mapping functionality)
- Deadlines: Manage quarterly submission windows by financial year
- Capacity Tracking: Settings gear on calendar page opens popover to configure monthly capacity limits per function (Studio/Email/Web), stored in localStorage. Summary rows at bottom of calendar show usage counts per month with color-coded warnings (yellow at 80%, red with alert icon at 100%)

## Approval Workflow
- Submissions within deadline window are auto-approved (approvalStatus = "approved")
- Submissions outside deadline window get approvalStatus = "pending" and require admin review
- Admin can approve, deny, or send back submissions with feedback notes (adminNotes)
- Deny requires mandatory adminNotes explaining the reason
- Sent back submissions appear in department user's home page for revision
- Denied submissions appear in department user's home page with reason shown
- UK financial year (April-March): Q1=Apr-Jun, Q2=Jul-Sep, Q3=Oct-Dec, Q4=Jan-Mar

## Studio Brief Integration
- "Brief Studio" button appears on submissions that have "Studio" in functionsRequired
- Available in both admin All Submissions dialog and department home detail dialog
- Opens a form pre-filled with submission data (activity, department, dates, studio details)
- User can set priority, t-shirt size, copy required, and adjust dates before sending
- Sends brief as a new project to the external Studio Planner app via server-side proxy (POST /api/studio-brief)
- Studio Planner: https://studio-planner-anthony.replit.app

## Project Structure
- `shared/schema.ts` - Drizzle schema for departments, submissions, and planning_deadlines
- `server/db.ts` - Database connection
- `server/storage.ts` - Storage layer (DatabaseStorage class)
- `server/routes.ts` - API routes
- `server/seed.ts` - Database seeding with realistic Anthony Nolan data
- `client/src/App.tsx` - Two routers: AdminRouter and DeptRouter
- `client/src/lib/department-context.tsx` - Department/admin context with localStorage
- `client/src/pages/department-select.tsx` - Landing page for dept/admin selection
- `client/src/pages/department-home.tsx` - Department user home (their submissions, organized by approval status)
- `client/src/pages/submit-request.tsx` - Request form with duplicate, edit & add-another support
- `client/src/pages/dashboard.tsx` - Admin planning dashboard with pending approval count
- `client/src/pages/submissions.tsx` - Admin all-submissions view with approval status badges
- `client/src/pages/calendar.tsx` - Admin calendar planning view (weekly columns grouped under months, matching Excel work mapping format)
- `client/src/pages/approvals.tsx` - Admin approval queue for reviewing late submissions
- `client/src/pages/deadlines.tsx` - Admin deadline management by financial year
- `client/src/components/app-sidebar.tsx` - Context-aware sidebar (dept vs admin nav, pending count badge)
- `client/src/components/studio-brief-dialog.tsx` - "Brief Studio" dialog that sends briefs to the external Studio Planner app

## Departments
Brand, CT&LS, EDI, Finance, Fundraising, Marketing, Patient Information, Patient Services, People Team, PPA, Register Development, Strategy & Planning, Youth & Supporter

## Database Schema
- **submissions**: id, departmentId, activity, deliveryDate, startDate (optional, yyyy-MM-dd), endDate (optional, yyyy-MM-dd), workType, scope, functionsRequired, status, approvalStatus (approved/pending/sent_back/denied), adminNotes, emailDetails, webDetails, studioDetails, generalNotes, submittedBy, createdAt, updatedAt
- **departments**: id, name, division
- **planning_deadlines**: id, quarter (Q1-Q4), financialYear, deadlineDate, description, isActive, createdAt

## API Endpoints
- GET /api/departments - List all departments
- GET /api/departments/:id - Get single department
- GET /api/submissions - List all submissions (filterable by departmentId query param)
- GET /api/submissions/:id - Get single submission
- POST /api/submissions - Create new submission
- PATCH /api/submissions/:id - Update submission (including approval status changes)
- DELETE /api/submissions/:id - Delete submission
- GET /api/deadlines - List all deadlines
- GET /api/deadlines/active - Get currently active deadlines
- POST /api/deadlines - Create deadline
- PATCH /api/deadlines/:id - Update deadline
- DELETE /api/deadlines/:id - Delete deadline
- POST /api/studio-brief - Proxy to Studio Planner app (forwards brief as project to https://studio-planner-anthony.replit.app/api/projects)
