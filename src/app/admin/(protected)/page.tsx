import Link from "next/link";

export default function AdminPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-semibold">Admin Dashboard</h1>
        <p className="mt-2 text-zinc-400">
          Manage site content, projects, and uploads.
        </p>
      </div>
      <div className="grid gap-4 md:grid-cols-2">
        <Link
          href="/admin/site"
          className="rounded-2xl border border-zinc-800 bg-zinc-900 p-6 hover:border-zinc-500"
        >
          <h2 className="text-xl font-semibold">Site Content</h2>
          <p className="mt-2 text-sm text-zinc-400">
            Edit homepage, about, skills, experience, resume, and contact.
          </p>
        </Link>
        <Link
          href="/admin/projects"
          className="rounded-2xl border border-zinc-800 bg-zinc-900 p-6 hover:border-zinc-500"
        >
          <h2 className="text-xl font-semibold">Projects</h2>
          <p className="mt-2 text-sm text-zinc-400">
            Create, update, and feature portfolio projects.
          </p>
        </Link>
      </div>
    </div>
  );
}
