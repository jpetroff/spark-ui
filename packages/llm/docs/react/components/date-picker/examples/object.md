# DatePicker / object

Use the assembled component.

```tsx
import { DatePicker, parseDate } from '{{ui}}/date-picker'
import { Field } from '{{ui}}/field'

export default function DatePickerObject() {
  return (
    <Field label="Appointment">
      <DatePicker
        parts={{
          root: {
            min: parseDate('2026-01-05'),
            max: parseDate('2026-02-27'),
            defaultValue: [parseDate('2026-01-12')],
            isDateUnavailable: (date) => date.toDate('UTC').getUTCDay() % 6 === 0,
            onValueChange: ({ valueAsString }) => console.log(valueAsString),
          },
          input: { name: 'appointment' },
        }}
      />
    </Field>
  )
}
```
