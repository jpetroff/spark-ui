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
          <ComponentParts.Trigger data-combo="block" {...parts.trigger}>
            <span data-combo="mid"><span>{item.label}</span></span>
            <span data-combo="trailing">
              <span data-slot="icon" aria-hidden="true">{#if indicator}{@render indicator()}{:else}<IconChevronDown />{/if}</span>
            </span>
          </ComponentParts.Trigger>
          <ComponentParts.Content {...parts.content}>
            {#each item.links as link (link.href)}
              <ComponentParts.Link data-combo="block" {...parts.link} href={link.href} current={link.current}>
                {#if link.icon}
                  <span data-combo="leading"><span data-slot="icon" aria-hidden="true">{@render link.icon()}</span></span>
                {/if}
                <span data-combo={link.description ? 'mid multiline' : 'mid'}>
                  <span>{link.label}</span>
                  {#if link.description}<span>{link.description}</span>{/if}
                </span>
              </ComponentParts.Link>
            {/each}
          </ComponentParts.Content>
        {:else}
          <ComponentParts.Link data-combo="block" {...parts.link} href={item.href}>
            <span data-combo="mid"><span>{item.label}</span></span>
          </ComponentParts.Link>
        {/if}
      </ComponentParts.Item>
    {/each}
  </ComponentParts.List>
</ComponentParts.Root>
