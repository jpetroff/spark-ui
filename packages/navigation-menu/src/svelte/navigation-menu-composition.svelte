<!-- Editable composition; the public index documents every prop and part. -->
<script lang="ts">
  import IconChevronDown from '@tabler/icons-svelte-runes/icons/chevron-down'
  import type { NavigationMenuProps } from '../svelte.ts'
  import { NavigationMenu as ComponentParts } from './ark/index.ts'

  let { label, items, indicator, parts = {} }: NavigationMenuProps = $props()
</script>

<ComponentParts.Root aria-label={label} {...parts.root}>
  <ComponentParts.List {...parts.list}>
    {#each items as item (item.value)}
      <ComponentParts.Item {...parts.item} value={item.value} disabled={item.disabled}>
        {#if item.links}
          <ComponentParts.Trigger {...parts.trigger}>
            <span data-slot="label">{item.label}</span>
            <span data-slot="indicator" aria-hidden="true">{#if indicator}{@render indicator()}{:else}<IconChevronDown />{/if}</span>
          </ComponentParts.Trigger>
          <ComponentParts.Content {...parts.content}>
            {#each item.links as link (link.href)}
              <ComponentParts.Link {...parts.link} href={link.href} current={link.current}>
                {#if link.icon}<span data-slot="icon" aria-hidden="true">{@render link.icon()}</span>{/if}
                <span data-slot="label">
                  <span data-slot="title">{link.label}</span>
                  {#if link.description}<span data-slot="description">{link.description}</span>{/if}
                </span>
              </ComponentParts.Link>
            {/each}
          </ComponentParts.Content>
        {:else}
          <ComponentParts.Link {...parts.link} href={item.href}>{item.label}</ComponentParts.Link>
        {/if}
      </ComponentParts.Item>
    {/each}
  </ComponentParts.List>
</ComponentParts.Root>
