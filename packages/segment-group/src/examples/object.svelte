<script lang="ts">
  import { SegmentGroup } from '@spark/segment-group/svelte.ts'
</script>

{#snippet label()}Range{/snippet}

<SegmentGroup
  {label}
  items={['Day', 'Week', 'Month', 'Year'].map((label) => ({ value: label.toLowerCase(), label }))}
  parts={{
    root: { defaultValue: 'week', onValueChange: ({ value }) => console.log(value) },
    item: { class: 'range-segment' },
  }}
/>
