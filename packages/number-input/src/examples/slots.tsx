import { IconChevronDown, IconChevronUp } from '@tabler/icons-react'
import { NumberInput } from '@/components/ui/number-input'

export default function NumberInputSlots() {
  return (
    <NumberInput
      label={
        <>
          Quantity <small>(in stock: 12)</small>
        </>
      }
      decrementIcon={<IconChevronDown />}
      incrementIcon={<IconChevronUp />}
    />
  )
}
