"use client";

import { useEffect, useState } from "react";

type SkillCategory = { name: string; items: string[] };
type ExperienceItem = {
  role: string;
  company: string;
  impact: string;
  tech: string[];
};

type SiteFormState = {
  name: string;
  role: string;
  specialization: string;
  intro: string;
  ctaPrimaryLabel: string;
  ctaPrimaryHref: string;
  ctaSecondaryLabel: string;
  ctaSecondaryHref: string;
  photoUrl: string;
  resumeUrl: string;
  about: string;
  industries: string[];
  highlights: string[];
  story: string;
  skills: SkillCategory[];
  experience: ExperienceItem[];
  contactEmail: string;
  contactLinkedIn: string;
  contactGitHub: string;
  location: string;
};

const emptyState: SiteFormState = {
  name: "",
  role: "",
  specialization: "",
  intro: "",
  ctaPrimaryLabel: "",
  ctaPrimaryHref: "",
  ctaSecondaryLabel: "",
  ctaSecondaryHref: "",
  photoUrl: "",
  resumeUrl: "",
  about: "",
  industries: [],
  highlights: [],
  story: "",
  skills: [],
  experience: [],
  contactEmail: "",
  contactLinkedIn: "",
  contactGitHub: "",
  location: "",
};

export default function SiteForm() {
  const [form, setForm] = useState<SiteFormState>(emptyState);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");

  useEffect(() => {
    async function load() {
      const res = await fetch("/api/admin/site", { cache: "no-store" });
      const data = await res.json();
      setForm({ ...emptyState, ...data });
      setLoading(false);
    }
    load();
  }, []);

  function update<K extends keyof SiteFormState>(
    key: K,
    value: SiteFormState[K]
  ) {
    setForm((prev) => ({ ...prev, [key]: value }));
  }

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSaving(true);
    setMessage("");
    const res = await fetch("/api/admin/site", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });
    if (res.ok) {
      setMessage("Saved");
    } else {
      setMessage("Save failed");
    }
    setSaving(false);
  }

  async function handleUpload(
    event: React.ChangeEvent<HTMLInputElement>,
    field: "photoUrl" | "resumeUrl"
  ) {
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
    update(field, data.url);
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

  if (loading) {
    return <p className="text-zinc-400">Loading...</p>;
  }

  return (
    <form onSubmit={onSubmit} className="space-y-8">
      <section className="rounded-2xl border border-zinc-800 bg-zinc-900 p-6">
        <h2 className="text-xl font-semibold">Homepage</h2>
        <div className="mt-4 grid gap-4 md:grid-cols-2">
          <label className="text-sm text-zinc-300">
            Name
            <input
              value={form.name}
              onChange={(event) => update("name", event.target.value)}
              className="mt-2 w-full rounded-lg border border-zinc-700 bg-zinc-950 px-3 py-2"
            />
          </label>
          <label className="text-sm text-zinc-300">
            Role
            <input
              value={form.role}
              onChange={(event) => update("role", event.target.value)}
              className="mt-2 w-full rounded-lg border border-zinc-700 bg-zinc-950 px-3 py-2"
            />
          </label>
          <label className="text-sm text-zinc-300">
            Specialization
            <input
              value={form.specialization}
              onChange={(event) => update("specialization", event.target.value)}
              className="mt-2 w-full rounded-lg border border-zinc-700 bg-zinc-950 px-3 py-2"
            />
          </label>
          <label className="text-sm text-zinc-300 md:col-span-2">
            Intro
            <textarea
              value={form.intro}
              onChange={(event) => update("intro", event.target.value)}
              className="mt-2 w-full rounded-lg border border-zinc-700 bg-zinc-950 px-3 py-2"
              rows={3}
            />
          </label>
        </div>
        <div className="mt-4 grid gap-4 md:grid-cols-2">
          <label className="text-sm text-zinc-300">
            Primary CTA Label
            <input
              value={form.ctaPrimaryLabel}
              onChange={(event) => update("ctaPrimaryLabel", event.target.value)}
              className="mt-2 w-full rounded-lg border border-zinc-700 bg-zinc-950 px-3 py-2"
            />
          </label>
          <label className="text-sm text-zinc-300">
            Primary CTA Link
            <input
              value={form.ctaPrimaryHref}
              onChange={(event) => update("ctaPrimaryHref", event.target.value)}
              className="mt-2 w-full rounded-lg border border-zinc-700 bg-zinc-950 px-3 py-2"
            />
          </label>
          <label className="text-sm text-zinc-300">
            Secondary CTA Label
            <input
              value={form.ctaSecondaryLabel}
              onChange={(event) => update("ctaSecondaryLabel", event.target.value)}
              className="mt-2 w-full rounded-lg border border-zinc-700 bg-zinc-950 px-3 py-2"
            />
          </label>
          <label className="text-sm text-zinc-300">
            Secondary CTA Link
            <input
              value={form.ctaSecondaryHref}
              onChange={(event) => update("ctaSecondaryHref", event.target.value)}
              className="mt-2 w-full rounded-lg border border-zinc-700 bg-zinc-950 px-3 py-2"
            />
          </label>
        </div>
        <div className="mt-4 grid gap-4 md:grid-cols-2">
          <label className="text-sm text-zinc-300">
            Photo Upload
            <input
              type="file"
              accept="image/*"
              onChange={(event) => handleUpload(event, "photoUrl")}
              className="mt-2 w-full text-sm"
            />
            {form.photoUrl ? (
              <p className="mt-2 text-xs text-zinc-400">{form.photoUrl}</p>
            ) : null}
          </label>
          <label className="text-sm text-zinc-300">
            Resume Upload
            <input
              type="file"
              accept=".pdf"
              onChange={(event) => handleUpload(event, "resumeUrl")}
              className="mt-2 w-full text-sm"
            />
            {form.resumeUrl ? (
              <p className="mt-2 text-xs text-zinc-400">{form.resumeUrl}</p>
            ) : null}
          </label>
        </div>
      </section>

      <section className="rounded-2xl border border-zinc-800 bg-zinc-900 p-6">
        <h2 className="text-xl font-semibold">About</h2>
        <div className="mt-4 grid gap-4">
          <label className="text-sm text-zinc-300">
            Background + What You Build
            <textarea
              value={form.about}
              onChange={(event) => update("about", event.target.value)}
              className="mt-2 w-full rounded-lg border border-zinc-700 bg-zinc-950 px-3 py-2"
              rows={4}
            />
          </label>
          <label className="text-sm text-zinc-300">
            Industries (one per line)
            <textarea
              value={toLines(form.industries)}
              onChange={(event) =>
                update("industries", fromLines(event.target.value))
              }
              className="mt-2 w-full rounded-lg border border-zinc-700 bg-zinc-950 px-3 py-2"
              rows={3}
            />
          </label>
          <label className="text-sm text-zinc-300">
            Career Highlights (one per line)
            <textarea
              value={toLines(form.highlights)}
              onChange={(event) =>
                update("highlights", fromLines(event.target.value))
              }
              className="mt-2 w-full rounded-lg border border-zinc-700 bg-zinc-950 px-3 py-2"
              rows={3}
            />
          </label>
          <label className="text-sm text-zinc-300">
            Personal Story
            <textarea
              value={form.story}
              onChange={(event) => update("story", event.target.value)}
              className="mt-2 w-full rounded-lg border border-zinc-700 bg-zinc-950 px-3 py-2"
              rows={3}
            />
          </label>
        </div>
      </section>

      <section className="rounded-2xl border border-zinc-800 bg-zinc-900 p-6">
        <h2 className="text-xl font-semibold">Skills</h2>
        <p className="mt-2 text-sm text-zinc-400">
          Use JSON array format:{" "}
          <span className="font-mono">
            {"[{\"name\":\"Frontend\",\"items\":[\"React\",\"Next.js\"]}]"}
          </span>
        </p>
        <textarea
          value={JSON.stringify(form.skills, null, 2)}
          onChange={(event) => {
            try {
              update("skills", JSON.parse(event.target.value));
            } catch {
              // ignore parse errors while typing
            }
          }}
          className="mt-3 w-full rounded-lg border border-zinc-700 bg-zinc-950 px-3 py-2 font-mono text-sm"
          rows={8}
        />
      </section>

      <section className="rounded-2xl border border-zinc-800 bg-zinc-900 p-6">
        <h2 className="text-xl font-semibold">Experience</h2>
        <p className="mt-2 text-sm text-zinc-400">
          Use JSON array format:{" "}
          <span className="font-mono">
            {"[{\"role\":\"Engineer\",\"company\":\"ACME\",\"impact\":\"Built...\",\"tech\":[\"Node.js\"]}]"}
          </span>
        </p>
        <textarea
          value={JSON.stringify(form.experience, null, 2)}
          onChange={(event) => {
            try {
              update("experience", JSON.parse(event.target.value));
            } catch {
              // ignore parse errors while typing
            }
          }}
          className="mt-3 w-full rounded-lg border border-zinc-700 bg-zinc-950 px-3 py-2 font-mono text-sm"
          rows={8}
        />
      </section>

      <section className="rounded-2xl border border-zinc-800 bg-zinc-900 p-6">
        <h2 className="text-xl font-semibold">Contact</h2>
        <div className="mt-4 grid gap-4 md:grid-cols-2">
          <label className="text-sm text-zinc-300">
            Email
            <input
              value={form.contactEmail}
              onChange={(event) => update("contactEmail", event.target.value)}
              className="mt-2 w-full rounded-lg border border-zinc-700 bg-zinc-950 px-3 py-2"
            />
          </label>
          <label className="text-sm text-zinc-300">
            Location
            <input
              value={form.location}
              onChange={(event) => update("location", event.target.value)}
              className="mt-2 w-full rounded-lg border border-zinc-700 bg-zinc-950 px-3 py-2"
            />
          </label>
          <label className="text-sm text-zinc-300">
            LinkedIn
            <input
              value={form.contactLinkedIn}
              onChange={(event) => update("contactLinkedIn", event.target.value)}
              className="mt-2 w-full rounded-lg border border-zinc-700 bg-zinc-950 px-3 py-2"
            />
          </label>
          <label className="text-sm text-zinc-300">
            GitHub
            <input
              value={form.contactGitHub}
              onChange={(event) => update("contactGitHub", event.target.value)}
              className="mt-2 w-full rounded-lg border border-zinc-700 bg-zinc-950 px-3 py-2"
            />
          </label>
        </div>
      </section>

      <div className="flex items-center gap-4">
        <button
          type="submit"
          disabled={saving}
          className="rounded-full bg-white px-6 py-2 text-sm font-semibold text-zinc-950 disabled:opacity-70"
        >
          {saving ? "Saving..." : "Save Changes"}
        </button>
        {message ? <span className="text-sm text-zinc-400">{message}</span> : null}
      </div>
    </form>
  );
}
