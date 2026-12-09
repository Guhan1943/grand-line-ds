import "server-only";
import { PrismaNeon } from "@prisma/adapter-neon";
import { PrismaPg } from "@prisma/adapter-pg";
import { neonConfig } from "@neondatabase/serverless";
import { PrismaClient } from "@/generated/prisma/client";
import ws from "ws";

neonConfig.webSocketConstructor = ws;

const globalForPrisma = globalThis as typeof globalThis & {
  prisma?: PrismaClient;
};
let prismaClient = globalForPrisma.prisma;

function createPrismaClient() {
  const connectionString = process.env.DATABASE_URL;
  if (!connectionString) {
    throw new Error("DATABASE_URL is required before database-backed features can run.");
  }

  const hostname = new URL(connectionString).hostname;
  const adapter = hostname.endsWith(".neon.tech")
    ? new PrismaNeon({ connectionString })
    : new PrismaPg({ connectionString });
  return new PrismaClient({ adapter });
}

export async function readOptionalLearningData<T>(read: () => Promise<T>): Promise<T | null> {
  if (!process.env.DATABASE_URL) return null;

  try {
    return await read();
  } catch (error) {
    console.warn("Could not load optional learning data.", error);
    return null;
  }
}

export function getPrisma() {
  if (prismaClient) return prismaClient;
  const prisma = createPrismaClient();
  prismaClient = prisma;
  if (process.env.NODE_ENV !== "production") globalForPrisma.prisma = prisma;
  return prisma;
}
