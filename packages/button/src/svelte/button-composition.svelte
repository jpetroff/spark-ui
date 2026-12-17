<!-- Editable composition. See the public component index for its documented prop API and usage. -->
<script lang="ts">
  import type { ButtonProps } from '../svelte.ts'
  import Button from './button.svelte'
  import Icon from './button-icon.svelte'
  import Label from './button-label.svelte'
  import Shortcut from './button-shortcut.svelte'

  let { children, icon, endIcon, shortcut, parts = {}, ...props }: ButtonProps = $props()
  const hasShortcut = $derived(shortcut != null && shortcut !== '')
  const iconOnly = $derived(!children && !hasShortcut && (!!icon || !!endIcon))
</script>

<!-- Own props first, then parts.button; a trigger's asChild props arrive through props. -->
<Button data-icon-only={iconOnly ? '' : undefined} {...props} {...parts.button}>
  {#if icon}<Icon {...parts.icon}>{@render icon()}</Icon>{/if}
  {#if children}<Label {...parts.label}>{@render children()}</Label>{/if}
  {#if hasShortcut}<Shortcut {...parts.shortcut}>{shortcut}</Shortcut>{/if}
  {#if endIcon}<Icon trailing {...parts.endIcon}>{@render endIcon()}</Icon>{/if}
</Button>
