import { getSiteSettings } from "@/lib/site";

export default async function AboutPage() {
  const site = await getSiteSettings();

  return (
    <div className="px-6 py-16">
      <div className="mx-auto w-full max-w-4xl">
        <h1 className="text-3xl font-semibold">About Me</h1>
        <p className="mt-6 text-lg leading-relaxed text-zinc-600">
          {site?.about ??
            "I am a software engineer focused on building cloud-based applications and reliable backend systems."}
        </p>

        <section className="mt-10">
          <h2 className="text-xl font-semibold">Industries</h2>
          <ul className="mt-4 flex flex-wrap gap-2 text-sm text-zinc-600">
            {(site?.industries ?? []).map((industry: string) => (
              <li
                key={industry}
                className="rounded-full border border-zinc-200 bg-white px-4 py-2"
              >
                {industry}
              </li>
            ))}
          </ul>
        </section>

        <section className="mt-10">
          <h2 className="text-xl font-semibold">Career Highlights</h2>
          <ul className="mt-4 space-y-3 text-sm text-zinc-600">
            {(site?.highlights ?? []).map((highlight: string) => (
              <li key={highlight} className="rounded-xl border border-zinc-200 bg-white p-4">
                {highlight}
              </li>
            ))}
          </ul>
        </section>

        <section className="mt-10">
          <h2 className="text-xl font-semibold">Personal Story</h2>
          <p className="mt-4 text-sm leading-relaxed text-zinc-600">
            {site?.story ?? "Add a short personal story in the admin dashboard."}
          </p>
        </section>
      </div>
    </div>
  );
}
