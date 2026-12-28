import { cpSync, existsSync, mkdirSync, readdirSync, realpathSync, lstatSync } from 'node:fs'
import { join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const args = process.argv.slice(2)
const preview = args[0] === '--dry-run'
if (preview) args.shift()
if (args.length !== 1 || args[0].startsWith('--')) {
  console.error('Usage: node tools/install-skills.mjs [--dry-run] <existing project directory>')
  process.exit(2)
}
const source = fileURLToPath(new URL('../skills/', import.meta.url))
const project = realpathSync(resolve(args[0]))
const base = join(project, '.agents')
const dest = join(base, 'skills')
for (const dir of [project, base, dest]) {
  if (existsSync(dir) && !lstatSync(dir).isDirectory()) {
    throw new Error('Expected a directory without a symlink at ' + dir)
  }
}
const names = readdirSync(source).filter(name => /^fine-design-[a-z-]+$/.test(name))
for (const name of names) {
  const target = join(dest, name)
  if (existsSync(target)) throw new Error('Existing skill at ' + target)
  if (!lstatSync(join(source, name)).isDirectory() ||
      !lstatSync(join(source, name, 'SKILL.md')).isFile()) throw new Error('Invalid skill ' + name)
}
for (const name of names) {
  const target = join(dest, name)
  if (!preview) {
    mkdirSync(dest, { recursive: true })
    mkdirSync(target)
    cpSync(join(source, name, 'SKILL.md'), join(target, 'SKILL.md'), { force: false, errorOnExist: true })
  }
  console.log(preview ? 'Would install' : 'Installed', target)
}
