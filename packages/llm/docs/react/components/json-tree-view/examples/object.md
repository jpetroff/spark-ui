# JsonTreeView / object

Use the assembled component.

```tsx
import { JsonTreeView } from '{{ui}}/json-tree-view'

export default function JsonTreeViewObject() {
  return (
    <JsonTreeView
      label="Build manifest"
      data={{ name: 'spark-ui', version: '1.4.0', files: 312, targets: ['react', 'svelte'] }}
      parts={{
        root: { defaultExpandedDepth: 1, quotesOnKeys: true, maxPreviewItems: 2 },
        tree: { className: 'manifest-tree' },
      }}
    />
  )
}
```
