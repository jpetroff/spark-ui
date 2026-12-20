# DatePicker / slots

Supply custom content.

```tsx
import { IconTruckDelivery } from '@tabler/icons-react'
import { DatePicker } from '{{ui}}/date-picker'
import { Field } from '{{ui}}/field'

export default function DatePickerSlots() {
  return (
    <Field
      label={
        <>
          <IconTruckDelivery aria-hidden="true" size="1em" /> Delivery date
        </>
      }
    >
      <DatePicker />
    </Field>
  )
}
```
