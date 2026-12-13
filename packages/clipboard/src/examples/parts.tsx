import { IconCheck, IconCopy } from '@tabler/icons-react'
import { Clipboard } from '@/components/ui/clipboard'

export default function ClipboardParts() {
  return (
    <Clipboard.Root value="pnpm dlx shadcn@latest add @spark/clipboard-react">
      <Clipboard.Label>Install command</Clipboard.Label>
      <Clipboard.Control>
        <Clipboard.Input />
        <Clipboard.Trigger aria-label="Copy command">
          <Clipboard.Indicator copied={<IconCheck />}>
            <IconCopy />
          </Clipboard.Indicator>
          <Clipboard.Context>{({ copied }) => (copied ? 'Copied' : 'Copy')}</Clipboard.Context>
        </Clipboard.Trigger>
      </Clipboard.Control>
    </Clipboard.Root>
  )
}
