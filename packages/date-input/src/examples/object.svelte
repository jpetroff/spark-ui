<script lang="ts">
  import { parseDate } from '@internationalized/date'
  import { DateInput } from '@spark/date-input/svelte.ts'
  import { Field } from '@spark/field/svelte.ts'
</script>

{#snippet label()}Check-in{/snippet}

<Field {label}>
  <DateInput
    parts={{
      root: {
        locale: 'de-DE',
        defaultValue: [parseDate('2026-07-01')],
        onValueChange: ({ valueAsString }) => console.log(valueAsString),
      },
      hiddenInput: { name: 'checkin' },
    }}
  />
</Field>
