import { IconLayoutGrid, IconLayoutList } from '@tabler/icons-react'
import { SegmentGroup } from '@/components/ui/segment-group'
import { Fieldset } from '@/components/ui/fieldset'

export default function SegmentGroupParts() {
  return (
    <Fieldset.Root>
      <Fieldset.Legend>Layout</Fieldset.Legend>
      <SegmentGroup.Root defaultValue="grid" name="layout">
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
    </Fieldset.Root>
  )
}
