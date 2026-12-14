<!-- Editable composition; the public index documents every prop and part. -->
<script lang="ts">
  import IconStarFilled from '@tabler/icons-svelte-runes/icons/star-filled'
  import type { RatingGroupProps } from '../svelte.ts'
  import { RatingGroup as ComponentParts } from './ark/index.ts'

  let { label, icon, parts = {} }: RatingGroupProps = $props()
</script>

<ComponentParts.Root {...parts.root}>
  <ComponentParts.Label {...parts.label}>{@render label()}</ComponentParts.Label>
  <ComponentParts.Control {...parts.control}>
    <ComponentParts.Context>
      {#snippet render(rating)}
        {#each rating().items as index (index)}
          <ComponentParts.Item {...parts.item} {index}>
            <span data-slot="rating-icon" aria-hidden="true">
              <span data-layer="track">{#if icon}{@render icon()}{:else}<IconStarFilled />{/if}</span>
              <span data-layer="fill">{#if icon}{@render icon()}{:else}<IconStarFilled />{/if}</span>
            </span>
          </ComponentParts.Item>
        {/each}
      {/snippet}
    </ComponentParts.Context>
  </ComponentParts.Control>
  <ComponentParts.HiddenInput {...parts.hiddenInput} />
</ComponentParts.Root>
