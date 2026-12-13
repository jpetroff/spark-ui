import { parseDate } from '@internationalized/date'
import { DateInput } from '@/components/ui/date-input'

export default function DateInputObject() {
  return (
    <DateInput
      label="Check-in"
      parts={{
        root: {
          locale: 'de-DE',
          defaultValue: [parseDate('2026-07-01')],
          onValueChange: ({ valueAsString }) => console.log(valueAsString),
        },
        hiddenInput: { name: 'checkin' },
      }}
    />
  )
}
