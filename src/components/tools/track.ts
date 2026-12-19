'use client'
// Browser side: UTM capture that survives navigation, and event tracking (our own table plus GA4, which the site already loads).
import type { EventName } from '@/lib/tools/server'
import type { Utm } from '@/lib/tools/types'

const KEY = 'ln_tools_utm'
export function getUtm(): Utm {
  try {
    const q = new URLSearchParams(window.location.search)
    const fresh: Utm = {}
    for (const k of ['source', 'medium', 'campaign', 'term', 'content'] as const) { const v = q.get(`utm_${k}`); if (v) fresh[k] = v.slice(0, 100) }
    if (Object.keys(fresh).length) { sessionStorage.setItem(KEY, JSON.stringify(fresh)); return fresh }
    const saved = sessionStorage.getItem(KEY)
    return saved ? (JSON.parse(saved) as Utm) : {}
  } catch { return {} }
}

export function track(event: EventName, extra: { toolId?: string; groupCode?: string } = {}): void {
  try {
    const utm = getUtm()
    const w = window as unknown as { gtag?: (...a: unknown[]) => void }
    w.gtag?.('event', event, { tool_id: extra.toolId, group_code: extra.groupCode, utm_source: utm.source })
    void fetch('/api/tools/event', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ event, toolId: extra.toolId, groupCode: extra.groupCode, utm }), keepalive: true })
  } catch { /* tracking never blocks the page */ }
}

/** Adds the visitor's UTM data to a product link so it reaches the trial sign-up. */
export function withUtmClient(href: string, content: string): string {
  try {
    const u = new URL(href)
    const utm = getUtm()
    u.searchParams.set('utm_source', utm.source || 'labelnest-tools')
    u.searchParams.set('utm_medium', utm.medium || 'result')
    u.searchParams.set('utm_campaign', utm.campaign || 'free-tools')
    u.searchParams.set('utm_content', content)
    return u.toString()
  } catch { return href }
}
