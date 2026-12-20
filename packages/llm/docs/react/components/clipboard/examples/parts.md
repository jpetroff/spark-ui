# Clipboard / parts

Customize individual parts.

```tsx
import { IconCheck, IconCopy } from '@tabler/icons-react'
import { Clipboard } from '{{ui}}/clipboard'

export default function ClipboardParts() {
  return (
    <Clipboard.Root value="shadcn add @spark-ui/clipboard-react">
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
```
