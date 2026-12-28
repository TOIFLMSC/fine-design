import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { createHash } from 'node:crypto'
import * as api from '../packages/ui/index.js'

const root = fileURLToPath(new URL('../', import.meta.url))
const read = name => fs.readFileSync(path.join(root, name), 'utf8').replaceAll('\r\n', '\n')
const dir = path.join(root, 'dist')
const manifest = { version: api.version, hashes: {} }
if (JSON.parse(read('package.json')).version !== api.version) throw new Error('Versions disagree')
fs.mkdirSync(dir, { recursive: true })
function emit(name, value) {
  fs.writeFileSync(path.join(dir, name), value)
  manifest.hashes[name] = createHash('sha256').update(value).digest('hex')
}

// A classic script keeps file:// previews usable without a dev server.
const icons = read('packages/ui/symbols.js').replace('export default ', 'const symbols = ')
const source = read('packages/ui/index.js')
  .replace("import symbols from './symbols.js'", '')
  .replace(/^export /gm, '')
const names = Object.keys(api).join(', ')
emit('fine-design.js', [
  '/* Includes Lucide and Feather icons. See LUCIDE.txt. */',
  '(() => {', "'use strict'", icons, source,
  'window.FineDesign = Object.freeze({ ' + names + ' })', '})()', ''
].join('\n'))
emit('fine-design.css', read('packages/tokens/index.css') + '\n' + read('packages/ui/index.css'))
emit('LUCIDE.txt', read('notices/LUCIDE.txt'))
if (fs.existsSync(path.join(root, 'LICENSE'))) emit('LICENSE', read('LICENSE'))
for (const file of ['index.html', 'example.css', 'example.js']) emit(file, read('examples/' + file))
fs.writeFileSync(path.join(dir, 'manifest.json'), JSON.stringify(manifest, null, 2) + '\n')
console.log('Fine Design', api.version, 'built in dist/')
