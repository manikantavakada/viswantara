import { PrismaClient } from '@prisma/client'
import { PrismaPg } from '@prisma/adapter-pg'

const globalDb = globalThis as typeof globalThis & { prisma?: PrismaClient }
const adapter = new PrismaPg({connectionString:process.env.DATABASE_URL})
export const db = globalDb.prisma ?? new PrismaClient({adapter})
if (process.env.NODE_ENV !== 'production') globalDb.prisma = db
