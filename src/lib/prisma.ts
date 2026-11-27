/* eslint-disable @typescript-eslint/no-require-imports */
const globalForPrisma = globalThis as unknown as {
  prisma: unknown;
};

function createPrismaClient() {
  try {
    const { PrismaClient } = require("@prisma/client");
    return new PrismaClient({
      log: process.env.NODE_ENV === "development" ? ["error", "warn"] : ["error"],
    });
  } catch {
    return null;
  }
}

export const prisma = globalForPrisma.prisma ?? createPrismaClient();

if (process.env.NODE_ENV !== "production" && prisma) {
  globalForPrisma.prisma = prisma;
}
