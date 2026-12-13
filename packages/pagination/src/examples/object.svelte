<script lang="ts">
  import { Pagination } from '@spark/pagination/svelte.ts'
</script>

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
    item: { class: 'order-page' },
  }}
/>
