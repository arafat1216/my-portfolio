import { connectDb } from "@/lib/db";
import { Site } from "@/lib/models/Site";
import { Project } from "@/lib/models/Project";
import { unstable_noStore as noStore } from "next/cache";

const hasMongo = Boolean(process.env.MONGODB_URI);

export async function getSiteSettings() {
  noStore();
  if (!hasMongo) {
    return null;
  }
  await connectDb();
  let site = await Site.findOne();
  if (!site) {
    site = await Site.create({});
  }
  return site;
}

export async function getFeaturedProjects() {
  noStore();
  if (!hasMongo) {
    return [];
  }
  await connectDb();
  return Project.find({ featured: true }).sort({ createdAt: -1 }).limit(3);
}

export async function getAllProjects() {
  noStore();
  if (!hasMongo) {
    return [];
  }
  await connectDb();
  return Project.find().sort({ createdAt: -1 });
}

export async function getProjectBySlug(slug: string) {
  noStore();
  if (!hasMongo) {
    return null;
  }
  await connectDb();
  return Project.findOne({ slug });
}
