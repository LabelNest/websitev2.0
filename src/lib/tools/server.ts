import { createHash, randomBytes } from 'node:crypto'
import type { NextRequest } from 'next/server'
import { sql } from '@/lib/db'
import type { Utm } from './types'

export const SITE = 'https://labelnest.in'

export const sha256 = (s: string): string => createHash('sha256').update(s).digest('hex')
/** URL-safe random token. 24 bytes = 192 bits, not guessable or enumerable. */
export const token = (bytes = 24): string => randomBytes(bytes).toString('base64url')

/** Group code: readable name plus a random suffix, for example bihar-incubators-k7x2q. The suffix stops guessing. */
export function groupCode(name: string): string {
  const slug = name.toLowerCase().normalize('NFKD').replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 32) || 'group'
  const alphabet = 'abcdefghjkmnpqrstuvwxyz23456789'
  const bytes = randomBytes(6)
  let suffix = ''
  for (let i = 0; i < 6; i++) suffix += alphabet[bytes[i] % alphabet.length]
  return `${slug}-${suffix}`
}

export function clientIp(req: NextRequest): string {
  const fwd = req.headers.get('x-forwarded-for')
  return (fwd ? fwd.split(',')[0].trim() : req.headers.get('x-real-ip') ?? 'unknown').slice(0, 64)
}
export const ipHash = (req: NextRequest): string => sha256(`ip:${clientIp(req)}:${process.env.JWT_SECRET ?? ''}`).slice(0, 32)

export const cleanEmail = (e: unknown): string | null => {
  if (typeof e !== 'string') return null
  const v = e.trim().toLowerCase()
  return v.length <= 254 && /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v) ? v : null
}
export const clip = (v: unknown, n: number): string => (typeof v === 'string' ? v.trim().slice(0, n) : '')

const FREE_MAIL = /@(gmail|googlemail|yahoo|ymail|hotmail|outlook|live|msn|aol|icloud|proton|protonmail|rediffmail|mail)\./i
export const isPersonalMail = (email: string): boolean => FREE_MAIL.test(email)

export function readUtm(v: unknown): Utm {
  if (!v || typeof v !== 'object') return {}
  const o = v as Record<string, unknown>
  const out: Utm = {}
  for (const k of ['source', 'medium', 'campaign', 'term', 'content'] as const) {
    const s = clip(o[k], 100)
    if (s) out[k] = s
  }
  return out
}

/** Fixed-window counter in Postgres: returns true when the call is allowed. */
export async function allow(key: string, limit: number, windowSeconds: number): Promise<boolean> {
  const bucket = new Date(Math.floor(Date.now() / (windowSeconds * 1000)) * windowSeconds * 1000).toISOString()
  const rows = (await sql`
    INSERT INTO website_tool_rate (key, bucket, count) VALUES (${key}, ${bucket}, 1)
    ON CONFLICT (key, bucket) DO UPDATE SET count = website_tool_rate.count + 1
    RETURNING count`) as Array<{ count: number }>
  return (rows[0]?.count ?? 1) <= limit
}

/** Bot check: honeypot field must be empty, the form must have been open for a moment, and Turnstile must pass when it is configured. */
export async function humanOk(body: { hp?: unknown; openedAt?: unknown; turnstile?: unknown; email?: unknown; name?: unknown }, req: NextRequest): Promise<boolean> {
  // The hidden trap field must stay empty. A browser or password manager that autofills it copies the person's own email or name,
  // so a value equal to what they typed in the real fields is autofill, not a bot.
  if (typeof body.hp === 'string' && body.hp.trim() !== '') {
    const v = body.hp.trim().toLowerCase()
    const own = [body.email, body.name].some((x) => typeof x === 'string' && x.trim().toLowerCase() === v)
    if (!own) return false
  }
  if (typeof body.openedAt === 'number' && Date.now() - body.openedAt < 1500) return false
  const secret = process.env.TURNSTILE_SECRET_KEY
  if (!secret) return true
  if (typeof body.turnstile !== 'string' || !body.turnstile) return false
  try {
    const r = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', {
      method: 'POST',
      headers: { 'content-type': 'application/x-www-form-urlencoded' },
      body: new URLSearchParams({ secret, response: body.turnstile, remoteip: clientIp(req) }),
      signal: AbortSignal.timeout(6000),
    })
    const j = (await r.json()) as { success?: boolean }
    return j.success === true
  } catch {
    return false
  }
}

export async function recordEvent(event: string, toolId: string | null, groupCode: string | null, utm: Utm): Promise<void> {
  try {
    await sql`INSERT INTO website_tool_events (event, tool_id, group_code, utm) VALUES (${event}, ${toolId}, ${groupCode}, ${JSON.stringify(utm)}::jsonb)`
  } catch (e) {
    console.error('[tools/event]', e instanceof Error ? e.message : e)
  }
}

export const EVENT_NAMES = ['tool_started', 'tool_completed', 'result_viewed', 'email_given', 'cta_clicked', 'group_created', 'group_link_opened', 'group_dashboard_viewed', 'trial_started', 'waitlist_joined'] as const
export type EventName = (typeof EVENT_NAMES)[number]
