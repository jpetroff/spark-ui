<script lang="ts">
  import { Menu } from '@spark/menu/svelte.ts'

  let density = $state('comfortable')
</script>

<Menu.Root>
  <Menu.Trigger data-combo="block square" aria-label="Document actions">
    <span data-slot="icon" aria-hidden="true">⋯</span>
  </Menu.Trigger>
  <Menu.Positioner>
    <Menu.Content>
      <Menu.ItemGroup>
        <Menu.ItemGroupLabel>File</Menu.ItemGroupLabel>
        <Menu.Item value="rename" data-combo="block">
          <span data-combo="mid"><Menu.ItemText>Rename…</Menu.ItemText></span>
        </Menu.Item>
        <Menu.Item value="duplicate" data-combo="block">
          <span data-combo="mid"><Menu.ItemText>Duplicate</Menu.ItemText></span>
        </Menu.Item>
      </Menu.ItemGroup>
      <Menu.Separator />
      <Menu.RadioItemGroup bind:value={density}>
        <Menu.ItemGroupLabel>Density</Menu.ItemGroupLabel>
        {#each ['compact', 'comfortable'] as density (density)}
          <Menu.RadioItem value={density} data-combo="block">
            <span data-combo="mid"><Menu.ItemText>{density}</Menu.ItemText></span>
            <span data-combo="trailing"><Menu.ItemIndicator>✓</Menu.ItemIndicator></span>
          </Menu.RadioItem>
        {/each}
      </Menu.RadioItemGroup>
    </Menu.Content>
  </Menu.Positioner>
</Menu.Root>
