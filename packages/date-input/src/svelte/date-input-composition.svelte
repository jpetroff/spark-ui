<!-- Editable composition; the public index documents every prop and part. -->
<script lang="ts">
  import type { DateInputProps } from '../svelte.ts'
  import { DateInput as ComponentParts } from './ark/index.ts'

  let { parts = {} }: DateInputProps = $props()
</script>

<ComponentParts.Root {...parts.root}>
  <ComponentParts.Control {...parts.control}>
    <ComponentParts.SegmentGroup {...parts.segmentGroup}>
      <ComponentParts.SegmentContext>
        {#snippet render(segment)}<ComponentParts.Segment {...parts.segment} {segment} />{/snippet}
      </ComponentParts.SegmentContext>
    </ComponentParts.SegmentGroup>
  </ComponentParts.Control>
  <ComponentParts.HiddenInput {...parts.hiddenInput} />
</ComponentParts.Root>
