<script lang="ts">
  import { DatePicker } from '@spark/date-picker/svelte.ts'
</script>

<DatePicker>
  {#snippet label()}<span aria-hidden="true">🚚</span> Delivery date{/snippet}
</DatePicker>
