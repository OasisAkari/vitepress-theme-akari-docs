---
icon: info
order: 5
tab: Overview
parallel:
  - api
---

# Inline hints

`DocHint` turns supplementary notes into compact inline badges that expand on hover or click—opening an `m3e-rich-tooltip` on desktop and a modal bottom sheet on narrow screens (`<= 640px`). Props, slots, CSS classes, custom properties, and exports are listed on the API tab.

## Kinds

Four built-in kinds map to semantic icons, color containers, and localized default labels:

- Detail: <DocHint kind="detail" text="Defaults to `docs.toml` in the instance root." />
- Tip: <DocHint kind="tip" label="Shortcut" text="Press `Esc` or click outside to close." />
- Rule: <DocHint kind="rule" title="Matching order" text="Explicit labels override the localized default for the kind." />
- Limit: <DocHint kind="limit" text="Keep table-cell hints self-closing without unescaped pipes." />

```html
<DocHint kind="detail" text="Defaults to `docs.toml` in the instance root." />
<DocHint kind="tip" label="Shortcut" text="Press `Esc` or click outside to close." />
<DocHint kind="rule" title="Matching order" text="Explicit labels override the localized default for the kind." />
<DocHint kind="limit" text="Keep table-cell hints self-closing without unescaped pipes." />
```

## Formatting and slot

The `text` prop supports inline code, Markdown links, and multiple paragraphs without allowing raw HTML:

- Wrap inline code in backticks (for example `` `~help` ``).
- Write links as `[label](href)`. Relative `.md` links are normalized to site routes (including `index.md`), and external `http://`, `https://`, `mailto:`, and protocol-relative links open in a new tab with `rel="noreferrer noopener"`. Unsafe schemes are stripped to plain text.
- Separate paragraphs with an actual newline or literal `\n` (literal `\n` inside inline code is preserved).
- Pass a default slot to render custom inline elements or theme components inside the hint body.

## Interaction, positioning, and motion

- On desktop, the badge starts as a compact icon, expands its label inline when hovered or focused, and flips inward near container edges so it never pushes text onto the next line.
- Hovering opens the tooltip after a short delay; clicking pins it open. Clicking outside, pressing `Esc`, or clicking a link inside the hint closes it. Only one hint stays open at a time.
- On mobile (`<= 640px`), tapping opens a modal bottom sheet that can be dismissed by tapping the backdrop or swiping down.
- Tooltip typography resets inherited `white-space`, `text-align`, and font properties so hints placed inside `<th>` table headers wrap cleanly.
- Transitions and animations are disabled when `prefers-reduced-motion: reduce` is enabled or `html[data-akari-gpu-tier="bad"]` is active.
