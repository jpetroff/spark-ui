import { PinInput } from '@/components/ui/pin-input'

export default function PinInputSlots() {
  return (
    <PinInput
      label={
        <>
          Code sent to <strong>+49 ••• 4821</strong>
        </>
      }
    />
  )
}
