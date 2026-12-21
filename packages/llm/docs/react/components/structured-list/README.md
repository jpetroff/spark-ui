# StructuredList

Read labeled records in aligned columns that stack inside narrow containers.

```tsx
import { StructuredList } from '{{ui}}/structured-list'

;<StructuredList
  aria-label="Plans"
  columns={[
    { key: 'name', label: 'Plan' },
    { key: 'price', label: 'Price' },
  ]}
>
  <StructuredList.Row>
    <StructuredList.Cell column="name">Studio</StructuredList.Cell>
    <StructuredList.Cell column="price">$12 / month</StructuredList.Cell>
  </StructuredList.Row>
</StructuredList>
```

Rows group content. Put interactions inside cells. Use a semantic table for complex tabular data.

Registry item `structured-list-react`. See `guide installation` if missing.
