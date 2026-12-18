<script lang="ts">
  import { Skeleton } from '@spark/skeleton/svelte.ts'
</script>

<Skeleton count={4} icon>
  {#snippet label()}Loading files…{/snippet}
</Skeleton>
