import { NextResponse } from "next/server";
import { storage } from "@server/storage";
import { insertDeadlineSchema } from "@shared/schema";
import { ensureInitialized } from "@server/setup";

type Params = Promise<{ id: string }>;

export async function PATCH(req: Request, { params }: { params: Params }) {
  await ensureInitialized();
  const { id } = await params;
  const existing = await storage.getDeadline(id);
  if (!existing) return NextResponse.json({ message: "Deadline not found" }, { status: 404 });
  const body = await req.json();
  if (typeof body.deadlineDate === "string") {
    body.deadlineDate = new Date(body.deadlineDate);
  }
  const parsed = insertDeadlineSchema.partial().safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ message: parsed.error.message }, { status: 400 });
  }
  const updated = await storage.updateDeadline(id, parsed.data);
  return NextResponse.json(updated);
}

export async function DELETE(_req: Request, { params }: { params: Params }) {
  await ensureInitialized();
  const { id } = await params;
  await storage.deleteDeadline(id);
  return new Response(null, { status: 204 });
}
