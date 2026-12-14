<script lang="ts">
  import IconMail from '@tabler/icons-svelte-runes/icons/mail'
  import { Button } from '@spark/button/svelte.ts'
  import { Field } from '@spark/field/svelte.ts'
  import { Input } from '@spark/input/svelte.ts'
</script>

<Field>
  {#snippet label()}Email{/snippet}
  <Input type="email" clearable>
    {#snippet startIcon()}<IconMail />{/snippet}
    {#snippet endSlot()}
      <Button parts={{ button: { variant: 'inline' } }}>Verify</Button>
    {/snippet}
  </Input>
</Field>
