import { getSiteSettings } from "@/lib/site";

export default async function ResumePage() {
  const site = await getSiteSettings();

  return (
    <div className="px-6 py-16">
      <div className="mx-auto w-full max-w-4xl">
        <h1 className="text-3xl font-semibold">Resume</h1>
        <p className="mt-4 text-zinc-600">
          Recruiter-friendly resume overview.
        </p>

        {site?.resumeUrl ? (
          <a
            href={site.resumeUrl}
            className="mt-6 inline-flex rounded-full border border-zinc-300 px-5 py-2 text-sm font-semibold text-zinc-800"
          >
            Download PDF
          </a>
        ) : (
          <p className="mt-6 text-sm text-zinc-500">
            Upload your resume PDF in the admin dashboard.
          </p>
        )}

        <section className="mt-10 rounded-2xl border border-zinc-200 bg-white p-6">
          <h2 className="text-xl font-semibold">Education</h2>
          <p className="mt-3 text-sm text-zinc-600">
            Add education details in the admin dashboard (coming from the About
            section for now).
          </p>
        </section>

        <section className="mt-6 rounded-2xl border border-zinc-200 bg-white p-6">
          <h2 className="text-xl font-semibold">Experience</h2>
          <p className="mt-3 text-sm text-zinc-600">
            Highlights appear on the Experience page.
          </p>
        </section>

        <section className="mt-6 rounded-2xl border border-zinc-200 bg-white p-6">
          <h2 className="text-xl font-semibold">Projects</h2>
          <p className="mt-3 text-sm text-zinc-600">
            Project summaries appear on the Projects page.
          </p>
        </section>
      </div>
    </div>
  );
}
