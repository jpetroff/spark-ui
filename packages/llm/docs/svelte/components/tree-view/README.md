# TreeView

Navigate hierarchical nodes. Provide stable IDs and distinguish branch expansion from node selection.

```svelte
<script lang="ts">
  import { TreeView } from '{{ui}}/tree-view'
</script>

<TreeView nodes={[{ id: 'docs', name: 'Docs' }]}>{#snippet label()}Files{/snippet}</TreeView>
```

The wrapper builds a tree collection and renders its branches and leaves.

Registry item: `tree-view-svelte`. See `guide installation` if missing.
