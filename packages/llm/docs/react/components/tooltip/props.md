# Tooltip props

Check `TooltipProps` in your installed `{{ui}}/tooltip` entry (index.tsx) for the complete local API.

- `content` (required) — `ReactNode` — Tooltip text. Keep it short and non-interactive.
- `children` (required) — `ReactNode` — The trigger. An element, such as `<Button>` or your own component, renders as the trigger itself and keeps all of its own look; it receives the trigger's props and ref, so it must spread props onto one focusable element. Text renders as plain text in a native button.
- `showArrow` — `boolean` — Renders the pointing arrow.

## Parts

- `parts.root` — open/defaultOpen, onOpenChange, openDelay, closeDelay, positioning, interactive and disabled.
- `parts.trigger` — Trigger props, merged into the element given as children.
- `parts.positioner` — Positioning wrapper props; preserve functional positioning rules.
- `parts.content` — Surface props.
- `parts.arrow` — Arrow props.
