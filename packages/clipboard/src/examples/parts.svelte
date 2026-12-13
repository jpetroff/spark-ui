<script lang="ts">
  import { Clipboard } from '@spark/clipboard/svelte.ts'
</script>

<Clipboard.Root value="pnpm dlx shadcn@latest add @spark/clipboard-svelte">
  <Clipboard.Label>Install command</Clipboard.Label>
  <Clipboard.Control>
    <Clipboard.Input />
    <Clipboard.Trigger aria-label="Copy command">
      <Clipboard.Indicator>
        {#snippet copied()}✓{/snippet}
        ⧉
      </Clipboard.Indicator>
      <Clipboard.Context>
        {#snippet render(clipboard)}{clipboard().copied ? 'Copied' : 'Copy'}{/snippet}
      </Clipboard.Context>
    </Clipboard.Trigger>
  </Clipboard.Control>
</Clipboard.Root>
