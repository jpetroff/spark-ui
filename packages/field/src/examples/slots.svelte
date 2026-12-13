<script lang="ts">
  import { Button } from '@spark/button/svelte.ts'
  import { Field } from '@spark/field/svelte.ts'
</script>

<Field parts={{ input: { type: 'email' } }}>
  {#snippet label()}Email{/snippet}
  {#snippet startIcon()}✉{/snippet}
  {#snippet endSlot()}
    <Button parts={{ button: { size: 'sm', variant: 'ghost' } }}>Verify</Button>
  {/snippet}
  {#snippet helperText()}We never share it. <a href="#privacy">Privacy policy</a>{/snippet}
</Field>
