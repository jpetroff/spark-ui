import { IconDownload } from '@tabler/icons-react'
import { Button } from '@/components/ui/button'
import { ListItem } from '@/components/ui/list-item'

export default function ButtonParts() {
  return (
    <div style={{ display: 'flex', gap: '0.5rem' }}>
      {/* Button.Root is the bare <button>: put any markup inside. */}
      <Button.Root variant="outline">
        <span>Draft</span>
        <kbd>⌘S</kbd>
      </Button.Root>
      {/* Or reuse the ListItem row layout the assembled Button uses. */}
      <Button.Root>
        <ListItem icon={<IconDownload />} label="Export" shortcut="⌘E" />
      </Button.Root>
    </div>
  )
}
