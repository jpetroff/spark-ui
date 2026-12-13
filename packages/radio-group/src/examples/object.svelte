<script lang="ts">
  import { RadioGroup } from '@spark/radio-group/svelte.ts'
</script>

{#snippet label()}Theme{/snippet}

<RadioGroup
  {label}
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
