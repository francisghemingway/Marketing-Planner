import { NextResponse } from "next/server";
import { storage } from "@server/storage";
import { ensureInitialized } from "@server/setup";

export async function GET() {
  await ensureInitialized();
  const departments = await storage.getDepartments();
  return NextResponse.json(departments);
}
