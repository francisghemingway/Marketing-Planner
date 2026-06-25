import { NextResponse } from "next/server";

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const clientName = searchParams.get("clientName");
  try {
    const response = await fetch("https://studio-planner-anthony.replit.app/api/projects");
    if (!response.ok) {
      return NextResponse.json({ message: "Failed to fetch from Studio Planner" }, { status: response.status });
    }
    const projects = await response.json();
    if (clientName) {
      const filtered = projects.filter(
        (p: { clientName?: string }) => p.clientName?.toLowerCase() === clientName.toLowerCase()
      );
      return NextResponse.json(filtered);
    }
    return NextResponse.json(projects);
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : "Failed to fetch studio briefs";
    return NextResponse.json({ message }, { status: 500 });
  }
}
