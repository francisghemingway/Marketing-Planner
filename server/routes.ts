import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertSubmissionSchema, insertDeadlineSchema } from "@shared/schema";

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
    const { startDate, endDate } = parsed.data;
    if (startDate && endDate && endDate < startDate) {
      return res.status(400).json({ message: "End date must be on or after start date" });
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
    const merged = { ...existing, ...parsed.data };
    if (merged.startDate && merged.endDate && merged.endDate < merged.startDate) {
      return res.status(400).json({ message: "End date must be on or after start date" });
    }
    const updated = await storage.updateSubmission(req.params.id, parsed.data);
    res.json(updated);
  });

  app.patch("/api/submissions/:id/approve", async (req, res) => {
    const existing = await storage.getSubmission(req.params.id);
    if (!existing) return res.status(404).json({ message: "Submission not found" });
    const { adminNotes } = req.body || {};
    const updated = await storage.updateSubmission(req.params.id, {
      approvalStatus: "approved",
      adminNotes: adminNotes || null,
    });
    res.json(updated);
  });

  app.patch("/api/submissions/:id/deny", async (req, res) => {
    const existing = await storage.getSubmission(req.params.id);
    if (!existing) return res.status(404).json({ message: "Submission not found" });
    const { adminNotes } = req.body || {};
    if (!adminNotes) {
      return res.status(400).json({ message: "Please provide a reason when denying a request." });
    }
    const updated = await storage.updateSubmission(req.params.id, {
      approvalStatus: "denied",
      status: "Denied",
      adminNotes,
    });
    res.json(updated);
  });

  app.patch("/api/submissions/:id/send-back", async (req, res) => {
    const existing = await storage.getSubmission(req.params.id);
    if (!existing) return res.status(404).json({ message: "Submission not found" });
    const { adminNotes } = req.body || {};
    if (!adminNotes) {
      return res.status(400).json({ message: "Please provide feedback notes when sending back a request." });
    }
    const updated = await storage.updateSubmission(req.params.id, {
      approvalStatus: "sent_back",
      adminNotes,
    });
    res.json(updated);
  });

  app.delete("/api/submissions/:id", async (req, res) => {
    await storage.deleteSubmission(req.params.id);
    res.status(204).send();
  });

  app.get("/api/deadlines", async (_req, res) => {
    const deadlines = await storage.getDeadlines();
    res.json(deadlines);
  });

  app.get("/api/deadlines/active", async (_req, res) => {
    const deadlines = await storage.getActiveDeadlines();
    res.json(deadlines);
  });

  app.post("/api/deadlines", async (req, res) => {
    const body = { ...req.body };
    if (typeof body.deadlineDate === "string") {
      body.deadlineDate = new Date(body.deadlineDate);
    }
    const parsed = insertDeadlineSchema.safeParse(body);
    if (!parsed.success) {
      return res.status(400).json({ message: parsed.error.message });
    }
    const deadline = await storage.createDeadline(parsed.data);
    res.status(201).json(deadline);
  });

  app.patch("/api/deadlines/:id", async (req, res) => {
    const existing = await storage.getDeadline(req.params.id);
    if (!existing) return res.status(404).json({ message: "Deadline not found" });
    const body = { ...req.body };
    if (typeof body.deadlineDate === "string") {
      body.deadlineDate = new Date(body.deadlineDate);
    }
    const parsed = insertDeadlineSchema.partial().safeParse(body);
    if (!parsed.success) {
      return res.status(400).json({ message: parsed.error.message });
    }
    const updated = await storage.updateDeadline(req.params.id, parsed.data);
    res.json(updated);
  });

  app.delete("/api/deadlines/:id", async (req, res) => {
    await storage.deleteDeadline(req.params.id);
    res.status(204).send();
  });

  app.get("/api/studio-briefs", async (req, res) => {
    const { clientName } = req.query;
    try {
      const response = await fetch("https://studio-planner-anthony.replit.app/api/projects");
      if (!response.ok) {
        return res.status(response.status).json({ message: "Failed to fetch from Studio Planner" });
      }
      const projects = await response.json();
      if (clientName && typeof clientName === "string") {
        const filtered = projects.filter(
          (p: any) => p.clientName?.toLowerCase() === clientName.toLowerCase()
        );
        return res.json(filtered);
      }
      res.json(projects);
    } catch (err: any) {
      res.status(500).json({ message: err.message || "Failed to fetch studio briefs" });
    }
  });

  app.post("/api/studio-brief", async (req, res) => {
    const { name, description, brief, status, priority, tshirtSize, copyRequired, clientName } = req.body || {};
    if (!name || typeof name !== "string") {
      return res.status(400).json({ message: "Project name is required" });
    }
    const payload = {
      name,
      description: description || null,
      brief: brief || null,
      status: status || "not-started",
      priority: ["low", "medium", "high", "urgent"].includes(priority) ? priority : "medium",
      tshirtSize: tshirtSize || null,
      copyRequired: !!copyRequired,
      startDate: null,
      dueDate: null,
      clientName: clientName || null,
    };
    try {
      const response = await fetch("https://studio-planner-anthony.replit.app/api/projects", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      if (!response.ok) {
        const text = await response.text();
        return res.status(response.status).json({ message: text });
      }
      const data = await response.json();
      res.status(201).json(data);
    } catch (err: any) {
      res.status(500).json({ message: err.message || "Failed to send brief to Studio Planner" });
    }
  });

  return httpServer;
}
