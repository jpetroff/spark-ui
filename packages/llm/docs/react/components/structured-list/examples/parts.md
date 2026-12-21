# StructuredList / parts

Compose the individual primitives.

```tsx
import { StructuredList } from '{{ui}}/structured-list'
const columns = [
  { key: 'feature', label: 'Feature' },
  { key: 'included', label: 'Included' },
]
export default function Plan() {
  return (
    <StructuredList.Root columns={columns} aria-label="Plan">
      <StructuredList.Header>
        <StructuredList.HeaderCell>Feature</StructuredList.HeaderCell>
        <StructuredList.HeaderCell>Included</StructuredList.HeaderCell>
      </StructuredList.Header>
      <StructuredList.Body>
        <StructuredList.Row>
          <StructuredList.Cell column="feature">Version history</StructuredList.Cell>
          <StructuredList.Cell column="included">30 days</StructuredList.Cell>
        </StructuredList.Row>
      </StructuredList.Body>
    </StructuredList.Root>
  )
}
```
