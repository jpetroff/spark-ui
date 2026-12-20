# Button props

Check `ButtonProps` in your installed `{{ui}}/button` entry (index.tsx) for the complete local API.

- `variant` — `default`, `secondary`, `outline`, `ghost`, `inline`
- `size` — `default`, `sm`, `lg`, `icon`. Inline buttons follow the surrounding text size.
- `loading` — Keep focus but ignore clicks while an action is pending.
- `backdrop` — Add a hover and press background to an inline button.
- `children` — `ReactNode` — Button label. Leave it out with `icon` for a square icon-only button.
- `icon` — `ReactNode` — Leading icon, rendered in Button.Icon. Icon-only buttons need parts.button['aria-label']. Spacing follows the same density tokens as Menu and Select rows, so a Button beside them lines up at every density.
- `endIcon` — `ReactNode` — Trailing icon, rendered in Button.Icon trailing after the label and shortcut.
- `shortcut` — `ReactNode` — Keyboard shortcut chip after the label, such as "⌘E".
- `shimmer` — `ButtonShimmer` — What a `loading` button shows while it waits: a band sweeping through the label (`text`, default), across the fill (`background`), both in step, or nothing beyond the wait cursor (`none`). An icon-only button has no label, so `text` sweeps its fill instead.

## Parts

- `parts.button` — Native button events, ref, disabled, type, variant and size.
- `parts.icon` — Leading icon slot.
- `parts.label` — Label text.
- `parts.shortcut` — Shortcut chip.
- `parts.endIcon` — Trailing icon slot.
