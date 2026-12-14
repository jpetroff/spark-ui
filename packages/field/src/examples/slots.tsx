import { IconMail } from '@tabler/icons-react'
import { Button } from '@/components/ui/button'
import { Field } from '@/components/ui/field'

export default function FieldSlots() {
  return (
    <Field
      label="Email"
      startIcon={<IconMail />}
      clearable
      endSlot={<Button parts={{ button: { variant: 'inline' } }}>Verify</Button>}
      helperText={
        <>
          We never share it. <a href="#privacy">Privacy policy</a>
        </>
      }
      parts={{ input: { type: 'email' } }}
    />
  )
}
