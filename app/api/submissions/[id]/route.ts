import { NextResponse } from "next/server";
import { storage } from "@server/storage";
import { insertSubmissionSchema } from "@shared/schema";
import { ensureInitialized } from "@server/setup";

type Params = Promise<{ id: string }>;

export async function GET(_req: Request, { params }: { params: Params }) {
  await ensureInitialized();
  const { id } = await params;
  const sub = await storage.getSubmission(id);
  if (!sub) return NextResponse.json({ message: "Submission not found" }, { status: 404 });
  return NextResponse.json(sub);
}

export async function PATCH(req: Request, { params }: { params: Params }) {
  await ensureInitialized();
  const { id } = await params;
  const existing = await storage.getSubmission(id);
  if (!existing) return NextResponse.json({ message: "Submission not found" }, { status: 404 });
  const body = await req.json();
  const parsed = insertSubmissionSchema.partial().safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ message: parsed.error.message }, { status: 400 });
  }
  const merged = { ...existing, ...parsed.data };
  if (merged.startDate && merged.endDate && merged.endDate < merged.startDate) {
    return NextResponse.json({ message: "End date must be on or after start date" }, { status: 400 });
  }
  const updated = await storage.updateSubmission(id, parsed.data);
  return NextResponse.json(updated);
}

export async function DELETE(_req: Request, { params }: { params: Params }) {
  await ensureInitialized();
  const { id } = await params;
  await storage.deleteSubmission(id);
  return new Response(null, { status: 204 });
}
