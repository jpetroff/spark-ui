<script lang="ts">
  import { JsonTreeView } from '@spark/json-tree-view/svelte.ts'

  const response = { status: 200, user: { id: 7, name: 'Ada', roles: ['admin', 'editor'] } }
</script>

<figure style="margin: 0">
  <figcaption>GET /api/user/7</figcaption>
  <JsonTreeView.Root data={response} defaultExpandedDepth={2}>
    <JsonTreeView.Tree aria-label="Response body" indentGuide>
      {#snippet arrow()}›{/snippet}
    </JsonTreeView.Tree>
  </JsonTreeView.Root>
</figure>
