import { StructuredList } from '@/components/ui/structured-list'
import { ListItem } from '@/components/ui/list-item'
import { Tag } from '@/components/ui/tag'
const columns = [
  { key: 'feature', label: 'Feature' },
  { key: 'included', label: 'Included' },
]
export default function Plan() {
  return (
    <StructuredList columns={columns} aria-label="Plan">
      <StructuredList.Row>
        <StructuredList.Cell column="feature">
          <ListItem label="Language support" description="Available in every workspace" />
        </StructuredList.Cell>
        <StructuredList.Cell column="included">
          <Tag>English</Tag>
          <Tag>French</Tag>
        </StructuredList.Cell>
      </StructuredList.Row>
    </StructuredList>
  )
}
