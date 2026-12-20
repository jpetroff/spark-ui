# Tooltip / parts

Customize individual parts.

```tsx
import { IconCopy } from '@tabler/icons-react'
import { Button } from '{{ui}}/button'
import { Tooltip } from '{{ui}}/tooltip'

export default function TooltipParts() {
  return (
    <Tooltip.Root openDelay={300} positioning={{ placement: 'top' }}>
      <Tooltip.Trigger asChild>
        <Button variant="ghost" icon={<IconCopy />} aria-label="Copy link" />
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
```
