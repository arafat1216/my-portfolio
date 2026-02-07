import LoginForm from "./login-form";

export default function AdminLoginPage() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-950 px-6 text-zinc-100">
      <div className="w-full max-w-md rounded-2xl border border-zinc-800 bg-zinc-900 p-8">
        <h1 className="text-2xl font-semibold">Admin Sign In</h1>
        <p className="mt-2 text-sm text-zinc-400">
          Use the admin email and password configured in the environment.
        </p>
        <LoginForm />
      </div>
    </div>
  );
}
