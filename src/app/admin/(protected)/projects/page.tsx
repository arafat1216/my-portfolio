import ProjectsList from "./projects-list";

export default function AdminProjectsPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-semibold">Projects</h1>
          <p className="mt-2 text-zinc-400">
            Create and manage portfolio projects.
          </p>
        </div>
        <a
          href="/admin/projects/new"
          className="rounded-full bg-white px-5 py-2 text-sm font-semibold text-zinc-950"
        >
          New Project
        </a>
      </div>
      <ProjectsList />
    </div>
  );
}
