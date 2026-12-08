<!-- Editable composition; the public index documents every prop and part. -->
<script lang="ts">
  import type { ProgressProps } from '../svelte.ts'
  import { Progress as ComponentParts } from './ark/index.ts'

  let { label, type = 'linear', showValue = true, parts = {} }: ProgressProps = $props()
</script>

<ComponentParts.Root {...parts.root} data-type={type}>
  <ComponentParts.Label {...parts.label}>{@render label()}</ComponentParts.Label>
  {#if type === 'circular'}
    <div data-scope="progress" data-part="circle-container">
      <ComponentParts.Circle {...parts.circle}>
        <ComponentParts.CircleTrack {...parts.circleTrack} />
        <ComponentParts.CircleRange {...parts.circleRange} />
      </ComponentParts.Circle>
      {#if showValue}<ComponentParts.ValueText {...parts.valueText} />{/if}
    </div>
  {:else}
    <ComponentParts.Track {...parts.track}><ComponentParts.Range {...parts.range} /></ComponentParts.Track>
    {#if showValue}<ComponentParts.ValueText {...parts.valueText} />{/if}
  {/if}
</ComponentParts.Root>
