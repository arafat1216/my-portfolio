import mongoose, { Schema } from "mongoose";

export type SkillCategory = {
  name: string;
  items: string[];
};

export type ExperienceItem = {
  role: string;
  company: string;
  impact: string;
  tech: string[];
};

export type SiteDoc = {
  name: string;
  role: string;
  specialization: string;
  intro: string;
  ctaPrimaryLabel: string;
  ctaPrimaryHref: string;
  ctaSecondaryLabel: string;
  ctaSecondaryHref: string;
  photoUrl?: string;
  resumeUrl?: string;
  about: string;
  industries: string[];
  highlights: string[];
  story: string;
  skills: SkillCategory[];
  experience: ExperienceItem[];
  contactEmail: string;
  contactLinkedIn?: string;
  contactGitHub?: string;
  location?: string;
  updatedAt: Date;
  createdAt: Date;
};

const SkillCategorySchema = new Schema<SkillCategory>(
  {
    name: { type: String, required: true },
    items: [{ type: String }],
  },
  { _id: false }
);

const ExperienceSchema = new Schema<ExperienceItem>(
  {
    role: { type: String, required: true },
    company: { type: String, required: true },
    impact: { type: String, required: true },
    tech: [{ type: String }],
  },
  { _id: false }
);

const SiteSchema = new Schema<SiteDoc>(
  {
    name: { type: String, default: "Your Name" },
    role: { type: String, default: "Full Stack Software Engineer" },
    specialization: { type: String, default: "React + Node.js Developer" },
    intro: {
      type: String,
      default:
        "I build scalable web applications and backend systems using JavaScript, TypeScript, and cloud technologies.",
    },
    ctaPrimaryLabel: { type: String, default: "View Projects" },
    ctaPrimaryHref: { type: String, default: "/projects" },
    ctaSecondaryLabel: { type: String, default: "Contact Me" },
    ctaSecondaryHref: { type: String, default: "/contact" },
    photoUrl: { type: String, default: "" },
    resumeUrl: { type: String, default: "" },
    about: {
      type: String,
      default:
        "I am a software engineer focused on building cloud-based applications and reliable backend systems.",
    },
    industries: [{ type: String, default: [] }],
    highlights: [{ type: String, default: [] }],
    story: {
      type: String,
      default:
        "Short personal story about what you build and why you enjoy it.",
    },
    skills: { type: [SkillCategorySchema], default: [] },
    experience: { type: [ExperienceSchema], default: [] },
    contactEmail: { type: String, default: "you@example.com" },
    contactLinkedIn: { type: String, default: "" },
    contactGitHub: { type: String, default: "" },
    location: { type: String, default: "" },
  },
  { timestamps: true }
);

export const Site =
  mongoose.models.Site ?? mongoose.model<SiteDoc>("Site", SiteSchema);
