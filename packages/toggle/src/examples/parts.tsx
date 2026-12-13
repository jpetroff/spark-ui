import { IconBookmark, IconBookmarkFilled } from '@tabler/icons-react'
import { Toggle } from '@/components/ui/toggle'

export default function ToggleParts() {
  return (
    <Toggle.Root aria-label="Bookmark">
      <Toggle.Indicator fallback={<IconBookmark />}>
        <IconBookmarkFilled />
      </Toggle.Indicator>
    </Toggle.Root>
  )
}
