<script lang="ts">
  import { Button } from '@spark/button/svelte.ts'
  import { Menu } from '@spark/menu/svelte.ts'
</script>

<!-- open keeps the menu on the page; the reader can still move through its items. -->
<Menu
  items={[
    { value: 'rename', label: 'Rename' },
    { value: 'duplicate', label: 'Duplicate' },
    { value: 'archive', label: 'Archive', disabled: true },
  ]}
  parts={{ root: { open: true, positioning: { placement: 'bottom-start', flip: false } } }}
>
  {#snippet trigger(props)}<Button variant="outline" {...props()}>Actions</Button>{/snippet}
</Menu>
