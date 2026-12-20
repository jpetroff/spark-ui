# Pagination / slots

Supply custom content.

```tsx
import { IconChevronLeft, IconChevronRight, IconDots } from '@tabler/icons-react'
import { Pagination } from '{{ui}}/pagination'

export default function PaginationSlots() {
  return (
    <Pagination
      prevIcon={<IconChevronLeft />}
      nextIcon={<IconChevronRight />}
      ellipsisIcon={<IconDots />}
      parts={{ root: { count: 240, pageSize: 10, defaultPage: 8 } }}
    />
  )
}
```
