<!-- Editable assembly. Add subcomponents and their props here as needed. -->
<script lang="ts">
  import type { NavigationMenuProps } from '../svelte.ts'
  import { NavigationMenu as ComponentParts } from './ark/index.ts'

  let props: NavigationMenuProps = $props()
</script>

<ComponentParts.Root {...props} />
