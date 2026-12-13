import { SegmentGroup } from '@/components/ui/segment-group'

export default function SegmentGroupObject() {
  return (
    <SegmentGroup
      label="Range"
      items={['Day', 'Week', 'Month', 'Year'].map((label) => ({
        value: label.toLowerCase(),
        label,
      }))}
      parts={{
        root: { defaultValue: 'week', onValueChange: ({ value }) => console.log(value) },
        item: { className: 'range-segment' },
      }}
    />
  )
}
