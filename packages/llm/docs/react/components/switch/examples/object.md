# Switch / object

Use the assembled component.

```tsx
import { Switch } from '{{ui}}/switch'

export default function SwitchObject() {
  return (
    <Switch
      parts={{
        root: {
          name: 'notifications',
          defaultChecked: true,
          onCheckedChange: ({ checked }) => console.log(checked),
        },
        control: { className: 'notification-toggle' },
      }}
    >
      Email notifications
    </Switch>
  )
}
```
