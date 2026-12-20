# Select / slots

Supply custom content.

```tsx
import { IconCheck, IconCreditCard, IconSelector, IconWallet } from '@tabler/icons-react'
import { Select } from '{{ui}}/select'
import { Field } from '{{ui}}/field'

export default function SelectSlots() {
  return (
    <Field
      label={
        <>
          Payment method <small>(saved)</small>
        </>
      }
    >
      <Select
        icon={<IconWallet />}
        indicator={<IconSelector />}
        itemIndicator={<IconCheck />}
        items={[
          {
            value: 'visa',
            label: 'Visa ••4242',
            icon: <IconCreditCard />,
            description: 'Expires 08/28',
          },
          {
            value: 'amex',
            label: 'Amex ••0005',
            icon: <IconCreditCard />,
            description: 'Expires 01/27',
          },
        ]}
      />
    </Field>
  )
}
```
