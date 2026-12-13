<script lang="ts">
  import { Field } from '@spark/field/svelte.ts'
</script>

{#snippet label()}Username{/snippet}
{#snippet helperText()}Letters and numbers only.{/snippet}
{#snippet errorText()}This username is taken.{/snippet}

<Field
  {label}
  {helperText}
  {errorText}
  parts={{
    root: { required: true, invalid: true },
    input: {
      name: 'username',
      value: 'ada',
      autocomplete: 'username',
      oninput: (event) => console.log(event.currentTarget.value),
    },
  }}
/>
