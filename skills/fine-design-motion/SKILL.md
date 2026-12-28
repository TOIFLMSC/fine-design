---
name: fine-design-motion
description: Plan state transitions and verify interruption, reduced motion and keyboard behavior.
---

# Fine Design motion

Choose an interaction with a meaningful change of state. Document the start, end, visible purpose and focus destination. Remove decorative motion that competes with the task.

Define duration and easing by role. Keep input responsive during transitions. Prefer transform and opacity when suitable, and avoid animating layout across dense lists. Preserve a stable hit area. Commit the logical state independently from animation completion.

Test repeated activation, cancel followed by immediate reopen, navigation away and system reduced motion. Ensure an old timer cannot close a new overlay. In reduced motion, show the new state immediately with the same semantics and focus. Inspect a slow device when available.

Deliver the transition table, interruption outcomes and a reduced-motion check. If no runtime is available, label expected effects as unverified.
