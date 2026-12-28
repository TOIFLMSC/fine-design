---
name: fine-design-type
description: Check UI typography under dense data, localization, zoom and font fallback.
---

# Fine Design type

Collect representative headings, controls, amounts, timestamps and long translated labels. Include empty values and numbers with different digit counts.

- Give each role a font stack, size, weight, line height and wrapping policy. Prefer system fallbacks that support all target scripts. Check licenses and offline behavior before embedding fonts.
- Align comparable numbers using tabular figures. Keep units attached to their values, and avoid clipping currency signs or negative values.
- Inspect the narrowest supported width, 200% zoom and the fallback stack. Measure overflow and review line breaks visually. Make truncated text available by keyboard or inline expansion.
- Compare regular text against a 4.5:1 contrast target and large text against 3:1. Check focus, disabled, selected and error treatments in both themes.

Report exact strings, widths, affected roles and fixes. Recheck neighboring controls after changes to line height or weight.
