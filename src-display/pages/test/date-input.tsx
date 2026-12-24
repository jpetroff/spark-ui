import { parseDate } from '@internationalized/date'
import { DateInput } from '@spark/date-input/react.tsx'
import { Case, Densities, TestPage } from '../test-page.tsx'
import { Field } from '@spark/field/react.tsx'

const date = parseDate('1990-06-15')

export default function DateInputTest() {
  return (
    <TestPage>
      <Densities>
        {() => (
          <>
            <Case name="empty">
              <Field label="Birth date">
                <DateInput />
              </Field>
            </Case>
            <Case name="value">
              <Field label="Birth date">
                <DateInput parts={{ root: { defaultValue: [date] } }} />
              </Field>
            </Case>
            <Case name="invalid">
              <Field label="Birth date">
                <DateInput parts={{ root: { invalid: true, defaultValue: [date] } }} />
              </Field>
            </Case>
            <Case name="read-only">
              <Field label="Birth date">
                <DateInput parts={{ root: { readOnly: true, defaultValue: [date] } }} />
              </Field>
            </Case>
            <Case name="disabled">
              <Field label="Birth date">
                <DateInput parts={{ root: { disabled: true, defaultValue: [date] } }} />
              </Field>
            </Case>
          </>
        )}
      </Densities>
    </TestPage>
  )
}
