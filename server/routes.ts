import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertSubmissionSchema } from "@shared/schema";

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {

  app.get("/api/departments", async (_req, res) => {
    const departments = await storage.getDepartments();
    res.json(departments);
  });

  app.get("/api/departments/:id", async (req, res) => {
    const dept = await storage.getDepartment(req.params.id);
    if (!dept) return res.status(404).json({ message: "Department not found" });
    res.json(dept);
  });

  app.get("/api/submissions", async (_req, res) => {
    const subs = await storage.getSubmissions();
    res.json(subs);
  });

  app.get("/api/submissions/:id", async (req, res) => {
    const sub = await storage.getSubmission(req.params.id);
    if (!sub) return res.status(404).json({ message: "Submission not found" });
    res.json(sub);
  });

  app.post("/api/submissions", async (req, res) => {
    const parsed = insertSubmissionSchema.safeParse(req.body);
    if (!parsed.success) {
      return res.status(400).json({ message: parsed.error.message });
    }
    const sub = await storage.createSubmission(parsed.data);
    res.status(201).json(sub);
  });

  app.patch("/api/submissions/:id", async (req, res) => {
    const existing = await storage.getSubmission(req.params.id);
    if (!existing) return res.status(404).json({ message: "Submission not found" });
    const parsed = insertSubmissionSchema.partial().safeParse(req.body);
    if (!parsed.success) {
      return res.status(400).json({ message: parsed.error.message });
    }
    const updated = await storage.updateSubmission(req.params.id, parsed.data);
    res.json(updated);
  });

  app.delete("/api/submissions/:id", async (req, res) => {
    await storage.deleteSubmission(req.params.id);
    res.status(204).send();
  });

  return httpServer;
}
