<script lang="ts">
  import { Field } from '@spark/field/svelte.ts'
  import { Steps } from '@spark/steps/svelte.ts'
</script>

{#snippet emailLabel()}Email{/snippet}
{#snippet nameLabel()}Display name{/snippet}
{#snippet account()}<Field label={emailLabel} parts={{ input: { type: 'email' } }} />{/snippet}
{#snippet profile()}<Field label={nameLabel} />{/snippet}

<Steps
  items={[
    { title: 'Account', content: account },
    { title: 'Profile', description: 'Optional', content: profile },
  ]}
>
  {#snippet completed()}<p>All set! <a href="#dashboard">Go to your dashboard</a></p>{/snippet}
  {#snippet prevLabel()}<span aria-hidden="true">←</span> Back{/snippet}
  {#snippet nextLabel()}Next <span aria-hidden="true">→</span>{/snippet}
</Steps>
