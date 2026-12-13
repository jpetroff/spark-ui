<script lang="ts">
  import { Menu } from '@spark/menu/svelte.ts'

  let density = $state('comfortable')
</script>

<Menu.Root>
  <Menu.Trigger aria-label="Document actions">⋯</Menu.Trigger>
  <Menu.Positioner>
    <Menu.Content>
      <Menu.ItemGroup>
        <Menu.ItemGroupLabel>File</Menu.ItemGroupLabel>
        <Menu.Item value="rename">Rename…</Menu.Item>
        <Menu.Item value="duplicate">Duplicate</Menu.Item>
      </Menu.ItemGroup>
      <Menu.Separator />
      <Menu.RadioItemGroup bind:value={density}>
        <Menu.ItemGroupLabel>Density</Menu.ItemGroupLabel>
        {#each ['compact', 'comfortable'] as density (density)}
          <Menu.RadioItem value={density}>
            <Menu.ItemIndicator>✓</Menu.ItemIndicator>
            <Menu.ItemText>{density}</Menu.ItemText>
          </Menu.RadioItem>
        {/each}
      </Menu.RadioItemGroup>
    </Menu.Content>
  </Menu.Positioner>
</Menu.Root>
