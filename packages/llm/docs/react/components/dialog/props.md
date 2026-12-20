# Dialog props

Check `DialogProps` in your installed `{{ui}}/dialog` entry (index.tsx) for the complete local API.

- `title` (required) — `ReactNode` — Required accessible title.
- `description` — `ReactNode` — Optional accessible description.
- `trigger` — `ReactNode` — What opens the dialog. An element, such as `<Button>` or your own component, renders as the trigger itself and keeps all of its own look; it receives the trigger's props and ref, so it must spread props onto one focusable element. Text renders as plain text in a native button. Leave it out for a dialog opened through parts.root.open.
- `children` — `ReactNode` — Optional body content after the description.
- `closeLabel` — `ReactNode` — Label of the close Button (variant="outline"); defaults to Close.

## Parts

- `parts.root` — open/defaultOpen, onOpenChange, modal, closeOnEscape and presence options.
- `parts.trigger` — Trigger props, merged into the element given as `trigger`.
- `parts.backdrop` — Backdrop classes and DOM props.
- `parts.positioner` — Positioner classes; preserve functional positioning/scroll rules.
- `parts.content` — Surface classes, DOM events and ref.
- `parts.title` — Accessible title classes and DOM props.
- `parts.description` — Accessible description classes and DOM props.
- `parts.closeTrigger` — Close trigger props, merged into its Button.
