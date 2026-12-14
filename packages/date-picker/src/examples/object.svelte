<script lang="ts">
  import { DatePicker, parseDate } from '@spark/date-picker/svelte.ts'
  import { Field } from '@spark/field/svelte.ts'
</script>

{#snippet label()}Appointment{/snippet}

<Field {label}>
  <DatePicker
    parts={{
      root: {
        min: parseDate('2026-01-05'),
        max: parseDate('2026-02-27'),
        defaultValue: [parseDate('2026-01-12')],
        isDateUnavailable: (date) => date.toDate('UTC').getUTCDay() % 6 === 0,
        onValueChange: ({ valueAsString }) => console.log(valueAsString),
      },
      input: { name: 'appointment' },
    }}
  />
</Field>
