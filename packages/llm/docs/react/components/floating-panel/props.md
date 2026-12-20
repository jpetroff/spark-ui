# FloatingPanel props

Check `FloatingPanelProps` in your installed `{{ui}}/floating-panel` entry (index.tsx) for the complete local API.

- `title` (required) — `ReactNode` — Accessible panel title.
- `trigger` (required) — `ReactNode` — What opens the panel. An element, such as `<Button>` or your own component, renders as the trigger itself and keeps all of its own look; it receives the trigger's props and ref, so it must spread props onto one focusable element. Text renders as plain text in a native button.
- `closeLabel` — `ReactNode` — Label of the close Button (variant="ghost", size="sm") in the header; defaults to Close.
- `children` — `ReactNode` — Panel body content.

## Parts

- `parts.root` — Open/defaultOpen, defaultPosition, defaultSize, stage and callbacks.
- `parts.trigger` — Trigger props, merged into the element given as `trigger`.
- `parts.positioner` — Floating positioning props.
- `parts.content` — Panel surface props.
- `parts.dragTrigger` — Draggable header props.
- `parts.header` — Header layout props.
- `parts.title` — Accessible title props.
- `parts.control` — Window control group props.
- `parts.closeTrigger` — Close trigger props, merged into its Button.
- `parts.body` — Body layout props.
- `parts.resizeTrigger` — Bottom-right resize handle props.
