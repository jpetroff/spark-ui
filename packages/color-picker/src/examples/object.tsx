import { ColorPicker, parseColor } from '@/components/ui/color-picker'

export default function ColorPickerObject() {
  return (
    <ColorPicker
      label="Highlight"
      showAlpha={false}
      swatches={['#2563eb', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6']}
      parts={{
        root: {
          name: 'highlight',
          defaultValue: parseColor('#f59e0b'),
          onValueChangeEnd: ({ valueAsString }) => console.log(valueAsString),
        },
        positioner: { className: 'highlight-popover' },
      }}
    />
  )
}
