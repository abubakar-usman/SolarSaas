import { getServerSession } from "next-auth";
import { authOptions } from "@/app/api/auth/[...nextauth]/route";
import { redirect } from "next/navigation";

export type SessionUser = {
  id: string;
  name: string;
  email: string;
  image?: string;
  role: string;
  organizationId: string;
};

export async function getSessionUser(): Promise<SessionUser> {
  try {
    const session = await getServerSession(authOptions);

    if (!session?.user?.id) {
      redirect("/login");
    }

    return session.user as SessionUser;
  } catch (error: any) {
    if (error?.digest?.startsWith("NEXT_REDIRECT")) throw error;
    redirect("/login");
  }
}

export async function getOptionalSession() {
  try {
    const session = await getServerSession(authOptions);
    return session;
  } catch {
    return null;
  }
}