# Collapsible props

Check `CollapsibleProps` in your installed `{{ui}}/collapsible` entry (index.tsx) for the complete local API.

- `trigger` (required) — `ReactNode` — Trigger label.
- `children` — `ReactNode` — Content revealed when open.
- `indicator` — `ReactNode` — Open/closed marker after the trigger label. Defaults to the Tabler `chevron-down` icon.

## Parts

- `parts.root` — open/defaultOpen, onOpenChange, disabled and lazyMount/unmountOnExit.
- `parts.trigger` — Toggle button props.
- `parts.indicator` — Open-state marker props.
- `parts.content` — Collapsible region props.
