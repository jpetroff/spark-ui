<!-- Editable composition; the public index documents every prop and part. -->
<script lang="ts">
  import IconRotate from '@tabler/icons-svelte-runes/icons/rotate'
  import type { SignaturePadProps } from '../svelte.ts'
  import { SignaturePad as ComponentParts } from './ark/index.ts'
  import { Button } from '@spark/button/svelte.ts'

  let { label, clearLabel = 'Clear signature', clearIcon, parts = {} }: SignaturePadProps = $props()
</script>

<ComponentParts.Root {...parts.root}>
  <ComponentParts.Label {...parts.label}>{@render label()}</ComponentParts.Label>
  <ComponentParts.Control {...parts.control}>
    <ComponentParts.Segment {...parts.segment} />
    <ComponentParts.Guide {...parts.guide} />
    <ComponentParts.ClearTrigger aria-label={clearLabel} title={clearLabel} {...parts.clearTrigger}>
      {#snippet asChild(props)}
        <Button.Root variant="inline" backdrop data-icon-only="" {...props()}><span data-slot="icon" aria-hidden="true">{#if clearIcon}{@render clearIcon()}{:else}<IconRotate />{/if}</span></Button.Root>
      {/snippet}
    </ComponentParts.ClearTrigger>
  </ComponentParts.Control>
</ComponentParts.Root>
