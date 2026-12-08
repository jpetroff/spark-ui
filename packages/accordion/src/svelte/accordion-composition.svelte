<!-- Editable assembly. Add subcomponents and their props here as needed. -->
<script lang="ts">
  import type { AccordionProps } from '../svelte.ts'
  import { Accordion as ComponentParts } from './ark/index.ts'

  let props: AccordionProps = $props()
</script>

<ComponentParts.Root {...props} />
