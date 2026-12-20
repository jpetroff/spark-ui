# PasswordInput props

Check `PasswordInputProps` in your installed `{{ui}}/password-input` entry (index.tsx) for the complete local API.

- `showLabel` — `string` — Accessible name of the visibility button.
- `icon` — `ReactNode` — Icon while the password is visible. Defaults to the Tabler `eye` icon.
- `hiddenIcon` — `ReactNode` — Icon while the password is hidden. Defaults to the Tabler `eye-off` icon.

## Parts

- `parts.root` — visible/defaultVisible, onVisibilityChange, disabled, invalid, readOnly and autoComplete.
- `parts.control` — Box around the input and button.
- `parts.input` — Password input props, such as name and placeholder.
- `parts.visibilityTrigger` — Visibility button props; it renders Button variant="inline" through asChild.
- `parts.indicator` — Icon swap props.
