import { PinInput } from '@/components/ui/pin-input'
import { Field } from '@/components/ui/field'

export default function PinInputObject() {
  return (
    <Field label="Card PIN">
      <PinInput
        length={4}
        parts={{
          root: {
            mask: true,
            type: 'numeric',
            onValueComplete: ({ valueAsString }) => console.log(valueAsString),
          },
          hiddenInput: { name: 'pin' },
        }}
      />
    </Field>
  )
}
