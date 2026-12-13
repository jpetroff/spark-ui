import { Editable } from '@/components/ui/editable'

export default function EditableObject() {
  return (
    <Editable
      label="Display name"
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
  )
}
