import { IconCopy } from '@tabler/icons-react'
import { Tooltip } from '@/components/ui/tooltip'

export default function TooltipParts() {
  return (
    <Tooltip.Root openDelay={300} positioning={{ placement: 'top' }}>
      <Tooltip.Trigger aria-label="Copy link">
        <IconCopy />
      </Tooltip.Trigger>
      <Tooltip.Positioner>
        <Tooltip.Content>
          <Tooltip.Arrow>
            <Tooltip.ArrowTip />
          </Tooltip.Arrow>
          Copy link <kbd>⌘C</kbd>
        </Tooltip.Content>
      </Tooltip.Positioner>
    </Tooltip.Root>
  )
}
