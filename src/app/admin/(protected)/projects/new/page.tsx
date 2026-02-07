import ProjectForm from "../project-form";

export default function NewProjectPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-semibold">New Project</h1>
        <p className="mt-2 text-zinc-400">Add a new portfolio project.</p>
      </div>
      <ProjectForm />
    </div>
  );
}
