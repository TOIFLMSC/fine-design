import { spawnSync } from 'node:child_process'
import { fileURLToPath, pathToFileURL } from 'node:url'
import { copyFileSync, mkdtempSync, readFileSync, writeFileSync, rmSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import assert from 'node:assert/strict'

const chrome = process.env.CHROME_BIN || ({
  win32: join(process.env.ProgramFiles || '', 'Google/Chrome/Application/chrome.exe'),
  darwin: '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  linux: 'google-chrome'
})[process.platform]
const dist = fileURLToPath(new URL('../dist/', import.meta.url))
const workspace = mkdtempSync(join(tmpdir(), 'fine-design-'))
try {
  for (const file of ['example.css', 'example.js', 'fine-design.css', 'fine-design.js']) {
    copyFileSync(join(dist, file), join(workspace, file))
  }
  const html = readFileSync(join(dist, 'index.html'), 'utf8')
  copyFileSync(new URL('./scenario.js', import.meta.url), join(workspace, 'scenario.js'))
  for (const width of [390, 1440]) {
    const file = join(workspace, 'example.html')
    const tag = '<script src="./scenario.js" defer></script>'
    writeFileSync(file, html.replace('</head>', tag + '</head>').replace('<main ', '<main data-test-width="' + width + '" '))
    const result = spawnSync(chrome, [
      '--headless', '--disable-background-networking', '--no-first-run',
      '--no-default-browser-check', '--user-data-dir=' + join(workspace, 'profile-' + width),
      '--window-size=' + width + ',900', '--dump-dom', pathToFileURL(file).href
    ], { encoding: 'utf8', timeout: 30000, windowsHide: true })
    if (result.error) throw result.error
    assert.equal(result.status, 0, (result.stderr || '').slice(-500))
    const value = result.stdout.match(/data-test-result="([^"]*)"/)?.[1]
    assert.equal(value, 'passed', 'Chrome preview test at ' + width + 'px. Result ' + (value || 'missing'))
    console.log('Browser checks passed at', width, 'px')
  }
} finally {
  rmSync(workspace, { recursive: true, force: true, maxRetries: 4, retryDelay: 150 })
}
