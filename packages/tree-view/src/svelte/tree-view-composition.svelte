<!-- Editable composition; the public index documents every prop and part. -->
<script lang="ts">
  import IconChevronRight from '@tabler/icons-svelte-runes/icons/chevron-right'
  import type { TreeViewProps } from '../svelte.ts'
  import { TreeView as ComponentParts } from './ark/index.ts'
  import { createTreeCollection } from './ark/index.ts'
  import type { TreeViewSampleNode } from '../svelte.ts'

  let { label, nodes, nodeIcon, branchIndicator, parts = {} }: TreeViewProps = $props()
  const collection = $derived(
    createTreeCollection<TreeViewSampleNode>({
      nodeToValue: (node) => node.id,
      nodeToString: (node) => node.name,
      rootNode: { id: 'ROOT', name: '', children: nodes },
    }),
  )
</script>

{#snippet renderIcon(node: TreeViewSampleNode, branch: boolean, expanded: boolean)}
  {#if node.icon}
    <span data-slot="icon" aria-hidden="true">{@render node.icon()}</span>
  {:else if nodeIcon}
    <span data-slot="icon" aria-hidden="true">{@render nodeIcon(node, { branch, expanded })}</span>
  {/if}
{/snippet}

{#snippet renderNode(node: TreeViewSampleNode, indexPath: number[])}
  <ComponentParts.NodeProvider {node} {indexPath}>
    {#if node.children?.length}
      <ComponentParts.Branch {...parts.branch}>
        <ComponentParts.BranchControl {...parts.branchControl}>
          <ComponentParts.BranchIndicator aria-hidden="true" {...parts.branchIndicator}>{#if branchIndicator}{@render branchIndicator()}{:else}<IconChevronRight />{/if}</ComponentParts.BranchIndicator>
          <ComponentParts.NodeContext>
            {#snippet render(state)}{@render renderIcon(node, true, state().expanded)}{/snippet}
          </ComponentParts.NodeContext>
          <ComponentParts.BranchText {...parts.branchText}>{node.name}</ComponentParts.BranchText>
        </ComponentParts.BranchControl>
        <ComponentParts.BranchContent {...parts.branchContent}>
          {#each node.children as child, index (child.id)}
            {@render renderNode(child, [...indexPath, index])}
          {/each}
        </ComponentParts.BranchContent>
      </ComponentParts.Branch>
    {:else}
      <ComponentParts.Item {...parts.item}>
        {@render renderIcon(node, false, false)}
        <ComponentParts.ItemText {...parts.itemText}>{node.name}</ComponentParts.ItemText>
      </ComponentParts.Item>
    {/if}
  </ComponentParts.NodeProvider>
{/snippet}

<ComponentParts.Root {...parts.root} {collection}>
  <ComponentParts.Label {...parts.label}>{@render label()}</ComponentParts.Label>
  <ComponentParts.Tree {...parts.tree}>
    {#each nodes as node, index (node.id)}
      {@render renderNode(node, [index])}
    {/each}
  </ComponentParts.Tree>
</ComponentParts.Root>
