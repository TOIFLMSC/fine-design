// Optional CSF module for a Storybook project using the HTML renderer and CSS imports.
import { action, confirmAction, header, row, status } from '../../packages/ui/index.js'
import '../../packages/tokens/index.css'
import '../../packages/ui/index.css'

function render({ dark, pending }) {
  const root = document.createElement('div')
  root.className = dark ? 'fd fd-dark' : 'fd fd-light'
  root.innerHTML = header('Proofs', 'Local preview') +
    '<div class="fd-body">' + row('Orbit', 'Study 03', true) +
    '<div class="fd-hint" role="status">' +
    (pending ? status('warning', 'Awaiting review') : status('error', 'Connection lost')) +
    '</div>' + action('Review proof', 'Check', !pending) + '</div>'
  const control = root.querySelector('button')
  control.addEventListener('click', async () => {
    if (await confirmAction(root, 'Mark reviewed?', 'This changes the preview only.', 'Confirm')) {
      root.querySelector('[role="status"]').innerHTML = status('ok', 'Reviewed')
      control.disabled = true
    }
  })
  return root
}

export default { title: 'Fine Design/Proof', render, args: { dark: false, pending: true } }
export const Light = {}
export const Dark = { args: { dark: true } }
export const Offline = { args: { pending: false } }
