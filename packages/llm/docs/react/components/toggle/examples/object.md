# Toggle / object

Use the assembled component.

```tsx
import { Toggle } from '{{ui}}/toggle'

export default function ToggleObject() {
  return (
    <Toggle
      children="Mute"
      parts={{
        root: {
          defaultPressed: true,
          onPressedChange: (pressed) => console.log(pressed),
          className: 'mute',
        },
      }}
    />
  )
}
```
