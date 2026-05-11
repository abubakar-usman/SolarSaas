// ============================================================
// FILE 15 — app/api/auth/[...nextauth]/route.ts
// Place at: app/api/auth/[...nextauth]/route.ts
// Create folders: app/api/auth/[...nextauth]/
// ============================================================

import NextAuth from "next-auth";
import { authOptions } from "@/lib/auth-config";

const handler = NextAuth(authOptions);
export { handler as GET, handler as POST };
