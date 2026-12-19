import { test } from 'node:test'
import assert from 'node:assert/strict'
import { TOOLS, CALCULATOR } from './configs.ts'
import { calcCost, maxScore, questionCount, resultFromAreaScores, scoreTool, validateAnswers } from './engine.ts'

const fill = (t: (typeof TOOLS)[number], v: 0 | 1 | 2) => t.areas.map((a) => a.questions.map(() => v))

test('every tool: bands end at the maximum and rise in order', () => {
  for (const t of TOOLS) {
    assert.equal(t.bands[t.bands.length - 1].upTo, maxScore(t), t.id)
    for (let i = 1; i < t.bands.length; i++) assert.ok(t.bands[i].upTo > t.bands[i - 1].upTo, t.id)
    assert.equal(maxScore(t), questionCount(t) * 2)
    for (const a of t.areas) { assert.ok(a.fix.length > 40, `${t.id}/${a.name} needs fix text`); assert.ok(a.questions.length > 0) }
  }
})

test('all Yes scores the maximum in the top band; all No scores 0 in the lowest', () => {
  for (const t of TOOLS) {
    const hi = scoreTool(t, fill(t, 2)); const lo = scoreTool(t, fill(t, 0))
    assert.equal(hi.total, maxScore(t)); assert.equal(hi.band.tone, 'high')
    assert.equal(lo.total, 0); assert.equal(lo.band.tone, 'low')
  }
})

test('band edges: the brief bounds are inclusive', () => {
  const fund = TOOLS.find((t) => t.id === 'fund-operations-score')!
  assert.equal(resultFromAreaScores(fund, [4, 3, 3, 3, 1, 1]).band.label, 'High operational risk') // 15
  assert.equal(resultFromAreaScores(fund, [4, 3, 3, 3, 1, 2]).band.label, 'Patchy') // 16
  assert.equal(resultFromAreaScores(fund, [6, 6, 6, 6, 3, 3]).band.label, 'Patchy') // 30
  assert.equal(resultFromAreaScores(fund, [6, 6, 6, 6, 3, 4]).band.label, 'LP-ready') // 31
})

test('top gaps: three lowest by percentage, ties broken by area order', () => {
  const t = TOOLS.find((x) => x.id === 'fundability-score')!
  const r = resultFromAreaScores(t, [3, 1, 2, 2, 2, 1])
  assert.equal(r.gaps.length, 3)
  const ties = resultFromAreaScores(t, [3, 2, 2, 2, 2, 2])
  assert.deepEqual(ties.gaps.map((g) => g.index), [0, 1, 2]) // 50% for area 0 beats nothing; ties resolved by order
})

test('validateAnswers rejects wrong shapes and values', () => {
  const t = TOOLS[0]
  assert.ok(validateAnswers(t, fill(t, 1)))
  assert.equal(validateAnswers(t, []), null)
  assert.equal(validateAnswers(t, 'x'), null)
  const bad = fill(t, 1) as unknown as number[][]; bad[0][0] = 3
  assert.equal(validateAnswers(t, bad), null)
  const short = fill(t, 1); short[0].pop()
  assert.equal(validateAnswers(t, short), null)
})

test('calculator formula matches the brief', () => {
  const r = calcCost({ startups: 40, staff: 3, hoursPerWeek: 12, reportsPerYear: 6, hoursPerReport: 30, ratePerHour: 400 })
  assert.equal(r.hours, 12 * 52 + 6 * 30)
  assert.equal(r.cost, (12 * 52 + 6 * 30) * 400)
  assert.ok(CALCULATOR.faq.length > 0)
})
