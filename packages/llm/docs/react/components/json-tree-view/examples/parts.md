# JsonTreeView / parts

Customize individual parts.

```tsx
import { IconChevronRight } from '@tabler/icons-react'
import { JsonTreeView } from '{{ui}}/json-tree-view'

const response = { status: 200, user: { id: 7, name: 'Ada', roles: ['admin', 'editor'] } }

export default function JsonTreeViewParts() {
  return (
    <figure style={{ margin: 0 }}>
      <figcaption>GET /api/user/7</figcaption>
      <JsonTreeView.Root data={response} defaultExpandedDepth={2}>
        <JsonTreeView.Tree
          aria-label="Response body"
          arrow={<IconChevronRight />}
          indentGuide
          renderValue={(node) =>
            node.type === 'text' && node.value === '"admin"' ? <mark>{node.value}</mark> : undefined
          }
        />
      </JsonTreeView.Root>
    </figure>
  )
}
```
