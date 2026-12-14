import { parseDate } from '@internationalized/date'
import { DateInput } from '@spark/date-input/react.tsx'
import { Case, Densities, TestPage } from '../test-page.tsx'

const date = parseDate('1990-06-15')

export default function DateInputTest() {
  return (
    <TestPage>
      <Densities>
        {() => (
          <>
            <Case name="empty">
              <DateInput label="Birth date" />
            </Case>
            <Case name="value">
              <DateInput label="Birth date" parts={{ root: { defaultValue: [date] } }} />
            </Case>
            <Case name="invalid">
              <DateInput
                label="Birth date"
                parts={{ root: { invalid: true, defaultValue: [date] } }}
              />
            </Case>
            <Case name="read-only">
              <DateInput
                label="Birth date"
                parts={{ root: { readOnly: true, defaultValue: [date] } }}
              />
            </Case>
            <Case name="disabled">
              <DateInput
                label="Birth date"
                parts={{ root: { disabled: true, defaultValue: [date] } }}
              />
            </Case>
          </>
        )}
      </Densities>
    </TestPage>
  )
}
