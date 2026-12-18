<!-- Editable composition; the public index documents every prop and part. -->
<script lang="ts">
  import IconChevronRight from '@tabler/icons-svelte-runes/icons/chevron-right'
  import type { TreeViewProps } from '../svelte.ts'
  import { TreeView as ComponentParts } from './ark/index.ts'
  import { createTreeCollection } from './ark/index.ts'
  import type { TreeViewSampleNode } from '../svelte.ts'
  import { Skeleton } from '@spark/skeleton/svelte.ts'

  let {
    label,
    nodes,
    nodeIcon,
    branchIndicator,
    loading = false,
    loadingCount = 4,
    parts = {},
  }: TreeViewProps = $props()
  const initial = $derived(
    createTreeCollection<TreeViewSampleNode>({
      nodeToValue: (node) => node.id,
      nodeToString: (node) => node.name,
      rootNode: { id: 'ROOT', name: '', children: nodes },
    }),
  )
  /* Children loaded on demand live in the machine's next collection; new `nodes` start over. */
  let loaded = $state.raw<{ from: typeof initial; collection: typeof initial }>()
  const collection = $derived(loaded?.from === initial ? loaded.collection : initial)
  const skeletonIcon = $derived(!!nodeIcon || nodes.some((node) => !!node.icon))
</script>

{#snippet renderSkeletons(count: number)}
  {#each { length: count }, index (index)}
    <Skeleton.Item {index} icon={skeletonIcon} {...parts.skeleton} />
  {/each}
{/snippet}

{#snippet renderIcon(node: TreeViewSampleNode, branch: boolean, expanded: boolean)}
  {#if node.icon}
    <span data-slot="icon" aria-hidden="true">{@render node.icon()}</span>
  {:else if nodeIcon}
    <span data-slot="icon" aria-hidden="true">{@render nodeIcon(node, { branch, expanded })}</span>
  {/if}
{/snippet}

{#snippet renderNode(node: TreeViewSampleNode, indexPath: number[])}
  <ComponentParts.NodeProvider {node} {indexPath}>
    {#if collection.isBranchNode(node)}
      <ComponentParts.Branch {...parts.branch}>
        <ComponentParts.BranchControl data-combo="block" {...parts.branchControl}>
          <span data-combo="leading">
            <ComponentParts.BranchIndicator aria-hidden="true" {...parts.branchIndicator}>{#if branchIndicator}{@render branchIndicator()}{:else}<IconChevronRight />{/if}</ComponentParts.BranchIndicator>
            <ComponentParts.NodeContext>
              {#snippet render(state)}{@render renderIcon(node, true, state().expanded)}{/snippet}
            </ComponentParts.NodeContext>
          </span>
          <span data-combo="mid"><ComponentParts.BranchText {...parts.branchText}>{node.name}</ComponentParts.BranchText></span>
        </ComponentParts.BranchControl>
        <!-- The branch opens only once its children arrive, so placeholders sit outside it. -->
        <ComponentParts.NodeContext>
          {#snippet render(state)}
            {#if state().loading}
              <div data-skeleton-group="" aria-hidden="true">{@render renderSkeletons(Math.min(node.childrenCount ?? loadingCount, loadingCount))}</div>
            {/if}
          {/snippet}
        </ComponentParts.NodeContext>
        <ComponentParts.BranchContent {...parts.branchContent}>
          {#each node.children ?? [] as child, index (child.id)}
            {@render renderNode(child, [...indexPath, index])}
          {/each}
        </ComponentParts.BranchContent>
      </ComponentParts.Branch>
    {:else}
      <ComponentParts.Item data-combo="block" {...parts.item}>
        {#if node.icon || nodeIcon}
          <span data-combo="leading">{@render renderIcon(node, false, false)}</span>
        {/if}
        <span data-combo="mid"><ComponentParts.ItemText {...parts.itemText}>{node.name}</ComponentParts.ItemText></span>
      </ComponentParts.Item>
    {/if}
  </ComponentParts.NodeProvider>
{/snippet}

<ComponentParts.Root
  {...parts.root}
  {collection}
  onLoadChildrenComplete={(details) => {
    loaded = { from: initial, collection: details.collection }
    parts.root?.onLoadChildrenComplete?.(details)
  }}
>
  <ComponentParts.Label {...parts.label}>{@render label()}</ComponentParts.Label>
  <ComponentParts.Tree aria-busy={loading || undefined} {...parts.tree}>
    {#each collection.rootNode.children ?? [] as node, index (node.id)}
      {@render renderNode(node, [index])}
    {/each}
    {#if loading}{@render renderSkeletons(loadingCount)}{/if}
  </ComponentParts.Tree>
</ComponentParts.Root>
