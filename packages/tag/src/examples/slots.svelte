<script lang="ts">
  import { Tag } from '@spark/tag/svelte.ts'
  import { Button } from '@spark/button/svelte.ts'
  let active = $state(true)
</script>

{#if active}
  <Tag>
    Design
    {#snippet action()}
      <Button variant="inline" aria-label="Remove Design" onclick={() => active = false}>×</Button>
    {/snippet}
  </Tag>
{:else}
  <Button variant="outline" onclick={() => active = true}>Add Design</Button>
{/if}
