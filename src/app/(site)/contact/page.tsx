import { getSiteSettings } from "@/lib/site";

export default async function ContactPage() {
  const site = await getSiteSettings();

  return (
    <div className="px-6 py-16">
      <div className="mx-auto w-full max-w-3xl">
        <h1 className="text-3xl font-semibold">Contact</h1>
        <p className="mt-4 text-zinc-600">
          Let&apos;s build something together.
        </p>
        <div className="mt-10 space-y-4 rounded-2xl border border-zinc-200 bg-white p-6 text-sm text-zinc-600">
          <p>
            <span className="font-semibold text-zinc-900">Email:</span>{" "}
            {site?.contactEmail ?? "you@example.com"}
          </p>
          {site?.contactLinkedIn ? (
            <p>
              <span className="font-semibold text-zinc-900">LinkedIn:</span>{" "}
              <a href={site.contactLinkedIn} className="text-zinc-500">
                {site.contactLinkedIn}
              </a>
            </p>
          ) : null}
          {site?.contactGitHub ? (
            <p>
              <span className="font-semibold text-zinc-900">GitHub:</span>{" "}
              <a href={site.contactGitHub} className="text-zinc-500">
                {site.contactGitHub}
              </a>
            </p>
          ) : null}
          {site?.location ? (
            <p>
              <span className="font-semibold text-zinc-900">Location:</span>{" "}
              {site.location}
            </p>
          ) : null}
        </div>
      </div>
    </div>
  );
}
