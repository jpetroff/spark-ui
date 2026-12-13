import { TagsInput } from '@/components/ui/tags-input'

export default function TagsInputObject() {
  return (
    <TagsInput
      label="Recipients"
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
  )
}
