# PasswordInput / slots

Supply custom content.

```tsx
import { IconEye, IconEyeOff, IconLock } from '@tabler/icons-react'
import { PasswordInput } from '{{ui}}/password-input'
import { Field } from '{{ui}}/field'

export default function PasswordInputSlots() {
  return (
    <Field
      label={
        <>
          <IconLock aria-hidden="true" size="1em" /> Password
        </>
      }
    >
      <PasswordInput icon={<IconEye />} hiddenIcon={<IconEyeOff />} />
    </Field>
  )
}
```
