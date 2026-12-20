# Accordion / object

Use the assembled component.

```tsx
import { Accordion } from '{{ui}}/accordion'

const faq = [
  { value: 'shipping', label: 'Shipping', content: 'Orders ship within two business days.' },
  { value: 'returns', label: 'Returns', content: 'Return any item within 30 days for a refund.' },
  { value: 'warranty', label: 'Warranty', content: 'Hardware is covered for one year.' },
]

export default function AccordionObject() {
  return (
    <Accordion
      items={faq}
      parts={{
        root: { multiple: true, defaultValue: ['shipping'] },
        itemTrigger: { className: 'faq-trigger' },
        itemContent: { className: 'faq-answer' },
      }}
    />
  )
}
```
