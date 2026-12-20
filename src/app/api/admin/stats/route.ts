import { NextRequest, NextResponse } from 'next/server'
import { revalidateTag } from 'next/cache'
import { sql } from '@/lib/db'
import { getAdminFromCookies } from '@/lib/auth'
import { STATS_TAG } from '@/lib/stats'

// LabelNest team only. Form posts from /admin/stats; redirects back there.
const clip = (v: FormDataEntryValue | null, n: number) => String(v ?? '').trim().slice(0, n)
export async function POST(req: NextRequest) {
  const admin = await getAdminFromCookies()
  if (!admin) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  const f = await req.formData()
  const action = clip(f.get('action'), 20)
  const by = admin.email
  if (action === 'save') {
    const id = clip(f.get('id'), 40)
    const label = clip(f.get('label'), 90), value = clip(f.get('value'), 40)
    if (!label || !value) return NextResponse.json({ error: 'Label and value are needed' }, { status: 400 })
    const group = clip(f.get('group_name'), 60) || 'Headline', note = clip(f.get('note'), 240)
    const sort = Math.max(0, Math.min(9999, parseInt(clip(f.get('sort_order'), 6), 10) || 100))
    const inStrip = f.get('in_strip') === 'on', onPage = f.get('on_page') === 'on'
    if (id) {
      if (!/^[0-9a-f-]{36}$/i.test(id)) return NextResponse.json({ error: 'Bad id' }, { status: 400 })
      await sql`UPDATE website_site_stats SET group_name=${group}, label=${label}, value=${value}, note=${note}, sort_order=${sort}, in_strip=${inStrip}, on_page=${onPage}, updated_by=${by}, updated_at=now() WHERE id=${id}`
    } else {
      await sql`INSERT INTO website_site_stats (group_name, label, value, note, sort_order, in_strip, on_page, updated_by) VALUES (${group}, ${label}, ${value}, ${note}, ${sort}, ${inStrip}, ${onPage}, ${by})`
    }
  } else if (action === 'delete') {
    const id = clip(f.get('id'), 40)
    if (!/^[0-9a-f-]{36}$/i.test(id)) return NextResponse.json({ error: 'Bad id' }, { status: 400 })
    await sql`DELETE FROM website_site_stats WHERE id=${id}`
  } else if (action === 'meta') {
    const asOf = clip(f.get('as_of'), 40), how = clip(f.get('how_we_count'), 1200)
    await sql`INSERT INTO website_site_stats_meta (key, value) VALUES ('as_of', ${asOf}) ON CONFLICT (key) DO UPDATE SET value = EXCLUDED.value, updated_at = now()`
    await sql`INSERT INTO website_site_stats_meta (key, value) VALUES ('how_we_count', ${how}) ON CONFLICT (key) DO UPDATE SET value = EXCLUDED.value, updated_at = now()`
  } else return NextResponse.json({ error: 'Bad action' }, { status: 400 })
  revalidateTag(STATS_TAG, { expire: 0 })
  return NextResponse.redirect(new URL('/admin/stats', req.url), 303)
}
