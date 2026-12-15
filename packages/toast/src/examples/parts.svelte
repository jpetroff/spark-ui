<script lang="ts">
  import { Button } from '@spark/button/svelte.ts'
  import { Toast, Toaster, createToaster } from '@spark/toast/svelte.ts'

  const toaster = createToaster({ placement: 'bottom-end' })
</script>

{#snippet title()}Message archived{/snippet}
{#snippet description()}1 conversation moved to Archive.{/snippet}

<Button
  parts={{
    button: {
      onclick: () =>
        toaster.create({ title, description, action: { label: 'Undo', onClick: () => console.log('undo') } }),
    },
  }}
>
  Archive
</Button>
<Toaster {toaster} label="Notifications">
  {#snippet children(toast)}
    <Toast.Root data-combo="block">
      <div data-combo="mid multiline">
        <Toast.Title>{@render toast().title?.()}</Toast.Title>
        <Toast.Description>{@render toast().description?.()}</Toast.Description>
      </div>
      <div data-combo="trailing">
        {#if toast().action}<Toast.ActionTrigger>{toast().action?.label}</Toast.ActionTrigger>{/if}
        <Toast.CloseTrigger data-combo="block square" aria-label="Dismiss"><span data-slot="icon" aria-hidden="true">✕</span></Toast.CloseTrigger>
      </div>
    </Toast.Root>
  {/snippet}
</Toaster>
