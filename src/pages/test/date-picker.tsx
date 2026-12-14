import { parseDate } from '@internationalized/date'
import { DatePicker } from '@spark/date-picker/react.tsx'
import { Case, Densities, TestPage } from '../test-page.tsx'

const date = parseDate('2026-03-18')

export default function DatePickerTest() {
  return (
    <TestPage>
      <Densities>
        {() => (
          <>
            <Case name="empty">
              <DatePicker label="Appointment" />
            </Case>
            <Case name="placeholder">
              <DatePicker label="Appointment" parts={{ input: { placeholder: 'Select a date' } }} />
            </Case>
            <Case name="value">
              <DatePicker label="Appointment" parts={{ root: { defaultValue: [date] } }} />
            </Case>
            <Case name="invalid">
              <DatePicker
                label="Appointment"
                parts={{ root: { invalid: true, defaultValue: [date] } }}
              />
            </Case>
            <Case name="read-only">
              <DatePicker
                label="Appointment"
                parts={{ root: { readOnly: true, defaultValue: [date] } }}
              />
            </Case>
            <Case name="disabled">
              <DatePicker
                label="Appointment"
                parts={{ root: { disabled: true, defaultValue: [date] } }}
              />
            </Case>
            <Case name="open" height="24rem">
              <DatePicker
                label="Appointment"
                parts={{
                  root: {
                    defaultOpen: true,
                    positioning: { flip: false },
                    defaultValue: [date],
                    defaultFocusedValue: date,
                  },
                }}
              />
            </Case>
            <Case name="open-min-max" height="24rem">
              <DatePicker
                label="Appointment"
                parts={{
                  root: {
                    defaultOpen: true,
                    positioning: { flip: false },
                    defaultFocusedValue: date,
                    min: parseDate('2026-03-10'),
                    max: parseDate('2026-03-24'),
                  },
                }}
              />
            </Case>
          </>
        )}
      </Densities>
    </TestPage>
  )
}
