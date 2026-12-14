import { IconMinus, IconPlus } from '@tabler/icons-react'
import { NumberInput } from '@/components/ui/number-input'
import { Field } from '@/components/ui/field'

export default function NumberInputParts() {
  return (
    <Field.Root>
      <Field.Label>Guests</Field.Label>
      <NumberInput.Root defaultValue="2" min={1} max={10}>
        {/* Steppers grouped after the input instead of around it. */}
        <NumberInput.Control>
          <NumberInput.Input />
          <NumberInput.DecrementTrigger aria-label="Remove a guest">
            <IconMinus />
          </NumberInput.DecrementTrigger>
          <NumberInput.IncrementTrigger aria-label="Add a guest">
            <IconPlus />
          </NumberInput.IncrementTrigger>
        </NumberInput.Control>
        <small>Up to 10 guests per booking.</small>
      </NumberInput.Root>
    </Field.Root>
  )
}
