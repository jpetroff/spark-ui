<script lang="ts">
  import { JsonTreeView, useJsonTreeView } from '@spark/json-tree-view/svelte.ts'

  const response = { status: 200, user: { id: 7, name: 'Ada', roles: ['admin', 'editor'] } }
  const id = $props.id()
  const tree = useJsonTreeView({
    id,
    data: response,
    defaultExpandedDepth: 2,
    selectedValue: [],
  })
</script>

<figure style="margin: 0">
  <figcaption>GET /api/user/7</figcaption>
  <JsonTreeView.RootProvider value={tree}>
    <JsonTreeView.Tree aria-label="Response body" indentGuide>
      {#snippet arrow()}›{/snippet}
    </JsonTreeView.Tree>
  </JsonTreeView.RootProvider>
</figure>
