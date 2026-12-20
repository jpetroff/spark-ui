# DateInput / slots

Supply custom content.

```tsx
import { DateInput } from '{{ui}}/date-input'
import { Field } from '{{ui}}/field'

export default function DateInputSlots() {
  return (
    <Field
      label={
        <>
          Start date <abbr title="required">*</abbr>
        </>
      }
    >
      <DateInput />
    </Field>
  )
}
```
