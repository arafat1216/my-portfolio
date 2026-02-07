import { getSiteSettings } from "@/lib/site";

export default async function ExperiencePage() {
  const site = await getSiteSettings();

  return (
    <div className="px-6 py-16">
      <div className="mx-auto w-full max-w-4xl">
        <h1 className="text-3xl font-semibold">Experience</h1>
        <p className="mt-4 text-zinc-600">
          Internships, freelance work, and open source contributions.
        </p>
        <div className="mt-10 space-y-6">
          {(site?.experience ?? []).map((item: {
            role: string;
            company: string;
            impact: string;
            tech: string[];
          }, index: number) => (
            <div
              key={`${item.company}-${index}`}
              className="rounded-2xl border border-zinc-200 bg-white p-6"
            >
              <h2 className="text-xl font-semibold">{item.role}</h2>
              <p className="text-sm text-zinc-500">{item.company}</p>
              <p className="mt-3 text-sm text-zinc-600">{item.impact}</p>
              <div className="mt-4 flex flex-wrap gap-2 text-xs uppercase tracking-[0.2em] text-zinc-400">
                {item.tech.map((tech: string) => (
                  <span key={tech}>{tech}</span>
                ))}
              </div>
            </div>
          ))}
          {!site?.experience?.length ? (
            <div className="rounded-2xl border border-dashed border-zinc-300 bg-white p-6 text-sm text-zinc-500">
              Add experience entries in the admin dashboard.
            </div>
          ) : null}
        </div>
      </div>
    </div>
  );
}
