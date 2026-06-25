import { NextResponse } from "next/server";
import { storage } from "@server/storage";
import { ensureInitialized } from "@server/setup";

type Params = Promise<{ id: string }>;

export async function PATCH(req: Request, { params }: { params: Params }) {
  await ensureInitialized();
  const { id } = await params;
  const existing = await storage.getSubmission(id);
  if (!existing) return NextResponse.json({ message: "Submission not found" }, { status: 404 });
  const body = await req.json().catch(() => ({}));
  const { adminNotes } = body || {};
  if (!adminNotes) {
    return NextResponse.json({ message: "Please provide feedback notes when sending back a request." }, { status: 400 });
  }
  const updated = await storage.updateSubmission(id, {
    approvalStatus: "sent_back",
    adminNotes,
  });
  return NextResponse.json(updated);
}
