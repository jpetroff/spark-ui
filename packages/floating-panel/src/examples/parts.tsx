import { IconMinus, IconX } from '@tabler/icons-react'
import { FloatingPanel } from '@/components/ui/floating-panel'

export default function FloatingPanelParts() {
  return (
    <FloatingPanel.Root defaultSize={{ width: 320, height: 200 }}>
      <FloatingPanel.Trigger>Open notes</FloatingPanel.Trigger>
      <FloatingPanel.Positioner>
        <FloatingPanel.Content>
          <FloatingPanel.DragTrigger>
            <FloatingPanel.Header>
              <FloatingPanel.Title>Notes</FloatingPanel.Title>
              <FloatingPanel.Control>
                <FloatingPanel.StageTrigger stage="minimized" aria-label="Minimize">
                  <IconMinus />
                </FloatingPanel.StageTrigger>
                <FloatingPanel.CloseTrigger aria-label="Close">
                  <IconX />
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
