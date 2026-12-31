import { test } from 'node:test'
import assert from 'node:assert/strict'
import { normalizeExternalUrl } from './utils.ts'

test('a stored link without a scheme never becomes a path on this site', () => {
  for (const v of ['www.linkedin.com/in/x', ' www.linkedin.com/in/x ', '/www.linkedin.com/in/x', '//www.linkedin.com/in/x', 'https://www.linkedin.com/in/x']) {
    assert.equal(normalizeExternalUrl(v), 'https://www.linkedin.com/in/x', v)
  }
  assert.equal(normalizeExternalUrl('a@example.com'), 'mailto:a@example.com')
  assert.equal(normalizeExternalUrl('mailto:a@example.com'), 'mailto:a@example.com')
  assert.equal(normalizeExternalUrl('/careers'), '/careers')
})
