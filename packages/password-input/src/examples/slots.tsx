import { IconEye, IconEyeOff, IconLock } from '@tabler/icons-react'
import { PasswordInput } from '@/components/ui/password-input'

export default function PasswordInputSlots() {
  return (
    <PasswordInput
      label={
        <>
          <IconLock aria-hidden="true" size="1em" /> Password
        </>
      }
      icon={<IconEye />}
      hiddenIcon={<IconEyeOff />}
    />
  )
}
