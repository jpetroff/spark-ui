import { parseDate } from '@internationalized/date'
import { IconCalendar } from '@tabler/icons-react'
import { DateInput } from '@/components/ui/date-input'

export default function DateInputParts() {
  return (
    <DateInput.Root defaultValue={[parseDate('1990-06-15')]}>
      <DateInput.Label>Birth date</DateInput.Label>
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
  )
}
