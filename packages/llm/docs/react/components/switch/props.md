# Switch props

Check `SwitchProps` in your installed `{{ui}}/switch` entry (index.tsx) for the complete local API.

- `children` — `ReactNode` — Text beside the control; it is the click target and the accessible name. Leave it out when a surrounding Field labels the control.

## Parts

- `parts.root` — Checked/defaultChecked, onCheckedChange, disabled, name and value.
- `parts.label` — Associated label props.
- `parts.control` — Track classes and events.
- `parts.thumb` — Movable thumb props.
- `parts.hiddenInput` — Native input; preserve for forms and accessibility.
