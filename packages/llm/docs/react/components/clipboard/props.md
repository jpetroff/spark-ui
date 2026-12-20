# Clipboard props

Check `ClipboardProps` in your installed `{{ui}}/clipboard` entry (index.tsx) for the complete local API.

- `label` (required) — `ReactNode` — Label for the read-only value.
- `copyLabel` — `string` — Accessible name of the copy button.
- `copiedLabel` — `string` — Text announced and shown after copying.
- `icon` — `ReactNode` — Copy button icon. Defaults to the Tabler `copy` icon.
- `copiedIcon` — `ReactNode` — Icon shown after copying. Defaults to the Tabler `check` icon.

## Parts

- `parts.root` — value/defaultValue, onStatusChange and timeout.
- `parts.label` — Label props.
- `parts.control` — Row that holds the input and trigger.
- `parts.input` — Read-only input props.
- `parts.trigger` — Copy button props.
- `parts.indicator` — Icon swap props.
