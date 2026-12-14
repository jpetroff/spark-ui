import { parseDate } from '@internationalized/date'
import { DatePicker } from '@spark/date-picker/react.tsx'
import { Case, Densities, TestPage } from '../test-page.tsx'
import { Field } from '@spark/field/react.tsx'

const date = parseDate('2026-03-18')

export default function DatePickerTest() {
  return (
    <TestPage>
      <Densities>
        {() => (
          <>
            <Case name="empty">
              <Field label="Appointment">
                <DatePicker />
              </Field>
            </Case>
            <Case name="placeholder">
              <Field label="Appointment">
                <DatePicker parts={{ input: { placeholder: 'Select a date' } }} />
              </Field>
            </Case>
            <Case name="value">
              <Field label="Appointment">
                <DatePicker parts={{ root: { defaultValue: [date] } }} />
              </Field>
            </Case>
            <Case name="invalid">
              <Field label="Appointment">
                <DatePicker parts={{ root: { invalid: true, defaultValue: [date] } }} />
              </Field>
            </Case>
            <Case name="read-only">
              <Field label="Appointment">
                <DatePicker parts={{ root: { readOnly: true, defaultValue: [date] } }} />
              </Field>
            </Case>
            <Case name="disabled">
              <Field label="Appointment">
                <DatePicker parts={{ root: { disabled: true, defaultValue: [date] } }} />
              </Field>
            </Case>
            <Case name="open" height="24rem">
              <Field label="Appointment">
                <DatePicker
                  parts={{
                    root: {
                      defaultOpen: true,
                      positioning: { flip: false },
                      defaultValue: [date],
                      defaultFocusedValue: date,
                    },
                  }}
                />
              </Field>
            </Case>
            <Case name="open-min-max" height="24rem">
              <Field label="Appointment">
                <DatePicker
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
              </Field>
            </Case>
          </>
        )}
      </Densities>
    </TestPage>
  )
}
