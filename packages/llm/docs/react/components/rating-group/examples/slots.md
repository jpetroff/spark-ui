# RatingGroup / slots

Supply custom content.

```tsx
import { IconStarFilled } from '@tabler/icons-react'
import { RatingGroup } from '{{ui}}/rating-group'
import { Field } from '{{ui}}/field'

export default function RatingGroupSlots() {
  return (
    <Field
      label={
        <>
          Rate <em>Spark UI</em>
        </>
      }
    >
      <RatingGroup icon={<IconStarFilled />} parts={{ root: { defaultValue: 4 } }} />
    </Field>
  )
}
```
