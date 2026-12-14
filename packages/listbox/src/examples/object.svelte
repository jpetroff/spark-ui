<script lang="ts">
  import { Listbox } from '@spark/listbox/svelte.ts'
  import { Field } from '@spark/field/svelte.ts'

  const plans = [
    { value: 'free', label: 'Free', description: '1 project' },
    { value: 'pro', label: 'Pro', description: 'Unlimited projects' },
    { value: 'team', label: 'Team', description: 'Shared workspaces', disabled: true },
  ]
</script>

{#snippet label()}Plans{/snippet}

<Field {label}>
  <Listbox
    items={plans}
    itemControl="checkbox"
    parts={{
      root: {
        selectionMode: 'multiple',
        defaultValue: ['pro'],
        onValueChange: ({ value }) => console.log(value),
      },
      content: { class: 'plan-list' },
    }}
  />
</Field>
