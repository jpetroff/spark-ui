import { IconCheck, IconMinus } from '@tabler/icons-react'
import { Checkbox } from '@/components/ui/checkbox'

export default function CheckboxSlots() {
  return (
    <Checkbox
      label={
        <>
          I agree to the <a href="#terms">terms of service</a>
        </>
      }
      indicator={<IconCheck />}
      indeterminateIndicator={<IconMinus />}
    />
  )
}
