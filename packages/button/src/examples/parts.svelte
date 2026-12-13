<script lang="ts">
  import { Button } from '@spark/button/svelte.ts'
  import { ListItem } from '@spark/list-item/svelte.ts'
</script>

<div style="display: flex; gap: 0.5rem">
  <!-- Button.Root is the bare <button>: put any markup inside. -->
  <Button.Root variant="outline">
    <span>Draft</span>
    <kbd>⌘S</kbd>
  </Button.Root>
  <!-- Or reuse the ListItem row layout the assembled Button uses. -->
  <Button.Root>
    <ListItem label="Export" shortcut="⌘E">
      {#snippet icon()}⇩{/snippet}
    </ListItem>
  </Button.Root>
</div>
