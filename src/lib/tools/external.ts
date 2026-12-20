// Tools that run on another LabelNest site but report into website group links. Today: the Ascent Investor Readiness Score.
// The test itself, its questions and its scoring live in NestLens (shared/ascent-tools.ts). The website only stores the finished
// result that NestLens forwards (server to server, with a shared key) and shows it on the group dashboard.

export interface ExternalTool {
  id: string
  title: string
  hook: string
  questions: number
  url: string
  areas: string[]
  totalMax: number
  areaMax: number
  /** Lowest band first, the same order the dashboard uses for "in the lowest band". */
  bands: Array<{ label: string; tone: 'low' | 'mid' | 'high' }>
}

export const EXTERNAL_TOOLS: Record<string, ExternalTool> = {
  'investor-readiness-score': {
    id: 'investor-readiness-score',
    title: 'Investor Readiness Score (on Ascent)',
    hook: 'How ready is your startup to raise? A score across pitch, metrics, team, market, traction, data room and compliance.',
    questions: 16,
    url: 'https://ascent.labelnest.in/tools/investor-readiness-score',
    areas: ['Pitch', 'Metrics', 'Team', 'Market', 'Traction', 'Data room', 'Compliance'],
    totalMax: 100,
    areaMax: 100,
    bands: [{ label: 'Early', tone: 'low' }, { label: 'Getting there', tone: 'mid' }, { label: 'Nearly ready', tone: 'mid' }, { label: 'Ready', tone: 'high' }],
  },
}

export const isExternalTool = (id: string): boolean => Object.prototype.hasOwnProperty.call(EXTERNAL_TOOLS, id)

/** Same thresholds as Ascent (shared/ascent-tools.ts bandFor): 75 and over Ready, 60 Nearly ready, 40 Getting there, below that Early. */
export function externalBand(overall: number): string {
  return overall >= 75 ? 'Ready' : overall >= 60 ? 'Nearly ready' : overall >= 40 ? 'Getting there' : 'Early'
}

export interface IngestInput {
  groupCode: string
  toolId: string
  overall: number
  areaScores: number[]
  options: number[]
  shareName: boolean
  respondentName: string
  respondentOrg: string
  benchmarkConsent: boolean
}

const int = (v: unknown, lo: number, hi: number): number | null => (typeof v === 'number' && Number.isInteger(v) && v >= lo && v <= hi ? v : null)

/** Checks a result forwarded by NestLens. Returns null for anything malformed, so nothing odd is ever stored. */
export function validateIngest(b: unknown): IngestInput | null {
  if (!b || typeof b !== 'object') return null
  const o = b as Record<string, unknown>
  const toolId = typeof o.toolId === 'string' ? o.toolId : ''
  if (!isExternalTool(toolId)) return null
  const t = EXTERNAL_TOOLS[toolId]
  const groupCode = typeof o.groupCode === 'string' && /^[a-z0-9-]{4,60}$/.test(o.groupCode) ? o.groupCode : ''
  const overall = int(o.overall, 0, t.totalMax)
  if (!groupCode || overall === null) return null
  if (!Array.isArray(o.areaScores) || o.areaScores.length !== t.areas.length) return null
  const areaScores: number[] = []
  for (const v of o.areaScores) { const n = int(v, 0, t.areaMax); if (n === null) return null; areaScores.push(n) }
  if (!Array.isArray(o.options) || o.options.length !== t.questions) return null
  const options: number[] = []
  for (const v of o.options) { const n = int(v, 0, 9); if (n === null) return null; options.push(n) }
  const clip = (v: unknown, n: number): string => (typeof v === 'string' ? v.trim().slice(0, n) : '')
  return { groupCode, toolId, overall, areaScores, options, shareName: o.shareName === true, respondentName: clip(o.respondentName, 120), respondentOrg: clip(o.respondentOrg, 160), benchmarkConsent: o.benchmarkConsent === true }
}
