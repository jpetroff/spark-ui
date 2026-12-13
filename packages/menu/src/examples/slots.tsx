import { IconCopy, IconPencil, IconSettings, IconTrash } from '@tabler/icons-react'
import { Menu } from '@/components/ui/menu'

export default function MenuSlots() {
  return (
    <Menu
      trigger={
        <>
          Actions <small>(3)</small>
        </>
      }
      triggerIcon={<IconSettings />}
      items={[
        { value: 'edit', label: 'Edit', icon: <IconPencil />, shortcut: '⌘E' },
        { value: 'copy', label: 'Duplicate', icon: <IconCopy />, shortcut: '⌘D' },
        { value: 'delete', label: 'Delete', icon: <IconTrash />, description: 'Cannot be undone' },
      ]}
    />
  )
}
