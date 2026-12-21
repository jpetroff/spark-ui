# StructuredList / slots

Supply custom content.

```tsx
import { StructuredList } from '{{ui}}/structured-list'
import { ListItem } from '{{ui}}/list-item'
import { Tag } from '{{ui}}/tag'
const columns = [
  { key: 'feature', label: 'Feature' },
  { key: 'included', label: 'Included' },
]
export default function Plan() {
  return (
    <StructuredList columns={columns} aria-label="Plan">
      <StructuredList.Row>
        <StructuredList.Cell column="feature">
          <ListItem label="Language support" description="Available in every workspace" />
        </StructuredList.Cell>
        <StructuredList.Cell column="included">
          <Tag>English</Tag>
          <Tag>French</Tag>
        </StructuredList.Cell>
      </StructuredList.Row>
    </StructuredList>
  )
}
```
