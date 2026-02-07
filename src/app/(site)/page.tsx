import Image from "next/image";
import Link from "next/link";
import { getFeaturedProjects, getSiteSettings } from "@/lib/site";

export default async function HomePage() {
  const site = await getSiteSettings();
  const featured = await getFeaturedProjects();

  const name = site?.name ?? "Your Name";
  const role = site?.role ?? "Full Stack Software Engineer";
  const specialization = site?.specialization ?? "React + Node.js Developer";
  const intro =
    site?.intro ??
    "I build scalable web applications and backend systems using JavaScript, TypeScript, and cloud technologies.";

  return (
    <div className="px-6 py-16">
      <section className="mx-auto grid w-full max-w-6xl gap-12 md:grid-cols-[1.2fr_0.8fr] md:items-center">
        <div>
          <p className="text-sm uppercase tracking-[0.3em] text-zinc-500">
            {role}
          </p>
          <h1 className="mt-4 text-4xl font-semibold leading-tight text-zinc-900 md:text-5xl">
            {name} <span className="text-zinc-500">|</span>{" "}
            <span className="text-zinc-700">{specialization}</span>
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-zinc-600">
            {intro}
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <Link
              href={site?.ctaPrimaryHref ?? "/projects"}
              className="rounded-full bg-zinc-900 px-6 py-3 text-sm font-semibold text-white"
            >
              {site?.ctaPrimaryLabel ?? "View Projects"}
            </Link>
            <Link
              href={site?.ctaSecondaryHref ?? "/contact"}
              className="rounded-full border border-zinc-300 px-6 py-3 text-sm font-semibold text-zinc-800"
            >
              {site?.ctaSecondaryLabel ?? "Contact Me"}
            </Link>
            {site?.resumeUrl ? (
              <a
                href={site.resumeUrl}
                className="rounded-full border border-zinc-300 px-6 py-3 text-sm font-semibold text-zinc-800"
              >
                Download Resume
              </a>
            ) : null}
          </div>
        </div>
        <div className="flex justify-center md:justify-end">
          {site?.photoUrl ? (
            <div className="relative h-72 w-72 overflow-hidden rounded-3xl border border-zinc-200 bg-white shadow-sm">
              <Image
                src={site.photoUrl}
                alt={`${name} photo`}
                fill
                unoptimized
                className="object-cover"
                sizes="(max-width: 768px) 80vw, 288px"
              />
            </div>
          ) : (
            <div className="flex h-72 w-72 items-center justify-center rounded-3xl border border-dashed border-zinc-300 bg-white text-sm text-zinc-500">
              Upload your photo in admin
            </div>
          )}
        </div>
      </section>

      <section className="mx-auto mt-20 w-full max-w-6xl">
        <div className="flex items-center justify-between">
          <h2 className="text-2xl font-semibold">Featured Projects</h2>
          <Link href="/projects" className="text-sm text-zinc-500">
            View all projects
          </Link>
        </div>
        <div className="mt-6 grid gap-6 md:grid-cols-3">
          {featured.length ? (
            featured.map((project: {
              _id: { toString(): string };
              title: string;
              summary: string;
              techStack: string[];
              slug: string;
            }) => (
              <Link
                key={project._id.toString()}
                href={`/projects/${project.slug}`}
                className="rounded-2xl border border-zinc-200 bg-white p-6 transition hover:-translate-y-1 hover:border-zinc-300"
              >
                <h3 className="text-lg font-semibold">{project.title}</h3>
                <p className="mt-2 text-sm text-zinc-600">{project.summary}</p>
                <p className="mt-4 text-xs uppercase tracking-[0.2em] text-zinc-400">
                  {project.techStack.slice(0, 3).join(" • ")}
                </p>
              </Link>
            ))
          ) : (
            <div className="rounded-2xl border border-dashed border-zinc-300 bg-white p-6 text-sm text-zinc-500">
              Add featured projects in the admin dashboard.
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
