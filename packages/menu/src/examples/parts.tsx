import { IconCheck, IconDots } from '@tabler/icons-react'
import { Menu } from '@/components/ui/menu'

export default function MenuParts() {
  return (
    <Menu.Root>
      <Menu.Trigger aria-label="Document actions">
        <IconDots />
      </Menu.Trigger>
      <Menu.Positioner>
        <Menu.Content>
          <Menu.ItemGroup>
            <Menu.ItemGroupLabel>File</Menu.ItemGroupLabel>
            <Menu.Item value="rename">Rename…</Menu.Item>
            <Menu.Item value="duplicate">Duplicate</Menu.Item>
          </Menu.ItemGroup>
          <Menu.Separator />
          <Menu.RadioItemGroup defaultValue="comfortable">
            <Menu.ItemGroupLabel>Density</Menu.ItemGroupLabel>
            {['compact', 'comfortable'].map((density) => (
              <Menu.RadioItem key={density} value={density}>
                <Menu.ItemIndicator>
                  <IconCheck />
                </Menu.ItemIndicator>
                <Menu.ItemText>{density}</Menu.ItemText>
              </Menu.RadioItem>
            ))}
          </Menu.RadioItemGroup>
        </Menu.Content>
      </Menu.Positioner>
    </Menu.Root>
  )
}
