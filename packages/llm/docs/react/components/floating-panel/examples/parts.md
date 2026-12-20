# FloatingPanel / parts

Customize individual parts.

```tsx
import { IconMinus, IconX } from '@tabler/icons-react'
import { Button } from '{{ui}}/button'
import { FloatingPanel } from '{{ui}}/floating-panel'

export default function FloatingPanelParts() {
  return (
    <FloatingPanel.Root defaultSize={{ width: 320, height: 200 }}>
      <FloatingPanel.Trigger asChild>
        <Button variant="outline">Open notes</Button>
      </FloatingPanel.Trigger>
      <FloatingPanel.Positioner>
        <FloatingPanel.Content>
          <FloatingPanel.DragTrigger>
            <FloatingPanel.Header>
              <FloatingPanel.Title>Notes</FloatingPanel.Title>
              <FloatingPanel.Control>
                <FloatingPanel.StageTrigger stage="minimized" asChild>
                  <Button variant="ghost" size="sm" icon={<IconMinus />} aria-label="Minimize" />
                </FloatingPanel.StageTrigger>
                <FloatingPanel.CloseTrigger asChild>
                  <Button variant="ghost" size="sm" icon={<IconX />} aria-label="Close" />
                </FloatingPanel.CloseTrigger>
              </FloatingPanel.Control>
            </FloatingPanel.Header>
          </FloatingPanel.DragTrigger>
          <FloatingPanel.Body>
            <textarea aria-label="Note" rows={4} defaultValue="Call the venue on Friday." />
          </FloatingPanel.Body>
          {/* Resize from every corner instead of only the bottom-right one. */}
          {(['nw', 'ne', 'sw', 'se'] as const).map((axis) => (
            <FloatingPanel.ResizeTrigger key={axis} axis={axis} />
          ))}
        </FloatingPanel.Content>
      </FloatingPanel.Positioner>
    </FloatingPanel.Root>
  )
}
```
