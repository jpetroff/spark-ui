import { IconMail } from '@tabler/icons-react'
import { Button } from '@/components/ui/button'
import { Field } from '@/components/ui/field'
import { Input } from '@/components/ui/input'

export default function InputSlots() {
  return (
    <Field label="Email">
      <Input
        type="email"
        startIcon={<IconMail />}
        clearable
        endSlot={<Button parts={{ button: { variant: 'inline' } }}>Verify</Button>}
      />
    </Field>
  )
}
