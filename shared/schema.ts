import { sql } from "drizzle-orm";
import { pgTable, text, varchar, timestamp, boolean, date } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const departments = pgTable("departments", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  name: text("name").notNull().unique(),
  division: text("division").notNull(),
});

export const insertDepartmentSchema = createInsertSchema(departments).omit({ id: true });
export type InsertDepartment = z.infer<typeof insertDepartmentSchema>;
export type Department = typeof departments.$inferSelect;

export const submissions = pgTable("submissions", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  departmentId: varchar("department_id").notNull(),
  activity: text("activity").notNull(),
  deliveryDate: text("delivery_date").notNull(),
  workType: text("work_type").notNull(),
  scope: text("scope").notNull(),
  functionsRequired: text("functions_required").array().notNull(),
  status: text("status").notNull(),
  approvalStatus: text("approval_status").notNull().default("approved"),
  adminNotes: text("admin_notes"),
  emailDetails: text("email_details"),
  webDetails: text("web_details"),
  studioDetails: text("studio_details"),
  startDate: text("start_date"),
  endDate: text("end_date"),
  generalNotes: text("general_notes"),
  submittedBy: text("submitted_by"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

export const insertSubmissionSchema = createInsertSchema(submissions).omit({ id: true, createdAt: true, updatedAt: true });
export type InsertSubmission = z.infer<typeof insertSubmissionSchema>;
export type Submission = typeof submissions.$inferSelect;

export const planningDeadlines = pgTable("planning_deadlines", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  quarter: text("quarter").notNull(),
  financialYear: text("financial_year").notNull(),
  deadlineDate: timestamp("deadline_date").notNull(),
  description: text("description"),
  isActive: boolean("is_active").notNull().default(true),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const insertDeadlineSchema = createInsertSchema(planningDeadlines).omit({ id: true, createdAt: true });
export type InsertDeadline = z.infer<typeof insertDeadlineSchema>;
export type PlanningDeadline = typeof planningDeadlines.$inferSelect;
