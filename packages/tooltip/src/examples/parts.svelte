<script lang="ts">
  import { Tooltip } from '@spark/tooltip/svelte.ts'
</script>

<Tooltip.Root openDelay={300} positioning={{ placement: 'top' }}>
  <Tooltip.Trigger aria-label="Copy link">⧉</Tooltip.Trigger>
  <Tooltip.Positioner>
    <Tooltip.Content>
      <Tooltip.Arrow>
        <Tooltip.ArrowTip />
      </Tooltip.Arrow>
      Copy link <kbd>⌘C</kbd>
    </Tooltip.Content>
  </Tooltip.Positioner>
</Tooltip.Root>
