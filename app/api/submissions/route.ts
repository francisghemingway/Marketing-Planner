import { NextResponse } from "next/server";
import { storage } from "@server/storage";
import { insertSubmissionSchema } from "@shared/schema";
import { ensureInitialized } from "@server/setup";

export async function GET() {
  await ensureInitialized();
  const subs = await storage.getSubmissions();
  return NextResponse.json(subs);
}

export async function POST(req: Request) {
  await ensureInitialized();
  const body = await req.json();
  const parsed = insertSubmissionSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ message: parsed.error.message }, { status: 400 });
  }
  const { startDate, endDate } = parsed.data;
  if (startDate && endDate && endDate < startDate) {
    return NextResponse.json({ message: "End date must be on or after start date" }, { status: 400 });
  }
  const sub = await storage.createSubmission(parsed.data);
  return NextResponse.json(sub, { status: 201 });
}
