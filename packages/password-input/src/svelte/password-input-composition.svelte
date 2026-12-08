<!-- Editable composition; the public index documents every prop and part. -->
<script lang="ts">
  import type { PasswordInputProps } from '../svelte.ts'
  import { PasswordInput as ComponentParts } from './ark/index.ts'

  let { label, showLabel = 'Show password', icon, hiddenIcon, parts = {} }: PasswordInputProps = $props()
</script>

<ComponentParts.Root {...parts.root}>
  <ComponentParts.Label {...parts.label}>{@render label()}</ComponentParts.Label>
  <ComponentParts.Control {...parts.control}>
    <ComponentParts.Input {...parts.input} />
    <ComponentParts.VisibilityTrigger aria-label={showLabel} title={showLabel} {...parts.visibilityTrigger}>
      <ComponentParts.Indicator {...parts.indicator}>
        {#snippet fallback()}<span data-slot="icon" aria-hidden="true">{#if hiddenIcon}{@render hiddenIcon()}{:else}◎{/if}</span>{/snippet}
        <span data-slot="icon" aria-hidden="true">{#if icon}{@render icon()}{:else}◉{/if}</span>
      </ComponentParts.Indicator>
    </ComponentParts.VisibilityTrigger>
  </ComponentParts.Control>
</ComponentParts.Root>
