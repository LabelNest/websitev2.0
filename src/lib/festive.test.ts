import { test } from 'node:test'
import assert from 'node:assert/strict'
import { festiveMode, festiveOn } from './festive.ts'

test('runs only inside its dates (IST)', () => {
  assert.equal(festiveMode(Date.parse('2026-12-07T23:59:00+05:30')), null)
  assert.equal(festiveMode(Date.parse('2026-12-08T00:00:00+05:30')), 'xmas')
  assert.equal(festiveMode(Date.parse('2026-12-31T23:59:00+05:30')), 'xmas')
  assert.equal(festiveMode(Date.parse('2027-01-01T00:00:00+05:30')), 'ny')
  assert.equal(festiveMode(Date.parse('2027-01-08T00:00:00+05:30')), null)
})

test('with no choice: on for most pages, plain on free tools and forms', () => {
  assert.equal(festiveOn('/', null, false), true)
  assert.equal(festiveOn('/announcements/x', null, false), true)
  assert.equal(festiveOn('/partners-and-clients', null, false), true)
  assert.equal(festiveOn('/tools', null, false), false)
  assert.equal(festiveOn('/tools/score', null, false), false)
  assert.equal(festiveOn('/contact', null, false), false)
  assert.equal(festiveOn('/partners', null, false), false)
})

test('reduced motion turns it off unless the visitor turned it on', () => {
  assert.equal(festiveOn('/', null, true), false)
  assert.equal(festiveOn('/', 'on', true), true)
})

test('the visitor choice wins everywhere, except pages that are never decorated', () => {
  assert.equal(festiveOn('/', 'off', false), false)
  assert.equal(festiveOn('/tools/score', 'on', false), true)
  assert.equal(festiveOn('/gift', 'on', false), false)
  assert.equal(festiveOn('/admin/tools', 'on', false), false)
})
