<!-- Editable composition; the public index documents every prop and part. -->
<script lang="ts">
  import IconCheck from '@tabler/icons-svelte-runes/icons/check'
  import IconCopy from '@tabler/icons-svelte-runes/icons/copy'
  import type { ClipboardProps } from '../svelte.ts'
  import { Clipboard as ComponentParts } from './ark/index.ts'
  import { Button } from '@spark/button/svelte.ts'

  let { label, copyLabel = 'Copy', copiedLabel = 'Copied', icon, copiedIcon, parts = {} }: ClipboardProps = $props()
</script>

<ComponentParts.Root {...parts.root}>
  <ComponentParts.Label {...parts.label}>{@render label()}</ComponentParts.Label>
  <ComponentParts.Control {...parts.control}>
    <ComponentParts.Input {...parts.input} />
    <ComponentParts.Context>
      {#snippet render(clipboard)}
        <ComponentParts.Trigger aria-label={clipboard().copied ? copiedLabel : copyLabel} title={clipboard().copied ? copiedLabel : copyLabel} {...parts.trigger}>
          {#snippet asChild(props)}
            <Button.Root variant="inline" backdrop data-icon-only="" {...props()}>
              <ComponentParts.Indicator {...parts.indicator}>
                {#snippet copied()}<span data-slot="icon" aria-hidden="true">{#if copiedIcon}{@render copiedIcon()}{:else}<IconCheck />{/if}</span>{/snippet}
                <span data-slot="icon" aria-hidden="true">{#if icon}{@render icon()}{:else}<IconCopy />{/if}</span>
              </ComponentParts.Indicator>
            </Button.Root>
          {/snippet}
        </ComponentParts.Trigger>
      {/snippet}
    </ComponentParts.Context>
  </ComponentParts.Control>
</ComponentParts.Root>
