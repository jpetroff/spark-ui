# RadioGroup / slots

Supply custom content.

```svelte
<script lang="ts">
  import { RadioGroup } from '{{ui}}/radio-group'
  import { Fieldset } from '{{ui}}/fieldset'
</script>

<Fieldset>
  {#snippet legend()}<span aria-hidden="true">🚚</span> Delivery <small>(choose one)</small>{/snippet}
  <RadioGroup
    items={[
      { value: 'standard', label: 'Standard · free' },
      { value: 'express', label: 'Express · €9' },
    ]}
  />
</Fieldset>
```
