# SignaturePad / object

Use the assembled component.

```tsx
import { SignaturePad } from '{{ui}}/signature-pad'
import { Field } from '{{ui}}/field'

export default function SignaturePadObject() {
  return (
    <Field label="Initials">
      <SignaturePad
        clearLabel="Clear initials"
        parts={{
          root: {
            drawing: { size: 2, fill: '#1d4ed8' },
            onDrawEnd: ({ paths }) => console.log(paths.length, 'strokes'),
          },
          control: { style: { blockSize: '6rem' } },
        }}
      />
    </Field>
  )
}
```
