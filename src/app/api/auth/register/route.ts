import { NextResponse } from "next/server";
import { AuthService } from "@/features/auth/auth.service";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const user = await AuthService.register(body);
    const { password, ...userWithoutPassword } = user;
    void password;
    return NextResponse.json(userWithoutPassword, { status: 201 });
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : "Error al registrar usuario";
    return NextResponse.json({ message }, { status: 400 });
  }
}
