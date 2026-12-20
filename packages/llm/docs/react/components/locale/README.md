# LocaleProvider

Set language and text direction for a subtree. Place it above components that share number and date formatting.

```tsx
import { LocaleProvider } from '{{ui}}/locale'

export default function Example() {
  return (
    <LocaleProvider locale="ar">
      <p lang="ar" dir="rtl">
        مرحبا
      </p>
    </LocaleProvider>
  )
}
```

locale accepts a BCP 47 language tag. Descendants inherit the locale and direction.

Registry item: `locale-react`. See `guide installation` if missing.
