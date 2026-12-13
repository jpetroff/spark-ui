import { IconRobot } from '@tabler/icons-react'
import { Avatar } from '@/components/ui/avatar'

export default function AvatarSlots() {
  return <Avatar name="Build bot" fallback={<IconRobot aria-hidden="true" />} />
}
