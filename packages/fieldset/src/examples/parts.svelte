<script lang="ts">
  import { Field } from '@spark/field/svelte.ts'
  import { Fieldset } from '@spark/fieldset/svelte.ts'
  import { Input } from '@spark/input/svelte.ts'
</script>

{#snippet street()}Street{/snippet}
{#snippet zip()}ZIP{/snippet}

<Fieldset.Root>
  <Fieldset.Legend>Shipping address</Fieldset.Legend>
  <div style="display: grid; grid-template-columns: 2fr 1fr; gap: 0.75rem">
    <Field label={street}><Input /></Field>
    <Field label={zip}><Input /></Field>
  </div>
  <Fieldset.HelperText>We only ship within the EU.</Fieldset.HelperText>
</Fieldset.Root>
