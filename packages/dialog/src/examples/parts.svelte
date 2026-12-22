<script lang="ts">
  import IconX from '@tabler/icons-svelte-runes/icons/x'
  import { Button } from '@spark/button/svelte.ts'
  import { Dialog } from '@spark/dialog/svelte.ts'
</script>

<Dialog.Root>
  <Dialog.Trigger>
    {#snippet asChild(props)}
      <Button variant="outline" {...props()}>Delete project</Button>
    {/snippet}
  </Dialog.Trigger>
  <Dialog.Backdrop />
  <Dialog.Positioner>
    <Dialog.Content>
      <header data-layout="modal-header row start between">
        <Dialog.Title>Delete project?</Dialog.Title>
        <Dialog.CloseTrigger aria-label="Close">
          {#snippet asChild(props)}
            <Button variant="inline" backdrop {...props()}>{#snippet icon()}<IconX />{/snippet}</Button>
          {/snippet}
        </Dialog.CloseTrigger>
      </header>
      <div data-layout="modal-content column">
        <Dialog.Description>This removes all files and cannot be undone.</Dialog.Description>
      </div>
      <footer data-layout="modal-footer row wrap">
        <Dialog.Context>
          {#snippet render(dialog)}
            <Button variant="ghost" onclick={() => dialog().setOpen(false)}>Cancel</Button>
          {/snippet}
        </Dialog.Context>
        <Button>Delete</Button>
      </footer>
    </Dialog.Content>
  </Dialog.Positioner>
</Dialog.Root>
