<!-- Editable notification-region composition; store title/description values are snippets. -->
<script lang="ts">
  import type { ToastProps } from '../svelte.ts'
  import { Toast as ComponentParts, Toaster } from './ark/index.ts'
  let { toaster, parts = {} }: ToastProps = $props()
</script>

<Toaster {...parts.toaster} {toaster}>
  {#snippet children(toast)}
    <ComponentParts.Root data-combo="block" {...parts.root}>
      <div data-combo={toast().description ? 'mid multiline' : 'mid'}>
        {#if toast().title}
          <ComponentParts.Title {...parts.title}>{@render toast().title?.()}</ComponentParts.Title>
        {/if}
        {#if toast().description}
          <ComponentParts.Description {...parts.description}>{@render toast().description?.()}</ComponentParts.Description>
        {/if}
      </div>
      <div data-combo="trailing">
        <ComponentParts.CloseTrigger data-combo="block" {...parts.closeTrigger}>
          <span data-combo="mid"><span>Dismiss</span></span>
        </ComponentParts.CloseTrigger>
      </div>
    </ComponentParts.Root>
  {/snippet}
</Toaster>
