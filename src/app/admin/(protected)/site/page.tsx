import SiteForm from "./site-form";

export default function SiteAdminPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-semibold">Site Content</h1>
        <p className="mt-2 text-zinc-400">
          Update your homepage, about, skills, experience, resume, and contact
          content.
        </p>
      </div>
      <SiteForm />
    </div>
  );
}
