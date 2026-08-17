import { PrismaClient } from '@prisma/client';

const globalForPrisma = globalThis as unknown as {
  prisma: PrismaClient | undefined;
};

export const prisma =
  globalForPrisma.prisma ??
  new PrismaClient({
    log: process.env.NODE_ENV === 'development' ? ['error', 'warn'] : ['error'],
  });

if (process.env.NODE_ENV !== 'production') globalForPrisma.prisma = prisma;

// ── Helpers compatibilité SQLite ──
// Les champs String[] ou Json (PostgreSQL) sont stockés
// comme JSON strings dans SQLite.
// Ces helpers permettent de parser les JSON strings en
// objets/tableaux après les lectures Prisma.

const JSON_FIELD_NAMES = new Set(['images', 'certifications', 'preferences', 'content']);

/**
 * Parcours récursivement un objet Prisma et parse les champs JSON
 * (images, certifications, preferences, content) en tableaux/objets.
 */
export function parseJsonFields<T>(data: T): T {
  if (Array.isArray(data)) {
    return data.map(parseJsonFields) as unknown as T;
  }
  if (data && typeof data === 'object') {
    const result: Record<string, unknown> = {};
    for (const [key, value] of Object.entries(data as Record<string, unknown>)) {
      if (JSON_FIELD_NAMES.has(key) && typeof value === 'string') {
        try {
          result[key] = JSON.parse(value);
        } catch {
          result[key] = value;
        }
      } else {
        result[key] = parseJsonFields(value);
      }
    }
    return result as T;
  }
  return data;
}

export default prisma;
