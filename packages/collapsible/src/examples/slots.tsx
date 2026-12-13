import { IconChevronDown } from '@tabler/icons-react'
import { Collapsible } from '@/components/ui/collapsible'

export default function CollapsibleSlots() {
  return (
    <Collapsible
      trigger={
        <>
          Advanced settings <small>(3)</small>
        </>
      }
      indicator={<IconChevronDown />}
    >
      <label>
        <input type="checkbox" /> Enable telemetry
      </label>
    </Collapsible>
  )
}
