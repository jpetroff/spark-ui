<script lang="ts">
  import { Checkbox } from '@spark/checkbox/svelte.ts'
</script>

{#snippet updates()}Email me product updates{/snippet}

<Checkbox
  children={updates}
  parts={{
    root: {
      name: 'updates',
      defaultChecked: 'indeterminate',
      onCheckedChange: ({ checked }) => console.log(checked),
    },
    label: { class: 'newsletter-label' },
  }}
/>
