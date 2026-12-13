import { IconTruck } from '@tabler/icons-react'
import { RadioGroup } from '@/components/ui/radio-group'

export default function RadioGroupSlots() {
  return (
    <RadioGroup
      label={
        <>
          <IconTruck aria-hidden="true" size="1em" /> Delivery <small>(choose one)</small>
        </>
      }
      items={[
        { value: 'standard', label: 'Standard · free' },
        { value: 'express', label: 'Express · €9' },
      ]}
    />
  )
}
