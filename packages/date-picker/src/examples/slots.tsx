import { IconTruckDelivery } from '@tabler/icons-react'
import { DatePicker } from '@/components/ui/date-picker'

export default function DatePickerSlots() {
  return (
    <DatePicker
      label={
        <>
          <IconTruckDelivery aria-hidden="true" size="1em" /> Delivery date
        </>
      }
    />
  )
}
