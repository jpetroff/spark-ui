<script lang="ts">
  import { Menu } from '@spark/menu/svelte.ts'
</script>

{#snippet pencil()}✎{/snippet}
{#snippet copy()}⧉{/snippet}
{#snippet trash()}🗑{/snippet}

<Menu
  items={[
    { value: 'edit', label: 'Edit', icon: pencil, shortcut: '⌘E' },
    { value: 'copy', label: 'Duplicate', icon: copy, shortcut: '⌘D' },
    { value: 'delete', label: 'Delete', icon: trash, description: 'Cannot be undone' },
  ]}
>
  {#snippet trigger()}Actions <small>(3)</small>{/snippet}
  {#snippet triggerIcon()}⚙{/snippet}
</Menu>
