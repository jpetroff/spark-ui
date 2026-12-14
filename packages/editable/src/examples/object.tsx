import { Editable } from '@/components/ui/editable'
import { Field } from '@/components/ui/field'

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
