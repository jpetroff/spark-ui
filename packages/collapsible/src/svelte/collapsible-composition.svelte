<!-- Editable composition; the public index documents every prop and part. -->
<script lang="ts">
  import IconChevronDown from '@tabler/icons-svelte-runes/icons/chevron-down'
  import type { CollapsibleProps } from '../svelte.ts'
  import { Collapsible as ComponentParts } from './ark/index.ts'

  let { trigger, children, indicator, parts = {} }: CollapsibleProps = $props()
</script>

<ComponentParts.Root {...parts.root}>
  <ComponentParts.Trigger {...parts.trigger}>
    <span data-slot="label">{@render trigger()}</span>
    <ComponentParts.Indicator aria-hidden="true" {...parts.indicator}>{#if indicator}{@render indicator()}{:else}<IconChevronDown />{/if}</ComponentParts.Indicator>
  </ComponentParts.Trigger>
  <ComponentParts.Content {...parts.content}>{@render children?.()}</ComponentParts.Content>
</ComponentParts.Root>
