# Format

Display localized numbers, currency, byte sizes or relative time. Set the surrounding locale for consistent formatting.

```tsx
import { Format } from '{{ui}}/format'

export default function Example() {
  return <Format value={1234.5} style="currency" currency="EUR" />
}
```

value is the number to format. Pass Intl.NumberFormat options such as style and currency.

Registry item: `format-react`. See `guide installation` if missing.
