import { NextResponse } from "next/server";
import { storage } from "@server/storage";
import { ensureInitialized } from "@server/setup";

export async function GET() {
  await ensureInitialized();
  const deadlines = await storage.getActiveDeadlines();
  return NextResponse.json(deadlines);
}
