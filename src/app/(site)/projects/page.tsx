import Link from "next/link";
import { getAllProjects } from "@/lib/site";

export default async function ProjectsPage() {
  const projects = await getAllProjects();

  return (
    <div className="px-6 py-16">
      <div className="mx-auto w-full max-w-6xl">
        <h1 className="text-3xl font-semibold">Projects Portfolio</h1>
        <p className="mt-4 text-zinc-600">
          SEO-optimized case studies and project pages.
        </p>
        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {projects.map((project: {
            _id: { toString(): string };
            title: string;
            summary: string;
            techStack: string[];
            slug: string;
            featured: boolean;
          }) => (
            <Link
              key={project._id.toString()}
              href={`/projects/${project.slug}`}
              className="rounded-2xl border border-zinc-200 bg-white p-6 transition hover:-translate-y-1 hover:border-zinc-300"
            >
              <div className="flex items-center justify-between">
                <h2 className="text-xl font-semibold">{project.title}</h2>
                {project.featured ? (
                  <span className="rounded-full border border-emerald-400/50 px-2 py-1 text-xs text-emerald-500">
                    Featured
                  </span>
                ) : null}
              </div>
              <p className="mt-3 text-sm text-zinc-600">{project.summary}</p>
              <p className="mt-4 text-xs uppercase tracking-[0.2em] text-zinc-400">
                {project.techStack.slice(0, 4).join(" • ")}
              </p>
            </Link>
          ))}
          {!projects.length ? (
            <div className="rounded-2xl border border-dashed border-zinc-300 bg-white p-6 text-sm text-zinc-500">
              Add projects in the admin dashboard.
            </div>
          ) : null}
        </div>
      </div>
    </div>
  );
}
