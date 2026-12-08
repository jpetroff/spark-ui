<!-- Editable composition; the public index documents every prop and part. -->
<script lang="ts">
  import type { PinInputProps } from '../svelte.ts'
  import { PinInput as ComponentParts } from './ark/index.ts'

  let { label, length = 4, parts = {} }: PinInputProps = $props()
</script>

<ComponentParts.Root {...parts.root} count={length}>
  <ComponentParts.Label {...parts.label}>{@render label()}</ComponentParts.Label>
  <ComponentParts.Control {...parts.control}>
    {#each Array.from({ length }, (_, index) => index) as index (index)}
      <ComponentParts.Input {...parts.input} {index} />
    {/each}
  </ComponentParts.Control>
  <ComponentParts.HiddenInput {...parts.hiddenInput} />
</ComponentParts.Root>
