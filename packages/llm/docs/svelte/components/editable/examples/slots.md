# Editable / slots

Supply custom content.

```svelte
<script lang="ts">
  import { Editable } from '{{ui}}/editable'
  import { Field } from '{{ui}}/field'
</script>

<Field>
  {#snippet label()}<span aria-hidden="true">📄</span> Document title{/snippet}
  <Editable parts={{ root: { defaultValue: 'Quarterly report' } }} />
</Field>
```
