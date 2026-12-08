import "server-only";
import { compare, hash } from "bcryptjs";
import { getPrisma } from "@/lib/prisma";

export async function verifyCredentials(email: string, password: string) {
  const normalizedEmail = email.trim().toLowerCase();
  const user = await getPrisma().user.findUnique({ where: { email: normalizedEmail } });
  if (!user?.passwordHash || !(await compare(password, user.passwordHash))) return null;
  return { id: user.id, name: user.name, email: user.email };
}

export async function registerUser(input: { name: string; email: string; password: string }) {
  const normalizedEmail = input.email.trim().toLowerCase();
  const passwordHash = await hash(input.password, 12);
  return getPrisma().user.create({
    data: { name: input.name.trim(), email: normalizedEmail, passwordHash },
    select: { id: true, name: true, email: true },
  });
}
