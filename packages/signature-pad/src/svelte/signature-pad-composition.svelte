<!-- Editable composition; the public index documents every prop and part. -->
<script lang="ts">
  import type { SignaturePadProps } from '../svelte.ts'
  import { SignaturePad as ComponentParts } from './ark/index.ts'

  let { label, clearLabel = 'Clear signature', clearIcon, parts = {} }: SignaturePadProps = $props()
</script>

<ComponentParts.Root {...parts.root}>
  <ComponentParts.Label {...parts.label}>{@render label()}</ComponentParts.Label>
  <ComponentParts.Control {...parts.control}>
    <ComponentParts.Segment {...parts.segment} />
    <ComponentParts.Guide {...parts.guide} />
    <ComponentParts.ClearTrigger aria-label={clearLabel} title={clearLabel} {...parts.clearTrigger}><span data-slot="icon" aria-hidden="true">{#if clearIcon}{@render clearIcon()}{:else}↺{/if}</span></ComponentParts.ClearTrigger>
  </ComponentParts.Control>
</ComponentParts.Root>
