import { sql } from '@/lib/db'
import { TOOL_BY_ID } from './configs'
import { EXTERNAL_TOOLS } from './external'
import { maxScore } from './engine'
import { resultFromAreaScores } from './engine'
import { sha256 } from './server'

export interface GroupRow {
  id: string; code: string; name: string; group_type: string; tool_ids: string[]; purpose: string
  creator_name: string; creator_role: string; creator_org: string; status: string; response_limit: number
}

/** Dashboard access is by a long random token. Only its hash is stored. */
export async function getGroupByDashToken(t: string): Promise<GroupRow | null> {
  if (!t || t.length < 20) return null
  const rows = (await sql`SELECT id, code, name, group_type, tool_ids, purpose, creator_name, creator_role, creator_org, status, response_limit FROM website_tool_groups WHERE dash_token_hash = ${sha256(t)} AND status IN ('active','review')`) as GroupRow[]
  return rows[0] ?? null
}

export async function getGroupByCode(code: string): Promise<GroupRow | null> {
  if (!code) return null
  const rows = (await sql`SELECT id, code, name, group_type, tool_ids, purpose, creator_name, creator_role, creator_org, status, response_limit FROM website_tool_groups WHERE code = ${code}`) as GroupRow[]
  return rows[0] ?? null
}

export const MIN_RESPONSES = 3

/** One shape for dashboard maths, whether the tool is scored here or on another LabelNest site. */
interface ToolView { id: string; title: string; max: number; areas: Array<{ name: string; max: number }>; bands: Array<{ label: string; tone: 'low' | 'mid' | 'high' }>; gapIndexes: (areaScores: number[]) => number[] }
function viewOf(id: string): ToolView {
  const x = EXTERNAL_TOOLS[id]
  if (x) {
    return {
      id: x.id, title: x.title, max: x.totalMax, areas: x.areas.map((name) => ({ name, max: x.areaMax })), bands: x.bands,
      gapIndexes: (sc) => x.areas.map((_, i) => ({ i, pct: (sc[i] ?? 0) / x.areaMax })).sort((a, b) => a.pct - b.pct || a.i - b.i).slice(0, 3).map((g) => g.i),
    }
  }
  const t = TOOL_BY_ID[id]
  return { id: t.id, title: t.title, max: maxScore(t), areas: t.areas.map((a) => ({ name: a.name, max: a.questions.length * 2 })), bands: t.bands, gapIndexes: (sc) => resultFromAreaScores(t, sc).gaps.map((g) => g.index) }
}

export interface DashData {
  locked: boolean
  count: number
  tool: { id: string; title: string; max: number }
  tools: Array<{ id: string; title: string; count: number }>
  average: number
  distribution: Array<{ label: string; tone: 'low' | 'mid' | 'high'; count: number }>
  areas: Array<{ name: string; average: number; max: number; gapCount: number }>
  /** One row per respondent: area scores only, never answers, never names. Rows are shuffled so order cannot identify anyone. */
  heat: number[][]
  named: Array<{ name: string; org: string; total: number; band: string }>
  anonymous: number
}

/** Aggregates for one tool of a group. Below MIN_RESPONSES nothing but the count is returned, so one person cannot be identified. */
export async function groupDashboardData(g: GroupRow, toolId?: string): Promise<DashData> {
  const counts = (await sql`SELECT tool_id, COUNT(*)::int AS n FROM website_tool_results WHERE group_id = ${g.id} GROUP BY tool_id`) as Array<{ tool_id: string; n: number }>
  const known = (id: string) => !!TOOL_BY_ID[id] || !!EXTERNAL_TOOLS[id]
  const tools = g.tool_ids.filter(known).map((id) => ({ id, title: viewOf(id).title, count: counts.find((c) => c.tool_id === id)?.n ?? 0 }))
  const pick = (toolId && known(toolId) && g.tool_ids.includes(toolId) ? toolId : tools.slice().sort((a, b) => b.count - a.count)[0]?.id) ?? g.tool_ids[0]
  const t = viewOf(pick)
  const base = { tool: { id: t.id, title: t.title, max: t.max }, tools }
  const n = counts.find((c) => c.tool_id === t.id)?.n ?? 0
  if (n < MIN_RESPONSES) return { ...base, locked: true, count: n, average: 0, distribution: [], areas: [], heat: [], named: [], anonymous: 0 }

  const rows = (await sql`SELECT area_scores, total, band, share_name, respondent_name, respondent_org FROM website_tool_results WHERE group_id = ${g.id} AND tool_id = ${t.id}`) as Array<{ area_scores: number[]; total: number; band: string; share_name: boolean; respondent_name: string | null; respondent_org: string | null }>
  const average = Math.round((rows.reduce((s, r) => s + r.total, 0) / rows.length) * 10) / 10
  const distribution = t.bands.map((b) => ({ label: b.label, tone: b.tone, count: rows.filter((r) => r.band === b.label).length }))
  const gapCounts = new Array<number>(t.areas.length).fill(0)
  for (const r of rows) for (const i of t.gapIndexes(r.area_scores)) gapCounts[i]++
  const areas = t.areas.map((a, i) => ({ name: a.name, average: Math.round((rows.reduce((s, r) => s + (r.area_scores[i] ?? 0), 0) / rows.length) * 10) / 10, max: a.max, gapCount: gapCounts[i] }))
  const heat = rows.map((r) => r.area_scores).sort(() => Math.random() - 0.5)
  const namedRows = rows.filter((r) => r.share_name && (r.respondent_name || r.respondent_org))
  const named = namedRows.map((r) => ({ name: r.respondent_name ?? 'Name not given', org: r.respondent_org ?? '', total: r.total, band: r.band }))
  return { ...base, locked: false, count: n, average, distribution, areas, heat, named, anonymous: rows.length - namedRows.length }
}
