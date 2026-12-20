# ToggleGroup / object

Use the assembled component.

```tsx
import { ToggleGroup } from '{{ui}}/toggle-group'

export default function ToggleGroupObject() {
  return (
    <ToggleGroup
      label="Weekdays"
      items={['Mon', 'Tue', 'Wed', 'Thu', 'Fri'].map((day) => ({ value: day, label: day }))}
      parts={{
        root: {
          multiple: true,
          defaultValue: ['Mon', 'Wed'],
          onValueChange: ({ value }) => console.log(value),
        },
        item: { className: 'weekday' },
      }}
    />
  )
}
```
