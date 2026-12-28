# Fine Design

Build a small review surface with light and dark themes, then check the experience with eight portable design skills. The components work independently of the skills. The default build uses Node.js built-ins and has no package installation step.

## Try the offline example

Use Node.js 22 or newer. Run these commands from the repository root.

```sh
node tools/build.mjs
node --test tests/*.test.mjs
node tests/browser.mjs
```

Open `dist/index.html` directly in a browser. Switch theme, zoom in, center the artwork, then open the review dialog. Cancel and reopen it before confirming. Reload to reset the preview. All data is synthetic and stays in the page.

The last command requires Chrome on the usual system path or an executable specified by `CHROME_BIN`. It checks interactions, focus restoration and overflow at widths of 390 and 1440 CSS pixels in temporary profiles. These are DOM checks. Visual comparisons and screen reader checks remain manual. Run `npm run verify` to run the sequence together.

## Use the library

Load `packages/tokens/index.css` followed by `packages/ui/index.css` and import the ES module in a project that serves static assets.

```html
<link rel="stylesheet" href="./packages/tokens/index.css">
<link rel="stylesheet" href="./packages/ui/index.css">
<main class="fd fd-light" id="proof"></main>
<script type="module">
  import { header, action, status, confirmAction } from './packages/ui/index.js'
  const root = document.querySelector('#proof')
  root.innerHTML = header('Prints', 'Proof review') +
    '<p role="status">' + status('warning', 'Pending') + '</p>' +
    action('Review', 'Check')
  const button = root.querySelector('button')
  button.onclick = async () => {
    if (await confirmAction(root, 'Mark reviewed?', 'This affects this page only.', 'Confirm')) {
      root.querySelector('[role="status"]').innerHTML = status('ok', 'Reviewed')
      button.disabled = true
    }
  }
</script>
```

For a file-based preview, load `dist/fine-design.css` and the classic `dist/fine-design.js` script. Access the same functions through `window.FineDesign`. Keep the accompanying license notices when distributing icons. The build records output hashes in `dist/manifest.json`. This is a source distribution. The package manifest disables accidental npm publishing.

Set `fd` and exactly one of `fd-light` or `fd-dark` on your container. Override CSS variables such as `--fd-brand`, `--fd-onbrand`, `--fd-radius` and `--fd-font` on that container. Recheck contrast and focus when changing colors.

| Function | Behavior |
| --- | --- |
| `header(title, section, mark)`, `row(title, detail, selected, mark)` | Display markup. A selected row is presentational. |
| `icon(name)`, `iconButton(key, mark, label, disabled)` | Use the [bundled icon set](packages/ui/symbols.js). Supply a meaningful button label. |
| `segments(labels, selected, name, disabled)` | A group of pressed-state buttons. Pass zero-based indices. The host updates selection. |
| `status(tone, label)` | Supports `ok`, `info`, `warning` and `error`. Provide a live region for dynamic updates. |
| `action(label, mark, disabled)`, `zoom(percent, atMin, atMax, labels)` | Bind events to the rendered buttons using `data-fd`. See [example](examples/example.js). |
| `confirmation(title, detail, accept, cancel)` | Returns dialog markup without handlers. |
| `confirmAction(root, title, detail, accept, cancel)` | Requires native modal dialog support. Resolves true only on acceptance. Cancel receives initial focus. |

Markup helpers escape text inputs. Keep any surrounding HTML you concatenate trusted. The application remains responsible for permissions, data persistence and event handlers.

## Design skills

Use individual Markdown guides directly or follow the [Amp](adapters/amp/README.md) and [Codex](adapters/codex/README.md) instructions. Preview installation with `node tools/install-skills.mjs --dry-run ../my-project`. Remove `--dry-run` to copy the guides into the target project's `.agents/skills` directory. Existing skill names block installation. Remove only the copied skill directories to uninstall.

1. [Brief](skills/fine-design-brief/SKILL.md) defines the user decision and acceptance checks.
2. [Research](skills/fine-design-research/SKILL.md) links references to experiments.
3. [System](skills/fine-design-system/SKILL.md) extracts reusable contracts.
4. [Prototype](skills/fine-design-prototype/SKILL.md) compares runnable alternatives.
5. [Type](skills/fine-design-type/SKILL.md) checks long labels, numbers and font fallback.
6. [Motion](skills/fine-design-motion/SKILL.md) covers interruption and reduced motion.
7. [Review](skills/fine-design-review/SKILL.md) records issues and retests.
8. [Regression](skills/fine-design-regression/SKILL.md) specifies repeatable evidence.

The [optional Storybook adapter](adapters/storybook/README.md) supplies HTML stories for an existing host. The default build does not run Storybook. Agent discovery and browser capabilities depend on the host.

## Third-party notices

The bundled SVG icon subset includes Lucide and Feather artwork. See [notices/LUCIDE.txt](notices/LUCIDE.txt).
