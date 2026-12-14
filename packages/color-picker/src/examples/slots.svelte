<script lang="ts">
  import { ColorPicker, parseColor } from '@spark/color-picker/svelte.ts'
  import { Field } from '@spark/field/svelte.ts'
</script>

<Field>
  {#snippet label()}<span aria-hidden="true">🎨</span> Theme color{/snippet}
  <ColorPicker parts={{ root: { defaultValue: parseColor('#10b981') } }} />
</Field>
