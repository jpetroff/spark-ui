<script lang="ts">
  import { PasswordInput } from '@spark/password-input/svelte.ts'
</script>

{#snippet label()}Current password{/snippet}

<PasswordInput
  {label}
  showLabel="Reveal password"
  parts={{
    root: {
      autoComplete: 'current-password',
      onVisibilityChange: ({ visible }) => console.log(visible),
    },
    input: { name: 'current', required: true, minlength: 8 },
  }}
/>
