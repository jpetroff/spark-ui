<script lang="ts">
  import { ColorPicker, parseColor } from '@spark/color-picker/svelte.ts'
</script>

<ColorPicker parts={{ root: { defaultValue: parseColor('#10b981') } }}>
  {#snippet label()}<span aria-hidden="true">🎨</span> Theme color{/snippet}
</ColorPicker>
