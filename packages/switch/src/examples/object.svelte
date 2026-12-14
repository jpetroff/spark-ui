<script lang="ts">
  import { Switch } from '@spark/switch/svelte.ts'
</script>

{#snippet text()}Email notifications{/snippet}

<Switch
  children={text}
  parts={{
    root: {
      name: 'notifications',
      defaultChecked: true,
      onCheckedChange: ({ checked }) => console.log(checked),
    },
    control: { class: 'notification-toggle' },
  }}
/>
