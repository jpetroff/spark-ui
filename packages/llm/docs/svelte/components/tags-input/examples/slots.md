# TagsInput / slots

Supply custom content.

```svelte
<script lang="ts">
  import { TagsInput } from '{{ui}}/tags-input'
  import { Field } from '{{ui}}/field'
</script>

<Field>
  {#snippet label()}<span aria-hidden="true">🏷</span> Labels <small>(press Enter to add)</small>{/snippet}
  <TagsInput parts={{ root: { defaultValue: ['bug', 'p1'] } }}>
    {#snippet deleteIcon()}✕{/snippet}
  </TagsInput>
</Field>
```
