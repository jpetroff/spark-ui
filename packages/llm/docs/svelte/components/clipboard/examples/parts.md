# Clipboard / parts

Customize individual parts.

```svelte
<script lang="ts">
  import { Clipboard } from '{{ui}}/clipboard'
</script>

<Clipboard.Root value="shadcn add @spark-ui/clipboard-svelte">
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
```
