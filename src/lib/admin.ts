import { getServerSession } from "next-auth";
import { authConfig } from "@/lib/auth";

export async function requireAdminEmail() {
  const session = await getServerSession(authConfig);
  const adminEmail = process.env.ADMIN_EMAIL;

  if (!session?.user?.email || !adminEmail) return null;
  if (session.user.email !== adminEmail) return null;

  return session.user.email;
}
