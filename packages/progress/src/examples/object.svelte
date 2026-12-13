<script lang="ts">
  import { Progress } from '@spark/progress/svelte.ts'
</script>

{#snippet label()}Storage used{/snippet}

<Progress
  {label}
  type="circular"
  parts={{
    root: {
      value: 7.5,
      max: 10,
      formatOptions: { style: 'unit', unit: 'gigabyte', maximumFractionDigits: 1 },
    },
    circleRange: { class: 'storage-range' },
  }}
/>
