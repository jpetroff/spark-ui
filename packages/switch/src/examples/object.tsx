import { Switch } from '@/components/ui/switch'

export default function SwitchObject() {
  return (
    <Switch
      label="Email notifications"
      parts={{
        root: {
          name: 'notifications',
          defaultChecked: true,
          onCheckedChange: ({ checked }) => console.log(checked),
        },
        control: { className: 'notification-toggle' },
      }}
    />
  )
}
