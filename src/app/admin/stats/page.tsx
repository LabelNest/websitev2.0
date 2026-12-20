import type { Metadata } from 'next'
import Link from 'next/link'
import { redirect } from 'next/navigation'
import { getAdminFromCookies } from '@/lib/auth'
import { sql } from '@/lib/db'
import { DEFAULT_HOW } from '@/lib/stats'

export const dynamic = 'force-dynamic'
export const metadata: Metadata = { title: 'Numbers strip admin', robots: { index: false, follow: false } }

interface Row { id: string; group_name: string; label: string; value: string; note: string; sort_order: number; in_strip: boolean; on_page: boolean; updated_by: string | null; updated_at: string }
const GROUPS = ['Headline', 'Time saved', 'Atlas', 'Command', 'Ascent', 'Orbit', 'NestHR and Training', 'Free tools']
const when = (d: string) => new Date(d).toLocaleString('en-IN', { timeZone: 'Asia/Kolkata', dateStyle: 'medium', timeStyle: 'short' })

// Team page: type the numbers exactly as they should read. Nothing is computed. Tick "Strip" to show a number in the bar at the top
// of labelnest.in and the NestLens sign-in page; tick "Page" to show it on /numbers.
export default async function AdminStats() {
  const admin = await getAdminFromCookies()
  if (!admin) redirect('/admin/login')
  const rows = (await sql`SELECT id, group_name, label, value, note, sort_order, in_strip, on_page, updated_by, updated_at FROM website_site_stats ORDER BY sort_order, label`) as Row[]
  const meta = (await sql`SELECT key, value FROM website_site_stats_meta`) as Array<{ key: string; value: string }>
  const m = Object.fromEntries(meta.map((r) => [r.key, r.value]))
  const inp: React.CSSProperties = { font: '400 14px system-ui,sans-serif', padding: '7px 9px', border: '1px solid #CBD5E1', borderRadius: 6, width: '100%', boxSizing: 'border-box' }
  const th: React.CSSProperties = { textAlign: 'left', font: '600 12px system-ui', color: '#475569', padding: '6px 6px' }
  const Cells = ({ r }: { r?: Row }) => {
    const f = r ? `f-${r.id}` : 'f-new'
    return (
      <>
        <td><input form={f} style={inp} name="group_name" list="grp" defaultValue={r?.group_name ?? 'Headline'} /></td>
        <td><input form={f} style={inp} name="label" required maxLength={90} defaultValue={r?.label ?? ''} placeholder="startups evaluated" /></td>
        <td><input form={f} style={{ ...inp, fontWeight: 600 }} name="value" required maxLength={40} defaultValue={r?.value ?? ''} placeholder="200" /></td>
        <td><input form={f} style={inp} name="note" maxLength={240} defaultValue={r?.note ?? ''} placeholder="How it is counted" /></td>
        <td><input form={f} style={{ ...inp, width: 64 }} name="sort_order" inputMode="numeric" defaultValue={r?.sort_order ?? 100} /></td>
        <td style={{ textAlign: 'center' }}><input form={f} type="checkbox" name="in_strip" defaultChecked={r?.in_strip ?? false} /></td>
        <td style={{ textAlign: 'center' }}><input form={f} type="checkbox" name="on_page" defaultChecked={r?.on_page ?? true} /></td>
        <td style={{ whiteSpace: 'nowrap' }}><button form={f} style={{ padding: '7px 12px', borderRadius: 6, border: 0, background: '#0F766E', color: '#fff', font: '600 13px system-ui', cursor: 'pointer' }}>{r ? 'Save' : 'Add'}</button></td>
      </>
    )
  }
  return (
    <div style={{ font: '15px/1.5 system-ui,sans-serif', color: '#0F172A', padding: '28px 32px', maxWidth: 1280, margin: '0 auto' }}>
      <p style={{ margin: 0 }}><Link href="/admin" style={{ color: '#0F766E' }}>← Admin</Link></p>
      <h1 style={{ margin: '8px 0 4px', fontSize: 26 }}>Numbers strip</h1>
      <p style={{ margin: '0 0 20px', color: '#475569', maxWidth: 780 }}>Type each number exactly as it should read (for example <code>163</code>, <code>US$5.0M</code>, <code>1,200+</code>). Nothing is computed. <b>Strip</b> shows it in the bar at the top of labelnest.in and the NestLens sign-in page. <b>Page</b> shows it on <a href="/numbers" style={{ color: '#0F766E' }}>/numbers</a>. A group named Headline appears as the big row. Changes show within a minute.</p>
      <datalist id="grp">{GROUPS.map((g) => <option key={g} value={g} />)}</datalist>
      <div style={{ overflowX: 'auto', border: '1px solid #E2E8F0', borderRadius: 10 }}>
        <table style={{ borderCollapse: 'collapse', width: '100%', minWidth: 1000 }}>
          <thead><tr style={{ background: '#F8FAFC' }}>{['Group', 'Label', 'Value', 'How it is counted', 'Order', 'Strip', 'Page', ''].map((h) => <th key={h} style={th}>{h}</th>)}</tr></thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r.id} style={{ borderTop: '1px solid #E2E8F0' }}>
                <Cells r={r} />
              </tr>
            ))}
            <tr style={{ borderTop: '2px solid #0F172A', background: '#F8FAFC' }}><Cells /></tr>
          </tbody>
        </table>
      </div>
      <div hidden>
        {[...rows, undefined].map((r) => (
          <form key={r?.id ?? 'new'} id={r ? `f-${r.id}` : 'f-new'} method="post" action="/api/admin/stats">
            <input type="hidden" name="action" value="save" />{r && <input type="hidden" name="id" value={r.id} />}
          </form>
        ))}
      </div>
      {rows.length > 0 && (
        <div style={{ marginTop: 14, display: 'flex', flexWrap: 'wrap', gap: 10 }}>
          {rows.map((r) => (
            <form key={r.id} method="post" action="/api/admin/stats" style={{ fontSize: 12, color: '#64748B' }}>
              <input type="hidden" name="action" value="delete" /><input type="hidden" name="id" value={r.id} />
              {r.label}: updated {when(r.updated_at)}{r.updated_by ? ` by ${r.updated_by}` : ''} <button style={{ border: 0, background: 'none', color: '#B91C1C', cursor: 'pointer', textDecoration: 'underline', font: 'inherit' }}>Delete</button>
            </form>
          ))}
        </div>
      )}
      <form method="post" action="/api/admin/stats" style={{ marginTop: 32, maxWidth: 780 }}>
        <input type="hidden" name="action" value="meta" />
        <h2 style={{ fontSize: 18, margin: '0 0 8px' }}>Page text</h2>
        <label style={{ display: 'block', fontSize: 13, color: '#475569' }}>As of (shown on /numbers)<input style={{ ...inp, maxWidth: 240, display: 'block' }} name="as_of" defaultValue={m.as_of ?? ''} placeholder="20 Dec 2026" /></label>
        <label style={{ display: 'block', fontSize: 13, color: '#475569', marginTop: 12 }}>How we count (shown at the bottom of /numbers)<textarea style={{ ...inp, display: 'block', height: 110 }} name="how_we_count" defaultValue={m.how_we_count || DEFAULT_HOW} /></label>
        <button style={{ marginTop: 12, padding: '8px 16px', borderRadius: 6, border: 0, background: '#0F766E', color: '#fff', font: '600 14px system-ui', cursor: 'pointer' }}>Save page text</button>
      </form>
    </div>
  )
}
