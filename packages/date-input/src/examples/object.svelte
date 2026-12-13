<script lang="ts">
  import { parseDate } from '@internationalized/date'
  import { DateInput } from '@spark/date-input/svelte.ts'
</script>

{#snippet label()}Check-in{/snippet}

<DateInput
  {label}
  parts={{
    root: {
      locale: 'de-DE',
      defaultValue: [parseDate('2026-07-01')],
      onValueChange: ({ valueAsString }) => console.log(valueAsString),
    },
    hiddenInput: { name: 'checkin' },
  }}
/>
