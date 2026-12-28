import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { createHash } from 'node:crypto'
import { runInNewContext } from 'node:vm'
import * as ui from '../packages/ui/index.js'

const read = name => readFileSync(new URL('../' + name, import.meta.url), 'utf8')
test('every user-facing field escapes markup', () => {
  const payload = '<img src=x onerror="alert(1)">'
  for (const html of [
    ui.header(payload, payload), ui.action(payload), ui.row(payload, payload),
    ui.status('error', payload), ui.segments([payload], 0, payload),
    ui.iconButton(payload, 'Plus', payload), ui.confirmation(payload, payload, payload),
    ui.zoom(100, false, false, { center: payload })
  ]) {
    assert.doesNotMatch(html, /<img|onerror="alert/)
    assert.match(html, /&lt;img/)
  }
})

test('an unknown status, disabled selection or unnamed icon fails closed', () => {
  assert.throws(() => ui.status('constructor', 'bad'), RangeError)
  assert.throws(() => ui.segments(['A'], 0, 'pick', 0), RangeError)
  assert.throws(() => ui.segments([], 0), RangeError)
  assert.throws(() => ui.iconButton('action', 'Missing', 'unknown'), TypeError)
  assert.throws(() => ui.iconButton('action', 'Check', ''), TypeError)
  assert.equal(ui.icon('__proto__'), '')
  assert.throws(() => ui.zoom(Infinity), RangeError)
})

test('controls carry accessible names and confirmation defaults to cancellation', () => {
  const html = ui.confirmation('Apply?', 'Preview only', 'Apply')
  assert.match(html, /data-fd="cancel" autofocus/)
  assert.match(ui.iconButton('next', 'Plus', 'Increase'), /aria-label="Increase"/)
  assert.match(ui.action('Save', 'Check', true), / disabled>/)
  assert.equal(ui.segments(['A', 'B'], 1).match(/aria-pressed="true"/g).length, 1)
  assert.match(ui.status('ok', 'Done'), /lucide-check/)
})

test('the offline and ES module builds agree', () => {
  const context = { window: {} }
  runInNewContext(read('dist/fine-design.js'), context)
  const built = context.window.FineDesign
  assert.deepEqual(Object.keys(built), Object.keys(ui))
  for (const [fn, ...args] of [['action','Test'], ['zoom', 100], ['status','error','Disconnected'],
    ['header', 'Example'], ['row', 'Label', 'Value'], ['segments', ['Day', 'Night']]]) {
    assert.equal(built[fn](...args), ui[fn](...args))
  }
  const {version, hashes} = JSON.parse(read('dist/manifest.json'))
  assert.equal(version, ui.version)
  for (const [file, digest] of Object.entries(hashes)) {
    assert.equal(createHash('sha256').update(read('dist/' + file)).digest('hex'), digest, file)
  }
  assert.doesNotMatch(read('dist/fine-design.css'), /url\s*\(|@import/)
  assert.doesNotMatch(read('dist/index.html'), /(?:src|href)="https?:/)
})
