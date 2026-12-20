# TreeView / parts

Customize individual parts.

```tsx
import { IconChevronRight, IconFile, IconFolder } from '@tabler/icons-react'
import { TreeView, createTreeCollection } from '{{ui}}/tree-view'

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
      { id: 'src', name: 'src', children: [{ id: 'src/app.tsx', name: 'app.tsx' }] },
      { id: 'package.json', name: 'package.json' },
    ],
  },
})

function TreeNode({ node, indexPath }: { node: Node; indexPath: number[] }) {
  return (
    <TreeView.NodeProvider node={node} indexPath={indexPath}>
      {node.children ? (
        <TreeView.Branch>
          <TreeView.BranchControl data-combo="block">
            <span data-combo="leading">
              <TreeView.BranchIndicator aria-hidden="true">
                <IconChevronRight />
              </TreeView.BranchIndicator>
              <span data-slot="icon" aria-hidden="true">
                <IconFolder />
              </span>
            </span>
            <span data-combo="mid">
              <TreeView.BranchText>{node.name}</TreeView.BranchText>
            </span>
          </TreeView.BranchControl>
          <TreeView.BranchContent>
            {node.children.map((child, index) => (
              <TreeNode key={child.id} node={child} indexPath={[...indexPath, index]} />
            ))}
          </TreeView.BranchContent>
        </TreeView.Branch>
      ) : (
        <TreeView.Item data-combo="block">
          <span data-combo="leading">
            <span data-slot="icon" aria-hidden="true">
              <IconFile />
            </span>
          </span>
          <span data-combo="mid">
            <TreeView.ItemText>{node.name}</TreeView.ItemText>
          </span>
        </TreeView.Item>
      )}
    </TreeView.NodeProvider>
  )
}

export default function TreeViewParts() {
  return (
    <TreeView.Root collection={collection} defaultExpandedValue={['src']}>
      <TreeView.Label>Project</TreeView.Label>
      <TreeView.Tree>
        {collection.rootNode.children?.map((node, index) => (
          <TreeNode key={node.id} node={node} indexPath={[index]} />
        ))}
      </TreeView.Tree>
    </TreeView.Root>
  )
}
```
