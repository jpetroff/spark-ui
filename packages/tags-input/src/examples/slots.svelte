<script lang="ts">
  import { TagsInput } from '@spark/tags-input/svelte.ts'
  import { Field } from '@spark/field/svelte.ts'
</script>

<Field>
  {#snippet label()}<span aria-hidden="true">🏷</span> Labels <small>(press Enter to add)</small>{/snippet}
  <TagsInput parts={{ root: { defaultValue: ['bug', 'p1'] } }}>
    {#snippet deleteIcon()}✕{/snippet}
  </TagsInput>
</Field>
