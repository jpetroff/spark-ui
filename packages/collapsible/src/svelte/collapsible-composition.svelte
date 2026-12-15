<!-- Editable composition; the public index documents every prop and part. -->
<script lang="ts">
  import IconChevronDown from '@tabler/icons-svelte-runes/icons/chevron-down'
  import type { CollapsibleProps } from '../svelte.ts'
  import { Collapsible as ComponentParts } from './ark/index.ts'

  let { trigger, children, indicator, parts = {} }: CollapsibleProps = $props()
</script>

<ComponentParts.Root {...parts.root}>
  <ComponentParts.Trigger data-combo="block" {...parts.trigger}>
    <span data-combo="mid"><span>{@render trigger()}</span></span>
    <span data-combo="trailing">
      <ComponentParts.Indicator aria-hidden="true" {...parts.indicator}>{#if indicator}{@render indicator()}{:else}<IconChevronDown />{/if}</ComponentParts.Indicator>
    </span>
  </ComponentParts.Trigger>
  <ComponentParts.Content {...parts.content}>{@render children?.()}</ComponentParts.Content>
</ComponentParts.Root>
