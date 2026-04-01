// eslint-disable-next-line @typescript-eslint/no-explicit-any
let PrismaClient: any;
try {
  // PrismaClient is generated at build time via `prisma generate`
  // eslint-disable-next-line @typescript-eslint/no-require-imports
  PrismaClient = require('@prisma/client').PrismaClient;
} catch {
  // Prisma not yet generated — no-op during type checking
}

const globalForPrisma = globalThis as unknown as {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  prisma: any | undefined;
};

export const prisma =
  PrismaClient
    ? (globalForPrisma.prisma ??
        new PrismaClient({
          log: process.env.NODE_ENV === 'development' ? ['error', 'warn'] : ['error'],
        }))
    : null;

if (process.env.NODE_ENV !== 'production') globalForPrisma.prisma = prisma ?? undefined;
