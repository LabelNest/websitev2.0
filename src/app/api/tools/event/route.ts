import { NextRequest, NextResponse } from 'next/server'
import { EVENT_NAMES, allow, clip, ipHash, readUtm, recordEvent } from '@/lib/tools/server'

// Browser events: tool started, result viewed, CTA clicked and so on. Server-side events (completed, email given, group created) are recorded where they happen.
export async function POST(req: NextRequest) {
  try {
    const b = (await req.json()) as Record<string, unknown>
    const ev = typeof b.event === 'string' ? b.event : ''
    if (!(EVENT_NAMES as readonly string[]).includes(ev)) return NextResponse.json({ error: 'Unknown event' }, { status: 400 })
    if (!(await allow(`event:${ipHash(req)}`, 120, 3600))) return NextResponse.json({ ok: true })
    await recordEvent(ev, clip(b.toolId, 80) || null, clip(b.groupCode, 80) || null, readUtm(b.utm))
    return NextResponse.json({ ok: true })
  } catch {
    return NextResponse.json({ ok: true })
  }
}
