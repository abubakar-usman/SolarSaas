// ============================================================
// FILE 16 — lib/auth.ts  (REPLACES File 03)
// Place at: lib/auth.ts
// ============================================================

import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth-config";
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
  const session = await getServerSession(authOptions);

  if (!session?.user?.id) {
    redirect("/login");
  }

  return session.user as SessionUser;
}

export async function getOptionalSession() {
  const session = await getServerSession(authOptions);
  return session;
}
