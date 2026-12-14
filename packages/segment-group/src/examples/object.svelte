<script lang="ts">
  import { SegmentGroup } from '@spark/segment-group/svelte.ts'
  import { Fieldset } from '@spark/fieldset/svelte.ts'
</script>

{#snippet legend()}Range{/snippet}

<Fieldset {legend}>
  <SegmentGroup
    items={['Day', 'Week', 'Month', 'Year'].map((label) => ({ value: label.toLowerCase(), label }))}
    parts={{
      root: { defaultValue: 'week', onValueChange: ({ value }) => console.log(value) },
      item: { class: 'range-segment' },
    }}
  />
</Fieldset>
