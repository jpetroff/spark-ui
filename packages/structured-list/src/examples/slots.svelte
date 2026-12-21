<script lang="ts">
  import { StructuredList } from '@spark/structured-list/svelte.ts'
  import { ListItem } from '@spark/list-item/svelte.ts'
  import { Tag } from '@spark/tag/svelte.ts'
  const columns = [{ key: 'feature', label: 'Feature' }, { key: 'included', label: 'Included' }]
</script>

<StructuredList columns={columns} aria-label="Plan">
  <StructuredList.Row>
    <StructuredList.Cell column="feature">
      <ListItem label="Language support" description="Available in every workspace" />
    </StructuredList.Cell>
    <StructuredList.Cell column="included"><Tag>English</Tag><Tag>French</Tag></StructuredList.Cell>
  </StructuredList.Row>
</StructuredList>
