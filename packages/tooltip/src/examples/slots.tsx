import { IconInfoCircle } from '@tabler/icons-react'
import { Tooltip } from '@/components/ui/tooltip'

export default function TooltipSlots() {
  return (
    <Tooltip
      content={
        <>
          <strong>Beta</strong> — this feature may change.
        </>
      }
    >
      <IconInfoCircle aria-hidden="true" size="1em" /> Beta
    </Tooltip>
  )
}
