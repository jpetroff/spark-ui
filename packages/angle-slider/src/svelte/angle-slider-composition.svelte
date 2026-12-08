<!-- Editable assembly. Add subcomponents and their props here as needed. -->
<script lang="ts">
  import type { AngleSliderProps } from '../svelte.ts'
  import { AngleSlider as ComponentParts } from './ark/index.ts'

  let props: AngleSliderProps = $props()
</script>

<ComponentParts.Root {...props} />
