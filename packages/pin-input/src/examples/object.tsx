import { PinInput } from '@/components/ui/pin-input'

export default function PinInputObject() {
  return (
    <PinInput
      label="Card PIN"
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
  )
}
