import { SegmentGroup } from '@/components/ui/segment-group'
import { Fieldset } from '@/components/ui/fieldset'

export default function SegmentGroupObject() {
  return (
    <Fieldset legend="Range">
      <SegmentGroup
        items={['Day', 'Week', 'Month', 'Year'].map((label) => ({
          value: label.toLowerCase(),
          label,
        }))}
        parts={{
          root: { defaultValue: 'week', onValueChange: ({ value }) => console.log(value) },
          item: { className: 'range-segment' },
        }}
      />
    </Fieldset>
  )
}
