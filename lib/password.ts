import { randomBytes, scrypt, timingSafeEqual } from 'node:crypto'
import { promisify } from 'node:util'

const derive = promisify(scrypt)
export async function passwordHash(password: string) {
  const salt = randomBytes(16).toString('hex')
  const key = await derive(password, salt, 64) as Buffer
  return salt + ':' + key.toString('hex')
}

export async function passwordMatches(password: string, stored?: string) {
  const [salt, hash] = (stored ?? ('0'.repeat(32) + ':' + '0'.repeat(128))).split(':')
  const expected = Buffer.from(hash, 'hex')
  const actual = await derive(password, salt, 64) as Buffer
  return expected.length === actual.length && timingSafeEqual(expected, actual) && Boolean(stored)
}
