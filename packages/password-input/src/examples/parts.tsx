import { IconEye, IconEyeOff } from '@tabler/icons-react'
import { PasswordInput } from '@/components/ui/password-input'

export default function PasswordInputParts() {
  return (
    <PasswordInput.Root autoComplete="new-password">
      <div style={{ display: 'flex', justifyContent: 'space-between' }}>
        <PasswordInput.Label>New password</PasswordInput.Label>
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
  )
}
