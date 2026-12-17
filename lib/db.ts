import { PrismaClient } from '@prisma/client'
import { PrismaMariaDb } from '@prisma/adapter-mariadb'

const globalDb = globalThis as typeof globalThis & { prisma?: PrismaClient }
const adapter = new PrismaMariaDb(process.env.DATABASE_URL ?? '')
export const db = globalDb.prisma ?? new PrismaClient({adapter})
if (process.env.NODE_ENV !== 'production') globalDb.prisma = db
