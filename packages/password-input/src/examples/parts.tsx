import { IconEye, IconEyeOff } from '@tabler/icons-react'
import { PasswordInput } from '@/components/ui/password-input'
import { Field } from '@/components/ui/field'

export default function PasswordInputParts() {
  return (
    <Field.Root>
      <PasswordInput.Root autoComplete="new-password">
        <div style={{ display: 'flex', justifyContent: 'space-between' }}>
          <Field.Label>New password</Field.Label>
          <a href="#rules">Requirements</a>
        </div>
        <PasswordInput.Control>
          <PasswordInput.Input name="password" />
          <PasswordInput.VisibilityTrigger aria-label="Toggle password visibility">
            <PasswordInput.Indicator fallback={<IconEyeOff />}>
              <IconEye />
            </PasswordInput.Indicator>
          </PasswordInput.VisibilityTrigger>
        </PasswordInput.Control>
      </PasswordInput.Root>
    </Field.Root>
  )
}
