import { getSiteSettings } from "@/lib/site";

export default async function SkillsPage() {
  const site = await getSiteSettings();

  return (
    <div className="px-6 py-16">
      <div className="mx-auto w-full max-w-5xl">
        <h1 className="text-3xl font-semibold">Skills & Tech Stack</h1>
        <p className="mt-4 text-zinc-600">
          My core toolkit for building scalable applications.
        </p>
        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {(site?.skills ?? []).map((category: { name: string; items: string[] }) => (
            <div
              key={category.name}
              className="rounded-2xl border border-zinc-200 bg-white p-6"
            >
              <h2 className="text-xl font-semibold">{category.name}</h2>
              <ul className="mt-4 flex flex-wrap gap-2 text-sm text-zinc-600">
                {category.items.map((item: string) => (
                  <li
                    key={item}
                    className="rounded-full border border-zinc-200 bg-zinc-50 px-3 py-1"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
          {!site?.skills?.length ? (
            <div className="rounded-2xl border border-dashed border-zinc-300 bg-white p-6 text-sm text-zinc-500">
              Add skills categories in the admin dashboard.
            </div>
          ) : null}
        </div>
      </div>
    </div>
  );
}
