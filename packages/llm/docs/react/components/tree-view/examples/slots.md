# TreeView / slots

Supply custom content.

```tsx
import {
  IconBrandTypescript,
  IconChevronRight,
  IconFolder,
  IconFolderOpen,
  IconFile,
} from '@tabler/icons-react'
import { TreeView } from '{{ui}}/tree-view'

export default function TreeViewSlots() {
  return (
    <TreeView
      label={
        <>
          Explorer <small>(read-only)</small>
        </>
      }
      branchIndicator={<IconChevronRight />}
      nodeIcon={(_, { branch, expanded }) =>
        branch ? expanded ? <IconFolderOpen /> : <IconFolder /> : <IconFile />
      }
      nodes={[
        {
          id: 'src',
          name: 'src',
          children: [{ id: 'src/index.ts', name: 'index.ts', icon: <IconBrandTypescript /> }],
        },
        { id: 'readme', name: 'README.md' },
      ]}
    />
  )
}
```
