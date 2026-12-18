<script lang="ts">
  import { Skeleton } from '@spark/skeleton/svelte.ts'
</script>

<Skeleton count={3} label="Loading results" parts={{ item: { class: 'result-row', width: '60%' } }} />
