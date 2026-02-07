import ProjectForm from "../project-form";

type Params = { params: { id: string } };

export default function EditProjectPage({ params }: Params) {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-semibold">Edit Project</h1>
        <p className="mt-2 text-zinc-400">Update project content.</p>
      </div>
      <ProjectForm id={params.id} />
    </div>
  );
}
