<script lang="ts">
  import { Pagination } from '@spark/pagination/svelte.ts'
</script>

<Pagination parts={{ root: { count: 240, pageSize: 10, defaultPage: 8 } }}>
  {#snippet prevIcon()}◀{/snippet}
  {#snippet nextIcon()}▶{/snippet}
  {#snippet ellipsisIcon()}⋯{/snippet}
</Pagination>
