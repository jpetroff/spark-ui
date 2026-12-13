import { IconPalette } from '@tabler/icons-react'
import { ColorPicker, parseColor } from '@/components/ui/color-picker'

export default function ColorPickerSlots() {
  return (
    <ColorPicker
      label={
        <>
          <IconPalette aria-hidden="true" size="1em" /> Theme color
        </>
      }
      parts={{ root: { defaultValue: parseColor('#10b981') } }}
    />
  )
}
