# Input / slots

Supply custom content.

```tsx
import { IconMail } from '@tabler/icons-react'
import { Button } from '{{ui}}/button'
import { Field } from '{{ui}}/field'
import { Input } from '{{ui}}/input'

export default function InputSlots() {
  return (
    <Field label="Email">
      <Input
        type="email"
        startIcon={<IconMail />}
        clearable
        endSlot={<Button parts={{ button: { variant: 'inline' } }}>Verify</Button>}
      />
    </Field>
  )
}
```
