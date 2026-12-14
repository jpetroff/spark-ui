<!-- Editable composition; the public index documents every prop and part. -->
<script lang="ts">
  import IconX from '@tabler/icons-svelte-runes/icons/x'
  import type { DrawerProps } from '../svelte.ts'
  import { Drawer as ComponentParts } from './ark/index.ts'

  let { title, description, trigger, children, closeLabel = 'Close', closeIcon, showGrabber = true, parts = {} }: DrawerProps = $props()
</script>

<ComponentParts.Root {...parts.root}>
  <ComponentParts.Trigger {...parts.trigger}>{#if trigger}{@render trigger()}{:else}Open drawer{/if}</ComponentParts.Trigger>
  <ComponentParts.Backdrop {...parts.backdrop} />
  <ComponentParts.Positioner {...parts.positioner}>
    <ComponentParts.Content {...parts.content}>
      {#if showGrabber}<ComponentParts.Grabber {...parts.grabber}><ComponentParts.GrabberIndicator /></ComponentParts.Grabber>{/if}
      <ComponentParts.Title {...parts.title}>{@render title()}</ComponentParts.Title>
      {#if description}<ComponentParts.Description {...parts.description}>{@render description()}</ComponentParts.Description>{/if}
      {@render children?.()}
      <ComponentParts.CloseTrigger aria-label={closeLabel} title={closeLabel} {...parts.closeTrigger}>
        <span data-slot="icon" aria-hidden="true">{#if closeIcon}{@render closeIcon()}{:else}<IconX />{/if}</span>
      </ComponentParts.CloseTrigger>
    </ComponentParts.Content>
  </ComponentParts.Positioner>
</ComponentParts.Root>
