import { test } from 'node:test'
import assert from 'node:assert/strict'
import { capitalCall, cscrfTier, multiples, sebiDates, waterfall } from './fund.ts'

test('SEBI dates for January 2027', () => {
  const d = sebiDates({ category: 'II', openEnded: false, firstClose: null }, '2027-01-01', '2027-01-31')
  const at = (due: string) => d.filter((x) => x.due === due).map((x) => x.title)
  assert.ok(at('2027-01-07').some((t) => t.startsWith('Investor complaints data')))
  assert.ok(at('2027-01-15').some((t) => t.startsWith('Quarterly Activity Report')))
  assert.ok(at('2027-01-01').length === 1)
})

test('no separate quarterly report for March; benchmarking waits a year from first close', () => {
  const s = { category: 'III' as const, openEnded: false, firstClose: '2026-12-01' }
  const d = sebiDates(s, '2027-04-01', '2027-11-30')
  assert.ok(!d.some((x) => x.title.startsWith('Quarterly Activity Report') && x.title.includes('Mar 2027')))
  assert.ok(!d.some((x) => x.title.startsWith('Performance benchmarking') && x.title.includes('Sep 2027')))
})

test('multiples', () => {
  assert.deepEqual(multiples(100, 20, 130), { dpi: 0.2, rvpi: 1.3, tvpi: 1.5 })
  assert.equal(multiples(0, 1, 1), null)
})

test('waterfall: carry is 20% of profit once the catch-up is full, nothing below the hurdle', () => {
  const full = waterfall(100, 200, 8, 1, 20)
  assert.ok(Math.abs(full.gp - 20) < 1e-9)
  assert.ok(Math.abs(full.lp - 180) < 1e-9)
  assert.equal(waterfall(100, 105, 8, 1, 20).gp, 0)
  assert.equal(waterfall(100, 80, 8, 1, 20).lp, 80)
})

test('capital call and CSCRF tier', () => {
  assert.equal(capitalCall(10, 25, 100)!.due, 2.5)
  assert.equal(capitalCall(10, 200, 100), null)
  assert.equal(cscrfTier(3000), 'Self-certification')
  assert.equal(cscrfTier(3001), 'Small-size')
  assert.equal(cscrfTier(10000), 'Mid-size')
})
