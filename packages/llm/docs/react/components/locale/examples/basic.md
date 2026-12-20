# LocaleProvider / basic

Minimal usage.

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
