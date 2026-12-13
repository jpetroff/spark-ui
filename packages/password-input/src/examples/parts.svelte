<script lang="ts">
  import { PasswordInput } from '@spark/password-input/svelte.ts'
</script>

<PasswordInput.Root autoComplete="new-password">
  <div style="display: flex; justify-content: space-between">
    <PasswordInput.Label>New password</PasswordInput.Label>
    <a href="#rules">Requirements</a>
  </div>
  <PasswordInput.Control>
    <PasswordInput.Input name="password" />
    <PasswordInput.VisibilityTrigger aria-label="Toggle password visibility">
      <PasswordInput.Indicator>
        {#snippet fallback()}🙈{/snippet}
        👁
      </PasswordInput.Indicator>
    </PasswordInput.VisibilityTrigger>
  </PasswordInput.Control>
</PasswordInput.Root>
