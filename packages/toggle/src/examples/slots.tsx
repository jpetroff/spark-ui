import { IconBold } from '@tabler/icons-react'
import { Toggle } from '@/components/ui/toggle'

export default function ToggleSlots() {
  return (
    <Toggle>
      <IconBold aria-hidden="true" size="1em" /> Bold <kbd>⌘B</kbd>
    </Toggle>
  )
}
