import { TagsInput } from '@/components/ui/tags-input'
import { Field } from '@/components/ui/field'

export default function TagsInputObject() {
  return (
    <Field label="Recipients">
      <TagsInput
        placeholder="name@example.com"
        clearLabel="Remove all recipients"
        parts={{
          root: {
            defaultValue: ['ada@example.com'],
            addOnPaste: true,
            delimiter: ',',
            validate: ({ inputValue }) => inputValue.includes('@'),
            onValueChange: ({ value }) => console.log(value),
          },
          hiddenInput: { name: 'to' },
        }}
      />
    </Field>
  )
}
