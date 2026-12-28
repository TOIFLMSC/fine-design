import symbols from './symbols.js'

export const version = '0.2.0'

function text(value) {
  return String(value).replaceAll('&', '&amp;').replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;').replaceAll('"', '&quot;').replaceAll("'", '&#39;')
}

export function icon(name) {
  return typeof name === 'string' && Object.hasOwn(symbols, name) ? symbols[name] : ''
}

export function iconButton(key, mark, label, disabled = false) {
  if (!label?.trim() || !icon(mark)) throw new TypeError('Provide an icon and a label')
  return '<button type="button" class="fd-icon" data-fd="' + text(key) +
    '" title="' + text(label) + '" aria-label="' + text(label) + '"' +
    (disabled ? ' disabled' : '') + '>' + icon(mark) + '</button>'
}

export function header(title, section = '', mark = 'Columns2') {
  return '<header class="fd-head"><strong>' + icon(mark) + text(title) + '</strong>' +
    (section ? '<span class="fd-crumb">' + text(section) + '</span>' : '') + '</header>'
}

export function segments(labels, selected = 0, name = 'View', disabled = -1) {
  if (!Array.isArray(labels) || !Number.isInteger(selected) ||
      selected < 0 || selected >= labels.length || selected === disabled) {
    throw new RangeError('Select an enabled segment')
  }
  return '<div class="fd-segments" role="group" aria-label="' + text(name) + '">' +
    labels.map((label, i) => '<button type="button" data-fd="segment-' + i +
      '" aria-pressed="' + (selected === i) + '"' +
      (i === disabled ? ' disabled' : '') + '>' + text(label) + '</button>').join('') + '</div>'
}

const tones = { ok: 'Check', warning: 'Clock3', error: 'TriangleAlert', info: 'Loader' }

export function status(tone, label) {
  if (typeof tone !== 'string' || !Object.hasOwn(tones, tone)) throw new RangeError('Unknown status tone')
  return '<span class="fd-state fd-' + tone + '">' + icon(tones[tone]) + text(label) + '</span>'
}

export function action(label, mark = 'ArrowUpRight', disabled = false) {
  return '<button type="button" class="fd-primary" data-fd="action"' +
    (disabled ? ' disabled' : '') + '>' + text(label) + icon(mark) + '</button>'
}

export function row(title, detail, selected = false, mark = 'Pencil') {
  return '<div class="fd-row' + (selected ? ' fd-selected' : '') + '">' +
    icon(mark) + '<div><strong>' + text(title) + '</strong><small>' +
    text(detail) + '</small></div></div>'
}

export function zoom(percent, atMin = false, atMax = false, labels = {}) {
  if (!Number.isFinite(percent) || percent <= 0) throw new RangeError('Expected positive zoom')
  return '<div class="fd-zoom" role="group" aria-label="' + text(labels.group ?? 'Zoom') + '">' +
    iconButton('minus', 'Minus', labels.less ?? 'Zoom out', atMin) +
    '<output>' + text(percent) + '%</output>' +
    iconButton('plus', 'Plus', labels.more ?? 'Zoom in', atMax) +
    '<button type="button" data-fd="center">' + icon('Scan') + text(labels.center ?? 'Center') +
    '</button></div>'
}

export function confirmation(title, detail, accept, cancel = 'Cancel') {
  return '<dialog class="fd-confirm" aria-label="' + text(title) + '"><h2>' +
    text(title) + '</h2><p>' + text(detail) + '</p>' + action(accept) +
    '<button type="button" data-fd="cancel" autofocus>' + text(cancel) + '</button></dialog>'
}

// Use one fresh dialog per decision. No transition timer can remove its successor.
export function confirmAction(root, ...labels) {
  if (root.querySelector('.fd-confirm[open]')) throw new Error('A confirmation is already open')
  const owner = root.ownerDocument
  const previous = owner.activeElement
  const template = owner.createElement('template')
  template.innerHTML = confirmation(...labels)
  const dialog = template.content.firstElementChild
  root.append(dialog)
  return new Promise((resolve, reject) => {
    let settled = false
    function finish(accepted) {
      if (settled) return
      settled = true
      if (dialog.open) dialog.close()
      dialog.remove()
      if (previous?.isConnected) previous.focus()
      resolve(accepted)
    }
    dialog.addEventListener('close', () => finish(false))
    dialog.addEventListener('cancel', event => { event.preventDefault(); finish(false) })
    dialog.querySelector('[data-fd="cancel"]').addEventListener('click', () => finish(false))
    dialog.querySelector('[data-fd="action"]').addEventListener('click', () => finish(true))
    try {
      dialog.showModal()
      dialog.querySelector('[data-fd="cancel"]').focus()
    } catch (error) {
      dialog.remove()
      reject(error)
    }
  })
}
