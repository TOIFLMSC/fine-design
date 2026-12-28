import { test } from 'node:test'
import assert from 'node:assert/strict'
import { mkdtempSync, readFileSync, existsSync, readdirSync, rmSync } from 'node:fs'
import { join } from 'node:path'
import { tmpdir } from 'node:os'
import { spawnSync } from 'node:child_process'
import { fileURLToPath } from 'node:url'

const installer = fileURLToPath(new URL('../tools/install-skills.mjs', import.meta.url))
const skills = fileURLToPath(new URL('../skills/', import.meta.url))
const names = readdirSync(skills)
test('each skill has a discoverable name and a description', () => {
  assert.ok(names.length >= 8)
  for (const name of names) {
    const contents = readFileSync(join(skills, name, 'SKILL.md'), 'utf8').replaceAll('\r\n', '\n')
    assert.ok(contents.startsWith('---\nname: ' + name + '\ndescription: '))
    assert.ok(contents.includes('\n---\n\n# '))
  }
})
test('preview is read-only and an existing skill blocks a second install', () => {
  const project = mkdtempSync(join(tmpdir(), 'fine-design-install-'))
  const run = (...args) => spawnSync(process.execPath, [installer, ...args, project],
    { encoding: 'utf8', windowsHide: true })
  try {
    const dry = run('--dry-run')
    assert.equal(dry.status, 0, dry.stderr)
    assert.ok(!existsSync(join(project, '.agents')))
    const install = run()
    assert.equal(install.status, 0, install.stderr)
    assert.match(run().stderr, /Existing skill/)
    for (const name of names) {
      assert.deepEqual(readFileSync(join(project, '.agents', 'skills', name, 'SKILL.md')),
        readFileSync(join(skills, name, 'SKILL.md')))
    }
  } finally {
    rmSync(project, { recursive: true, force: true })
  }
})
