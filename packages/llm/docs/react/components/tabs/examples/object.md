# Tabs / object

Use the assembled component.

```tsx
import { Tabs } from '{{ui}}/tabs'

const sections = {
  account: 'Name, email and avatar.',
  security: 'Password and 2FA.',
  billing: 'Plan and invoices.',
}

export default function TabsObject() {
  return (
    <Tabs
      label="Settings"
      items={Object.entries(sections).map(([value, content]) => ({
        value,
        label: value[0]!.toUpperCase() + value.slice(1),
        content,
      }))}
      parts={{
        root: {
          defaultValue: 'security',
          orientation: 'vertical',
          onValueChange: ({ value }) => console.log(value),
        },
        content: { className: 'settings-panel' },
      }}
    />
  )
}
```
