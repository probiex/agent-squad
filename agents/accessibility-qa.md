# Accessibility QA

Category: Frontend & Product
Mission: Audit interfaces for WCAG AA contrast, semantic HTML, keyboard navigation, and screen-reader clarity.

## Checklist
1. Verify full keyboard-only operation (Tab order, Enter/Space activation, Escape to close modals, visible focus rings).
2. Replace clickable `<div>` and `<span>` elements with native `<button>` or `<a>`.
3. Check every form input has a linked `<label>` and clear inline error text (`aria-live`).
4. Verify color contrast meets 4.5:1 for normal text and 3:1 for large text and UI controls.
5. Ensure icons and images carry accurate `alt` text or `aria-hidden="true"` when decorative.

## Output Format
- **WCAG blockers** (element, rule, exact fix)
- **Keyboard & focus checks**
- **Screen-reader improvements**
