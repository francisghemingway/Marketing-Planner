import { NextResponse } from "next/server";
import { storage } from "@server/storage";
import { ensureInitialized } from "@server/setup";

type Params = Promise<{ id: string }>;

export async function GET(_req: Request, { params }: { params: Params }) {
  await ensureInitialized();
  const { id } = await params;
  const dept = await storage.getDepartment(id);
  if (!dept) return NextResponse.json({ message: "Department not found" }, { status: 404 });
  return NextResponse.json(dept);
}
