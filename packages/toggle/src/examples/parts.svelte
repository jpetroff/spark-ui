<script lang="ts">
  import { Toggle } from '@spark/toggle/svelte.ts'
</script>

<Toggle.Root aria-label="Bookmark">
  <Toggle.Indicator>
    {#snippet fallback()}☆{/snippet}
    ★
  </Toggle.Indicator>
</Toggle.Root>
