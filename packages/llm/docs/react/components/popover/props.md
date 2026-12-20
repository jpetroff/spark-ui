# Popover props

Check `PopoverProps` in your installed `{{ui}}/popover` entry (index.tsx) for the complete local API.

- `title` (required) — `ReactNode` — Required accessible title.
- `description` — `ReactNode` — Optional accessible description.
- `trigger` — `ReactNode` — Trigger content; defaults to a text button.
- `children` — `ReactNode` — Optional body content after the description.
- `closeLabel` — `ReactNode` — Close trigger content; defaults to Close.

## Parts

- `parts.root` — open/defaultOpen, onOpenChange, modal, closeOnEscape and presence options.
- `parts.trigger` — Trigger events/classes; React asChild accepts one element, Svelte asChild is a snippet.
- `parts.positioner` — Positioner classes; preserve functional positioning/scroll rules.
- `parts.content` — Surface classes, DOM events and ref.
- `parts.title` — Accessible title classes and DOM props.
- `parts.description` — Accessible description classes and DOM props.
- `parts.closeTrigger` — Close button classes/events and optional asChild composition.
