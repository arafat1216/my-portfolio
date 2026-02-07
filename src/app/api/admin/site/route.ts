import { NextResponse } from "next/server";
import { connectDb } from "@/lib/db";
import { Site } from "@/lib/models/Site";
import { requireAdminEmail } from "@/lib/admin";

export const runtime = "nodejs";

export async function GET() {
  await connectDb();
  let site = await Site.findOne();
  if (!site) {
    site = await Site.create({});
  }
  return NextResponse.json(site);
}

export async function PUT(request: Request) {
  const admin = await requireAdminEmail();
  if (!admin) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const data = await request.json();
  await connectDb();

  const site = await Site.findOne();
  if (!site) {
    const created = await Site.create(data);
    return NextResponse.json(created);
  }

  Object.assign(site, data);
  await site.save();

  return NextResponse.json(site);
}
