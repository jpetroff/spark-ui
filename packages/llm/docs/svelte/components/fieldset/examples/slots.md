# Fieldset / slots

Supply custom content.

```svelte
<script lang="ts">
  import { Checkbox } from '{{ui}}/checkbox'
  import { Fieldset } from '{{ui}}/fieldset'
</script>

<Fieldset>
  {#snippet legend()}Notifications <small>(optional)</small>{/snippet}
  {#snippet helperText()}Change these any time in <a href="#settings">settings</a>.{/snippet}
  <Checkbox>Product updates</Checkbox>
  <Checkbox parts={{ root: { defaultChecked: true } }}>Security alerts</Checkbox>
</Fieldset>
```
