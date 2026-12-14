import { PinInput } from '@/components/ui/pin-input'
import { Field } from '@/components/ui/field'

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
