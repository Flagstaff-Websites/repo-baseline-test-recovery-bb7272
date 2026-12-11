import assert from 'node:assert/strict'
import { test } from 'node:test'

test('fails on purpose to hold the PR open', () => {
  assert.equal(1, 2)
})
