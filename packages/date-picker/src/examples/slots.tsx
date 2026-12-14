import { IconTruckDelivery } from '@tabler/icons-react'
import { DatePicker } from '@/components/ui/date-picker'
import { Field } from '@/components/ui/field'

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
