# Fieldset / slots

Supply custom content.

```tsx
import { Checkbox } from '{{ui}}/checkbox'
import { Fieldset } from '{{ui}}/fieldset'

export default function FieldsetSlots() {
  return (
    <Fieldset
      legend={
        <>
          Notifications <small>(optional)</small>
        </>
      }
      helperText={
        <>
          Change these any time in <a href="#settings">settings</a>.
        </>
      }
    >
      <Checkbox>Product updates</Checkbox>
      <Checkbox parts={{ root: { defaultChecked: true } }}>Security alerts</Checkbox>
    </Fieldset>
  )
}
```
