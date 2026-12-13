<script lang="ts">
  import { PasswordInput } from '@spark/password-input/svelte.ts'
</script>

<PasswordInput>
  {#snippet label()}<span aria-hidden="true">🔒</span> Password{/snippet}
  {#snippet icon()}👁{/snippet}
  {#snippet hiddenIcon()}🙈{/snippet}
</PasswordInput>
