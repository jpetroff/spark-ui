# RadioGroup / slots

Supply custom content.

```tsx
import { IconTruck } from '@tabler/icons-react'
import { RadioGroup } from '{{ui}}/radio-group'
import { Fieldset } from '{{ui}}/fieldset'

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
```
