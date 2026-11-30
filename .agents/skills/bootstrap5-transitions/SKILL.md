---
name: bootstrap5-transitions
description: Use this skill when adding, improving, auditing, or refactoring Bootstrap 5 UI motion, transitions, micro-interactions, loading states, validation feedback, modals, dropdowns, toasts, cards, forms, tabs, accordions, offcanvas panels, navbars, sidebars, tables, badges, counters, skeleton loaders, tooltips, popovers, progress indicators, or page transitions. Prefer Bootstrap 5-compatible CSS-first solutions with bsx-* classes, no jQuery, no animation libraries, and no frontend framework dependency.
---

# Bootstrap 5 Transitions Skill

Apply accessible, Bootstrap 5-compatible UI motion and micro-interactions from this repository.

The goal is not decoration. The goal is to make UI state changes easier to perceive without breaking Bootstrap behavior, accessibility, performance, or existing markup.

## Hard Rules

- Preserve Bootstrap 5 markup, component classes, lifecycle, and `data-bs-*` attributes.
- Do not use jQuery.
- Do not add React, Vue, Svelte, Angular, Framer Motion, GSAP, anime.js, animate.css, or other animation libraries.
- Prefer CSS-first solutions.
- Add Vanilla JS only when state changes cannot be represented with CSS alone.
- Prefix every custom class with `bsx-`.
- Do not remove existing Bootstrap classes, ARIA attributes, labels, descriptions, or live regions.
- Respect `prefers-reduced-motion`.
- Prefer `transform` and `opacity`.
- Avoid layout-changing animation.
- Never use `transition: all`.
- Keep snippets copy-paste friendly, mobile-first, and safe for PHP/Twig/Blade templates.
- Do not introduce new build tooling.
- **Always check `Requires JS` in catalog.md before using a snippet.**
- **Never use `data-bsx-action` without including `bootstrap5-transitions.js`.**
- **Distinguish `data-bs-*` (Bootstrap) from `data-bsx-*` (this skill).**

## Bootstrap Compatibility Rules

- Modal: keep `.modal.fade`; animate `.modal-dialog`, `.modal-content`, or scoped `bsx-*` descendants through Bootstrap state classes.
- Dropdown: preserve `.dropdown-menu.show`; do not fight Bootstrap display state.
- Offcanvas: preserve `.showing`, `.show`, and `.hiding`.
- Toast: preserve `.toast.show` and Bootstrap instance lifecycle.
- Collapse / Accordion: let Bootstrap control height; animate icons or inner content.
- Tabs: animate only active `.tab-pane.show`.
- Tooltip / Popover: pass custom visual class through `data-bs-custom-class`.
- Forms: preserve `.is-invalid`, `.is-valid`, `.invalid-feedback`, and `.valid-feedback`.

## Motion Quality Rules

- Use CSS transitions for interactive state changes because they are interruptible.
- Use keyframes only for one-shot effects: skeleton shimmer, first reveal, success confirmation, progress animation.
- Keep normal interaction duration between `120ms` and `240ms`.
- Use longer duration only for page/section entry, usually `280ms`-`420ms`.
- Exit animations should be shorter and quieter than enter animations.
- Use `scale(0.96)` for press feedback.
- Never use press scale below `0.95`.
- Use small fixed movement: usually `4px`-`12px`.
- Do not animate `width`, `height`, `top`, `left`, `right`, `bottom`, `margin`, or `padding`, unless Bootstrap itself already requires a height transition.
- Use `will-change` only for `transform`, `opacity`, or `filter`, and only when there is visible first-frame stutter.

## Visual Polish Rules

- Prefer subtle motion over decorative motion.
- Use stronger motion only for errors, destructive confirmations, or explicit success feedback.
- For dense admin screens, prefer opacity, small translate, focus rings, and active markers.
- For cards/buttons, prefer tactile feedback: slight lift, press scale, shadow change.
- For counters, badges, prices, and metrics, use `font-variant-numeric: tabular-nums`.
- For tiny controls, preserve at least a 40x40px hit area where possible.
- Do not let expanded hit areas overlap.
- Use shadows for elevation; keep real borders for form inputs, table cells, and dividers.

## Color And Contrast Rules

- Prefer existing Bootstrap CSS variables: `--bs-primary`, `--bs-danger`, `--bs-success`, `--bs-body-color`, `--bs-body-bg`, etc.
- Do not hardcode random hex colors when a Bootstrap variable exists.
- For new `bsx-*` color tokens, OKLCH may be used.
- When fixing contrast, adjust perceived lightness first; do not randomly change hue.
- Preserve `data-bs-theme="dark"` compatibility.
- Do not bulk-convert an existing project palette to OKLCH unless explicitly requested.
- Validate text/icon contrast against the actual background.
- Focus states must remain visible in light and dark themes.

## Effect Selection Metadata

When selecting an effect, prefer metadata over visual name matching.

Use:

- `kind` to match the UI state;
- `density` to avoid excessive motion in dense admin screens;
- `risk` to avoid unnecessary visual diff;
- `cssProperties` to avoid layout animation;
- `bootstrapStates` to preserve Bootstrap lifecycle;
- `requiresMarkupChange` to decide whether markup edits are acceptable;
- `scenario` to match the actual user task.

For dense admin interfaces, prefer:

- `density: dense-admin`;
- `risk: safe`;
- `kind: feedback`, `data-change`, `loading`, `validation`, or `selection`;
- CSS-only effects where possible.

## Workflow

1. Detect Bootstrap component.
2. Detect UI scenario.
3. Select effect by `kind`, `density`, `risk`, and `scenario`.
4. Prefer safe CSS-only effects.
5. Avoid marketing/stagger effects in dense admin screens.
6. Apply the smallest suitable `bsx-*` class.
7. Preserve Bootstrap behavior, ARIA, `data-bs-*`, and business logic.
8. Search `references/catalog.md` for the closest effect.
9. Use `references/decision-table.md` when the best effect is not obvious.
10. Read the selected HTML snippet under `snippets/core/` or `snippets/extended/`.
11. Use production CSS from `assets/css/bootstrap5-transitions.css`.
12. Read `references/implementation-rules.md` for component-specific constraints.
13. Read `references/motion-quality.md`, `references/visual-polish.md`, and `references/color-contrast.md` when adjusting effect behavior or CSS.
14. **Check `Requires JS` column in catalog.md:**
    - If `yes`: you MUST include `<script src="assets/js/bootstrap5-transitions.js"></script>` after Bootstrap bundle
    - If snippet has `data-bsx-action`: you MUST include the runtime script
15. Use `references/data-bsx-attributes.md` to understand any `data-bsx-*` attributes in the snippet.
16. Add custom Vanilla JS only when the runtime behavior does not match the application's state model.
17. Verify `prefers-reduced-motion`, keyboard access, focus visibility, contrast, ARIA state, and Bootstrap lifecycle.
18. Report the result using the Before/After format in `references/review-format.md`.

## AI Agent Usage Patterns

### When to use each category

**Entrance effects** (fade-in, slide-up, scale-in):
- Page load animations for hero sections
- Modal/dialog appearances
- Scroll-triggered reveals with Intersection Observer
- Card grid loading states

**Exit effects** (fade-out, slide-down):
- Closing modals and dropdowns
- Removing list items after deletion
- Toast notification dismissal
- Page transition out

**Hover effects** (lift, glow, magnetic):
- Interactive cards in product grids
- Navigation menu items
- Button press feedback
- Table row highlighting

**Scroll effects** (parallax, progress, sticky):
- Hero section backgrounds
- Progress indicators
- Sticky headers/navbars
- Content reveal on scroll

**Aura effects** (glow, ripple, neon border): ⭐ NEW
- CTA buttons needing emphasis
- Featured card highlights
- Neon/cyberpunk themed designs
- Decorative glows around icons
- Active state visual feedback

**Particle effects** (burst, trail, confetti): ⭐ NEW
- Celebratory moments (success, purchase complete)
- Interactive background fields
- Mouse-following decorations
- Weather-themed pages (snow, rain)
- Hero section eye-catchers

### Common combinations

**Product card enhancement:**
```html
<!-- Entrance + Hover -->
<div class="card bsx-card-fade-in-up bsx-card-hover-lift">
  <div class="card-body">...</div>
</div>
```

**CTA button with emphasis:**
```html
<!-- Aura Glow + Press Feedback -->
<button class="btn btn-primary bsx-btn-aura-glow bsx-button-press">
  Buy Now
</button>
```

**Success celebration:**
```html
<!-- Particle Burst triggered via JS -->
<div id="success-message" class="alert alert-success">
  Order placed! 🎉
</div>
<script>
// After AJAX success (requires bootstrap5-transitions.js runtime loaded):
if (window.bootstrap5Transitions) {
  bootstrap5Transitions.particleBurst(document.getElementById('success-message'), { count: 20 });
  // Also available: bootstrap5Transitions.confettiRain(element, { count: 40 });
}
</script>
```

**Form validation with shake:**
```html
<div class="mb-3 bsx-form-invalid-shake">
  <input type="email" class="form-control is-invalid">
  <div class="invalid-feedback">Invalid email</div>
</div>
```

## Reference Files

- `references/catalog.md` lists all effects, metadata, snippets, and JS requirements. **Check the `Requires JS` column before using any snippet.**
- `references/data-bsx-attributes.md` documents all `data-bsx-*` attributes, their values, and runtime requirements. **Read this when using snippets with `data-bsx-action`.**
- `references/decision-table.md` maps common requests to preferred classes.
- `references/admin-ui-patterns.md` covers dense admin, CRUD, filter, save, and error scenarios.
- `references/codex-recipes.md` contains reusable prompting recipes.
- `references/implementation-rules.md` defines component-specific Bootstrap constraints.
- `references/review-format.md` defines the expected Before/After report shape.
- `assets/css/bootstrap5-transitions.css` imports all production CSS.
- `assets/js/bootstrap5-transitions.js` is the only reusable production runtime. **Required for all snippets with `data-bsx-action` or `Requires JS: yes`.**
- `snippets/core/` and `snippets/extended/` contain copy-paste Bootstrap 5 snippets. **Check for `<!-- Requires bootstrap5-transitions.js -->` comment at the top.**

## Avoid

- Do not animate width, height, top, left, margin, or padding unless Bootstrap already requires a height transition.
- Do not use unscoped selectors such as `.modal`, `.btn`, `.card`, `.dropdown-menu`, `.toast`, or `.alert`.
- Do not remove Bootstrap classes or ARIA attributes.
- Do not duplicate an existing effect under a new name.
- Do not copy a `data-bsx-action` snippet without its documented runtime dependency.
- Do not use demo-only runtime as an application dependency.
- Do not add new production dependencies, build tools, or framework-specific code.
- Do not make motion the only signal for validation, loading, success, or error state.
- **Do not confuse `data-bs-*` (Bootstrap) with `data-bsx-*` (this skill).**
- **Do not use snippets with `<!-- Requires bootstrap5-transitions.js -->` comment without including the script.**

## Review Output Format

When reporting work, include a concise Before/After summary:

```markdown
## Changed files

| File | Before | After | Reason |
|---|---|---|---|

## Validation

| Check | Result |
|---|---|
| `npm run generate` | pass/fail |
| `npm test` | pass/fail |
| Skill frontmatter valid | pass/fail |
| Catalog generated | pass/fail |
| No `transition: all` | pass/fail |
| Reduced motion preserved | pass/fail |
| No forbidden dependencies | pass/fail |
| Bootstrap 5 API preserved | pass/fail |

## Notes

- Selected effects:
- JS runtime changes:
- Accessibility concerns:
- Reduced-motion behavior:
- Contrast/focus-state concerns:
```
