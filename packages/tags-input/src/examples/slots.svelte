<script lang="ts">
  import { TagsInput } from '@spark/tags-input/svelte.ts'
</script>

<TagsInput parts={{ root: { defaultValue: ['bug', 'p1'] } }}>
  {#snippet label()}<span aria-hidden="true">🏷</span> Labels <small>(press Enter to add)</small>{/snippet}
  {#snippet deleteIcon()}✕{/snippet}
</TagsInput>
