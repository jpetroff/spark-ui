<script lang="ts">
  import { Field } from '@spark/field/svelte.ts'
  import { Input } from '@spark/input/svelte.ts'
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
    label: { class: 'username-label' },
    errorText: { class: 'username-error' },
  }}
>
  <Input
    name="username"
    value="ada"
    autocomplete="username"
    oninput={(event) => console.log(event.currentTarget.value)}
  />
</Field>
