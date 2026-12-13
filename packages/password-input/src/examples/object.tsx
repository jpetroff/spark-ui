import { PasswordInput } from '@/components/ui/password-input'

export default function PasswordInputObject() {
  return (
    <PasswordInput
      label="Current password"
      showLabel="Reveal password"
      parts={{
        root: {
          autoComplete: 'current-password',
          onVisibilityChange: ({ visible }) => console.log(visible),
        },
        input: { name: 'current', required: true, minLength: 8 },
      }}
    />
  )
}
