import { test } from 'node:test'
import assert from 'node:assert/strict'
import { countrySlug, inSentence, isIndexable } from './markets-shared.ts'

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
