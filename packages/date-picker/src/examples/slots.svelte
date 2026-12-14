<script lang="ts">
  import { DatePicker } from '@spark/date-picker/svelte.ts'
  import { Field } from '@spark/field/svelte.ts'
</script>

<Field>
  {#snippet label()}<span aria-hidden="true">🚚</span> Delivery date{/snippet}
  <DatePicker />
</Field>
