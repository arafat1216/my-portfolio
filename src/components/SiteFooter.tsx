import { getSiteSettings } from "@/lib/site";

export default async function SiteFooter() {
  const site = await getSiteSettings();
  const name = site?.name ?? "Your Name";

  return (
    <footer className="border-t border-zinc-200/60 bg-white">
      <div className="mx-auto flex w-full max-w-6xl flex-col items-start justify-between gap-4 px-6 py-10 text-sm text-zinc-500 md:flex-row md:items-center">
        <p>© {new Date().getFullYear()} {name}. All rights reserved.</p>
        <p>Built with Next.js and MongoDB.</p>
      </div>
    </footer>
  );
}
