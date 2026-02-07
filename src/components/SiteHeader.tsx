import Link from "next/link";
import { getSiteSettings } from "@/lib/site";

export default async function SiteHeader() {
  const site = await getSiteSettings();
  const name = site?.name ?? "Portfolio";

  return (
    <header className="border-b border-zinc-200/60 bg-white/70 backdrop-blur">
      <div className="mx-auto flex w-full max-w-6xl items-center justify-between px-6 py-5">
        <Link href="/" className="text-lg font-semibold text-zinc-900">
          {name}
        </Link>
        <nav className="flex items-center gap-4 text-sm text-zinc-600">
          <Link href="/about" className="hover:text-zinc-900">
            About
          </Link>
          <Link href="/skills" className="hover:text-zinc-900">
            Skills
          </Link>
          <Link href="/projects" className="hover:text-zinc-900">
            Projects
          </Link>
          <Link href="/experience" className="hover:text-zinc-900">
            Experience
          </Link>
          <Link href="/resume" className="hover:text-zinc-900">
            Resume
          </Link>
          <Link href="/contact" className="hover:text-zinc-900">
            Contact
          </Link>
        </nav>
      </div>
    </header>
  );
}
