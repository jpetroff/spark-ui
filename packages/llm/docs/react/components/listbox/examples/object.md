# Listbox / object

Use the assembled component.

```tsx
import { Listbox } from '{{ui}}/listbox'
import { Field } from '{{ui}}/field'

const plans = [
  { value: 'free', label: 'Free', description: '1 project' },
  { value: 'pro', label: 'Pro', description: 'Unlimited projects' },
  { value: 'team', label: 'Team', description: 'Shared workspaces', disabled: true },
]

export default function ListboxObject() {
  return (
    <Field label="Plans">
      <Listbox
        items={plans}
        itemControl="checkbox"
        parts={{
          root: {
            selectionMode: 'multiple',
            defaultValue: ['pro'],
            onValueChange: ({ value }) => console.log(value),
          },
          content: { className: 'plan-list' },
        }}
      />
    </Field>
  )
}
```
