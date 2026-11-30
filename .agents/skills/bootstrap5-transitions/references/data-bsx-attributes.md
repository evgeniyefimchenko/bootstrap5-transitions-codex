# Data-bsx-* Attributes Reference

This document describes all `data-bsx-*` attributes used in the Bootstrap 5 Transitions skill. These attributes are **not** part of Bootstrap 5 core—they are custom attributes that enable enhanced interactions when paired with `assets/js/bootstrap5-transitions.js`.

## ⚠️ Important: Runtime Dependency

**Any snippet using `data-bsx-action` requires the runtime script:**

```html
<!-- After Bootstrap Bundle -->
<script src="assets/js/bootstrap5-transitions.js"></script>
```

Without this script, elements with `data-bsx-action` will not function.

---

## Attribute Overview

| Attribute | Purpose | Required Runtime | Common Values |
|---|---|---|---|
| `data-bsx-action` | Triggers JavaScript behavior on click | ✅ Yes | See action types below |
| `data-bsx-target` | Specifies target element selector | ✅ Yes (with action) | CSS selector like `#toastId` |
| `data-bsx-counter` | Marks an element as a counter container | ✅ Yes | — |
| `data-bsx-counter-value` | Marks element containing counter value | ✅ Yes | — |
| `data-effect` | Overrides default effect name for scope | Optional | Effect name without `bsx-` prefix |

---

## data-bsx-action Types

### Button & Form Actions

| Action Value | Description | Example Element |
|---|---|---|
| `button-state` | Toggles button through loading → success states | `<button class="bsx-button-loading-spinner" data-bsx-action="button-state">` |
| `show-toast` | Shows a Bootstrap toast | `<button data-bsx-action="show-toast" data-bsx-target="#myToast">` |
| `clear-input` | Clears input value in input group | `<button class="bsx-input-clear" data-bsx-action="clear-input">` |
| `copy-input` | Copies input value to clipboard | `<button data-bsx-action="copy-input">Copy</button>` |

### Table & List Actions

| Action Value | Description | Example Element |
|---|---|---|
| `table-row` | Animates table row change | `<button data-bsx-action="table-row">Change row</button>` |
| `list-item` | Removes first list item with animation | `<button data-bsx-action="list-item">Remove item</button>` |
| `sort` | Toggles sort state on table column | `<button data-bsx-action="sort">Sort</button>` |
| `pagination-loading` | Shows loading state on pagination click | `<a data-bsx-action="pagination-loading">2</a>` |

### CRUD & Data Actions

| Action Value | Description | Example Element |
|---|---|---|
| `crud-inline-save` | Handles inline save with feedback | `<button data-bsx-action="crud-inline-save">Save</button>` |
| `crud-bulk-toggle` | Toggles bulk selection state | `<button data-bsx-action="crud-bulk-toggle">Delete</button>` |
| `filter-chip-remove` | Removes filter chip with animation | `<span class="bsx-filter-chip" data-bsx-action="filter-chip-remove">` |
| `filter-reset` | Resets all filters | `<button data-bsx-action="filter-reset">Reset</button>` |
| `data-refresh` | Triggers data refresh animation | `<button data-bsx-action="data-refresh">Refresh</button>` |
| `counter` | Updates counter value with animation | `<button data-bsx-action="counter">Update</button>` |

### Navigation & Wizard Actions

| Action Value | Description | Example Element |
|---|---|---|
| `wizard-step` | Navigates wizard step | `<li data-bsx-action="wizard-step">Step 2</li>` |
| `notification-remove` | Dismisses notification | `<a data-bsx-action="notification-remove">Notification</a>` |
| `mobile-fab-toggle` | Toggles mobile FAB menu | `<button data-bsx-action="mobile-fab-toggle">Save</button>` |
| `mobile-swipe-action` | Triggers swipe action on mobile | `<button data-bsx-action="mobile-swipe-action">Save</button>` |

### State Management Actions

| Action Value | Description | Example Element |
|---|---|---|
| `retry-state` | Retries failed operation | `<button data-bsx-action="retry-state">Retry</button>` |

---

## data-bsx-target

Used together with `data-bsx-action` to specify which element to target.

**Syntax:** CSS selector (usually ID selector)

**Example:**
```html
<button type="button" 
        class="btn btn-primary" 
        data-bsx-action="show-toast" 
        data-bsx-target="#bsxToastPop">
  Show toast
</button>

<div class="toast bsx-toast-pop" id="bsxToastPop">
  <!-- Toast content -->
</div>
```

---

## data-bsx-counter / data-bsx-counter-value

Used for animated counter effects. Must be used within a scope that has a `bsx-counter-*` or `bsx-metric-*` class.

**Example:**
```html
<div class="bsx-counter-bump">
  <span data-bsx-counter>
    <span data-bsx-counter-value>42</span>
  </span>
</div>

<button type="button" data-bsx-action="counter">Update metric</button>
```

---

## data-effect (Advanced)

Overrides the default effect detection for a scope. Used internally by the runtime to determine which animation to apply.

**Example:**
```html
<div data-effect="toast-pop">
  <!-- Content will use toast-pop effect regardless of class -->
</div>
```

**⚠️ Warning:** This attribute is primarily for internal use. Prefer using `bsx-*` classes directly.

---

## Difference Between data-bs-* and data-bsx-*

| Prefix | Owner | Purpose | Examples |
|---|---|---|---|
| `data-bs-*` | **Bootstrap 5** | Core Bootstrap component behavior | `data-bs-toggle`, `data-bs-dismiss`, `data-bs-target` |
| `data-bsx-*` | **This Skill** | Enhanced transitions & micro-interactions | `data-bsx-action`, `data-bsx-target`, `data-bsx-counter` |

**Key Rules:**
1. **Never mix prefixes** - `data-bs-*` is for Bootstrap, `data-bsx-*` is for this skill
2. **Both can coexist** - You can use both on the same element
3. **Runtime requirement** - `data-bsx-*` needs `bootstrap5-transitions.js`; `data-bs-*` needs Bootstrap bundle

**Example of coexistence:**
```html
<button type="button" 
        class="btn btn-primary" 
        data-bs-toggle="modal" 
        data-bs-target="#myModal"
        data-bsx-action="button-state">
  Save Changes
</button>
```

---

## Complete Integration Example

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>Bootstrap 5 Transitions Example</title>
  
  <!-- Bootstrap CSS -->
  <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.8/dist/css/bootstrap.min.css" rel="stylesheet">
  
  <!-- Bootstrap 5 Transitions CSS -->
  <link rel="stylesheet" href="assets/css/bootstrap5-transitions.css">
</head>
<body>
  
  <!-- Button with loading state (requires JS) -->
  <button type="button" 
          class="btn btn-primary bsx-button-loading-spinner" 
          data-bsx-action="button-state">
    Save
  </button>
  
  <!-- Toast notification (requires JS) -->
  <button type="button" 
          class="btn btn-secondary" 
          data-bsx-action="show-toast" 
          data-bsx-target="#savedToast">
    Show Status
  </button>
  
  <div class="toast-container position-fixed top-0 end-0 p-3">
    <div class="toast bsx-toast-pop" id="savedToast" role="status">
      <div class="toast-body">Saved successfully!</div>
    </div>
  </div>
  
  <!-- Card with hover effect (CSS only, no JS needed) -->
  <article class="card bsx-card-hover-lift">
    <div class="card-body">
      <h5 class="card-title">Card Title</h5>
    </div>
  </article>
  
  <!-- Bootstrap Bundle (required for all Bootstrap components) -->
  <script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.8/dist/js/bootstrap.bundle.min.js"></script>
  
  <!-- Bootstrap 5 Transitions JS (required for data-bsx-action) -->
  <script src="assets/js/bootstrap5-transitions.js"></script>
</body>
</html>
```

---

## Quick Reference: Does My Snippet Need JS?

Check your snippet for these indicators:

**✅ Requires JS (`bootstrap5-transitions.js`):**
- Contains `data-bsx-action` attribute
- Catalog entry shows `Requires JS: yes`
- Uses interactive states: loading, success, counter updates, dynamic row changes

**❌ CSS Only (no JS needed):**
- Only uses `bsx-*` classes
- No `data-bsx-action` attribute
- Catalog entry shows `Requires JS: no`
- Examples: hover effects, simple fades, scale animations

---

## Error Handling

If `data-bsx-action` elements don't work:

1. **Check script order:**
   ```html
   <!-- Correct order -->
   <script src="bootstrap.bundle.min.js"></script>
   <script src="bootstrap5-transitions.js"></script>
   ```

2. **Verify script loaded:**
   ```javascript
   console.log(typeof bootstrap); // Should be "object"
   ```

3. **Check browser console for errors**

4. **Ensure snippet matches action type** - e.g., `show-toast` action needs `data-bsx-target`

---

## Related Files

- `assets/js/bootstrap5-transitions.js` - Runtime implementation
- `references/catalog.md` - Full effect catalog with JS requirements
- `references/usage-examples.md` - Basic usage patterns
- `SKILL.md` - Complete skill documentation

---

## JavaScript API (window.bootstrap5Transitions)

The runtime exposes a small JS API for effects that cannot be pure CSS:

| Method | Signature | Description |
|--------|-----------|-------------|
| `particleBurst` | `bootstrap5Transitions.particleBurst(el, { count, spread, colors })` | Radial particle burst from element center. Requires `particles.css`. Options: `count` (1–60, default 16), `spread` (px, default 80), `colors` (array of CSS colors). Auto-cleanup after ~1.4s; honors `prefers-reduced-motion`. |
| `confettiRain` | `bootstrap5Transitions.confettiRain(el, { count })` | Falling confetti pieces inside `el` (positioned relative). Requires `particles.css`. Options: `count` (1–120, default 40). Auto-cleanup after 4.5s. |

**Always guard the call:**

```javascript
if (window.bootstrap5Transitions) {
  bootstrap5Transitions.particleBurst(document.querySelector('.alert-success'));
}
```

If the runtime is not loaded, elements remain visible without animation (graceful degradation).
