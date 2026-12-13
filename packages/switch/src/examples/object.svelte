<script lang="ts">
  import { Switch } from '@spark/switch/svelte.ts'
</script>

{#snippet label()}Email notifications{/snippet}

<Switch
  {label}
  parts={{
    root: {
      name: 'notifications',
      defaultChecked: true,
      onCheckedChange: ({ checked }) => console.log(checked),
    },
    control: { class: 'notification-toggle' },
  }}
/>
