<script lang="ts">
  import { RadioGroup } from '@spark/radio-group/svelte.ts'
  import { Fieldset } from '@spark/fieldset/svelte.ts'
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
