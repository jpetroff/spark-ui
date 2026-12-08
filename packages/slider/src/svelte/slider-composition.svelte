<!-- Editable assembly. Add subcomponents and their props here as needed. -->
<script lang="ts">
  import type { SliderProps } from '../svelte.ts'
  import { Slider as ComponentParts } from './ark/index.ts'

  let props: SliderProps = $props()
</script>

<ComponentParts.Root {...props} />
