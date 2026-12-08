<!-- Editable assembly. Add subcomponents and their props here as needed. -->
<script lang="ts">
  import type { PasswordInputProps } from '../svelte.ts'
  import { PasswordInput as ComponentParts } from './ark/index.ts'

  let props: PasswordInputProps = $props()
</script>

<ComponentParts.Root {...props} />
