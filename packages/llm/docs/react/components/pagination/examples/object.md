# Pagination / object

Use the assembled component.

```tsx
import { Pagination } from '{{ui}}/pagination'

export default function PaginationObject() {
  return (
    <Pagination
      label="Orders"
      prevLabel="Previous orders"
      nextLabel="More orders"
      parts={{
        root: {
          count: 87,
          pageSize: 20,
          siblingCount: 0,
          onPageChange: ({ page }) => console.log(page),
        },
        item: { className: 'order-page' },
      }}
    />
  )
}
```
