<script lang="ts">
  import { SegmentGroup } from '@spark/segment-group/svelte.ts'
</script>

{#snippet left()}⇤{/snippet}
{#snippet center()}↔{/snippet}
{#snippet right()}⇥{/snippet}

<SegmentGroup
  items={[
    { value: 'left', label: 'Left', icon: left, iconOnly: true },
    { value: 'center', label: 'Center', icon: center, iconOnly: true },
    { value: 'right', label: 'Right', icon: right, iconOnly: true },
  ]}
  parts={{ root: { defaultValue: 'left' } }}
>
  {#snippet label()}Alignment <kbd>⌘⇧L</kbd>{/snippet}
</SegmentGroup>
