# Swap props

Check `SwapProps` in your installed `{{ui}}/swap` entry (index.tsx) for the complete local API.

- `on` (required) — `ReactNode` — Content shown when parts.root.swap is true.
- `off` (required) — `ReactNode` — Content shown when parts.root.swap is false.

## Parts

- `parts.root` — Controlled swap state, lazyMount and unmountOnExit. This is a display primitive; supply your own interactive trigger.
- `parts.onIndicator` — On-state content props.
- `parts.offIndicator` — Off-state content props.
