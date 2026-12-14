<!-- Editable composition; the public index documents every prop and part. -->
<script lang="ts">
  import IconX from '@tabler/icons-svelte-runes/icons/x'
  import type { TourProps } from '../svelte.ts'
  import { Tour as ComponentParts } from './ark/index.ts'

  let { tour, closeLabel = 'Close tour', closeIcon, parts = {} }: TourProps = $props()
</script>

<ComponentParts.Root {...parts.root} {tour}>
  <ComponentParts.Backdrop {...parts.backdrop} />
  <ComponentParts.Spotlight {...parts.spotlight} />
  <ComponentParts.Positioner {...parts.positioner}>
    <ComponentParts.Content {...parts.content}>
      <ComponentParts.Arrow><ComponentParts.ArrowTip /></ComponentParts.Arrow>
      <ComponentParts.CloseTrigger aria-label={closeLabel} title={closeLabel} {...parts.closeTrigger}>
        <span data-slot="icon" aria-hidden="true">{#if closeIcon}{@render closeIcon()}{:else}<IconX />{/if}</span>
      </ComponentParts.CloseTrigger>
      <ComponentParts.ProgressText {...parts.progressText} />
      <ComponentParts.Title {...parts.title} />
      <ComponentParts.Description {...parts.description} />
      <ComponentParts.Control {...parts.control}>
        <ComponentParts.Actions>
          {#snippet children(actions)}
            {#each actions() as action (action.label)}<ComponentParts.ActionTrigger {...parts.actionTrigger} {action} />{/each}
          {/snippet}
        </ComponentParts.Actions>
      </ComponentParts.Control>
    </ComponentParts.Content>
  </ComponentParts.Positioner>
</ComponentParts.Root>
