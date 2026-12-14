import { PasswordInput } from '@/components/ui/password-input'
import { Field } from '@/components/ui/field'

export default function PasswordInputObject() {
  return (
    <Field label="Current password">
      <PasswordInput
        showLabel="Reveal password"
        parts={{
          root: {
            autoComplete: 'current-password',
            onVisibilityChange: ({ visible }) => console.log(visible),
          },
          input: { name: 'current', required: true, minLength: 8 },
        }}
      />
    </Field>
  )
}
