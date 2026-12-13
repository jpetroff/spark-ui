<script lang="ts">
  import { TreeView } from '@spark/tree-view/svelte.ts'

  const org = [
    {
      id: 'eng',
      name: 'Engineering',
      children: [
        { id: 'web', name: 'Web' },
        { id: 'platform', name: 'Platform' },
      ],
    },
    { id: 'design', name: 'Design' },
  ]
</script>

{#snippet label()}Teams{/snippet}

<TreeView
  {label}
  nodes={org}
  parts={{
    root: {
      selectionMode: 'multiple',
      defaultExpandedValue: ['eng'],
      defaultSelectedValue: ['web'],
      onSelectionChange: ({ selectedValue }) => console.log(selectedValue),
    },
    itemText: { class: 'team-name' },
  }}
/>
