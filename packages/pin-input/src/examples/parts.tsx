import { PinInput } from '@/components/ui/pin-input'

export default function PinInputParts() {
  return (
    <PinInput.Root count={6} otp type="numeric">
      <PinInput.Label>Verification code</PinInput.Label>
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
  )
}
