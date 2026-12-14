import { Switch } from '@/components/ui/switch'

export default function SwitchObject() {
  return (
    <Switch
      parts={{
        root: {
          name: 'notifications',
          defaultChecked: true,
          onCheckedChange: ({ checked }) => console.log(checked),
        },
        control: { className: 'notification-toggle' },
      }}
    >
      Email notifications
    </Switch>
  )
}
