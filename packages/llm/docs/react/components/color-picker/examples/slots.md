# ColorPicker / slots

Supply custom content.

```tsx
import { IconPalette } from '@tabler/icons-react'
import { ColorPicker, parseColor } from '{{ui}}/color-picker'
import { Field } from '{{ui}}/field'

export default function ColorPickerSlots() {
  return (
    <Field
      label={
        <>
          <IconPalette aria-hidden="true" size="1em" /> Theme color
        </>
      }
    >
      <ColorPicker parts={{ root: { defaultValue: parseColor('#10b981') } }} />
    </Field>
  )
}
```
