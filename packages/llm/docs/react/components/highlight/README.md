# Highlight

Mark matching search terms within plain text. Preserve the full text so matches retain their context.

```tsx
import { Highlight } from '{{ui}}/highlight'

export default function Example() {
  return <Highlight text="Components you own" query="own" />
}
```

text is the complete string. query accepts a string or an array of search terms.

Registry item: `highlight-react`. See `guide installation` if missing.
