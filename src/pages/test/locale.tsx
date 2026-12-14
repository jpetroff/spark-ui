import { parseDate } from '@internationalized/date'
import { DatePicker } from '@spark/date-picker/react.tsx'
import { Format } from '@spark/format/react.tsx'
import { LocaleProvider } from '@spark/locale/react.tsx'
import { NumberInput } from '@spark/number-input/react.tsx'
import { Pagination } from '@spark/pagination/react.tsx'
import { Case, TestPage } from '../test-page.tsx'
import { Field } from '@spark/field/react.tsx'

const locales = ['en-US', 'fi-FI', 'de-DE', 'ar-EG', 'he-IL', 'ja-JP'] as const
const date = parseDate('2026-03-18')

/** Locale-aware components under left-to-right and right-to-left locales. */
export default function LocaleTest() {
  return (
    <TestPage>
      {locales.map((locale) => (
        <LocaleProvider key={locale} locale={locale}>
          <div className="test-density" data-test={locale}>
            <Case name="format">
              <Format value={1234.5} style="currency" currency="EUR" />
            </Case>
            <Case name="number-input" width="14rem">
              <Field label="Quantity">
                <NumberInput parts={{ root: { defaultValue: '1234.5' } }} />
              </Field>
            </Case>
            <Case name="pagination">
              <Pagination parts={{ root: { count: 120, pageSize: 10, defaultPage: 6 } }} />
            </Case>
            <Case name="date-picker" height="24rem">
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
          </div>
        </LocaleProvider>
      ))}
    </TestPage>
  )
}
