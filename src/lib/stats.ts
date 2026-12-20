import { unstable_cache } from 'next/cache'
import { sql } from '@/lib/db'

// The numbers shown in the strip and on /numbers. Typed by the team in /admin/stats; nothing here is computed.
export interface SiteStat { id: string; group_name: string; label: string; value: string; note: string; sort_order: number; in_strip: boolean; on_page: boolean }
export interface StatsMeta { asOf: string; howWeCount: string }
export const STATS_TAG = 'site-stats'

export const DEFAULT_HOW = 'Every number on this page is typed in by our team from our own platforms and records. We refresh them monthly and show the date. Where a figure is an estimate, the note beside it says how it was worked out.'

async function load(): Promise<{ stats: SiteStat[]; meta: StatsMeta }> {
  try {
    const stats = (await sql`SELECT id, group_name, label, value, note, sort_order, in_strip, on_page FROM website_site_stats ORDER BY sort_order, label`) as SiteStat[]
    const rows = (await sql`SELECT key, value FROM website_site_stats_meta`) as Array<{ key: string; value: string }>
    const m = Object.fromEntries(rows.map((r) => [r.key, r.value]))
    return { stats, meta: { asOf: m.as_of ?? '', howWeCount: m.how_we_count || DEFAULT_HOW } }
  } catch {
    return { stats: [], meta: { asOf: '', howWeCount: DEFAULT_HOW } }
  }
}

// Cached for a minute and refreshed the moment the admin page saves, so pages stay static and fast.
export const getStats = unstable_cache(load, ['site-stats-v1'], { revalidate: 60, tags: [STATS_TAG] })
