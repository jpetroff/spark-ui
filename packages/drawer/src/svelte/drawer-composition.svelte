<!-- Editable assembly. Add subcomponents and their props here as needed. -->
<script lang="ts">
  import type { DrawerProps } from '../svelte.ts'
  import { Drawer as ComponentParts } from './ark/index.ts'

  let props: DrawerProps = $props()
</script>

<ComponentParts.Root {...props} />
