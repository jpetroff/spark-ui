<script lang="ts">
  import { Skeleton } from '@spark/skeleton/svelte.ts'
</script>

<Skeleton.Root label="Loading profile" style="display: flex; gap: 12px">
  <Skeleton.Icon round size={40} />
  <span style="flex: 1">
    <Skeleton.Bar width={45} />
    <Skeleton.Bar width={70} />
  </span>
</Skeleton.Root>
