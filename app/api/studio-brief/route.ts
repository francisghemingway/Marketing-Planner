import { NextResponse } from "next/server";

export async function POST(req: Request) {
  const body = await req.json().catch(() => ({}));
  const { name, description, brief, status, priority, tshirtSize, copyRequired, clientName } = body || {};
  if (!name || typeof name !== "string") {
    return NextResponse.json({ message: "Project name is required" }, { status: 400 });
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
      return NextResponse.json({ message: text }, { status: response.status });
    }
    const data = await response.json();
    return NextResponse.json(data, { status: 201 });
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : "Failed to send brief to Studio Planner";
    return NextResponse.json({ message }, { status: 500 });
  }
}
