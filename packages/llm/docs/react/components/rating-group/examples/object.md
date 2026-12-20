# RatingGroup / object

Use the assembled component.

```tsx
import { RatingGroup } from '{{ui}}/rating-group'
import { Field } from '{{ui}}/field'

export default function RatingGroupObject() {
  return (
    <Field label="Difficulty">
      <RatingGroup
        parts={{
          root: {
            count: 3,
            allowHalf: true,
            defaultValue: 1.5,
            onValueChange: ({ value }) => console.log(value),
          },
          hiddenInput: { name: 'difficulty' },
        }}
      />
    </Field>
  )
}
```
