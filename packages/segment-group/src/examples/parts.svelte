<script lang="ts">
  import { SegmentGroup } from '@spark/segment-group/svelte.ts'
  import { Fieldset } from '@spark/fieldset/svelte.ts'
</script>

<Fieldset.Root>
  <Fieldset.Legend>Layout</Fieldset.Legend>
  <SegmentGroup.Root defaultValue="grid" name="layout">
    <SegmentGroup.Indicator />
    <SegmentGroup.Item value="list">
      <SegmentGroup.ItemControl />
      <span aria-hidden="true">☰</span>
      <SegmentGroup.ItemText>List</SegmentGroup.ItemText>
      <SegmentGroup.ItemHiddenInput />
    </SegmentGroup.Item>
    <SegmentGroup.Item value="grid">
      <SegmentGroup.ItemControl />
      <span aria-hidden="true">▦</span>
      <SegmentGroup.ItemText>Grid <small>(beta)</small></SegmentGroup.ItemText>
      <SegmentGroup.ItemHiddenInput />
    </SegmentGroup.Item>
  </SegmentGroup.Root>
</Fieldset.Root>
