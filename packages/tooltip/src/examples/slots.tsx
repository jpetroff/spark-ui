import { IconInfoCircle } from '@tabler/icons-react'
import { Button } from '@/components/ui/button'
import { Tooltip } from '@/components/ui/tooltip'

/** The trigger is any element you pass as children; it keeps its own look. */
export default function TooltipSlots() {
  return (
    <Tooltip
      content={
        <>
          <strong>Beta</strong> — this feature may change.
        </>
      }
    >
      <Button variant="secondary" size="sm" icon={<IconInfoCircle />}>
        Beta
      </Button>
    </Tooltip>
  )
}
