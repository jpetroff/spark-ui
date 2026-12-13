<script lang="ts">
  import { Checkbox } from '@spark/checkbox/svelte.ts'
</script>

<Checkbox>
  {#snippet label()}I agree to the <a href="#terms">terms of service</a>{/snippet}
  {#snippet indicator()}✔{/snippet}
  {#snippet indeterminateIndicator()}➖{/snippet}
</Checkbox>
