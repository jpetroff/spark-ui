<script lang="ts">
  import { Tooltip } from '@spark/tooltip/svelte.ts'
</script>

{#snippet content()}Last synced 2 minutes ago{/snippet}
<!-- Text alone is a plain-text trigger: it carries no button look of its own. -->
<Tooltip
  {content}
  trigger="Synced"
  showArrow={false}
  parts={{
    root: { openDelay: 0, positioning: { placement: 'bottom' } },
    content: { class: 'sync-tooltip' },
  }}
/>
