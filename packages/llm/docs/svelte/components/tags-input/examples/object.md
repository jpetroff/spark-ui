# TagsInput / object

Use the assembled component.

```svelte
<script lang="ts">
  import { TagsInput } from '{{ui}}/tags-input'
  import { Field } from '{{ui}}/field'
</script>

{#snippet label()}Recipients{/snippet}

<Field {label}>
  <TagsInput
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
</Field>
```
