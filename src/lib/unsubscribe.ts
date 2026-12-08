import { createHmac, timingSafeEqual } from 'crypto'

// Signed unsubscribe links: the token is an HMAC of the address, so only links we issued work and nobody can
// unsubscribe a stranger by guessing. Same recipe is used by scripts/schedule-gift-email.mjs when it builds links.
export function cleanAddress(raw: string): string {
  return String(raw ?? '').trim().toLowerCase()
}

export function unsubscribeToken(email: string): string {
  const secret = process.env.JWT_SECRET
  if (!secret) throw new Error('JWT_SECRET is not set')
  return createHmac('sha256', secret).update(`unsub:${cleanAddress(email)}`).digest('hex').slice(0, 32)
}

export function validUnsubscribeToken(email: string, token: string): boolean {
  if (!email || !token) return false
  let want: Buffer
  try { want = Buffer.from(unsubscribeToken(email)) } catch { return false }
  const got = Buffer.from(String(token))
  return got.length === want.length && timingSafeEqual(got, want)
}
