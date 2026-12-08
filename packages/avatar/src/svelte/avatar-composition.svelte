<!-- Editable composition; the public index documents every prop and part. -->
<script lang="ts">
  import type { AvatarProps } from '../svelte.ts'
  import { Avatar as ComponentParts } from './ark/index.ts'

  let { name, src, fallback, parts = {} }: AvatarProps = $props()
  const initials = $derived(
    name
      .split(/\s+/)
      .filter(Boolean)
      .slice(0, 2)
      .map((word) => word[0]?.toUpperCase())
      .join(''),
  )
</script>

<ComponentParts.Root {...parts.root}>
  <ComponentParts.Fallback {...parts.fallback}>{#if fallback}{@render fallback()}{:else}{initials}{/if}</ComponentParts.Fallback>
  {#if src}<ComponentParts.Image {...parts.image} {src} alt={name} />{/if}
</ComponentParts.Root>
