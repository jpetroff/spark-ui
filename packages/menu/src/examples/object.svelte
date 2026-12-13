<script lang="ts">
  import { Menu } from '@spark/menu/svelte.ts'

  let columns = $state<Record<string, boolean>>({ name: true, size: true, modified: false })
</script>

{#snippet trigger()}Columns{/snippet}

<Menu
  {trigger}
  items={Object.entries(columns).map(([value, checked]) => ({ value, label: value, checked }))}
  onCheckedChange={(value, checked) => (columns[value] = checked)}
  parts={{
    root: { closeOnSelect: false, positioning: { placement: 'bottom-start' } },
    content: { class: 'column-menu' },
  }}
/>
