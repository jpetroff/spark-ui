<!-- Editable composition; the public index documents every prop and part. -->
<script lang="ts">
  import IconEye from '@tabler/icons-svelte-runes/icons/eye'
  import IconEyeOff from '@tabler/icons-svelte-runes/icons/eye-off'
  import type { PasswordInputProps } from '../svelte.ts'
  import { PasswordInput as ComponentParts } from './ark/index.ts'
  import { Button } from '@spark/button/svelte.ts'

  let { label, showLabel = 'Show password', icon, hiddenIcon, parts = {} }: PasswordInputProps = $props()
</script>

<ComponentParts.Root {...parts.root}>
  <ComponentParts.Label {...parts.label}>{@render label()}</ComponentParts.Label>
  <ComponentParts.Control {...parts.control}>
    <ComponentParts.Input {...parts.input} />
    <ComponentParts.VisibilityTrigger aria-label={showLabel} title={showLabel} {...parts.visibilityTrigger}>
      {#snippet asChild(props)}
        <Button.Root variant="inline" backdrop data-icon-only="" {...props()}>
          <ComponentParts.Indicator {...parts.indicator}>
            {#snippet fallback()}<span data-slot="icon" aria-hidden="true">{#if hiddenIcon}{@render hiddenIcon()}{:else}<IconEyeOff />{/if}</span>{/snippet}
            <span data-slot="icon" aria-hidden="true">{#if icon}{@render icon()}{:else}<IconEye />{/if}</span>
          </ComponentParts.Indicator>
        </Button.Root>
      {/snippet}
    </ComponentParts.VisibilityTrigger>
  </ComponentParts.Control>
</ComponentParts.Root>
