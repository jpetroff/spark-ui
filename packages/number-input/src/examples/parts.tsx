import { IconMinus, IconPlus } from '@tabler/icons-react'
import { NumberInput } from '@/components/ui/number-input'

export default function NumberInputParts() {
  return (
    <NumberInput.Root defaultValue="2" min={1} max={10}>
      <NumberInput.Label>Guests</NumberInput.Label>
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
  )
}
