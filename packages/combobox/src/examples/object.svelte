<script lang="ts">
  import { Combobox } from '@spark/combobox/svelte.ts'

  const countries = ['Austria', 'Belgium', 'Denmark', 'Estonia', 'Finland', 'France', 'Germany']
</script>

{#snippet label()}Countries{/snippet}

<Combobox
  {label}
  placeholder="Search countries"
  itemControl="checkbox"
  items={countries.map((name) => ({ value: name.toLowerCase(), label: name }))}
  parts={{
    root: {
      multiple: true,
      defaultValue: ['germany'],
      onValueChange: ({ value }) => console.log(value),
    },
    content: { class: 'country-list' },
  }}
/>
