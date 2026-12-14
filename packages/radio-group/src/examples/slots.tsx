import { IconTruck } from '@tabler/icons-react'
import { RadioGroup } from '@/components/ui/radio-group'
import { Fieldset } from '@/components/ui/fieldset'

export default function RadioGroupSlots() {
  return (
    <Fieldset
      legend={
        <>
          <IconTruck aria-hidden="true" size="1em" /> Delivery <small>(choose one)</small>
        </>
      }
    >
      <RadioGroup
        items={[
          { value: 'standard', label: 'Standard · free' },
          { value: 'express', label: 'Express · €9' },
        ]}
      />
    </Fieldset>
  )
}
