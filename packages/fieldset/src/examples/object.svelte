<script lang="ts">
  import { Fieldset } from '@spark/fieldset/svelte.ts'
</script>

{#snippet legend()}Plan{/snippet}
{#snippet helperText()}You can switch plans monthly.{/snippet}
{#snippet errorText()}Choose a plan to continue.{/snippet}

<Fieldset
  {legend}
  {helperText}
  {errorText}
  parts={{
    root: { invalid: true, disabled: false },
    legend: { class: 'plan-legend' },
  }}
/>
