# DateInput / parts

Customize individual parts.

```tsx
import { parseDate } from '@internationalized/date'
import { IconCalendar } from '@tabler/icons-react'
import { DateInput } from '{{ui}}/date-input'
import { Field } from '{{ui}}/field'

export default function DateInputParts() {
  return (
    <Field.Root>
      <Field.Label>Birth date</Field.Label>
      <DateInput.Root defaultValue={[parseDate('1990-06-15')]}>
        <DateInput.Control>
          <IconCalendar aria-hidden="true" />
          <DateInput.SegmentGroup>
            <DateInput.SegmentContext>
              {(segment) => <DateInput.Segment segment={segment} />}
            </DateInput.SegmentContext>
          </DateInput.SegmentGroup>
        </DateInput.Control>
        <small>Used to confirm your age.</small>
        <DateInput.HiddenInput name="birthdate" />
      </DateInput.Root>
    </Field.Root>
  )
}
```
