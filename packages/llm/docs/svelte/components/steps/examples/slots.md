# Steps / slots

Supply custom content.

```svelte
<script lang="ts">
  import { Field } from '{{ui}}/field'
  import { Input } from '{{ui}}/input'
  import { Steps } from '{{ui}}/steps'
</script>

{#snippet emailLabel()}Email{/snippet}
{#snippet nameLabel()}Display name{/snippet}
{#snippet account()}<Field label={emailLabel}><Input type="email" /></Field>{/snippet}
{#snippet profile()}<Field label={nameLabel}><Input /></Field>{/snippet}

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
```
