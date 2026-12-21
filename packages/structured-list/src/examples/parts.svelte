<script lang="ts">
  import { StructuredList } from '@spark/structured-list/svelte.ts'
  const columns = [{ key: 'feature', label: 'Feature' }, { key: 'included', label: 'Included' }]
</script>

<StructuredList.Root columns={columns} aria-label="Plan">
  <StructuredList.Header>
    <StructuredList.HeaderCell>Feature</StructuredList.HeaderCell>
    <StructuredList.HeaderCell>Included</StructuredList.HeaderCell>
  </StructuredList.Header>
  <StructuredList.Body>
    <StructuredList.Row>
      <StructuredList.Cell column="feature">Version history</StructuredList.Cell>
      <StructuredList.Cell column="included">30 days</StructuredList.Cell>
    </StructuredList.Row>
  </StructuredList.Body>
</StructuredList.Root>
