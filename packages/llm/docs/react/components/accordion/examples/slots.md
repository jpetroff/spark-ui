# Accordion / slots

Supply custom content.

```tsx
import { IconChevronDown, IconRotate, IconTruck } from '@tabler/icons-react'
import { Accordion } from '{{ui}}/accordion'

export default function AccordionSlots() {
  return (
    <Accordion
      indicator={<IconChevronDown />}
      items={[
        {
          value: 'shipping',
          label: 'Shipping',
          icon: <IconTruck />,
          content: (
            <>
              <p>Orders ship within two business days.</p>
              <a href="#tracking">Track an order</a>
            </>
          ),
        },
        {
          value: 'returns',
          label: 'Returns',
          icon: <IconRotate />,
          content: (
            <p>
              Return any item within <strong>30 days</strong> for a refund.
            </p>
          ),
        },
      ]}
    />
  )
}
```
