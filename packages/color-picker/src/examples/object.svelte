<script lang="ts">
  import { ColorPicker, parseColor } from '@spark/color-picker/svelte.ts'
</script>

{#snippet highlight()}Highlight{/snippet}

<ColorPicker
  label={highlight}
  showAlpha={false}
  swatches={['#2563eb', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6']}
  parts={{
    root: {
      name: 'highlight',
      defaultValue: parseColor('#f59e0b'),
      onValueChangeEnd: ({ valueAsString }) => console.log(valueAsString),
    },
    positioner: { class: 'highlight-popover' },
  }}
/>
