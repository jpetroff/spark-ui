<!-- Editable composition. See the public component index for its documented prop API and usage. -->
<script lang="ts">
  import type { ButtonProps } from '../svelte.ts'
  import Button from './button.svelte'
  import { ListItem } from '@spark/list-item/svelte.ts'

  let { children, icon, endIcon, parts = {} }: ButtonProps = $props()
  const iconOnly = $derived(!children && (!!icon || !!endIcon))
</script>

<Button data-icon-only={iconOnly ? '' : undefined} {...parts.button}>
  <ListItem {icon} {endIcon} label={children} />
</Button>
