<!-- Editable assembly. Add subcomponents and their props here as needed. -->
<script lang="ts">
  import type { CarouselProps } from '../svelte.ts'
  import { Carousel as ComponentParts } from './ark/index.ts'

  let props: CarouselProps = $props()
</script>

<ComponentParts.Root {...props} />
