<script lang="ts">
  import { Listbox } from '@spark/listbox/svelte.ts'
  import { Field } from '@spark/field/svelte.ts'
</script>

{#snippet list()}☰{/snippet}
{#snippet grid()}▦{/snippet}
{#snippet table()}▤{/snippet}

<Field>
  {#snippet label()}View <small>(applies to all folders)</small>{/snippet}
  <Listbox
    items={[
      { value: 'list', label: 'List', icon: list, description: 'Compact rows' },
      { value: 'grid', label: 'Grid', icon: grid, description: 'Thumbnails' },
      { value: 'table', label: 'Table', icon: table, shortcut: '⌘3' },
    ]}
  >
    {#snippet itemIndicator()}●{/snippet}
  </Listbox>
</Field>
