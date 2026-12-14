<script lang="ts">
  import { RadioGroup } from '@spark/radio-group/svelte.ts'

  const plans = [
    { value: 'monthly', label: 'Monthly', price: '€12 / month', badge: '' },
    { value: 'yearly', label: 'Yearly', price: '€120 / year', badge: 'Save 17%' },
  ]
  import { Fieldset } from '@spark/fieldset/svelte.ts'
</script>

<Fieldset.Root>
  <Fieldset.Legend>Billing cycle</Fieldset.Legend>
  <RadioGroup.Root defaultValue="yearly" name="billing">
    {#each plans as plan (plan.value)}
      <RadioGroup.Item value={plan.value}>
        <RadioGroup.ItemControl />
        <RadioGroup.ItemText>{plan.label} <small>{plan.price}</small></RadioGroup.ItemText>
        {#if plan.badge}<mark>{plan.badge}</mark>{/if}
        <RadioGroup.ItemHiddenInput />
      </RadioGroup.Item>
    {/each}
  </RadioGroup.Root>
</Fieldset.Root>
