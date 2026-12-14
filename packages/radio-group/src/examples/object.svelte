<script lang="ts">
  import { RadioGroup } from '@spark/radio-group/svelte.ts'
  import { Fieldset } from '@spark/fieldset/svelte.ts'
</script>

{#snippet legend()}Theme{/snippet}

<Fieldset {legend}>
  <RadioGroup
    items={[
      { value: 'light', label: 'Light' },
      { value: 'dark', label: 'Dark' },
      { value: 'system', label: 'System' },
    ]}
    parts={{
      root: {
        name: 'theme',
        defaultValue: 'system',
        orientation: 'horizontal',
        onValueChange: ({ value }) => console.log(value),
      },
      itemText: { class: 'theme-option' },
    }}
  />
</Fieldset>
