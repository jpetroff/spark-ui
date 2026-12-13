import { Toggle } from '@/components/ui/toggle'

export default function ToggleObject() {
  return (
    <Toggle
      children="Mute"
      parts={{
        root: {
          defaultPressed: true,
          onPressedChange: (pressed) => console.log(pressed),
          className: 'mute',
        },
      }}
    />
  )
}
