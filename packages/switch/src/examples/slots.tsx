import { IconWifi } from '@tabler/icons-react'
import { Switch } from '@/components/ui/switch'

export default function SwitchSlots() {
  return (
    <Switch
      label={
        <>
          <IconWifi aria-hidden="true" size="1em" /> Wi-Fi <small>(Home network)</small>
        </>
      }
    />
  )
}
