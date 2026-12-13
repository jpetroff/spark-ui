<script lang="ts">
  import { parseDate } from '@internationalized/date'
  import { DateInput } from '@spark/date-input/svelte.ts'
</script>

<DateInput.Root defaultValue={[parseDate('1990-06-15')]}>
  <DateInput.Label>Birth date</DateInput.Label>
  <DateInput.Control>
    <span aria-hidden="true">📅</span>
    <DateInput.SegmentGroup>
      <DateInput.SegmentContext>
        {#snippet render(segment)}<DateInput.Segment {segment} />{/snippet}
      </DateInput.SegmentContext>
    </DateInput.SegmentGroup>
  </DateInput.Control>
  <small>Used to confirm your age.</small>
  <DateInput.HiddenInput name="birthdate" />
</DateInput.Root>
