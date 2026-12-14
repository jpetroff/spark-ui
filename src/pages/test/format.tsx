import { Format } from '@spark/format/react.tsx'
import { LocaleProvider } from '@spark/locale/react.tsx'
import { Case, TestPage } from '../test-page.tsx'

/** Relative times are whole days and hours from page load, so their text stays stable. */
const now = Date.now()

export default function FormatTest() {
  return (
    <TestPage>
      <Case name="number">
        <Format value={1234.56} />
      </Case>
      <Case name="currency">
        <Format value={1234.5} style="currency" currency="EUR" />
      </Case>
      <Case name="percent">
        <Format value={0.875} style="percent" maximumFractionDigits={1} />
      </Case>
      <Case name="compact">
        <Format value={1250000} notation="compact" />
      </Case>
      <Case name="unit">
        <Format value={42} style="unit" unit="kilometer-per-hour" />
      </Case>
      <Case name="byte-decimal">
        <Format.Byte value={1500000} />
      </Case>
      <Case name="byte-binary">
        <Format.Byte value={1048576} unitSystem="binary" />
      </Case>
      <Case name="time">
        <Format.Time value="14:30" />
      </Case>
      <Case name="relative-past">
        <Format.RelativeTime value={new Date(now - 86400000)} />
      </Case>
      <Case name="relative-future">
        <Format.RelativeTime value={new Date(now + 3 * 3600000)} />
      </Case>
      <Case name="localized">
        <LocaleProvider locale="de-DE">
          <Format value={1234.5} style="currency" currency="EUR" />
        </LocaleProvider>
      </Case>
    </TestPage>
  )
}
