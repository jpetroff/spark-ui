import { IconEraser } from '@tabler/icons-react'
import { SignaturePad } from '@/components/ui/signature-pad'

export default function SignaturePadParts() {
  return (
    <SignaturePad.Root drawing={{ size: 3, fill: 'currentColor' }}>
      <SignaturePad.Label>Sign here</SignaturePad.Label>
      <SignaturePad.Control>
        <SignaturePad.Segment />
        <SignaturePad.Guide />
      </SignaturePad.Control>
      {/* The clear button sits under the pad, with a visible label. */}
      <SignaturePad.ClearTrigger>
        <IconEraser aria-hidden="true" size="1em" /> Start over
      </SignaturePad.ClearTrigger>
    </SignaturePad.Root>
  )
}
