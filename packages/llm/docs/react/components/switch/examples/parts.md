# Switch / parts

Customize individual parts.

```tsx
import { Switch } from '{{ui}}/switch'

export default function SwitchParts() {
  return (
    <Switch.Root defaultChecked name="autosave">
      {/* Label first, with a description, and the control at the end. */}
      <span style={{ flex: 1 }}>
        <Switch.Label>Autosave</Switch.Label>
        <br />
        <small>Save changes every 30 seconds.</small>
      </span>
      <Switch.Control>
        <Switch.Thumb />
      </Switch.Control>
      <Switch.HiddenInput />
    </Switch.Root>
  )
}
```
