<!-- Editable composition; the public index documents every prop and part. -->
<script lang="ts">
  import type { NumberInputProps } from '../svelte.ts'
  import { NumberInput as ComponentParts } from './ark/index.ts'

  let { label, decrementIcon, incrementIcon, parts = {} }: NumberInputProps = $props()

</script>

<ComponentParts.Root {...parts.root}>
  <ComponentParts.Label {...parts.label}>{@render label()}</ComponentParts.Label>
  <ComponentParts.Control {...parts.control}>
    <ComponentParts.DecrementTrigger aria-label="Decrease value" {...parts.decrementTrigger}><span data-slot="icon" aria-hidden="true">{#if decrementIcon}{@render decrementIcon()}{:else}−{/if}</span></ComponentParts.DecrementTrigger>
    <ComponentParts.Input {...parts.input} />
    <ComponentParts.IncrementTrigger aria-label="Increase value" {...parts.incrementTrigger}><span data-slot="icon" aria-hidden="true">{#if incrementIcon}{@render incrementIcon()}{:else}+{/if}</span></ComponentParts.IncrementTrigger>
  </ComponentParts.Control>
</ComponentParts.Root>
