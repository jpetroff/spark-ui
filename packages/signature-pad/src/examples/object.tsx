import { SignaturePad } from '@/components/ui/signature-pad'

export default function SignaturePadObject() {
  return (
    <SignaturePad
      label="Initials"
      clearLabel="Clear initials"
      parts={{
        root: {
          drawing: { size: 2, fill: '#1d4ed8' },
          onDrawEnd: ({ paths }) => console.log(paths.length, 'strokes'),
        },
        control: { style: { blockSize: '6rem' } },
      }}
    />
  )
}
