# TreeView

Navigate hierarchical nodes. Provide stable IDs and distinguish branch expansion from node selection.

```tsx
import { TreeView } from '{{ui}}/tree-view'

;<TreeView label="Files" nodes={[{ id: 'docs', name: 'Docs' }]} />
```

The wrapper builds a tree collection and renders its branches and leaves.

Registry item: `tree-view-react`. See `guide installation` if missing.
