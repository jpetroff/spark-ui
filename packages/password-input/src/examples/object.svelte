<script lang="ts">
  import { PasswordInput } from '@spark/password-input/svelte.ts'
  import { Field } from '@spark/field/svelte.ts'
</script>

{#snippet label()}Current password{/snippet}

<Field {label}>
  <PasswordInput
    showLabel="Reveal password"
    parts={{
      root: {
        autoComplete: 'current-password',
        onVisibilityChange: ({ visible }) => console.log(visible),
      },
      input: { name: 'current', required: true, minlength: 8 },
    }}
  />
</Field>
