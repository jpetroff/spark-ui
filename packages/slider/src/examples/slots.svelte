<script lang="ts">
  import { Slider } from '@spark/slider/svelte.ts'
</script>

<Slider parts={{ root: { defaultValue: [60] } }}>
  {#snippet label()}<span aria-hidden="true">🔊</span> Volume{/snippet}
</Slider>
