# Slider / slots

Supply custom content.

```tsx
import { IconVolume } from '@tabler/icons-react'
import { Slider } from '{{ui}}/slider'
import { Field } from '{{ui}}/field'

export default function SliderSlots() {
  return (
    <Field
      label={
        <>
          <IconVolume aria-hidden="true" size="1em" /> Volume
        </>
      }
    >
      <Slider parts={{ root: { defaultValue: [60] } }} />
    </Field>
  )
}
```
