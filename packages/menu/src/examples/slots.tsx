import { IconChevronDown, IconCopy, IconPencil, IconSettings, IconTrash } from '@tabler/icons-react'
import { Button } from '@/components/ui/button'
import { Menu } from '@/components/ui/menu'

/** The trigger is any element you pass; Menu.Indicator follows the open state. */
export default function MenuSlots() {
  return (
    <Menu
      trigger={
        <Button
          variant="outline"
          icon={<IconSettings />}
          endIcon={
            <Menu.Indicator>
              <IconChevronDown />
            </Menu.Indicator>
          }
        >
          Actions <small>(3)</small>
        </Button>
      }
      items={[
        { value: 'edit', label: 'Edit', icon: <IconPencil />, shortcut: '⌘E' },
        { value: 'copy', label: 'Duplicate', icon: <IconCopy />, shortcut: '⌘D' },
        { value: 'delete', label: 'Delete', icon: <IconTrash />, description: 'Cannot be undone' },
      ]}
    />
  )
}
