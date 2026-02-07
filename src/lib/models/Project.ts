import mongoose, { Schema } from "mongoose";

export type ProjectDoc = {
  title: string;
  slug: string;
  summary: string;
  description: string;
  techStack: string[];
  problem: string;
  features: string[];
  challenges: string;
  solutions: string;
  githubUrl?: string;
  demoUrl?: string;
  screenshots: string[];
  featured: boolean;
  createdAt: Date;
  updatedAt: Date;
};

const ProjectSchema = new Schema<ProjectDoc>(
  {
    title: { type: String, required: true },
    slug: { type: String, required: true, unique: true },
    summary: { type: String, required: true },
    description: { type: String, required: true },
    techStack: [{ type: String }],
    problem: { type: String, required: true },
    features: [{ type: String }],
    challenges: { type: String, required: true },
    solutions: { type: String, required: true },
    githubUrl: { type: String, default: "" },
    demoUrl: { type: String, default: "" },
    screenshots: [{ type: String }],
    featured: { type: Boolean, default: false },
  },
  { timestamps: true }
);

export const Project =
  mongoose.models.Project ??
  mongoose.model<ProjectDoc>("Project", ProjectSchema);
