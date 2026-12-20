# Toggle / parts

Customize individual parts.

```svelte
<script lang="ts">
  import { Toggle } from '{{ui}}/toggle'
</script>

<Toggle.Root aria-label="Bookmark">
  <Toggle.Indicator>
    {#snippet fallback()}☆{/snippet}
    ★
  </Toggle.Indicator>
</Toggle.Root>
```
