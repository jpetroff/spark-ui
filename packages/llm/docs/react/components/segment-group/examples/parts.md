# SegmentGroup / parts

Customize individual parts.

```tsx
import { IconLayoutGrid, IconLayoutList } from '@tabler/icons-react'
import { SegmentGroup } from '{{ui}}/segment-group'
import { Fieldset } from '{{ui}}/fieldset'

export default function SegmentGroupParts() {
  return (
    <Fieldset.Root>
      <Fieldset.Legend>Layout</Fieldset.Legend>
      <SegmentGroup.Root defaultValue="grid" name="layout">
        <SegmentGroup.Indicator />
        <SegmentGroup.Item value="list" data-combo="block">
          <SegmentGroup.ItemControl />
          <span data-slot="icon" data-combo="leading" aria-hidden="true">
            <IconLayoutList />
          </span>
          <span data-combo="mid">
            <SegmentGroup.ItemText>List</SegmentGroup.ItemText>
          </span>
          <SegmentGroup.ItemHiddenInput />
        </SegmentGroup.Item>
        <SegmentGroup.Item value="grid" data-combo="block">
          <SegmentGroup.ItemControl />
          <span data-slot="icon" data-combo="leading" aria-hidden="true">
            <IconLayoutGrid />
          </span>
          <span data-combo="mid">
            <SegmentGroup.ItemText>
              Grid <small>(beta)</small>
            </SegmentGroup.ItemText>
          </span>
          <SegmentGroup.ItemHiddenInput />
        </SegmentGroup.Item>
      </SegmentGroup.Root>
    </Fieldset.Root>
  )
}
```
