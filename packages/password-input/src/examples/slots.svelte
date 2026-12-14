<script lang="ts">
  import { PasswordInput } from '@spark/password-input/svelte.ts'
  import { Field } from '@spark/field/svelte.ts'
</script>

<Field>
  {#snippet label()}<span aria-hidden="true">🔒</span> Password{/snippet}
  <PasswordInput>
    {#snippet icon()}👁{/snippet}
    {#snippet hiddenIcon()}🙈{/snippet}
  </PasswordInput>
</Field>
