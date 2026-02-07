import { NextResponse, NextRequest } from "next/server";
import { connectDb } from "@/lib/db";
import { Project } from "@/lib/models/Project";
import { requireAdminEmail } from "@/lib/admin";

export const runtime = "nodejs";

type Params = { params: Promise<{ id: string }> };

export async function GET(_request: NextRequest, { params }: Params) {
  const { id } = await params;
  await connectDb();
  const project = await Project.findById(id);
  if (!project) {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }
  return NextResponse.json(project);
}

export async function PUT(request: NextRequest, { params }: Params) {
  const admin = await requireAdminEmail();
  if (!admin) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const data = await request.json();
  await connectDb();
  const { id } = await params;
  const updated = await Project.findByIdAndUpdate(id, data, {
    new: true,
  });
  if (!updated) {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }
  return NextResponse.json(updated);
}

export async function DELETE(_request: NextRequest, { params }: Params) {
  const admin = await requireAdminEmail();
  if (!admin) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  await connectDb();
  const { id } = await params;
  const deleted = await Project.findByIdAndDelete(id);
  if (!deleted) {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }
  return NextResponse.json({ ok: true });
}
