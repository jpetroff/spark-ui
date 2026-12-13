import { IconChevronDown, IconTruck } from '@tabler/icons-react'
import { Accordion } from '@/components/ui/accordion'

export default function AccordionParts() {
  return (
    <Accordion.Root defaultValue={['shipping']} collapsible>
      <Accordion.Item value="shipping">
        <Accordion.ItemTrigger>
          <span data-slot="icon" aria-hidden="true">
            <IconTruck />
          </span>
          <span data-slot="label">Shipping</span>
          <Accordion.ItemIndicator aria-hidden="true">
            <IconChevronDown />
          </Accordion.ItemIndicator>
        </Accordion.ItemTrigger>
        <Accordion.ItemContent>
          <p>Orders ship within two business days.</p>
          <a href="#tracking">Track an order</a>
        </Accordion.ItemContent>
      </Accordion.Item>
      <Accordion.Item value="returns">
        <Accordion.ItemTrigger>
          <span data-slot="label">Returns</span>
          <Accordion.ItemIndicator aria-hidden="true">
            <IconChevronDown />
          </Accordion.ItemIndicator>
        </Accordion.ItemTrigger>
        <Accordion.ItemContent>Return any item within 30 days for a refund.</Accordion.ItemContent>
      </Accordion.Item>
    </Accordion.Root>
  )
}
