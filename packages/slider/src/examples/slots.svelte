<script lang="ts">
  import { Slider } from '@spark/slider/svelte.ts'
  import { Field } from '@spark/field/svelte.ts'
</script>

<Field>
  {#snippet label()}<span aria-hidden="true">🔊</span> Volume{/snippet}
  <Slider parts={{ root: { defaultValue: [60] } }} />
</Field>
