<script lang="ts">
  import { Listbox, createListCollection } from '@spark/listbox/svelte.ts'

  const collection = createListCollection({
    items: [
      { value: 'inbox', label: 'Inbox', group: 'Mail' },
      { value: 'sent', label: 'Sent', group: 'Mail' },
      { value: 'todo', label: 'To do', group: 'Labels' },
      { value: 'later', label: 'Later', group: 'Labels' },
    ],
  })
</script>

<Listbox.Root {collection} defaultValue={['inbox']}>
  <Listbox.Label>Folder</Listbox.Label>
  <Listbox.Content>
    {#each ['Mail', 'Labels'] as group (group)}
      <Listbox.ItemGroup>
        <Listbox.ItemGroupLabel>{group}</Listbox.ItemGroupLabel>
        {#each collection.items.filter((item) => item.group === group) as item (item.value)}
          <Listbox.Item {item}>
            <Listbox.ItemText>{item.label}</Listbox.ItemText>
            <Listbox.ItemIndicator>✓</Listbox.ItemIndicator>
          </Listbox.Item>
        {/each}
      </Listbox.ItemGroup>
    {/each}
  </Listbox.Content>
</Listbox.Root>
