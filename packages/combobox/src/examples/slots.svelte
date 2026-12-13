<script lang="ts">
  import { Combobox } from '@spark/combobox/svelte.ts'
</script>

{#snippet atom()}⚛{/snippet}
{#snippet flame()}🔥{/snippet}

<Combobox
  items={[
    { value: 'react', label: 'React', icon: atom, description: 'UI library' },
    { value: 'svelte', label: 'Svelte', icon: flame, description: 'Compiler' },
  ]}
>
  {#snippet label()}Framework <small>(required)</small>{/snippet}
  {#snippet emptyText()}No match. <a href="#request">Request a framework</a>{/snippet}
  {#snippet clearIcon()}✕{/snippet}
  {#snippet indicator()}⇅{/snippet}
  {#snippet itemIndicator()}✔{/snippet}
</Combobox>
