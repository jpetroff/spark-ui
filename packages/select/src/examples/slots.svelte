<script lang="ts">
  import { Select } from '@spark/select/svelte.ts'
</script>

{#snippet card()}💳{/snippet}

<Select
  items={[
    { value: 'visa', label: 'Visa ••4242', icon: card, description: 'Expires 08/28' },
    { value: 'amex', label: 'Amex ••0005', icon: card, description: 'Expires 01/27' },
  ]}
>
  {#snippet label()}Payment method <small>(saved)</small>{/snippet}
  {#snippet icon()}👛{/snippet}
  {#snippet indicator()}⇅{/snippet}
  {#snippet itemIndicator()}✔{/snippet}
</Select>
