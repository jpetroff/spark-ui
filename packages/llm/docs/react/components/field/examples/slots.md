# Field / slots

Supply custom content.

```tsx
import { Combobox } from '{{ui}}/combobox'
import { Field } from '{{ui}}/field'

const countries = ['Austria', 'Belgium', 'Finland', 'France', 'Germany']

export default function FieldSlots() {
  return (
    <Field
      label="Country"
      labelEnd={<small>Optional</small>}
      helperText={
        <>
          Used for shipping. <a href="#privacy">Privacy policy</a>
        </>
      }
    >
      <Combobox items={countries.map((name) => ({ value: name.toLowerCase(), label: name }))} />
    </Field>
  )
}
```
