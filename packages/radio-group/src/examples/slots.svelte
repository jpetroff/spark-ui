<script lang="ts">
  import { RadioGroup } from '@spark/radio-group/svelte.ts'
</script>

<RadioGroup
  items={[
    { value: 'standard', label: 'Standard · free' },
    { value: 'express', label: 'Express · €9' },
  ]}
>
  {#snippet label()}<span aria-hidden="true">🚚</span> Delivery <small>(choose one)</small>{/snippet}
</RadioGroup>
