# Tabs / slots

Supply custom content.

```tsx
import { IconCode, IconEye } from '@tabler/icons-react'
import { Tabs } from '{{ui}}/tabs'

export default function TabsSlots() {
  return (
    <Tabs
      label="Example"
      items={[
        {
          value: 'preview',
          label: 'Preview',
          icon: <IconEye />,
          content: (
            <button type="button" style={{ padding: '0.5rem 1rem' }}>
              Hello
            </button>
          ),
        },
        {
          value: 'code',
          label: 'Code',
          icon: <IconCode />,
          content: <pre>{'<button>Hello</button>'}</pre>,
        },
      ]}
    />
  )
}
```
