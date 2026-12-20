# TreeView / slots

Supply custom content.

```svelte
<script lang="ts">
  import { TreeView } from '{{ui}}/tree-view'
</script>

{#snippet ts()}🟦{/snippet}

<TreeView
  nodes={[
    { id: 'src', name: 'src', children: [{ id: 'src/index.ts', name: 'index.ts', icon: ts }] },
    { id: 'readme', name: 'README.md' },
  ]}
>
  {#snippet label()}Explorer <small>(read-only)</small>{/snippet}
  {#snippet branchIndicator()}›{/snippet}
  {#snippet nodeIcon(_node, { branch, expanded })}{branch ? (expanded ? '📂' : '📁') : '📄'}{/snippet}
</TreeView>
```
