---
title: Link
---

# Link

## Variables

| CSS Variable                       | Default Value                        |
| ---------------------------------- | ------------------------------------ |
| `--va-link-color`                  | `var(--va-foreground-color-default`) |
| `--va-link-background-color-hover` | `var(--va-background-color-hover)`   |

## Default

```html preview
<a href="#" class="va-link">Link</a>
```

## Current

Use `aria-current` to mark the link that points to the current page.

```html preview
<a href="#" class="va-link" aria-current="page">Link</a>
```

> **Deprecated:** `va-link--active` will be removed in 1.0. Use `aria-current` instead.
