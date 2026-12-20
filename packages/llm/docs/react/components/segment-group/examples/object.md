# SegmentGroup / object

Use the assembled component.

```tsx
import { SegmentGroup } from '{{ui}}/segment-group'
import { Fieldset } from '{{ui}}/fieldset'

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
```
