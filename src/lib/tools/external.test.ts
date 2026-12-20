import { test } from 'node:test'
import assert from 'node:assert/strict'
import { EXTERNAL_TOOLS, externalBand, validateIngest } from './external.ts'

const good = { groupCode: 'bihar-startups-k7x2q', toolId: 'investor-readiness-score', overall: 62, areaScores: [50, 60, 70, 40, 80, 55, 90], options: Array(16).fill(1), shareName: false }

test('Ascent band thresholds', () => {
  assert.equal(externalBand(0), 'Early'); assert.equal(externalBand(39), 'Early'); assert.equal(externalBand(40), 'Getting there')
  assert.equal(externalBand(59), 'Getting there'); assert.equal(externalBand(60), 'Nearly ready'); assert.equal(externalBand(74), 'Nearly ready')
  assert.equal(externalBand(75), 'Ready'); assert.equal(externalBand(100), 'Ready')
  assert.deepEqual(EXTERNAL_TOOLS['investor-readiness-score'].bands.map((b) => b.label), ['Early', 'Getting there', 'Nearly ready', 'Ready'])
})

test('ingest accepts a well-formed result', () => {
  const r = validateIngest(good)
  assert.ok(r); assert.equal(r!.overall, 62); assert.equal(r!.shareName, false); assert.equal(r!.benchmarkConsent, false)
})

test('ingest rejects malformed or out-of-range input', () => {
  assert.equal(validateIngest(null), null)
  assert.equal(validateIngest({ ...good, toolId: 'fundability-score' }), null)
  assert.equal(validateIngest({ ...good, groupCode: 'A B' }), null)
  assert.equal(validateIngest({ ...good, overall: 101 }), null)
  assert.equal(validateIngest({ ...good, overall: 5.5 }), null)
  assert.equal(validateIngest({ ...good, areaScores: [1, 2, 3] }), null)
  assert.equal(validateIngest({ ...good, areaScores: [50, 60, 70, 40, 80, 55, 101] }), null)
  assert.equal(validateIngest({ ...good, options: Array(15).fill(1) }), null)
  assert.equal(validateIngest({ ...good, options: Array(16).fill(12) }), null)
})
