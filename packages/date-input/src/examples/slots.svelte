<script lang="ts">
  import { DateInput } from '@spark/date-input/svelte.ts'
  import { Field } from '@spark/field/svelte.ts'
</script>

<Field>
  {#snippet label()}Start date <abbr title="required">*</abbr>{/snippet}
  <DateInput />
</Field>
