import { NextRequest, NextResponse } from 'next/server'
import { sql } from '@/lib/db'
import { SITE } from '@/lib/tools/server'

// One-click unsubscribe from the follow-up emails. The follow-ups are skipped from then on; the result and score stay.
export async function GET(req: NextRequest) {
  const t = req.nextUrl.searchParams.get('t') ?? ''
  if (t) await sql`UPDATE website_tool_results SET unsubscribed_at = NOW() WHERE unsub_token = ${t}`.catch(() => null)
  return NextResponse.redirect(`${SITE}/tools/delete?unsubscribed=1`, 302)
}
