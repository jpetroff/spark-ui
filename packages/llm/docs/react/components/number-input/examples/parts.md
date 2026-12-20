# NumberInput / parts

Customize individual parts.

```tsx
import { IconMinus, IconPlus } from '@tabler/icons-react'
import { Button } from '{{ui}}/button'
import { NumberInput } from '{{ui}}/number-input'
import { Field } from '{{ui}}/field'

export default function NumberInputParts() {
  return (
    <Field.Root>
      <Field.Label>Guests</Field.Label>
      <NumberInput.Root defaultValue="2" min={1} max={10}>
        {/* Steppers grouped after the input instead of around it. */}
        <NumberInput.Control>
          <NumberInput.Input />
          <NumberInput.DecrementTrigger asChild>
            <Button variant="secondary" icon={<IconMinus />} aria-label="Remove a guest" />
          </NumberInput.DecrementTrigger>
          <NumberInput.IncrementTrigger asChild>
            <Button variant="secondary" icon={<IconPlus />} aria-label="Add a guest" />
          </NumberInput.IncrementTrigger>
        </NumberInput.Control>
        <small>Up to 10 guests per booking.</small>
      </NumberInput.Root>
    </Field.Root>
  )
}
```
