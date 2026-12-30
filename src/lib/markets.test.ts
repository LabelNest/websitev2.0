import { test } from 'node:test'
import assert from 'node:assert/strict'
import { countryDescription, countrySlug, countryTitle, inSentence, isIndexable } from './markets-shared.ts'

test('a country page is indexed only from 200 organisations', () => {
  assert.equal(isIndexable(199), false)
  assert.equal(isIndexable(200), true)
})

test('country slugs and names in a sentence', () => {
  assert.equal(countrySlug('United Arab Emirates'), 'united-arab-emirates')
  assert.equal(countrySlug("Côte d'Ivoire"), 'cote-d-ivoire')
  assert.equal(inSentence('United States'), 'the United States')
  assert.equal(inSentence('India'), 'India')
})

test('country titles fit 60 characters with the site name, descriptions are 110 to 160', () => {
  for (const name of ['India', 'Chile', 'United States', 'United Arab Emirates', 'South Africa']) {
    assert.ok(`${countryTitle(name)} | LabelNest`.length <= 60, name)
    for (const n of [0, 1, 250, 123456]) {
      const d = countryDescription({ name, funds: n, managers: n, providers: n, companies: n })
      assert.ok(d.length >= 110 && d.length <= 160, `${name} ${n}: ${d.length} ${d}`)
    }
  }
})
