"use client";

import { useEffect, useState } from "react";

type ProjectItem = {
  _id: string;
  title: string;
  slug: string;
  featured: boolean;
};

export default function ProjectsList() {
  const [projects, setProjects] = useState<ProjectItem[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function load() {
      const res = await fetch("/api/admin/projects", { cache: "no-store" });
      const data = await res.json();
      setProjects(data);
      setLoading(false);
    }
    load();
  }, []);

  async function handleDelete(id: string) {
    const ok = confirm("Delete this project?");
    if (!ok) return;
    await fetch(`/api/admin/projects/${id}`, { method: "DELETE" });
    setProjects((prev) => prev.filter((project) => project._id !== id));
  }

  if (loading) {
    return <p className="text-zinc-400">Loading...</p>;
  }

  if (!projects.length) {
    return <p className="text-zinc-400">No projects yet.</p>;
  }

  return (
    <div className="space-y-3">
      {projects.map((project) => (
        <div
          key={project._id}
          className="flex flex-col gap-3 rounded-2xl border border-zinc-800 bg-zinc-900 p-5 md:flex-row md:items-center md:justify-between"
        >
          <div>
            <h3 className="text-lg font-semibold">{project.title}</h3>
            <p className="text-sm text-zinc-400">/{project.slug}</p>
            {project.featured ? (
              <span className="mt-2 inline-block rounded-full border border-emerald-500/40 px-2 py-1 text-xs text-emerald-300">
                Featured
              </span>
            ) : null}
          </div>
          <div className="flex items-center gap-3 text-sm">
            <a
              href={`/admin/projects/${project._id}`}
              className="rounded-full border border-zinc-700 px-4 py-2 hover:border-zinc-400"
            >
              Edit
            </a>
            <button
              onClick={() => handleDelete(project._id)}
              className="rounded-full border border-red-400/60 px-4 py-2 text-red-200 hover:border-red-300"
            >
              Delete
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}
