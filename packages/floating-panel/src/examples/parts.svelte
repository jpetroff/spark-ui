<script lang="ts">
  import { FloatingPanel } from '@spark/floating-panel/svelte.ts'
</script>

<FloatingPanel.Root defaultSize={{ width: 320, height: 200 }}>
  <FloatingPanel.Trigger>Open notes</FloatingPanel.Trigger>
  <FloatingPanel.Positioner>
    <FloatingPanel.Content>
      <FloatingPanel.DragTrigger>
        <FloatingPanel.Header>
          <FloatingPanel.Title>Notes</FloatingPanel.Title>
          <FloatingPanel.Control>
            <FloatingPanel.StageTrigger stage="minimized" aria-label="Minimize">–</FloatingPanel.StageTrigger>
            <FloatingPanel.CloseTrigger aria-label="Close">✕</FloatingPanel.CloseTrigger>
          </FloatingPanel.Control>
        </FloatingPanel.Header>
      </FloatingPanel.DragTrigger>
      <FloatingPanel.Body>
        <textarea aria-label="Note" rows={4}>Call the venue on Friday.</textarea>
      </FloatingPanel.Body>
      <!-- Resize from every corner instead of only the bottom-right one. -->
      {#each ['nw', 'ne', 'sw', 'se'] as const as axis (axis)}
        <FloatingPanel.ResizeTrigger {axis} />
      {/each}
    </FloatingPanel.Content>
  </FloatingPanel.Positioner>
</FloatingPanel.Root>
