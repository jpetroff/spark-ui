import { useState } from 'react'
import { IconCheck, IconDots } from '@tabler/icons-react'
import { Menu } from '@/components/ui/menu'

export default function MenuParts() {
  const [density, setDensity] = useState('comfortable')
  return (
    <Menu.Root>
      <Menu.Trigger data-combo="block square" aria-label="Document actions">
        <span data-slot="icon" aria-hidden="true">
          <IconDots />
        </span>
      </Menu.Trigger>
      <Menu.Positioner>
        <Menu.Content>
          <Menu.ItemGroup>
            <Menu.ItemGroupLabel>File</Menu.ItemGroupLabel>
            <Menu.Item value="rename" data-combo="block">
              <span data-combo="mid">
                <Menu.ItemText>Rename…</Menu.ItemText>
              </span>
            </Menu.Item>
            <Menu.Item value="duplicate" data-combo="block">
              <span data-combo="mid">
                <Menu.ItemText>Duplicate</Menu.ItemText>
              </span>
            </Menu.Item>
          </Menu.ItemGroup>
          <Menu.Separator />
          <Menu.RadioItemGroup
            value={density}
            onValueChange={(details) => setDensity(details.value)}
          >
            <Menu.ItemGroupLabel>Density</Menu.ItemGroupLabel>
            {['compact', 'comfortable'].map((density) => (
              <Menu.RadioItem key={density} value={density} data-combo="block">
                <span data-combo="mid">
                  <Menu.ItemText>{density}</Menu.ItemText>
                </span>
                <span data-combo="trailing">
                  <Menu.ItemIndicator>
                    <IconCheck />
                  </Menu.ItemIndicator>
                </span>
              </Menu.RadioItem>
            ))}
          </Menu.RadioItemGroup>
        </Menu.Content>
      </Menu.Positioner>
    </Menu.Root>
  )
}
