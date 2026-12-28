---
name: fine-design-regression
description: Build a repeatable UI regression matrix combining behavioral assertions and visual evidence.
---

# Fine Design regression

Start from an approved reference and an observable task. Store only synthetic fixtures and authorized assets. Keep local captures outside public source by default.

Pin the browser, viewport, device scale, language, font availability, theme and clock. Seed stable data. Wait for fonts, layout and application state instead of arbitrary delays. Include normal, empty, error and focused states. Use reduced motion for stable captures and test live transitions separately.

Assert semantics and behavior first, including names, pressed state, focus order, cancel, repeat and safe failure. Then compare captures with a matching reference. Investigate each visible difference before masking dynamic areas or changing thresholds. Require review for intentional baseline updates.

Report checks by state and viewport, expected and actual behavior, evidence location and residual uncertainty. Clearly distinguish a DOM smoke test from a pixel comparison.
