<script lang="ts">
  import IconX from '@tabler/icons-svelte-runes/icons/x'
  import { Button } from '@spark/button/svelte.ts'
  import { Popover } from '@spark/popover/svelte.ts'
</script>

<Popover.Root positioning={{ placement: 'bottom-start' }}>
  <Popover.Trigger>Share</Popover.Trigger>
  <Popover.Positioner>
    <Popover.Content>
      <Popover.Arrow>
        <Popover.ArrowTip />
      </Popover.Arrow>
      <header data-layout="popover-header row start between">
        <Popover.Title>Share document</Popover.Title>
        <Popover.CloseTrigger aria-label="Close">
          {#snippet asChild(props)}
            <Button variant="inline" backdrop {...props()}>{#snippet icon()}<IconX />{/snippet}</Button>
          {/snippet}
        </Popover.CloseTrigger>
      </header>
      <div data-layout="popover-content column">
        <Popover.Description>Anyone with the link can view.</Popover.Description>
        <input aria-label="Link" readonly value="https://example.com/d/42" />
      </div>
    </Popover.Content>
  </Popover.Positioner>
</Popover.Root>
