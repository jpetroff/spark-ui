<!-- Editable composition; the public index documents every prop and part. -->
<script lang="ts">
  import type { SwitchProps } from '../svelte.ts'
  import { Switch as ComponentParts } from './ark/index.ts'

  let { children, parts = {} }: SwitchProps = $props()

</script>

<ComponentParts.Root {...parts.root}>
  <ComponentParts.Control {...parts.control}><ComponentParts.Thumb {...parts.thumb} /></ComponentParts.Control>
  {#if children}<ComponentParts.Label {...parts.label}>{@render children()}</ComponentParts.Label>{/if}
  <ComponentParts.HiddenInput {...parts.hiddenInput} />
</ComponentParts.Root>
