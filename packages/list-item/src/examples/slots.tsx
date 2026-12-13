import { IconChevronRight, IconFolder } from '@tabler/icons-react'
import { ListItem } from '@/components/ui/list-item'

export default function ListItemSlots() {
  return (
    <ListItem
      icon={<IconFolder />}
      label={
        <>
          Projects <small>(12)</small>
        </>
      }
      description={<em>Shared with your team</em>}
      endIcon={<IconChevronRight />}
    />
  )
}
