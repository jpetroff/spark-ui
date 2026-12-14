import { Field } from '@/components/ui/field'
import { Input } from '@/components/ui/input'

export default function FieldObject() {
  return (
    <Field
      label="Username"
      helperText="Letters and numbers only."
      errorText="This username is taken."
      parts={{
        root: { required: true, invalid: true },
        label: { className: 'username-label' },
        errorText: { className: 'username-error' },
      }}
    >
      <Input
        name="username"
        defaultValue="ada"
        autoComplete="username"
        onChange={(event) => console.log(event.target.value)}
      />
    </Field>
  )
}
