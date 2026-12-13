<script lang="ts">
  import { Tooltip } from '@spark/tooltip/svelte.ts'
</script>

{#snippet content()}Last synced 2 minutes ago{/snippet}
{#snippet synced()}Synced{/snippet}

<Tooltip
  {content}
  children={synced}
  showArrow={false}
  parts={{
    root: { openDelay: 0, positioning: { placement: 'bottom' } },
    content: { class: 'sync-tooltip' },
  }}
/>
