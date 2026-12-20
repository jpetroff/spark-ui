# PinInput / slots

Supply custom content.

```tsx
import { PinInput } from '{{ui}}/pin-input'
import { Field } from '{{ui}}/field'

export default function PinInputSlots() {
  return (
    <Field
      label={
        <>
          Code sent to <strong>+49 ••• 4821</strong>
        </>
      }
    >
      <PinInput />
    </Field>
  )
}
```
