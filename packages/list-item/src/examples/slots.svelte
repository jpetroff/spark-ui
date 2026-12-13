<script lang="ts">
  import { ListItem } from '@spark/list-item/svelte.ts'
</script>

<ListItem>
  {#snippet icon()}📁{/snippet}
  {#snippet label()}Projects <small>(12)</small>{/snippet}
  {#snippet description()}<em>Shared with your team</em>{/snippet}
  {#snippet endIcon()}›{/snippet}
</ListItem>
