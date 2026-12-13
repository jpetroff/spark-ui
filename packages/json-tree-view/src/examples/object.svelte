<script lang="ts">
  import { JsonTreeView } from '@spark/json-tree-view/svelte.ts'
</script>

<JsonTreeView
  label="Build manifest"
  data={{ name: 'spark-ui', version: '1.4.0', files: 312, targets: ['react', 'svelte'] }}
  parts={{
    root: { defaultExpandedDepth: 1, quotesOnKeys: true, maxPreviewItems: 2 },
    tree: { class: 'manifest-tree' },
  }}
/>
