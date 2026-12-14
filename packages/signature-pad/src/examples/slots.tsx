import { IconRotate, IconSignature } from '@tabler/icons-react'
import { SignaturePad } from '@/components/ui/signature-pad'
import { Field } from '@/components/ui/field'

export default function SignaturePadSlots() {
  return (
    <Field
      label={
        <>
          <IconSignature aria-hidden="true" size="1em" /> Signature of the tenant
        </>
      }
    >
      <SignaturePad clearIcon={<IconRotate />} />
    </Field>
  )
}
