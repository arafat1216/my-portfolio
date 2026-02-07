import { ReactNode } from "react";
import { redirect } from "next/navigation";
import { requireAdminEmail } from "@/lib/admin";
import Link from "next/link";

export const dynamic = "force-dynamic";

export default async function AdminLayout({ children }: { children: ReactNode }) {
  const admin = await requireAdminEmail();

  if (!admin) {
    redirect("/admin/login");
  }

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100">
      <div className="border-b border-zinc-800 bg-zinc-950">
        <nav className="mx-auto flex w-full max-w-6xl items-center justify-between px-6 py-4">
          <Link href="/admin" className="text-lg font-semibold">
            Admin
          </Link>
          <div className="flex items-center gap-4 text-sm text-zinc-300">
            <Link href="/admin/site" className="hover:text-white">
              Site Content
            </Link>
            <Link href="/admin/projects" className="hover:text-white">
              Projects
            </Link>
            <Link href="/" className="hover:text-white">
              View Site
            </Link>
            <form action="/api/auth/signout" method="post">
              <button className="rounded-full border border-zinc-700 px-4 py-1 text-xs uppercase tracking-wide hover:border-zinc-400">
                Sign Out
              </button>
            </form>
          </div>
        </nav>
      </div>
      <main className="mx-auto w-full max-w-6xl px-6 py-10">
        {children}
      </main>
    </div>
  );
}
