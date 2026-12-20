# Pagination / parts

Customize individual parts.

```tsx
import { IconArrowLeft, IconArrowRight } from '@tabler/icons-react'
import { Button } from '{{ui}}/button'
import { Pagination } from '{{ui}}/pagination'

export default function PaginationParts() {
  return (
    <Pagination.Root count={120} pageSize={10} aria-label="Search results">
      <Pagination.PrevTrigger asChild>
        <Button variant="outline" icon={<IconArrowLeft />}>
          Previous
        </Button>
      </Pagination.PrevTrigger>
      {/* A compact "page x of y" readout instead of page buttons. */}
      <Pagination.Context>
        {({ page, totalPages }) => (
          <span aria-live="polite">
            Page {page} of {totalPages}
          </span>
        )}
      </Pagination.Context>
      <Pagination.NextTrigger asChild>
        <Button variant="outline" endIcon={<IconArrowRight />}>
          Next
        </Button>
      </Pagination.NextTrigger>
    </Pagination.Root>
  )
}
```
