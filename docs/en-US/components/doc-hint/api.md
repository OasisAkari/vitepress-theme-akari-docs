---
tab: API
---

# Inline hints: API

`DocHint` is a theme component built on `m3e-rich-tooltip` and `m3e-icon`. It reads `--md-sys-color-*`, `--md-sys-shape-*`, and `--md-sys-motion-*` tokens, so it follows the active palette, contrast, and motion settings.

## DocHint

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `label` | `string` | `""` | Text shown on the expanded badge. Defaults to the localized label for `kind` |
| `title` | `string` | `""` | Optional subhead inside the desktop tooltip and heading of the mobile sheet (falls back to `label` on mobile) |
| `text` | `string` | `""` | Hint body supporting inline code, Markdown links, and `\n` or newline paragraph breaks |
| `kind` | `"detail" \| "tip" \| "rule" \| "limit"` | `"detail"` | Semantic variant controlling the icon, colors, and fallback label |
| `position` | `"above" \| "below" \| "above-after" \| "below-after"` | `"above"` | Preferred tooltip placement passed to `m3e-rich-tooltip` |

| Slot | Content |
| --- | --- |
| Default | Additional inline content appended after `text` inside the tooltip and mobile sheet |

| Output | Description |
| --- | --- |
| No events | Open, pin, hover, and sheet drag state are managed internally |

| CSS class / token | Role |
| --- | --- |
| `.doc-hint` | Inline root wrapper (`.doc-hint--detail`, `--tip`, `--rule`, `--limit`, `--open`, `--align-end`) |
| `.doc-hint__trigger` | Circular/pill trigger button |
| `.doc-hint__tooltip` | `<m3e-rich-tooltip>` surface with typography and wrapping isolation |
| `.doc-hint-sheet` | Mobile modal bottom sheet container (`<= 640px`) |
| `--doc-hint-bg` | Trigger background color token |
| `--doc-hint-fg` | Trigger foreground color token |
| `--doc-hint-accent` | Title icon and focus-ring accent color token |

## Exports

The component is registered globally and exported from the theme entry:

```ts
import { DocHint } from "vitepress-akari-theme-docs";
```

## Accessibility

- The trigger is a `<button type="button">` with `aria-expanded`, `aria-haspopup="dialog"`, `aria-controls`, `aria-describedby` (desktop), and a localized `aria-label` (`docHintOpenLabel`).
- The mobile bottom sheet uses `role="dialog"`, `aria-modal="true"`, and `aria-labelledby`.
- Pressing `Esc` closes the open hint and restores focus to the trigger button.
- Transitions respect `prefers-reduced-motion: reduce`.
