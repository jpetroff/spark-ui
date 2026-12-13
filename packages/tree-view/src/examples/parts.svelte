<script lang="ts">
  import { TreeView, createTreeCollection } from '@spark/tree-view/svelte.ts'

  interface Node {
    id: string
    name: string
    children?: Node[]
  }

  const collection = createTreeCollection<Node>({
    nodeToValue: (node) => node.id,
    nodeToString: (node) => node.name,
    rootNode: {
      id: 'ROOT',
      name: '',
      children: [
        { id: 'src', name: 'src', children: [{ id: 'src/app.ts', name: 'app.ts' }] },
        { id: 'package.json', name: 'package.json' },
      ],
    },
  })
</script>

{#snippet treeNode(node: Node, indexPath: number[])}
  <TreeView.NodeProvider {node} {indexPath}>
    {#if node.children}
      <TreeView.Branch>
        <TreeView.BranchControl>
          <TreeView.BranchIndicator>›</TreeView.BranchIndicator>
          <span aria-hidden="true">📁</span>
          <TreeView.BranchText>{node.name}</TreeView.BranchText>
        </TreeView.BranchControl>
        <TreeView.BranchContent>
          {#each node.children as child, index (child.id)}
            {@render treeNode(child, [...indexPath, index])}
          {/each}
        </TreeView.BranchContent>
      </TreeView.Branch>
    {:else}
      <TreeView.Item>
        <span aria-hidden="true">📄</span>
        <TreeView.ItemText>{node.name}</TreeView.ItemText>
      </TreeView.Item>
    {/if}
  </TreeView.NodeProvider>
{/snippet}

<TreeView.Root {collection} defaultExpandedValue={['src']}>
  <TreeView.Label>Project</TreeView.Label>
  <TreeView.Tree>
    {#each collection.rootNode.children ?? [] as node, index (node.id)}
      {@render treeNode(node, [index])}
    {/each}
  </TreeView.Tree>
</TreeView.Root>
