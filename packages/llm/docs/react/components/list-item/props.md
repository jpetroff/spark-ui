# ListItem props

Check `ListItemProps` in your installed `{{ui}}/list-item` entry (index.tsx) for the complete local API.

- `variant` — `'default' | 'header'` — Use `header` for a compact section label with the same icon and text columns.
- `label` — `ReactNode` — First line. Hosts pass their own text part here, such as Select.ItemText.
- `description` — `ReactNode` — Second line, clipped with an ellipsis. Its row grows by one line and keeps its padding.
- `icon` — `ReactNode` — Leading icon, rendered in the shared icon slot.
- `endIcon` — `ReactNode` — Trailing icon, rendered in the shared icon slot.
- `shortcut` — `ReactNode` — Keyboard shortcut chip.
- `checkbox` — `boolean` — Show a checkbox mark before the icon.
- `checked` — `ListItemChecked` — Static checkbox state. Leave it out to follow the host row's data-state.
- `indicator` — `ReactNode` — Host-owned trailing marker, such as Select.ItemIndicator or Select.Indicator.
- `actions` — `ReactNode` — Controls after the indicator on a standalone row. A Menu trigger keeps the row highlighted while expanded.

## Parts

- `parts.root` — Row container; applied after the props passed to ListItem itself, classes combined.
- `parts.leading` — Leading column around the checkbox and icon.
- `parts.checkbox` — Checkbox mark.
- `parts.content` — Text column.
- `parts.label` — First line.
- `parts.description` — Second line.
- `parts.shortcut` — Shortcut chip.
- `parts.trailing` — Trailing column around the shortcut, end icon, indicator and actions.
