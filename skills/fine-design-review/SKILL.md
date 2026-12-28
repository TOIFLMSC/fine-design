---
name: fine-design-review
description: Review a working interface for task completion, focus, interaction states and visual hierarchy.
---

# Fine Design review

Read the brief and record the tested version, viewport, theme and data state. Begin with the primary task before reading implementation details.

1. Try the action without instructions. Identify competing focal points, misleading status text or controls unrelated to the current selection.
2. Repeat with Tab, Shift+Tab, Enter, Space and Escape as applicable. Check accessible names, visible focus, safe dialog defaults and focus restoration.
3. Exercise empty, busy, error, stale and successful states where available. Try cancel followed by immediate reopen. Ensure a failed action cannot look complete.
4. Repeat at narrow width and high zoom. Check clipping, color-independent state cues and reduced motion. Record scenarios you could not execute.

For each finding provide severity, location, reproduction, user impact, proposed correction and a retest. Separate blockers from preference. Repeat the same checks against the correction and identify remaining gaps.
