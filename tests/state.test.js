const test = require('node:test')
const assert = require('node:assert/strict')
const { getConfigFields } = require('../src/config')
const { normalizePresentationState } = require('../src/state')

test('uses the presenter API default port', () => {
  const port = getConfigFields().find((field) => field.id === 'port')
  assert.equal(port.default, 3003)
})

test('maps current blankMode telemetry to Companion feedback state', () => {
  assert.deepEqual(normalizePresentationState({ currentPage: 4, totalPages: 12, blankMode: 'blackout' }), {
    currentPage: 4,
    totalPages: 12,
    blackout: true,
    whiteout: false,
    status: 'Connected',
  })

  assert.equal(normalizePresentationState({ blankMode: 'whiteout' }).whiteout, true)
  assert.equal(normalizePresentationState({ blankMode: 'none' }).blackout, false)
})
