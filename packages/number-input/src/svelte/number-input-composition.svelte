<!-- Editable composition; the public index documents every prop and part. -->
<script lang="ts">
  import IconMinus from '@tabler/icons-svelte-runes/icons/minus'
  import IconPlus from '@tabler/icons-svelte-runes/icons/plus'
  import type { NumberInputProps } from '../svelte.ts'
  import { NumberInput as ComponentParts } from './ark/index.ts'
  import { Button } from '@spark/button/svelte.ts'

  let { decrementIcon, incrementIcon, parts = {} }: NumberInputProps = $props()

</script>

<ComponentParts.Root {...parts.root}>
  <ComponentParts.Control {...parts.control}>
    <ComponentParts.DecrementTrigger aria-label="Decrease value" {...parts.decrementTrigger}>
      {#snippet asChild(props)}
        <Button variant="outline" {...props()}>
          {#snippet icon()}{#if decrementIcon}{@render decrementIcon()}{:else}<IconMinus />{/if}{/snippet}
        </Button>
      {/snippet}
    </ComponentParts.DecrementTrigger>
    <ComponentParts.Input {...parts.input} />
    <ComponentParts.IncrementTrigger aria-label="Increase value" {...parts.incrementTrigger}>
      {#snippet asChild(props)}
        <Button variant="outline" {...props()}>
          {#snippet icon()}{#if incrementIcon}{@render incrementIcon()}{:else}<IconPlus />{/if}{/snippet}
        </Button>
      {/snippet}
    </ComponentParts.IncrementTrigger>
  </ComponentParts.Control>
</ComponentParts.Root>
