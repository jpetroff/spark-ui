<script lang="ts">
  import { Button } from '@spark/button/svelte.ts'
  import { Dialog } from '@spark/dialog/svelte.ts'
</script>

<Dialog.Root>
  <Dialog.Trigger>
    {#snippet asChild(props)}
      <Button.Root variant="outline" {...props()}>Delete project</Button.Root>
    {/snippet}
  </Dialog.Trigger>
  <Dialog.Backdrop />
  <Dialog.Positioner>
    <Dialog.Content>
      <header style="display: flex; justify-content: space-between">
        <Dialog.Title>Delete project?</Dialog.Title>
        <Dialog.CloseTrigger aria-label="Close">✕</Dialog.CloseTrigger>
      </header>
      <Dialog.Description>This removes all files and cannot be undone.</Dialog.Description>
      <footer style="display: flex; gap: 0.5rem; justify-content: end">
        <Dialog.CloseTrigger>
          {#snippet asChild(props)}
            <Button.Root variant="ghost" {...props()}>Cancel</Button.Root>
          {/snippet}
        </Dialog.CloseTrigger>
        <Button.Root>Delete</Button.Root>
      </footer>
    </Dialog.Content>
  </Dialog.Positioner>
</Dialog.Root>
