# TagsInput / slots

Supply custom content.

```tsx
import { IconTags, IconX } from '@tabler/icons-react'
import { TagsInput } from '{{ui}}/tags-input'
import { Field } from '{{ui}}/field'

export default function TagsInputSlots() {
  return (
    <Field
      label={
        <>
          <IconTags aria-hidden="true" size="1em" /> Labels <small>(press Enter to add)</small>
        </>
      }
    >
      <TagsInput deleteIcon={<IconX />} parts={{ root: { defaultValue: ['bug', 'p1'] } }} />
    </Field>
  )
}
```
