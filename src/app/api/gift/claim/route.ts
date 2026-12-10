import { NextRequest, NextResponse } from 'next/server'
import { createHash, randomInt } from 'node:crypto'
import { sql } from '@/lib/db'
import { sendGiftCodeEmail } from '@/lib/giftCodeEmail'
import { CAMPAIGN, cleanEmail, drawAtlasMonths, drawDiscount, drawPrizeOrNull, expectedClaimsLeft, expiryFrom, makeCode, offerState, orbitPercent, prizeLimit } from '@/lib/gift'

// Year-end gift. GET says whether the offer is open. POST takes an email, draws the discount ON THE SERVER, stores one claim per email
// and issues a single-use NestLens coupon (nl_coupons, the same row shape NestLens's own Field Notes reward uses) that works for
// 48 hours from now on the Ascent plan. Repeating the same email returns the same result, never a second code.
// Needs table website_gift_claims (scripts/migrate.mjs).

interface Claim {
  id: string
  discount_percent: number
  atlas_months: number
  coupon_code: string
  expires_at: string
}

const rand = () => randomInt(0, 1_000_000) / 1_000_000

function shape(c: Claim) {
  const percent = Number(c.discount_percent)
  return {
    state: 'ok' as const,
    percent,
    orbitPercent: orbitPercent(percent),
    /** Set only for the rare prizes: how many people in the whole round get this exact discount. Drives the "only N" banner. */
    rare: prizeLimit(percent) > 0 ? prizeLimit(percent) : undefined,
    atlasMonths: Number(c.atlas_months),
    code: c.coupon_code,
    expiresAt: new Date(c.expires_at).toISOString(),
    expired: new Date(c.expires_at).getTime() < Date.now(),
  }
}

// The code goes to the claimed address once (email_sent_at). A repeat claim shows the same code again and only re-sends if the first send failed,
// so nobody can use this page to mail-bomb someone else's address. If the column is missing the send is skipped and the code stays on screen.
async function emailCode(email: string, c: Claim): Promise<boolean> {
  try {
    const [row] = await sql`SELECT email_sent_at FROM website_gift_claims WHERE id = ${c.id}` as Array<{ email_sent_at: string | null }>
    if (row?.email_sent_at) return true
    const ok = await sendGiftCodeEmail(email, { code: c.coupon_code, percent: Number(c.discount_percent), atlasMonths: Number(c.atlas_months), expiresAt: new Date(c.expires_at), rare: prizeLimit(Number(c.discount_percent)) || undefined })
    if (ok) await sql`UPDATE website_gift_claims SET email_sent_at = NOW() WHERE id = ${c.id}`
    return ok
  } catch {
    return false
  }
}

export async function GET() {
  try {
    return NextResponse.json({ state: offerState(new Date()) })
  } catch (e) {
    console.error('[gift/status]', e instanceof Error ? e.message : e)
    return NextResponse.json({ state: 'error' }, { status: 500 })
  }
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json().catch(() => ({}))
    const email = cleanEmail(body.email)
    if (!email) return NextResponse.json({ state: 'invalid', error: 'Please enter a valid email.' }, { status: 400 })

    // Same email, same answer (refresh-safe; one claim per person).
    const [existing] = await sql`
      SELECT id, discount_percent, atlas_months, coupon_code, expires_at FROM website_gift_claims
      WHERE campaign = ${CAMPAIGN.key} AND email = ${email} LIMIT 1` as Claim[]
    if (existing) return NextResponse.json({ ...shape(existing), emailed: await emailCode(email, existing) })

    const now = new Date()
    const state = offerState(now)
    if (state !== 'open') return NextResponse.json({ state })

    const ip = (req.headers.get('x-forwarded-for') ?? '').split(',')[0].trim()
    const ipHash = createHash('sha256').update(`${CAMPAIGN.key}|${ip}`).digest('hex').slice(0, 24)
    const [{ n: fromIp }] = await sql`SELECT count(*)::int AS n FROM website_gift_claims WHERE campaign = ${CAMPAIGN.key} AND ip_hash = ${ipHash}`
    if (Number(fromIp) >= CAMPAIGN.perIpCap) {
      return NextResponse.json({ state: 'limit', error: 'Too many claims from this connection. Please try again from another network, or write to us.' }, { status: 429 })
    }

    const atlasMonths = drawAtlasMonths(rand())
    const expires = expiryFrom(now)
    let code = makeCode(Array.from({ length: 6 }, rand))
    for (let i = 0; i < 4; i++) {
      const [taken] = await sql`SELECT 1 AS x FROM nl_coupons WHERE code = ${code} LIMIT 1`
      if (!taken) break
      code = makeCode(Array.from({ length: 6 }, rand))
    }

    // The rare prizes (90/80/75/60%) are drawn against what has already been given out. Each prize's limit is checked inside the
    // insert itself, so two people arriving at once cannot both take the only 90%. If the insert loses such a race the draw is redone.
    let claim: Claim | undefined
    let percent = 0
    for (let attempt = 0; attempt < 4 && !claim; attempt++) {
      const given = await sql`SELECT discount_percent::int AS p, count(*)::int AS n FROM website_gift_claims WHERE campaign = ${CAMPAIGN.key} GROUP BY 1` as Array<{ p: number; n: number }>
      const awarded: Record<number, number> = {}
      for (const g of given) { awarded[g.p] = Number(g.n) }
      const prizesLeft = CAMPAIGN.prizes.reduce((sum, [p, n]) => sum + Math.max(0, n - (awarded[p] ?? 0)), 0)
      const [{ n: last24 }] = await sql`SELECT count(*)::int AS n FROM website_gift_claims WHERE campaign = ${CAMPAIGN.key} AND created_at > NOW() - INTERVAL '24 hours'`
      percent = drawPrizeOrNull(rand(), rand(), awarded, expectedClaimsLeft(Number(last24), now, prizesLeft)) ?? drawDiscount(rand())
      const limit = prizeLimit(percent)
      const [row] = await sql`
        INSERT INTO website_gift_claims (campaign, email, discount_percent, atlas_months, coupon_code, expires_at, ip_hash)
        SELECT ${CAMPAIGN.key}, ${email}, ${percent}::int, ${atlasMonths}::int, ${code}, ${expires.toISOString()}::timestamptz, ${ipHash}
        WHERE (${limit}::int = 0 OR (SELECT count(*) FROM website_gift_claims WHERE campaign = ${CAMPAIGN.key} AND discount_percent = ${percent}::int) < ${limit}::int)
        ON CONFLICT (campaign, email) DO NOTHING
        RETURNING id, discount_percent, atlas_months, coupon_code, expires_at` as Claim[]
      claim = row
      if (!claim) {
        const [again] = await sql`SELECT 1 AS x FROM website_gift_claims WHERE campaign = ${CAMPAIGN.key} AND email = ${email} LIMIT 1`
        if (again) break
      }
    }
    if (!claim) {
      const [again] = await sql`
        SELECT id, discount_percent, atlas_months, coupon_code, expires_at FROM website_gift_claims
        WHERE campaign = ${CAMPAIGN.key} AND email = ${email} LIMIT 1` as Claim[]
      return NextResponse.json(again ? { ...shape(again), emailed: await emailCode(email, again) } : { state: 'error', error: 'Something went wrong. Please try again in a minute.' }, again ? undefined : { status: 500 })
    }

    try {
      await sql`
        INSERT INTO nl_coupons (code, description, discount_type, discount_value, applies_to, max_uses, max_uses_per_user, valid_until, is_active, created_by, applicable_plans)
        VALUES (${code}, ${`Year-end gift: ${percent}% off the first year of Ascent`}, 'percentage', ${percent}, 'all', 1, 1,
                ${expires.toISOString()}::timestamptz, true, ${`website-gift:${CAMPAIGN.key}:${claim.id}`}, ${[...CAMPAIGN.planKeys]}::text[])`
    } catch (err) {
      // No coupon means no claim: take the claim back so the person can try again.
      await sql`DELETE FROM website_gift_claims WHERE id = ${claim.id}`
      console.error('[gift/claim] coupon insert failed', err instanceof Error ? err.message : err)
      return NextResponse.json({ state: 'error', error: 'Something went wrong. Please try again in a minute.' }, { status: 500 })
    }
    return NextResponse.json({ ...shape(claim), emailed: await emailCode(email, claim) })
  } catch (e) {
    console.error('[gift/claim]', e instanceof Error ? e.message : e)
    return NextResponse.json({ state: 'error', error: 'Something went wrong. Please try again in a minute.' }, { status: 500 })
  }
}
