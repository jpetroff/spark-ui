# TreeView / object

Use the assembled component.

```tsx
import { TreeView } from '{{ui}}/tree-view'

const org = [
  {
    id: 'eng',
    name: 'Engineering',
    children: [
      { id: 'web', name: 'Web' },
      { id: 'platform', name: 'Platform' },
    ],
  },
  { id: 'design', name: 'Design' },
]

export default function TreeViewObject() {
  return (
    <TreeView
      label="Teams"
      nodes={org}
      parts={{
        root: {
          selectionMode: 'multiple',
          defaultExpandedValue: ['eng'],
          defaultSelectedValue: ['web'],
          onSelectionChange: ({ selectedValue }) => console.log(selectedValue),
        },
        itemText: { className: 'team-name' },
      }}
    />
  )
}
```
