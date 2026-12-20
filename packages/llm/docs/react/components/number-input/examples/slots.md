# NumberInput / slots

Supply custom content.

```tsx
import { IconChevronDown, IconChevronUp } from '@tabler/icons-react'
import { NumberInput } from '{{ui}}/number-input'
import { Field } from '{{ui}}/field'

export default function NumberInputSlots() {
  return (
    <Field
      label={
        <>
          Quantity <small>(in stock: 12)</small>
        </>
      }
    >
      <NumberInput decrementIcon={<IconChevronDown />} incrementIcon={<IconChevronUp />} />
    </Field>
  )
}
```
