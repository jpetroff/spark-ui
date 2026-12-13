import { IconLayoutGrid, IconLayoutList } from '@tabler/icons-react'
import { SegmentGroup } from '@/components/ui/segment-group'

export default function SegmentGroupParts() {
  return (
    <SegmentGroup.Root defaultValue="grid" name="layout">
      <SegmentGroup.Label>Layout</SegmentGroup.Label>
      <SegmentGroup.Indicator />
      <SegmentGroup.Item value="list">
        <SegmentGroup.ItemControl />
        <IconLayoutList aria-hidden="true" />
        <SegmentGroup.ItemText>List</SegmentGroup.ItemText>
        <SegmentGroup.ItemHiddenInput />
      </SegmentGroup.Item>
      <SegmentGroup.Item value="grid">
        <SegmentGroup.ItemControl />
        <IconLayoutGrid aria-hidden="true" />
        <SegmentGroup.ItemText>
          Grid <small>(beta)</small>
        </SegmentGroup.ItemText>
        <SegmentGroup.ItemHiddenInput />
      </SegmentGroup.Item>
    </SegmentGroup.Root>
  )
}
