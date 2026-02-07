"use client";

import { useEffect, useState } from "react";

type ProjectFormState = {
  _id?: string;
  title: string;
  slug: string;
  summary: string;
  description: string;
  techStack: string[];
  problem: string;
  features: string[];
  challenges: string;
  solutions: string;
  githubUrl: string;
  demoUrl: string;
  screenshots: string[];
  featured: boolean;
};

const emptyState: ProjectFormState = {
  title: "",
  slug: "",
  summary: "",
  description: "",
  techStack: [],
  problem: "",
  features: [],
  challenges: "",
  solutions: "",
  githubUrl: "",
  demoUrl: "",
  screenshots: [],
  featured: false,
};

export default function ProjectForm({ id }: { id?: string }) {
  const [form, setForm] = useState<ProjectFormState>(emptyState);
  const [loading, setLoading] = useState(Boolean(id));
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");

  useEffect(() => {
    if (!id) return;
    async function load() {
      const res = await fetch(`/api/admin/projects/${id}`, { cache: "no-store" });
      const data = await res.json();
      setForm({ ...emptyState, ...data });
      setLoading(false);
    }
    load();
  }, [id]);

  function update<K extends keyof ProjectFormState>(
    key: K,
    value: ProjectFormState[K]
  ) {
    setForm((prev) => ({ ...prev, [key]: value }));
  }

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSaving(true);
    setMessage("");

    const payload = { ...form };
    const res = await fetch(
      id ? `/api/admin/projects/${id}` : "/api/admin/projects",
      {
        method: id ? "PUT" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      }
    );

    if (res.ok) {
      const data = await res.json();
      setForm({ ...form, _id: data._id });
      setMessage("Saved");
    } else {
      setMessage("Save failed");
    }
    setSaving(false);
  }

  function toLines(value: string[]) {
    return value.join("\n");
  }

  function fromLines(value: string) {
    return value
      .split("\n")
      .map((line) => line.trim())
      .filter(Boolean);
  }

  async function handleUpload(event: React.ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    if (!file) return;

    const body = new FormData();
    body.append("file", file);

    const res = await fetch("/api/admin/upload", {
      method: "POST",
      body,
    });

    if (!res.ok) {
      setMessage("Upload failed");
      return;
    }

    const data = await res.json();
    update("screenshots", [...form.screenshots, data.url]);
  }

  if (loading) {
    return <p className="text-zinc-400">Loading...</p>;
  }

  return (
    <form onSubmit={onSubmit} className="space-y-6">
      <section className="rounded-2xl border border-zinc-800 bg-zinc-900 p-6">
        <div className="grid gap-4 md:grid-cols-2">
          <label className="text-sm text-zinc-300">
            Title
            <input
              value={form.title}
              onChange={(event) => update("title", event.target.value)}
              className="mt-2 w-full rounded-lg border border-zinc-700 bg-zinc-950 px-3 py-2"
              required
            />
          </label>
          <label className="text-sm text-zinc-300">
            Slug
            <input
              value={form.slug}
              onChange={(event) => update("slug", event.target.value)}
              className="mt-2 w-full rounded-lg border border-zinc-700 bg-zinc-950 px-3 py-2"
              placeholder="task-management-app-react-node"
              required
            />
          </label>
        </div>
        <label className="mt-4 block text-sm text-zinc-300">
          Summary
          <textarea
            value={form.summary}
            onChange={(event) => update("summary", event.target.value)}
            className="mt-2 w-full rounded-lg border border-zinc-700 bg-zinc-950 px-3 py-2"
            rows={3}
            required
          />
        </label>
        <label className="mt-4 block text-sm text-zinc-300">
          Description
          <textarea
            value={form.description}
            onChange={(event) => update("description", event.target.value)}
            className="mt-2 w-full rounded-lg border border-zinc-700 bg-zinc-950 px-3 py-2"
            rows={4}
            required
          />
        </label>
        <label className="mt-4 block text-sm text-zinc-300">
          Tech Stack (one per line)
          <textarea
            value={toLines(form.techStack)}
            onChange={(event) => update("techStack", fromLines(event.target.value))}
            className="mt-2 w-full rounded-lg border border-zinc-700 bg-zinc-950 px-3 py-2"
            rows={3}
          />
        </label>
      </section>

      <section className="rounded-2xl border border-zinc-800 bg-zinc-900 p-6">
        <label className="block text-sm text-zinc-300">
          Problem Solved
          <textarea
            value={form.problem}
            onChange={(event) => update("problem", event.target.value)}
            className="mt-2 w-full rounded-lg border border-zinc-700 bg-zinc-950 px-3 py-2"
            rows={3}
            required
          />
        </label>
        <label className="mt-4 block text-sm text-zinc-300">
          Key Features (one per line)
          <textarea
            value={toLines(form.features)}
            onChange={(event) => update("features", fromLines(event.target.value))}
            className="mt-2 w-full rounded-lg border border-zinc-700 bg-zinc-950 px-3 py-2"
            rows={4}
          />
        </label>
        <label className="mt-4 block text-sm text-zinc-300">
          Challenges
          <textarea
            value={form.challenges}
            onChange={(event) => update("challenges", event.target.value)}
            className="mt-2 w-full rounded-lg border border-zinc-700 bg-zinc-950 px-3 py-2"
            rows={3}
            required
          />
        </label>
        <label className="mt-4 block text-sm text-zinc-300">
          Solutions
          <textarea
            value={form.solutions}
            onChange={(event) => update("solutions", event.target.value)}
            className="mt-2 w-full rounded-lg border border-zinc-700 bg-zinc-950 px-3 py-2"
            rows={3}
            required
          />
        </label>
      </section>

      <section className="rounded-2xl border border-zinc-800 bg-zinc-900 p-6">
        <div className="grid gap-4 md:grid-cols-2">
          <label className="text-sm text-zinc-300">
            GitHub URL
            <input
              value={form.githubUrl}
              onChange={(event) => update("githubUrl", event.target.value)}
              className="mt-2 w-full rounded-lg border border-zinc-700 bg-zinc-950 px-3 py-2"
            />
          </label>
          <label className="text-sm text-zinc-300">
            Live Demo URL
            <input
              value={form.demoUrl}
              onChange={(event) => update("demoUrl", event.target.value)}
              className="mt-2 w-full rounded-lg border border-zinc-700 bg-zinc-950 px-3 py-2"
            />
          </label>
        </div>
        <label className="mt-4 block text-sm text-zinc-300">
          Upload Screenshot
          <input
            type="file"
            accept="image/*"
            onChange={handleUpload}
            className="mt-2 w-full text-sm"
          />
        </label>
        {form.screenshots.length ? (
          <ul className="mt-3 space-y-1 text-sm text-zinc-400">
            {form.screenshots.map((shot) => (
              <li key={shot}>{shot}</li>
            ))}
          </ul>
        ) : null}
        <label className="mt-4 flex items-center gap-2 text-sm text-zinc-300">
          <input
            type="checkbox"
            checked={form.featured}
            onChange={(event) => update("featured", event.target.checked)}
          />
          Featured project
        </label>
      </section>

      <div className="flex items-center gap-4">
        <button
          type="submit"
          disabled={saving}
          className="rounded-full bg-white px-6 py-2 text-sm font-semibold text-zinc-950 disabled:opacity-70"
        >
          {saving ? "Saving..." : "Save Project"}
        </button>
        {message ? <span className="text-sm text-zinc-400">{message}</span> : null}
      </div>
    </form>
  );
}
