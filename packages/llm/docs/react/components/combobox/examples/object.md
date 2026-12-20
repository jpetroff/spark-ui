# Combobox / object

Use the assembled component.

```tsx
import { Combobox } from '{{ui}}/combobox'
import { Field } from '{{ui}}/field'

const countries = ['Austria', 'Belgium', 'Denmark', 'Estonia', 'Finland', 'France', 'Germany']

export default function ComboboxObject() {
  return (
    <Field label="Countries">
      <Combobox
        placeholder="Search countries"
        itemControl="checkbox"
        items={countries.map((name) => ({ value: name.toLowerCase(), label: name }))}
        parts={{
          root: {
            multiple: true,
            defaultValue: ['germany'],
            onValueChange: ({ value }) => console.log(value),
          },
          content: { className: 'country-list' },
        }}
      />
    </Field>
  )
}
```
