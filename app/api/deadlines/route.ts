import { NextResponse } from "next/server";
import { storage } from "@server/storage";
import { insertDeadlineSchema } from "@shared/schema";
import { ensureInitialized } from "@server/setup";

export async function GET() {
  await ensureInitialized();
  const deadlines = await storage.getDeadlines();
  return NextResponse.json(deadlines);
}

export async function POST(req: Request) {
  await ensureInitialized();
  const body = await req.json();
  if (typeof body.deadlineDate === "string") {
    body.deadlineDate = new Date(body.deadlineDate);
  }
  const parsed = insertDeadlineSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ message: parsed.error.message }, { status: 400 });
  }
  const deadline = await storage.createDeadline(parsed.data);
  return NextResponse.json(deadline, { status: 201 });
}
