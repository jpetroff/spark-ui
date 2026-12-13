<script lang="ts">
  import { Pagination } from '@spark/pagination/svelte.ts'
</script>

<Pagination.Root count={120} pageSize={10} aria-label="Search results">
  <Pagination.PrevTrigger><span aria-hidden="true">←</span> Newer</Pagination.PrevTrigger>
  <!-- A compact "page x of y" readout instead of page buttons. -->
  <Pagination.Context>
    {#snippet render(pagination)}
      <span aria-live="polite">Page {pagination().page} of {pagination().totalPages}</span>
    {/snippet}
  </Pagination.Context>
  <Pagination.NextTrigger>Older <span aria-hidden="true">→</span></Pagination.NextTrigger>
</Pagination.Root>
