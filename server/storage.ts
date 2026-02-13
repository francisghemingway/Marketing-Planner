import {
  type Department, type InsertDepartment,
  type Submission, type InsertSubmission,
  departments, submissions,
} from "@shared/schema";
import { db } from "./db";
import { eq } from "drizzle-orm";

export interface IStorage {
  getDepartments(): Promise<Department[]>;
  getDepartment(id: string): Promise<Department | undefined>;
  createDepartment(dept: InsertDepartment): Promise<Department>;
  getSubmissions(): Promise<Submission[]>;
  getSubmission(id: string): Promise<Submission | undefined>;
  getSubmissionsByDepartment(departmentId: string): Promise<Submission[]>;
  createSubmission(sub: InsertSubmission): Promise<Submission>;
  updateSubmission(id: string, sub: Partial<InsertSubmission>): Promise<Submission | undefined>;
  deleteSubmission(id: string): Promise<void>;
}

export class DatabaseStorage implements IStorage {
  async getDepartments(): Promise<Department[]> {
    return db.select().from(departments);
  }

  async getDepartment(id: string): Promise<Department | undefined> {
    const [dept] = await db.select().from(departments).where(eq(departments.id, id));
    return dept;
  }

  async createDepartment(dept: InsertDepartment): Promise<Department> {
    const [created] = await db.insert(departments).values(dept).returning();
    return created;
  }

  async getSubmissions(): Promise<Submission[]> {
    return db.select().from(submissions);
  }

  async getSubmission(id: string): Promise<Submission | undefined> {
    const [sub] = await db.select().from(submissions).where(eq(submissions.id, id));
    return sub;
  }

  async getSubmissionsByDepartment(departmentId: string): Promise<Submission[]> {
    return db.select().from(submissions).where(eq(submissions.departmentId, departmentId));
  }

  async createSubmission(sub: InsertSubmission): Promise<Submission> {
    const [created] = await db.insert(submissions).values(sub).returning();
    return created;
  }

  async updateSubmission(id: string, sub: Partial<InsertSubmission>): Promise<Submission | undefined> {
    const [updated] = await db.update(submissions).set(sub).where(eq(submissions.id, id)).returning();
    return updated;
  }

  async deleteSubmission(id: string): Promise<void> {
    await db.delete(submissions).where(eq(submissions.id, id));
  }
}

export const storage = new DatabaseStorage();
