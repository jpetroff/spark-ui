# Editable / object

Use the assembled component.

```tsx
import { Editable } from '{{ui}}/editable'
import { Field } from '{{ui}}/field'

export default function EditableObject() {
  return (
    <Field label="Display name">
      <Editable
        editLabel="Rename"
        submitLabel="Apply"
        cancelLabel="Discard"
        parts={{
          root: {
            defaultValue: 'Ada',
            maxLength: 24,
            placeholder: 'Your name',
            onValueCommit: ({ value }) => console.log(value),
          },
          preview: { className: 'display-name' },
        }}
      />
    </Field>
  )
}
```
