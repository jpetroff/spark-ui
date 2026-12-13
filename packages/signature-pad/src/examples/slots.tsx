import { IconRotate, IconSignature } from '@tabler/icons-react'
import { SignaturePad } from '@/components/ui/signature-pad'

export default function SignaturePadSlots() {
  return (
    <SignaturePad
      label={
        <>
          <IconSignature aria-hidden="true" size="1em" /> Signature of the tenant
        </>
      }
      clearIcon={<IconRotate />}
    />
  )
}
