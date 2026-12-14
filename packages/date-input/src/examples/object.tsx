import { parseDate } from '@internationalized/date'
import { DateInput } from '@/components/ui/date-input'
import { Field } from '@/components/ui/field'

export default function DateInputObject() {
  return (
    <Field label="Check-in">
      <DateInput
        parts={{
          root: {
            locale: 'de-DE',
            defaultValue: [parseDate('2026-07-01')],
            onValueChange: ({ valueAsString }) => console.log(valueAsString),
          },
          hiddenInput: { name: 'checkin' },
        }}
      />
    </Field>
  )
}
