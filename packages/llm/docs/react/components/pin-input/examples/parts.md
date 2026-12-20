# PinInput / parts

Customize individual parts.

```tsx
import { PinInput } from '{{ui}}/pin-input'
import { Field } from '{{ui}}/field'

export default function PinInputParts() {
  return (
    <Field.Root>
      <Field.Label>Verification code</Field.Label>
      <PinInput.Root count={6} otp type="numeric">
        {/* Two groups of three with a separator: 123–456. */}
        <PinInput.Control>
          {[0, 1, 2].map((index) => (
            <PinInput.Input key={index} index={index} />
          ))}
          <span aria-hidden="true">–</span>
          {[3, 4, 5].map((index) => (
            <PinInput.Input key={index} index={index} />
          ))}
        </PinInput.Control>
        <PinInput.HiddenInput name="code" />
      </PinInput.Root>
    </Field.Root>
  )
}
```
