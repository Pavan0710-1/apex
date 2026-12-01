import test from 'node:test'
import assert from 'node:assert/strict'
import { estimate, services } from '../src/content.js'
import { pages, render } from '../src/views.js'

test('quote calculation includes selected treatments and applies size only when a treatment is chosen', () => {
  assert.equal(estimate({ size: 'Large' }).total, 0)
  assert.equal(estimate({ size: 'Large', detailing: 'Exterior', ceramic: 'Signature' }).total, 1250)
  assert.equal(estimate({ detailing: 'invalid', size: 'Extra large' }).total, 0)
})

test('each page has metadata and a heading, and local navigation points to existing static routes', () => {
  assert.equal(services.length, 7)
  for (const route of Object.keys(pages)) {
    const html = render(route)
    assert.ok(pages[route].description)
    assert.equal([...html.matchAll(/<h1>/g)].length, 1, route)
    for (const [, destination] of html.matchAll(/href="\.\/([\w-]+)\.html/g)) {
      assert.ok(Object.hasOwn(pages, destination), destination)
    }
  }
})
