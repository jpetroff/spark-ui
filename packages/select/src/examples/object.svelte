<script lang="ts">
  import { Select } from '@spark/select/svelte.ts'
  import { Field } from '@spark/field/svelte.ts'

  const languages = { en: 'English', de: 'Deutsch', fr: 'Français', ja: '日本語' }
</script>

{#snippet label()}Languages{/snippet}

<Field {label}>
  <Select
    placeholder="Pick languages"
    itemControl="checkbox"
    items={Object.entries(languages).map(([value, label]) => ({ value, label }))}
    parts={{
      root: { multiple: true, defaultValue: ['en'], onValueChange: ({ value }) => console.log(value) },
      hiddenSelect: { name: 'languages' },
    }}
  />
</Field>
