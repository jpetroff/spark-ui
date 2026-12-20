# RadioGroup / object

Use the assembled component.

```tsx
import { RadioGroup } from '{{ui}}/radio-group'
import { Fieldset } from '{{ui}}/fieldset'

export default function RadioGroupObject() {
  return (
    <Fieldset legend="Theme">
      <RadioGroup
        items={[
          { value: 'light', label: 'Light' },
          { value: 'dark', label: 'Dark' },
          { value: 'system', label: 'System' },
        ]}
        parts={{
          root: {
            name: 'theme',
            defaultValue: 'system',
            orientation: 'horizontal',
            onValueChange: ({ value }) => console.log(value),
          },
          itemText: { className: 'theme-option' },
        }}
      />
    </Fieldset>
  )
}
```
