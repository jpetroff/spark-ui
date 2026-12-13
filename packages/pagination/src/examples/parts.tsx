import { IconArrowLeft, IconArrowRight } from '@tabler/icons-react'
import { Pagination } from '@/components/ui/pagination'

export default function PaginationParts() {
  return (
    <Pagination.Root count={120} pageSize={10} aria-label="Search results">
      <Pagination.PrevTrigger>
        <IconArrowLeft aria-hidden="true" /> Newer
      </Pagination.PrevTrigger>
      {/* A compact "page x of y" readout instead of page buttons. */}
      <Pagination.Context>
        {({ page, totalPages }) => (
          <span aria-live="polite">
            Page {page} of {totalPages}
          </span>
        )}
      </Pagination.Context>
      <Pagination.NextTrigger>
        Older <IconArrowRight aria-hidden="true" />
      </Pagination.NextTrigger>
    </Pagination.Root>
  )
}
