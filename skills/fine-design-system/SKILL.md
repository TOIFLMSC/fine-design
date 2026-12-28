---
name: fine-design-system
description: Extract a shared visual language from repeated interface patterns across two or more screens.
---

# Fine Design system

Collect examples of the same decision in different contexts. Identify invariants such as focus, spacing, status and safe exits, then isolate differences such as data density and control order.

1. Name tokens by role. Use separate surface, selected, text, muted, border, focus, action and error roles. Check their resolved values in every theme.
2. Define a minimal component contract with required labels, optional content, disabled and selected states, keyboard support and ownership of side effects.
3. Try it in two contexts using the longest labels, a missing thumbnail and a failed response. Handle overflow before adding new size variants.
4. Document one working example and one misuse per component. Record which existing consumers are affected when changing a token or default.

Deliver token mappings, usage examples and a compatibility check. Keep one-off workflow rules in the product until a second real consumer appears.
