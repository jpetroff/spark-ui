import { IconChevronDown, IconChevronUp } from '@tabler/icons-react'
import { NumberInput } from '@/components/ui/number-input'
import { Field } from '@/components/ui/field'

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
