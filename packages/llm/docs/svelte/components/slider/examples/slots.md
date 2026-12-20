# Slider / slots

Supply custom content.

```svelte
<script lang="ts">
  import { Slider } from '{{ui}}/slider'
  import { Field } from '{{ui}}/field'
</script>

<Field>
  {#snippet label()}<span aria-hidden="true">🔊</span> Volume{/snippet}
  <Slider parts={{ root: { defaultValue: [60] } }} />
</Field>
```
