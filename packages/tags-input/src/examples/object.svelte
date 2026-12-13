<script lang="ts">
  import { TagsInput } from '@spark/tags-input/svelte.ts'
</script>

{#snippet label()}Recipients{/snippet}

<TagsInput
  {label}
  placeholder="name@example.com"
  clearLabel="Remove all recipients"
  parts={{
    root: {
      defaultValue: ['ada@example.com'],
      addOnPaste: true,
      delimiter: ',',
      validate: ({ inputValue }) => inputValue.includes('@'),
      onValueChange: ({ value }) => console.log(value),
    },
    hiddenInput: { name: 'to' },
  }}
/>
