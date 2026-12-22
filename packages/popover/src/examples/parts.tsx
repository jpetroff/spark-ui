import { IconX } from '@tabler/icons-react'
import { Button } from '@/components/ui/button'
import { Popover } from '@/components/ui/popover'

export default function PopoverParts() {
  return (
    <Popover.Root positioning={{ placement: 'bottom-start' }}>
      <Popover.Trigger>Share</Popover.Trigger>
      <Popover.Positioner>
        <Popover.Content>
          <Popover.Arrow>
            <Popover.ArrowTip />
          </Popover.Arrow>
          <header data-layout="popover-header row start between">
            <Popover.Title>Share document</Popover.Title>
            <Popover.CloseTrigger asChild aria-label="Close">
              <Button variant="inline" backdrop icon={<IconX />} />
            </Popover.CloseTrigger>
          </header>
          <div data-layout="popover-content column">
            <Popover.Description>Anyone with the link can view.</Popover.Description>
            <input aria-label="Link" readOnly value="https://example.com/d/42" />
          </div>
        </Popover.Content>
      </Popover.Positioner>
    </Popover.Root>
  )
}
