<!-- Editable assembly. Add subcomponents and their props here as needed. -->
<script lang="ts">
  import type { AvatarProps } from '../svelte.ts'
  import { Avatar as ComponentParts } from './ark/index.ts'

  let props: AvatarProps = $props()
</script>

<ComponentParts.Root {...props} />
