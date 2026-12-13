import { Field } from '@/components/ui/field'

export default function FieldObject() {
  return (
    <Field
      label="Username"
      helperText="Letters and numbers only."
      errorText="This username is taken."
      parts={{
        root: { required: true, invalid: true },
        input: {
          name: 'username',
          defaultValue: 'ada',
          autoComplete: 'username',
          onChange: (event) => console.log(event.target.value),
        },
      }}
    />
  )
}
