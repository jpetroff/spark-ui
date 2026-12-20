# SignaturePad / parts

Customize individual parts.

```tsx
import { IconEraser } from '@tabler/icons-react'
import { SignaturePad } from '{{ui}}/signature-pad'
import { Field } from '{{ui}}/field'

export default function SignaturePadParts() {
  return (
    <Field.Root>
      <Field.Label>Sign here</Field.Label>
      <SignaturePad.Root drawing={{ size: 3, fill: 'currentColor' }}>
        <SignaturePad.Control>
          <SignaturePad.Segment />
          <SignaturePad.Guide />
        </SignaturePad.Control>
        {/* The clear button sits under the pad, with a visible label. */}
        <SignaturePad.ClearTrigger>
          <IconEraser aria-hidden="true" size="1em" /> Start over
        </SignaturePad.ClearTrigger>
      </SignaturePad.Root>
    </Field.Root>
  )
}
```
