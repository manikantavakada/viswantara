import { createHash, randomBytes } from 'node:crypto'
import { cookies, headers } from 'next/headers'
import { redirect } from 'next/navigation'
import { db } from './db'

const cookieName = 'vishvanta_session'
const lifetime = 8 * 3600
export const digest = (value: string) => createHash('sha256').update(value).digest('hex')

export async function session() {
  const token = (await cookies()).get(cookieName)?.value
  if (!token) return null
  const row = await db.session.findUnique({where:{digest:digest(token)},include:{admin:true}})
  return row && row.expiresAt > new Date() ? row.admin : null
}

export async function requireAdmin() {
  const admin = await session()
  if (!admin) redirect('/admin/login')
  return admin
}

export async function startSession(adminId: string) {
  const token = randomBytes(32).toString('hex')
  await db.session.create({data:{digest:digest(token),adminId,expiresAt:new Date(Date.now()+lifetime*1000)}})
  const secure = new URL(process.env.SITE_URL ?? 'http://localhost:3000').protocol === 'https:'
  ;(await cookies()).set(cookieName,token,{httpOnly:true,secure,sameSite:'lax',path:'/',maxAge:lifetime})
}

export async function endSession() {
  const jar = await cookies()
  const token = jar.get(cookieName)?.value
  if (token) await db.session.deleteMany({where:{digest:digest(token)}})
  jar.delete(cookieName)
}

export async function fingerprint() {
  const header = process.env.CLIENT_IP_HEADER
  if (!header) return 'shared'
  return (await headers()).get(header)?.split(',').at(-1)?.trim().slice(0,128) || 'shared'
}

export async function allowed(key: string, limit: number, seconds: number) {
  const now = new Date()
  const [row] = await db.$queryRaw<{count:number}[]>`
    INSERT INTO "RateLimit" ("key","count","expiresAt")
    VALUES (${digest(key)},1,${new Date(now.getTime()+seconds*1000)})
    ON CONFLICT ("key") DO UPDATE
    SET "count" = CASE WHEN "RateLimit"."expiresAt" <= ${now} THEN 1 ELSE LEAST("RateLimit"."count"+1,${limit+1}) END,
        "expiresAt" = CASE WHEN "RateLimit"."expiresAt" <= ${now} THEN EXCLUDED."expiresAt" ELSE "RateLimit"."expiresAt" END
    RETURNING "count"
  `
  return row.count <= limit
}
