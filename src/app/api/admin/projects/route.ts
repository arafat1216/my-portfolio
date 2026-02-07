import { NextResponse } from "next/server";
import { connectDb } from "@/lib/db";
import { Project } from "@/lib/models/Project";
import { requireAdminEmail } from "@/lib/admin";

export const runtime = "nodejs";

export async function GET() {
  await connectDb();
  const projects = await Project.find().sort({ createdAt: -1 });
  return NextResponse.json(projects);
}

export async function POST(request: Request) {
  const admin = await requireAdminEmail();
  if (!admin) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const data = await request.json();
  await connectDb();
  const created = await Project.create(data);
  return NextResponse.json(created);
}
