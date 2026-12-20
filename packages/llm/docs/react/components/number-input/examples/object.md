# NumberInput / object

Use the assembled component.

```tsx
import { NumberInput } from '{{ui}}/number-input'
import { Field } from '{{ui}}/field'

export default function NumberInputObject() {
  return (
    <Field label="Price">
      <NumberInput
        parts={{
          root: {
            defaultValue: '19.99',
            step: 0.5,
            min: 0,
            formatOptions: { style: 'currency', currency: 'EUR' },
            onValueChange: ({ valueAsNumber }) => console.log(valueAsNumber),
          },
          input: { name: 'price' },
        }}
      />
    </Field>
  )
}
```
