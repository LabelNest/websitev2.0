import type { AnswerValue, AreaScore, ScoreResult, ToolConfig } from './types'

export const questionCount = (t: ToolConfig): number => t.areas.reduce((n, a) => n + a.questions.length, 0)
export const maxScore = (t: ToolConfig): number => questionCount(t) * 2

/** answers[areaIndex][questionIndex]. Returns null when the shape or any value is wrong, so the server never trusts a client score. */
export function validateAnswers(t: ToolConfig, answers: unknown): AnswerValue[][] | null {
  if (!Array.isArray(answers) || answers.length !== t.areas.length) return null
  const out: AnswerValue[][] = []
  for (let i = 0; i < t.areas.length; i++) {
    const row = answers[i]
    if (!Array.isArray(row) || row.length !== t.areas[i].questions.length) return null
    const clean: AnswerValue[] = []
    for (const v of row) {
      if (v !== 0 && v !== 1 && v !== 2) return null
      clean.push(v)
    }
    out.push(clean)
  }
  return out
}

export function scoreTool(t: ToolConfig, answers: AnswerValue[][]): ScoreResult {
  const areas: AreaScore[] = t.areas.map((a, i) => {
    const score = answers[i].reduce<number>((s, v) => s + v, 0)
    const max = a.questions.length * 2
    return { name: a.name, score, max, pct: max === 0 ? 0 : score / max }
  })
  const total = areas.reduce((s, a) => s + a.score, 0)
  const max = maxScore(t)
  const band = t.bands.find((b) => total <= b.upTo) ?? t.bands[t.bands.length - 1]
  const gaps = areas
    .map((a, index) => ({ ...a, fix: t.areas[index].fix, index }))
    .sort((a, b) => a.pct - b.pct || a.index - b.index)
    .slice(0, 3)
  return { total, max, areas, band, gaps }
}

/** Rebuild a ScoreResult from stored area scores (used by result pages and emails, never re-trusting the client). */
export function resultFromAreaScores(t: ToolConfig, areaScores: number[]): ScoreResult {
  const areas: AreaScore[] = t.areas.map((a, i) => {
    const max = a.questions.length * 2
    const score = Math.max(0, Math.min(max, areaScores[i] ?? 0))
    return { name: a.name, score, max, pct: max === 0 ? 0 : score / max }
  })
  const total = areas.reduce((s, a) => s + a.score, 0)
  const band = t.bands.find((b) => total <= b.upTo) ?? t.bands[t.bands.length - 1]
  const gaps = areas
    .map((a, index) => ({ ...a, fix: t.areas[index].fix, index }))
    .sort((a, b) => a.pct - b.pct || a.index - b.index)
    .slice(0, 3)
  return { total, max: maxScore(t), areas, band, gaps }
}

/** Spreadsheet Cost Calculator: (staff hours per week x 52) + (reports per year x hours per report), times the rupee cost per hour. */
export interface CalcInput { startups: number; staff: number; hoursPerWeek: number; reportsPerYear: number; hoursPerReport: number; ratePerHour: number }
export function calcCost(i: CalcInput) {
  const updating = i.hoursPerWeek * 52
  const reporting = i.reportsPerYear * i.hoursPerReport
  const hours = updating + reporting
  return { updating, reporting, hours, cost: hours * i.ratePerHour }
}
