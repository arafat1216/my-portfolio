import Image from "next/image";
import Link from "next/link";
import { getProjectBySlug } from "@/lib/site";

type Params = { params: { slug: string } };

export default async function ProjectPage({ params }: Params) {
  const project = await getProjectBySlug(params.slug);

  if (!project) {
    return (
      <div className="px-6 py-16">
        <div className="mx-auto w-full max-w-4xl">
          <h1 className="text-2xl font-semibold">Project not found</h1>
          <p className="mt-4 text-zinc-600">
            Check the URL or head back to the projects page.
          </p>
          <Link href="/projects" className="mt-6 inline-block text-sm text-zinc-500">
            View all projects
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="px-6 py-16">
      <div className="mx-auto w-full max-w-4xl space-y-10">
        <div>
          <h1 className="text-3xl font-semibold">{project.title}</h1>
          <p className="mt-3 text-lg text-zinc-600">{project.summary}</p>
          <div className="mt-4 flex flex-wrap gap-2 text-xs uppercase tracking-[0.2em] text-zinc-400">
            {project.techStack.map((tech: string) => (
              <span key={tech}>{tech}</span>
            ))}
          </div>
        </div>

        {project.screenshots.length ? (
          <div className="grid gap-4 md:grid-cols-2">
            {project.screenshots.map((shot: string) => (
              <div
                key={shot}
                className="relative h-56 overflow-hidden rounded-2xl border border-zinc-200 bg-white"
              >
                <Image
                  src={shot}
                  alt={project.title}
                  fill
                  unoptimized
                  className="object-cover"
                />
              </div>
            ))}
          </div>
        ) : null}

        <section className="space-y-4 text-sm text-zinc-600">
          <h2 className="text-xl font-semibold text-zinc-900">What it does</h2>
          <p>{project.description}</p>
        </section>

        <section className="space-y-4 text-sm text-zinc-600">
          <h2 className="text-xl font-semibold text-zinc-900">
            Problem solved
          </h2>
          <p>{project.problem}</p>
        </section>

        <section className="space-y-4 text-sm text-zinc-600">
          <h2 className="text-xl font-semibold text-zinc-900">Key features</h2>
          <ul className="space-y-2">
            {project.features.map((feature: string) => (
              <li key={feature} className="rounded-xl border border-zinc-200 bg-white p-4">
                {feature}
              </li>
            ))}
          </ul>
        </section>

        <section className="space-y-4 text-sm text-zinc-600">
          <h2 className="text-xl font-semibold text-zinc-900">
            Challenges & solutions
          </h2>
          <p>{project.challenges}</p>
          <p>{project.solutions}</p>
        </section>

        <section className="flex flex-wrap gap-4">
          {project.githubUrl ? (
            <a
              href={project.githubUrl}
              className="rounded-full border border-zinc-300 px-5 py-2 text-sm font-semibold text-zinc-800"
            >
              View GitHub
            </a>
          ) : null}
          {project.demoUrl ? (
            <a
              href={project.demoUrl}
              className="rounded-full bg-zinc-900 px-5 py-2 text-sm font-semibold text-white"
            >
              Live Demo
            </a>
          ) : null}
        </section>
      </div>
    </div>
  );
}
