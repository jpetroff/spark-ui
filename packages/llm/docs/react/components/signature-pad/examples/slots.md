# SignaturePad / slots

Supply custom content.

```tsx
import { IconRotate, IconSignature } from '@tabler/icons-react'
import { SignaturePad } from '{{ui}}/signature-pad'
import { Field } from '{{ui}}/field'

export default function SignaturePadSlots() {
  return (
    <Field
      label={
        <>
          <IconSignature aria-hidden="true" size="1em" /> Signature of the tenant
        </>
      }
    >
      <SignaturePad clearIcon={<IconRotate />} />
    </Field>
  )
}
```
