import prisma from "@/lib/prisma";
import bcrypt from "bcryptjs";

interface RegisterInput {
  name: string;
  email: string;
  password: string;
  phone?: string;
}

interface CredentialsInput {
  email: string;
  password: string;
}

export const AuthService = {
  async register(data: RegisterInput) {
    const { name, email, password, phone } = data;

    const existingUser = await prisma.user.findUnique({ where: { email } });
    if (existingUser) throw new Error("El email ya está registrado");

    const hashedPassword = await bcrypt.hash(password, 10);

    return await prisma.user.create({
      data: {
        name,
        email,
        password: hashedPassword,
        phone,
        role: "USER",
      },
    });
  },

  async validateUser(credentials: CredentialsInput) {
    const user = await prisma.user.findUnique({
      where: { email: credentials.email },
    });
    if (!user) throw new Error("Usuario no registrado");
    if (!user.password) {
      throw new Error(
        "Este usuario no tiene una contraseña establecida. Intenta iniciar sesión con Google.",
      );
    }
    const isValid = await bcrypt.compare(credentials.password, user.password);

    if (!isValid) throw new Error("Contraseña incorrecta");

    return user;
  },
};
