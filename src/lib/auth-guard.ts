import { NextResponse } from "next/server";
import { getServerSession } from "next-auth/next";
import { authOptions } from "@/features/auth/auth.options";

export async function requireAdminSession() {
  const session = await getServerSession(authOptions);
  if (!session) {
    return {
      error: NextResponse.json({ error: "No autenticado" }, { status: 401 }),
    };
  }
  if (session.user.role !== "ADMIN") {
    return {
      error: NextResponse.json(
        { error: "No autorizado. Se requiere rol de administrador." },
        { status: 403 },
      ),
    };
  }
  return { session };
}

export function getErrorMessage(error: unknown, fallback = "Error interno"): string {
  return error instanceof Error ? error.message : fallback;
}
